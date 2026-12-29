-- One server-owned branch per student. Apply to staging before production.
create table private.student_branches (
 user_id uuid primary key references auth.users(id) on delete cascade,
 branch text not null check(branch in ('ec','cs','me')),
 version integer not null default 1,
 source text not null check(source in ('saved_progress','student','admin')),
 change_reason text not null default '' check(length(change_reason)<=500),
 created_at timestamptz not null default now(),updated_at timestamptz not null default now()
);
alter table private.student_branches enable row level security;
revoke all on private.student_branches from public,anon,authenticated;
-- Preserve every old progress row; assign the latest saved branch deterministically.
insert into private.student_branches(user_id,branch,source)
 select distinct on(user_id) user_id,branch,'saved_progress' from public.student_progress
 where branch in ('ec','cs','me') order by user_id,updated_at desc,branch;

create function private.student_branch() returns text language sql stable security definer set search_path='' as $$
 select branch from private.student_branches where user_id=(select auth.uid());
$$;
revoke all on function private.student_branch() from public,anon;
grant execute on function private.student_branch() to authenticated;
create function private.gateblitzz_student_branch(p_branch text default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare actor uuid:=auth.uid();r private.student_branches;
begin
 if not private.gateblitzz_active() then raise exception 'Sign in with an active account to continue' using errcode='42501';end if;
 if p_branch is not null then
  if p_branch not in ('ec','cs','me') then raise exception 'Choose ECE, CSE or ME';end if;
  perform 1 from auth.users where id=actor for update;
  insert into private.student_branches(user_id,branch,source) values(actor,p_branch,'student') on conflict(user_id) do nothing;
 end if;
 select * into r from private.student_branches where user_id=actor;
 return jsonb_build_object('branch',r.branch,'version',coalesce(r.version,0),'locked',r.user_id is not null);
end $$;
revoke all on function private.gateblitzz_student_branch(text) from public,anon;
grant execute on function private.gateblitzz_student_branch(text) to authenticated;
create function public.gateblitzz_student_branch(p_branch text default null) returns jsonb language sql security invoker set search_path='' as $$select private.gateblitzz_student_branch(p_branch);$$;
revoke all on function public.gateblitzz_student_branch(text) from public,anon;
grant execute on function public.gateblitzz_student_branch(text) to authenticated;

create or replace function private.sync_student_progress(p_branch text,p_operations jsonb,p_device uuid,p_clock jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare assigned text;
begin
 if not private.gateblitzz_active() then raise exception 'This account is suspended. Contact support.' using errcode='42501';end if;
 select branch into assigned from private.student_branches where user_id=auth.uid() for share;
 if assigned is null or assigned<>p_branch then raise exception 'This account can study only its assigned branch. Reload your study desk or contact support.' using errcode='42501';end if;
 return private.sync_student_progress_core(p_branch,p_operations,p_device,p_clock);
end $$;
alter policy student_reads_own_progress on public.student_progress using((select auth.uid())=user_id and branch=(select private.student_branch()));
create policy assigned_branch_content on public.managed_content as restrictive for select to authenticated using(branch='all' or branch=(select private.student_branch()));
create policy assigned_branch_announcements on public.site_announcements as restrictive for select to authenticated using(branch='all' or branch=(select private.student_branch()));
create or replace function private.material_can_read(object_name text) returns boolean language sql stable security definer set search_path='' as $$select private.gateblitzz_active() and exists(select 1 from private.admin_records r where r.module='materials' and r.status='published' and r.branch in ('all',private.student_branch()) and r.data->>'path'=object_name and (r.data->>'access'='free' or private.has_gateblitzz_member_access()));$$;

alter function private.gateblitzz_student(text,jsonb) rename to gateblitzz_student_before_branch;
revoke all on function private.gateblitzz_student_before_branch(text,jsonb) from public,anon,authenticated;
create function private.gateblitzz_student(p_action text,p_data jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare assigned text;requested text;
begin
 if not private.gateblitzz_active() then raise exception 'Sign in with an active account to continue' using errcode='42501';end if;
 if p_action in ('catalog','test_start','test_submit','event') then
  assigned:=private.student_branch();
  if assigned is null then raise exception 'Choose your branch in the study desk first' using errcode='42501';end if;
  if p_action in ('catalog','event') then
   if coalesce(p_data->>'branch',assigned)<>assigned then raise exception 'Use your assigned branch' using errcode='42501';end if;
   p_data:=p_data||jsonb_build_object('branch',assigned);
  elsif p_action='test_start' then
   select branch into requested from private.admin_records where id=(p_data->>'id')::uuid and module='tests';
  else
   select snapshot->'test'->>'branch' into requested from private.exam_attempts where id=(p_data->>'id')::uuid and user_id=auth.uid();
  end if;
  if requested is not null and requested not in ('all',assigned) then raise exception 'This test belongs to a different branch' using errcode='42501';end if;
 end if;
 return private.gateblitzz_student_before_branch(p_action,p_data);
end $$;
revoke all on function private.gateblitzz_student(text,jsonb) from public,anon;
grant execute on function private.gateblitzz_student(text,jsonb) to authenticated;

alter function private.gateblitzz_admin(text,jsonb) rename to gateblitzz_admin_before_branch;
revoke all on function private.gateblitzz_admin_before_branch(text,jsonb) from public,anon,authenticated;
create function private.gateblitzz_admin(p_action text,p_data jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare access jsonb;result jsonb;target uuid;r private.student_branches;wanted text:=p_data->>'branch';
begin
 if p_action='student_branch' then
  access:=private.gateblitzz_admin_before_branch('access','{}');
  if access->>'role'<>'owner' then raise exception 'Owner access required to change a student branch' using errcode='42501';end if;
  target:=(p_data->>'user_id')::uuid;
  if wanted is null or wanted not in ('ec','cs','me') or length(trim(coalesce(p_data->>'reason',''))) not between 1 and 500 then raise exception 'Choose a branch and enter a reason';end if;
  perform 1 from auth.users where id=target and deleted_at is null for update;
  if not found then raise exception 'Student not found';end if;
  select * into r from private.student_branches where user_id=target for update;
  if coalesce(r.version,0) is distinct from (p_data->>'version')::int then raise exception 'Branch changed. Refresh the student details before saving.' using errcode='40001';end if;
  insert into private.student_branches(user_id,branch,source,change_reason) values(target,wanted,'admin',trim(p_data->>'reason'))
   on conflict(user_id) do update set branch=excluded.branch,source='admin',change_reason=excluded.change_reason,version=student_branches.version+1,updated_at=now();
  insert into private.admin_audit(actor,action,target) values(auth.uid(),'student_branch_changed:'||coalesce(r.branch,'unassigned')||'->'||wanted,target::text);
  return jsonb_build_object('saved',true,'branch',wanted);
 end if;
 result:=private.gateblitzz_admin_before_branch(p_action,p_data);
 if p_action='student' then
  return result||jsonb_build_object('assigned_branch',(select branch from private.student_branches where user_id=(p_data->>'user_id')::uuid),'branch_version',coalesce((select version from private.student_branches where user_id=(p_data->>'user_id')::uuid),0));
 elsif p_action='students' then
  return jsonb_set(result,'{items}',coalesce((select jsonb_agg(v||jsonb_build_object('assigned_branch',(select branch from private.student_branches where user_id=(v->>'id')::uuid))) from jsonb_array_elements(result->'items') v),'[]'));
 end if;
 return result;
end $$;
revoke all on function private.gateblitzz_admin(text,jsonb) from public,anon;
grant execute on function private.gateblitzz_admin(text,jsonb) to authenticated;
