-- Account-specific branch exceptions. No grants to students or admin roles.
create table private.student_branch_exceptions (
 user_id uuid primary key references auth.users(id) on delete cascade,
 reason text not null check(length(trim(reason)) between 1 and 500),
 created_at timestamptz not null default now()
);
alter table private.student_branch_exceptions enable row level security;
revoke all on private.student_branch_exceptions from public,anon,authenticated;
create function private.student_all_branches() returns boolean language sql stable security definer set search_path='' as $$
 select private.gateblitzz_active() and exists(
  select 1 from private.student_branch_exceptions e join auth.users u on u.id=e.user_id
  where e.user_id=(select auth.uid()) and u.email_confirmed_at is not null
 );
$$;
revoke all on function private.student_all_branches() from public,anon;
grant execute on function private.student_all_branches() to authenticated;

create or replace function private.gateblitzz_student_branch(p_branch text default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare actor uuid:=auth.uid();r private.student_branches;can_switch boolean;
begin
 if not private.gateblitzz_active() then raise exception 'Sign in with an active account to continue' using errcode='42501';end if;
 if p_branch is not null and p_branch not in ('ec','cs','me','ce') then raise exception 'Choose ECE, CSE, ME or Civil';end if;
 can_switch:=private.student_all_branches();
 if p_branch is not null and not can_switch then
  perform 1 from auth.users where id=actor for update;
  insert into private.student_branches(user_id,branch,source) values(actor,p_branch,'student') on conflict(user_id) do nothing;
 end if;
 select * into r from private.student_branches where user_id=actor;
 return jsonb_build_object('branch',case when can_switch then coalesce(p_branch,r.branch) else r.branch end,'version',coalesce(r.version,0),'locked',not can_switch and r.user_id is not null,'can_switch',can_switch,'allowed_branches',case when can_switch then jsonb_build_array('ec','cs','me','ce') when r.branch is not null then jsonb_build_array(r.branch) else '[]'::jsonb end);
end $$;
create or replace function private.sync_student_progress(p_branch text,p_operations jsonb,p_device uuid,p_clock jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare assigned text;
begin
 if not private.gateblitzz_active() then raise exception 'This account is suspended. Contact support.' using errcode='42501';end if;
 select branch into assigned from private.student_branches where user_id=auth.uid() for share;
 if (assigned is null or assigned<>p_branch) and not private.student_all_branches() then raise exception 'This account can study only its assigned branch. Reload your study desk or contact support.' using errcode='42501';end if;
 return private.sync_student_progress_core(p_branch,p_operations,p_device,p_clock);
end $$;
alter policy student_reads_own_progress on public.student_progress using((select auth.uid())=user_id and (branch=(select private.student_branch()) or (select private.student_all_branches())));
alter policy assigned_branch_content on public.managed_content using(branch='all' or branch=(select private.student_branch()) or (select private.student_all_branches()));
alter policy assigned_branch_announcements on public.site_announcements using(branch='all' or branch=(select private.student_branch()) or (select private.student_all_branches()));
create or replace function private.material_can_read(object_name text) returns boolean language sql stable security definer set search_path='' as $$
 select private.gateblitzz_active() and exists(select 1 from private.admin_records r where r.module='materials' and r.status='published' and (r.branch in ('all',private.student_branch()) or private.student_all_branches()) and r.data->>'path'=object_name and (r.data->>'access'='free' or private.has_gateblitzz_member_access()));
$$;
create or replace function private.gateblitzz_student(p_action text,p_data jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare assigned text;requested text;can_switch boolean;
begin
 if not private.gateblitzz_active() then raise exception 'Sign in with an active account to continue' using errcode='42501';end if;
 if p_action in ('catalog','test_start','test_submit','event') then
  assigned:=private.student_branch();can_switch:=private.student_all_branches();
  if assigned is null and not can_switch then raise exception 'Choose your branch in the study desk first' using errcode='42501';end if;
  if p_action in ('catalog','event') then
   requested:=coalesce(p_data->>'branch',assigned);
   if requested is null or requested not in ('ec','cs','me','ce') then raise exception 'Choose ECE, CSE, ME or Civil';end if;
   if requested<>assigned and not can_switch then raise exception 'Use your assigned branch' using errcode='42501';end if;
   p_data:=p_data||jsonb_build_object('branch',requested);
  elsif p_action='test_start' then
   select branch into requested from private.admin_records where id=(p_data->>'id')::uuid and module='tests';
  else
   select snapshot->'test'->>'branch' into requested from private.exam_attempts where id=(p_data->>'id')::uuid and user_id=auth.uid();
  end if;
  if requested is not null and requested not in ('all',assigned) and not can_switch then raise exception 'This test belongs to a different branch' using errcode='42501';end if;
 end if;
 return private.gateblitzz_student_before_branch(p_action,p_data);
end $$;
