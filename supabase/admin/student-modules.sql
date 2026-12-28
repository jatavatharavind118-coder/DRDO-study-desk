create or replace function private.has_gateblitzz_member_access() returns boolean language sql stable security definer set search_path='' as $$select private.gateblitzz_active() and (exists(select 1 from private.member_grants where user_id=auth.uid() and active and (expires_at is null or expires_at>now())) or exists(select 1 from private.subscriptions where user_id=auth.uid() and status='active' and (expires_at is null or expires_at>now())));$$;
create function private.gateblitzz_student(p_action text,p_data jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare actor uuid:=auth.uid(); target uuid; r private.admin_records; attempt private.exam_attempts; q jsonb; a jsonb; correct boolean; earned numeric:=0; total_marks numeric:=0; marks numeric; grade_details jsonb:='[]'; qs jsonb; result jsonb; seconds int; idx int:=0;
begin
 if not private.gateblitzz_active() then raise exception 'Sign in with an active account to continue' using errcode='42501';end if;
 if p_action='settings' then return (select data-'require_mfa' from private.site_settings);
 elsif p_action='status' then return '{"active":true}';
 elsif p_action='catalog' then
  return (select coalesce(jsonb_agg(x),'[]') from(select id,module,title,branch,data,updated_at from private.admin_records where status='published' and module in ('branches','subjects','chapters','topics','materials','formulas','tests','banners','plans') and (coalesce(p_data->>'branch','')='' or branch in ('all',p_data->>'branch')) and (module<>'materials' or data->>'access'='free' or private.has_gateblitzz_member_access()) order by module,title limit 500)x);
 elsif p_action='ticket' then
  if length(trim(coalesce(p_data->>'body',''))) not between 1 and 5000 or length(trim(coalesce(p_data->>'title',''))) not between 1 and 200 or coalesce(p_data->>'category','') not in ('complaint','feedback','question_report','feature_request','support','deletion_request') then raise exception 'Enter a category, title and message';end if;
  if (select count(*) from private.admin_records where module in ('tickets','deletion_requests') and data->>'user_id'=actor::text and created_at>now()-interval '1 hour')>=10 then raise exception 'Please wait before sending more requests';end if;
  insert into private.admin_records(module,title,branch,status,data) values(case when p_data->>'category'='deletion_request' then 'deletion_requests' else 'tickets' end,p_data->>'title','all','open',jsonb_build_object('user_id',actor,'category',p_data->>'category','body',p_data->>'body','question_id',p_data->>'question_id','reply','')) returning id into target;return jsonb_build_object('id',target);
 elsif p_action='tickets' then
  return(select coalesce(jsonb_agg(x),'[]') from(select id,title,status,data->>'category' as category,data->>'body' as body,data->>'reply' as reply,created_at from private.admin_records where module in ('tickets','deletion_requests') and data->>'user_id'=actor::text order by created_at desc limit 50)x);
 elsif p_action='event' then
  if p_data->>'kind' not in ('visit','study','test') or coalesce(p_data->>'branch','') !~ '^[a-z][a-z0-9_-]{1,19}$' then raise exception 'Invalid event';end if;
  seconds:=greatest(0,least(120,coalesce((p_data->>'seconds')::int,0)));
  if exists(select 1 from private.study_events where user_id=actor and kind=p_data->>'kind' and created_at>now()-interval '45 seconds') then return '{"recorded":false}';end if;
  insert into private.study_events(user_id,branch,subject,kind,seconds,source) values(actor,p_data->>'branch',left(coalesce(p_data->>'subject',''),100),p_data->>'kind',seconds,left(coalesce(p_data->>'source','direct'),100));return '{"recorded":true}';
 elsif p_action='test_start' then
  select * into r from private.admin_records where id=(p_data->>'id')::uuid and module='tests' and status='published';
  if r.id is null or nullif(r.data->>'starts_at','')::timestamptz>now() or nullif(r.data->>'ends_at','')::timestamptz<=now() then raise exception 'This test is not currently available';end if;
  if r.data->>'access'='member' and not private.has_gateblitzz_member_access() then raise exception 'Member access required' using errcode='42501';end if;
  select coalesce(jsonb_agg(to_jsonb(t) order by q.ord),'[]') into qs from jsonb_array_elements_text(r.data->'question_ids') with ordinality q(id,ord) join private.admin_records t on t.id=q.id::uuid and t.module='questions' and t.status='published';
  if jsonb_array_length(qs)<>jsonb_array_length(r.data->'question_ids') then raise exception 'A question is unavailable. Ask the teaching team to review this test.';end if;
  insert into private.exam_attempts(test_id,user_id,snapshot,deadline) values(r.id,actor,jsonb_build_object('test',r,'questions',qs),least(now()+make_interval(mins=>(r.data->>'duration')::int),coalesce(nullif(r.data->>'ends_at','')::timestamptz,'infinity'))) on conflict(test_id,user_id) do nothing;
  select * into attempt from private.exam_attempts where test_id=r.id and user_id=actor;
  return jsonb_build_object('id',attempt.id,'title',attempt.snapshot->'test'->>'title','deadline',attempt.deadline,'server_now',now(),'submitted_at',attempt.submitted_at,'score',attempt.score,'total',attempt.total,'questions',(select jsonb_agg(jsonb_build_object('id',question.value->>'id','title',question.value->>'title','type',question.value->'data'->>'type','body',question.value->'data'->>'body','choices',question.value->'data'->'choices','marks',question.value->'data'->'marks')) from jsonb_array_elements(attempt.snapshot->'questions') as question(value)));
 elsif p_action='test_submit' then
  select * into attempt from private.exam_attempts where id=(p_data->>'id')::uuid and user_id=actor for update;
  if attempt.id is null then raise exception 'Attempt not found';end if;
  if attempt.submitted_at is not null then return jsonb_build_object('score',attempt.score,'total',attempt.total,'breakdown',attempt.breakdown);end if;
  if jsonb_typeof(p_data->'answers') is distinct from 'object' or octet_length((p_data->'answers')::text)>50000 then raise exception 'Invalid answers';end if;
  for q in select value from jsonb_array_elements(attempt.snapshot->'questions') loop
   a:=p_data->'answers'->(q->>'id');marks:=(q->'data'->>'marks')::numeric;total_marks:=total_marks+marks;correct:=false;
   if now()<=attempt.deadline+interval '5 seconds' and a is not null and a<>'null'::jsonb then
    if q->'data'->>'type'='NAT' then
     begin correct:=(a#>>'{}')::numeric between (q->'data'->>'min')::numeric and (q->'data'->>'max')::numeric;exception when invalid_text_representation or numeric_value_out_of_range then correct:=false;end;
    elsif jsonb_typeof(a)='array' then correct:=(select jsonb_agg(v order by v) from(select distinct value v from jsonb_array_elements(a))x)=(select jsonb_agg(v order by v) from(select distinct value v from jsonb_array_elements(q->'data'->'answer'))x);end if;
   end if;
   if correct then earned:=earned+marks;elsif a is not null and a<>'null'::jsonb and a<>'[]'::jsonb and q->'data'->>'type'='MCQ' and now()<=attempt.deadline+interval '5 seconds' then earned:=earned-marks*(attempt.snapshot->'test'->'data'->>'negative')::numeric;end if;
   grade_details:=grade_details||jsonb_build_array(jsonb_build_object('id',q->>'id','title',q->>'title','correct',correct,'solution',q->'data'->>'solution','answer',q->'data'->'answer','min',q->'data'->'min','max',q->'data'->'max'));
  end loop;
  update private.exam_attempts set submitted_at=now(),answers=p_data->'answers',score=earned,total=total_marks,breakdown=grade_details where id=attempt.id;
  return jsonb_build_object('score',earned,'total',total_marks,'breakdown',grade_details,'timed_out',now()>attempt.deadline+interval '5 seconds');
 elsif p_action='leaderboard' then
  if not exists(select 1 from private.admin_records where id=(p_data->>'id')::uuid and module='tests' and status='published' and coalesce((data->>'leaderboard')::boolean,false)) then raise exception 'Leaderboard is not enabled';end if;
  return(select coalesce(jsonb_agg(x),'[]') from(select rank() over(order by score desc) as rank,'Student '||left(user_id::text,6) as student,score,total from private.exam_attempts where test_id=(p_data->>'id')::uuid and submitted_at is not null order by score desc limit 100)x);
 elsif p_action='history' then
  return(select coalesce(jsonb_agg(x),'[]') from(select a.id,r.title,a.score,a.total,a.submitted_at from private.exam_attempts a join private.admin_records r on r.id=a.test_id where user_id=actor and submitted_at is not null order by submitted_at desc limit 50)x);
 end if;
 raise exception 'Unknown student action';
end $$;
revoke all on function private.gateblitzz_student(text,jsonb) from public,anon;grant execute on function private.gateblitzz_student(text,jsonb) to authenticated;
create function public.gateblitzz_student(p_action text,p_data jsonb default '{}') returns jsonb language sql security invoker set search_path='' as $$select private.gateblitzz_student(p_action,p_data);$$;
revoke all on function public.gateblitzz_student(text,jsonb) from public,anon;grant execute on function public.gateblitzz_student(text,jsonb) to authenticated;
