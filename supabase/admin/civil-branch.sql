-- Extend branch allowlists only. Preserve existing rows, RLS, locks, MFA and grants.
begin;
alter table public.student_progress drop constraint student_progress_branch_check;
alter table public.student_progress add constraint student_progress_branch_check check(branch in ('ec','me','cs','ce'));
alter table public.managed_content drop constraint managed_content_branch_check;
alter table public.managed_content add constraint managed_content_branch_check check(branch in ('ec','me','cs','ce'));
alter table public.site_announcements drop constraint site_announcements_branch_check;
alter table public.site_announcements add constraint site_announcements_branch_check check(branch in ('all','ec','me','cs','ce'));
alter table private.student_branches drop constraint student_branches_branch_check;
alter table private.student_branches add constraint student_branches_branch_check check(branch in ('ec','cs','me','ce'));
CREATE OR REPLACE FUNCTION private.gateblitzz_student_branch(p_branch text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid();r private.student_branches;
begin
 if not private.gateblitzz_active() then raise exception 'Sign in with an active account to continue' using errcode='42501';end if;
 if p_branch is not null then
  if p_branch not in ('ec','cs','me','ce') then raise exception 'Choose ECE, CSE, ME or Civil';end if;
  perform 1 from auth.users where id=actor for update;
  insert into private.student_branches(user_id,branch,source) values(actor,p_branch,'student') on conflict(user_id) do nothing;
 end if;
 select * into r from private.student_branches where user_id=actor;
 return jsonb_build_object('branch',r.branch,'version',coalesce(r.version,0),'locked',r.user_id is not null);
end $function$
;
CREATE OR REPLACE FUNCTION private.sync_student_progress_core(p_branch text, p_operations jsonb, p_device uuid, p_clock jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
declare u uuid:=auth.uid(); rec public.student_progress%rowtype; op jsonb; path text[]; prefix text[]; i integer; v jsonb; item jsonb; day text; ms numeric; previous numeric;
begin
 if u is null then raise exception 'Sign in to save progress' using errcode='42501'; end if;
 if p_branch not in ('ec','me','cs','ce') or p_device is null then raise exception 'Invalid branch or device'; end if;
 if jsonb_typeof(p_operations) is distinct from 'array' or jsonb_array_length(p_operations)>10000 or octet_length(p_operations::text)>5242880 then raise exception 'Progress update too large or invalid'; end if;
 if jsonb_typeof(p_clock) is distinct from 'object' or octet_length(p_clock::text)>100000 then raise exception 'Invalid study clock'; end if;
 insert into public.student_progress(user_id,branch) values(u,p_branch) on conflict do nothing;
 select * into rec from public.student_progress where user_id=u and branch=p_branch for update;
 for op in select value from jsonb_array_elements(p_operations) loop
  if jsonb_typeof(op->'path') is distinct from 'array' or jsonb_array_length(op->'path') not between 1 and 20 then raise exception 'Invalid progress path'; end if;
  select array_agg(value order by ord) into path from jsonb_array_elements_text(op->'path') with ordinality t(value,ord);
  if path && array['__proto__','prototype','constructor'] or exists(select 1 from unnest(path) x where length(x)>250) then raise exception 'Invalid progress key'; end if;
  if op->>'kind'='remove' then rec.state:=rec.state #- path;
  elsif op->>'kind' in ('set','append') and op ? 'value' then
   for i in 1..cardinality(path)-1 loop
    prefix:=path[1:i];
    if jsonb_typeof(rec.state #> prefix) is distinct from 'object' then rec.state:=jsonb_set(rec.state,prefix,'{}'::jsonb,true); end if;
   end loop;
   if op->>'kind'='append' then
    if jsonb_typeof(op->'value') is distinct from 'array' then raise exception 'Invalid append'; end if;
    v:=rec.state #> path; if jsonb_typeof(v) is distinct from 'array' then v:='[]'::jsonb; end if;
    for item in select value from jsonb_array_elements(op->'value') loop
     if not exists(select 1 from jsonb_array_elements(v) x where x=item) then v:=v||jsonb_build_array(item); end if;
    end loop;
   else v:=op->'value'; end if;
   rec.state:=jsonb_set(rec.state,path,v,true);
  else raise exception 'Invalid progress operation'; end if;
 end loop;
 if not (rec.clock ? p_device::text) then rec.clock:=jsonb_set(rec.clock,array[p_device::text],'{}'::jsonb,true); end if;
 for day,v in select * from jsonb_each(p_clock) loop
  if day !~ '^\d{4}-\d{2}-\d{2}$' or jsonb_typeof(v)!='number' then raise exception 'Invalid clock value'; end if;
  ms:=(v#>>'{}')::numeric; if ms<0 or ms>86400000 then raise exception 'Invalid clock duration'; end if;
  previous:=coalesce((rec.clock#>>array[p_device::text,day])::numeric,0);
  rec.clock:=jsonb_set(rec.clock,array[p_device::text,day],to_jsonb(greatest(previous,ms)),true);
 end loop;
 if octet_length(rec.state::text)>10485760 then raise exception 'Progress storage limit reached'; end if;
 update public.student_progress set state=rec.state,clock=rec.clock,revision=revision+1,updated_at=now() where user_id=u and branch=p_branch returning * into rec;
 return jsonb_build_object('state',rec.state,'clock',rec.clock,'revision',rec.revision,'updated_at',rec.updated_at);
end $function$
;
CREATE OR REPLACE FUNCTION private.gateblitzz_admin_before_feedback(p_action text, p_data jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare access jsonb;result jsonb;target uuid;r private.student_branches;wanted text:=p_data->>'branch';
begin
 if p_action='student_branch' then
  access:=private.gateblitzz_admin_before_branch('access','{}');
  if access->>'role'<>'owner' then raise exception 'Owner access required to change a student branch' using errcode='42501';end if;
  target:=(p_data->>'user_id')::uuid;
  if wanted is null or wanted not in ('ec','cs','me','ce') or length(trim(coalesce(p_data->>'reason',''))) not between 1 and 500 then raise exception 'Choose a branch and enter a reason';end if;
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
end $function$
;
commit;
