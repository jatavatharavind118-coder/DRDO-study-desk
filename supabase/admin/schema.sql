-- GateBlitzz admin console. Apply to staging first; do not seed production roles here.
create table private.admin_members (
 user_id uuid primary key references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
create table private.member_grants (
 user_id uuid primary key references auth.users(id) on delete cascade,
 expires_at timestamptz, active boolean not null default true,
 reason text not null default '' check(length(reason)<=500),
 version integer not null default 1,
 granted_by uuid not null references auth.users(id), updated_at timestamptz not null default now()
);
create table private.student_admin_notes (
 user_id uuid primary key references auth.users(id) on delete cascade,
 note text not null check(length(note)<=2000), follow_up boolean not null default false,
 updated_at timestamptz not null default now()
);
create table private.admin_audit (
 id bigint generated always as identity primary key, actor uuid not null references auth.users(id),
 action text not null, target text, created_at timestamptz not null default now()
);
create table public.site_announcements (
 id uuid primary key default gen_random_uuid(), title text not null check(length(title) between 1 and 120),
 body text not null check(length(body) between 1 and 5000), branch text not null check(branch in ('all','ec','me','cs')),
 published boolean not null default false, expires_at timestamptz,
 version integer not null default 1, updated_at timestamptz not null default now()
);
create table public.managed_content (
 id uuid primary key default gen_random_uuid(), kind text not null check(kind in ('lesson','question')),
 title text not null check(length(title) between 1 and 160), body text not null check(length(body) between 1 and 20000),
 branch text not null check(branch in ('ec','me','cs')), subject text not null default '' check(length(subject)<=100),
 status text not null default 'draft' check(status in ('draft','published')),
 access_level text not null default 'free' check(access_level in ('free','member')),
 choices jsonb not null default '[]'::jsonb check(jsonb_typeof(choices)='array' and jsonb_array_length(choices)<=6), correct_index integer,
 explanation text not null default '' check(length(explanation)<=10000),
 version integer not null default 1, updated_at timestamptz not null default now(),
 check(kind='lesson' or (jsonb_array_length(choices) between 2 and 6 and correct_index is not null and correct_index>=0 and correct_index<jsonb_array_length(choices)))
);
create index managed_content_published on public.managed_content(branch,status,updated_at desc);
create index announcements_published on public.site_announcements(branch,published,updated_at desc);
alter table private.admin_members enable row level security;
alter table private.member_grants enable row level security;
alter table private.student_admin_notes enable row level security;
alter table private.admin_audit enable row level security;
alter table public.site_announcements enable row level security;
alter table public.managed_content enable row level security;
revoke all on private.admin_members,private.member_grants,private.student_admin_notes,private.admin_audit from public,anon,authenticated;
revoke all on public.site_announcements,public.managed_content from public,anon,authenticated;
grant select on public.site_announcements,public.managed_content to authenticated;

create function private.has_gateblitzz_member_access() returns boolean
language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and exists(select 1 from private.member_grants g where g.user_id=auth.uid() and g.active and (g.expires_at is null or g.expires_at>now()));
$$;
revoke all on function private.has_gateblitzz_member_access() from public,anon;
grant execute on function private.has_gateblitzz_member_access() to authenticated;
grant usage on schema private to authenticated;
create policy published_announcements on public.site_announcements for select to authenticated
 using(published and (expires_at is null or expires_at>now()));
create policy published_managed_content on public.managed_content for select to authenticated
 using(status='published' and (access_level='free' or (select private.has_gateblitzz_member_access())));

create function private.gateblitzz_admin(p_action text,p_data jsonb default '{}'::jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare actor uuid:=auth.uid(); result jsonb; target uuid; wanted integer; updated_id uuid;
 search text:=left(trim(coalesce(p_data->>'search','')),100);
 page_no integer:=greatest(0,least(10000,coalesce((p_data->>'page')::integer,0)));

begin
 if actor is null or not exists(select 1 from private.admin_members m join auth.users u on u.id=m.user_id where m.user_id=actor and u.email_confirmed_at is not null and u.deleted_at is null)
 then raise exception 'Administrator access required' using errcode='42501'; end if;
 if p_action='access' then return jsonb_build_object('admin',true); end if;
 if p_action='overview' then
  return jsonb_build_object('students',(select count(*) from auth.users where deleted_at is null),
   'confirmed',(select count(*) from auth.users where email_confirmed_at is not null and deleted_at is null),
   'signed_in_7d',(select count(*) from auth.users where last_sign_in_at>now()-interval '7 days' and deleted_at is null),
   'saved_students',(select count(distinct user_id) from public.student_progress),
   'latest_sync',(select max(updated_at) from public.student_progress),
   'branches',(select coalesce(jsonb_agg(x),'[]') from (select branch,count(*) as students,max(updated_at) as last_sync from public.student_progress group by branch order by branch)x),
   'complimentary',(select count(*) from private.member_grants where active and (expires_at is null or expires_at>now())),
   'published_content',(select count(*) from public.managed_content where status='published'),
   'announcements',(select count(*) from public.site_announcements where published and (expires_at is null or expires_at>now())));
 elsif p_action='students' then
  select jsonb_build_object('total',count(*),'items',coalesce((select jsonb_agg(x) from (
   select u.id,u.email,left(coalesce(u.raw_user_meta_data->>'display_name',''),80) as name,u.created_at,u.last_sign_in_at,
    u.email_confirmed_at is not null as confirmed,coalesce(n.follow_up,false) as follow_up,
    exists(select 1 from private.member_grants g where g.user_id=u.id and g.active and (g.expires_at is null or g.expires_at>now())) as complimentary
   from auth.users u left join private.student_admin_notes n on n.user_id=u.id
   where u.deleted_at is null and (search='' or position(lower(search) in lower(coalesce(u.email,'')||' '||coalesce(u.raw_user_meta_data->>'display_name','')))>0)
   order by u.created_at desc,u.id limit 50 offset page_no*50)x),'[]')) into result from auth.users u
   where u.deleted_at is null and (search='' or position(lower(search) in lower(coalesce(u.email,'')||' '||coalesce(u.raw_user_meta_data->>'display_name','')))>0);
  return result;
 elsif p_action='student' then
  target:=(p_data->>'user_id')::uuid;
  select jsonb_build_object('id',u.id,'email',u.email,'name',left(coalesce(u.raw_user_meta_data->>'display_name',''),80),'confirmed',u.email_confirmed_at is not null,
   'created_at',u.created_at,'last_sign_in_at',u.last_sign_in_at,
   'note',coalesce(n.note,''),'follow_up',coalesce(n.follow_up,false),
   'progress',(select coalesce(jsonb_agg(x),'[]') from (select branch,revision,updated_at,pg_column_size(state) as saved_bytes from public.student_progress where user_id=target order by branch)x))
   into result from auth.users u left join private.student_admin_notes n on n.user_id=u.id where u.id=target and u.deleted_at is null;
  if result is null then raise exception 'Student not found' using errcode='P0002'; end if; return result;
 elsif p_action='student_note' then
  target:=(p_data->>'user_id')::uuid;
  if not exists(select 1 from auth.users where id=target and deleted_at is null) then raise exception 'Student not found'; end if;
  insert into private.student_admin_notes(user_id,note,follow_up) values(target,left(coalesce(p_data->>'note',''),2000),coalesce((p_data->>'follow_up')::boolean,false))
   on conflict(user_id) do update set note=excluded.note,follow_up=excluded.follow_up,updated_at=now();
  insert into private.admin_audit(actor,action,target) values(actor,p_action,target::text);return '{"saved":true}';
 elsif p_action='grants' then
  select coalesce(jsonb_agg(x),'[]') into result from (select g.user_id,u.email,g.expires_at,g.active,g.reason,g.version,g.updated_at,
   g.active and (g.expires_at is null or g.expires_at>now()) as effective
   from private.member_grants g join auth.users u on u.id=g.user_id
   where search='' or position(lower(search) in lower(coalesce(u.email,'')))>0 order by g.updated_at desc limit 50 offset page_no*50)x;return result;
 elsif p_action='grant_save' then
  select id into target from auth.users where lower(email)=lower(trim(p_data->>'email')) and deleted_at is null;
  if target is null then raise exception 'Ask the student to create a GateBlitzz account first'; end if;
  if nullif(p_data->>'expires_at','')::timestamptz<=now() then raise exception 'Choose a future expiry date'; end if;
  insert into private.member_grants(user_id,expires_at,reason,granted_by) values(target,nullif(p_data->>'expires_at','')::timestamptz,left(coalesce(p_data->>'reason',''),500),actor)
   on conflict(user_id) do update set expires_at=excluded.expires_at,reason=excluded.reason,active=true,granted_by=actor,updated_at=now(),version=private.member_grants.version+1;
  insert into private.admin_audit(actor,action,target) values(actor,p_action,target::text);return '{"saved":true}';
 elsif p_action='grant_revoke' then
  target:=(p_data->>'user_id')::uuid;
  update private.member_grants set active=false,updated_at=now(),version=version+1 where user_id=target and version=(p_data->>'version')::integer returning user_id into updated_id;
  if updated_id is null then raise exception 'This grant changed. Refresh and try again.' using errcode='PT409'; end if;
  insert into private.admin_audit(actor,action,target) values(actor,p_action,target::text);return '{"saved":true}';
 elsif p_action='announcements' then
  select coalesce(jsonb_agg(x),'[]') into result from (select * from public.site_announcements order by updated_at desc limit 50 offset page_no*50)x;return result;
 elsif p_action='announcement_save' then
  target:=coalesce(nullif(p_data->>'id','')::uuid,gen_random_uuid());wanted:=coalesce((p_data->>'version')::integer,0);
  if wanted=0 then insert into public.site_announcements(id,title,body,branch,published,expires_at)
   values(target,trim(p_data->>'title'),trim(p_data->>'body'),p_data->>'branch',coalesce((p_data->>'published')::boolean,false),nullif(p_data->>'expires_at','')::timestamptz);
  else update public.site_announcements set title=trim(p_data->>'title'),body=trim(p_data->>'body'),branch=p_data->>'branch',published=(p_data->>'published')::boolean,
   expires_at=nullif(p_data->>'expires_at','')::timestamptz,updated_at=now(),version=version+1 where id=target and version=wanted returning id into updated_id;
   if updated_id is null then raise exception 'Announcement changed. Refresh before saving.' using errcode='PT409'; end if;
  end if;
  insert into private.admin_audit(actor,action,target) values(actor,p_action,target::text);return jsonb_build_object('id',target);
 elsif p_action='content' then
  select coalesce(jsonb_agg(x),'[]') into result from (select * from public.managed_content
   where search='' or position(lower(search) in lower(title||' '||subject))>0 order by updated_at desc limit 50 offset page_no*50)x;return result;
 elsif p_action='content_save' then
  target:=coalesce(nullif(p_data->>'id','')::uuid,gen_random_uuid());wanted:=coalesce((p_data->>'version')::integer,0);
  if jsonb_typeof(coalesce(p_data->'choices','[]')) is distinct from 'array' then raise exception 'Choices must be a list'; end if;
  if jsonb_array_length(coalesce(p_data->'choices','[]'))>6 then raise exception 'Use at most six choices'; end if;
  if exists(select 1 from jsonb_array_elements(coalesce(p_data->'choices','[]')) v where jsonb_typeof(v)<>'string' or length(v#>>'{}') not between 1 and 1000) then raise exception 'Each choice must contain 1–1000 characters'; end if;
  if wanted=0 then insert into public.managed_content(id,kind,title,body,branch,subject,status,access_level,choices,correct_index,explanation)
   values(target,p_data->>'kind',trim(p_data->>'title'),trim(p_data->>'body'),p_data->>'branch',coalesce(p_data->>'subject',''),p_data->>'status',p_data->>'access_level',coalesce(p_data->'choices','[]'),(p_data->>'correct_index')::integer,coalesce(p_data->>'explanation',''));
  else update public.managed_content set kind=p_data->>'kind',title=trim(p_data->>'title'),body=trim(p_data->>'body'),branch=p_data->>'branch',subject=coalesce(p_data->>'subject',''),status=p_data->>'status',access_level=p_data->>'access_level',choices=coalesce(p_data->'choices','[]'),correct_index=(p_data->>'correct_index')::integer,explanation=coalesce(p_data->>'explanation',''),updated_at=now(),version=version+1
   where id=target and version=wanted returning id into updated_id;
   if updated_id is null then raise exception 'Content changed. Refresh before saving.' using errcode='PT409'; end if;
  end if;
  insert into private.admin_audit(actor,action,target) values(actor,p_action,target::text);return jsonb_build_object('id',target);
 elsif p_action='audit' then
  select coalesce(jsonb_agg(x),'[]') into result from (select a.id,a.action,a.target,a.created_at,u.email as actor from private.admin_audit a join auth.users u on u.id=a.actor order by a.id desc limit 50 offset page_no*50)x;return result;
 end if;
 raise exception 'Unknown admin action' using errcode='22023';
end $$;
revoke all on function private.gateblitzz_admin(text,jsonb) from public,anon;
grant execute on function private.gateblitzz_admin(text,jsonb) to authenticated;
create function public.gateblitzz_admin(p_action text,p_data jsonb default '{}'::jsonb) returns jsonb
 language sql security invoker set search_path='' as $$ select private.gateblitzz_admin(p_action,p_data); $$;
revoke all on function public.gateblitzz_admin(text,jsonb) from public,anon;
grant execute on function public.gateblitzz_admin(text,jsonb) to authenticated;
create index admin_audit_actor on private.admin_audit(actor);
create index member_grants_granted_by on private.member_grants(granted_by);
