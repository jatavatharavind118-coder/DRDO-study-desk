-- The exposed entry point runs as the caller. The narrowly scoped writer is private.
create schema if not exists private;
revoke all on schema private from public,anon;
grant usage on schema private to authenticated;
alter function public.sync_student_progress(text,jsonb,uuid,jsonb) set schema private;
create function public.sync_student_progress(p_branch text,p_operations jsonb,p_device uuid,p_clock jsonb default '{}'::jsonb)
returns jsonb language sql security invoker set search_path='' as $$
 select private.sync_student_progress(p_branch,p_operations,p_device,p_clock);
$$;
revoke all on function public.sync_student_progress(text,jsonb,uuid,jsonb) from public,anon;
grant execute on function public.sync_student_progress(text,jsonb,uuid,jsonb) to authenticated;
