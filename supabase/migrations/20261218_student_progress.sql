create table public.student_progress (
 user_id uuid not null references auth.users(id) on delete cascade,
 branch text not null check (branch in ('ec','me','cs')),
 state jsonb not null default '{}'::jsonb check (jsonb_typeof(state)='object'),
 clock jsonb not null default '{}'::jsonb check (jsonb_typeof(clock)='object'),
 revision bigint not null default 0,
 updated_at timestamptz not null default now(),
 primary key(user_id,branch)
);
alter table public.student_progress enable row level security;
revoke all on public.student_progress from anon,authenticated;
grant select on public.student_progress to authenticated;
create policy student_reads_own_progress on public.student_progress for select to authenticated using ((select auth.uid())=user_id);

-- Only this authenticated RPC may write progress. No caller-supplied user ID is accepted.
create function public.sync_student_progress(p_branch text,p_operations jsonb,p_device uuid,p_clock jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path=public,pg_temp as $$
declare u uuid:=auth.uid(); rec public.student_progress%rowtype; op jsonb; path text[]; prefix text[]; i integer; v jsonb; item jsonb; day text; ms numeric; previous numeric;
begin
 if u is null then raise exception 'Sign in to save progress' using errcode='42501'; end if;
 if p_branch not in ('ec','me','cs') or p_device is null then raise exception 'Invalid branch or device'; end if;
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
end $$;
revoke all on function public.sync_student_progress(text,jsonb,uuid,jsonb) from public,anon;
grant execute on function public.sync_student_progress(text,jsonb,uuid,jsonb) to authenticated;
