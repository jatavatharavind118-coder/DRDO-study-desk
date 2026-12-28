begin;
select set_config('request.jwt.claim.sub',(select id::text from auth.users where email='loadtest-0000@example.invalid'),true);
set local role authenticated;
do $$declare s jsonb;c jsonb;t jsonb;q jsonb;test jsonb;r jsonb;a jsonb;student uuid;begin
 s:=public.gateblitzz_admin('record_save','{"module":"subjects","title":"Staging signals","branch":"ec","status":"published","data":{"description":"Test subject"}}');
 c:=public.gateblitzz_admin('record_save',jsonb_build_object('module','chapters','title','Staging chapter','branch','ec','status','published','data',jsonb_build_object('parent_id',s->>'id')));
 begin perform public.gateblitzz_admin('record_delete',s);raise exception 'Deleted subject with dependents';exception when others then if sqlerrm='Deleted subject with dependents' then raise;end if;end;
 perform public.gateblitzz_admin('record_save','{"module":"formulas","title":"Staging formula","branch":"ec","status":"published","data":{"formula":"a+b"}}');
 q:=public.gateblitzz_admin('record_save','{"module":"questions","title":"Staging MCQ","branch":"ec","status":"published","data":{"type":"MCQ","body":"Module test unique: 2+2?","choices":["3","4"],"answer":[1],"marks":2,"difficulty":"easy","solution":"2+2=4"}}');
 begin perform public.gateblitzz_admin('record_save','{"module":"questions","title":"Duplicate","branch":"ec","status":"draft","data":{"type":"MCQ","body":"Module test unique: 2+2?","choices":["3","4"],"answer":[1],"marks":2,"difficulty":"easy"}}');raise exception 'Duplicate accepted';exception when sqlstate 'PT409' then null;end;
 perform public.gateblitzz_admin('record_save','{"module":"questions","title":"Staging MSQ","branch":"ec","status":"published","data":{"type":"MSQ","body":"Module test: choose even numbers","choices":["2","3","4"],"answer":[0,2],"marks":2,"difficulty":"medium","solution":"2 and 4 are even."}}');
 perform public.gateblitzz_admin('record_save','{"module":"questions","title":"Staging NAT","branch":"ec","status":"published","data":{"type":"NAT","body":"Module test: 3+3","choices":[],"answer":[],"min":6,"max":6,"marks":1,"difficulty":"easy","solution":"3+3=6"}}');
 select jsonb_agg(v->>'id' order by v->>'title') into a from jsonb_array_elements(public.gateblitzz_admin('records','{"module":"questions","search":"Staging"}')->'items') v where v->>'title' in ('Staging MCQ','Staging MSQ','Staging NAT');
 test:=public.gateblitzz_admin('record_save',jsonb_build_object('module','tests','title','Staging all-type test','branch','ec','status','published','data',jsonb_build_object('duration',10,'negative',0.333333,'question_ids',a,'access','free','leaderboard',true)));
 r:=public.gateblitzz_admin('analytics');r:=public.gateblitzz_admin('payments');r:=public.gateblitzz_admin('subscriptions');r:=public.gateblitzz_admin('security');r:=public.gateblitzz_admin('settings');
 if r->'data'->>'site_name'<>'GateBlitzz' then raise exception 'Settings missing';end if;
end $$;
reset role;
select set_config('request.jwt.claim.sub',(select id::text from auth.users where email='loadtest-0001@example.invalid'),true);
set local role authenticated;
do $$declare r jsonb;a jsonb;q jsonb;answers jsonb:='{}';testid uuid;begin
 r:=public.gateblitzz_student('settings');if r ? 'require_mfa' then raise exception 'Private setting leaked';end if;
 r:=public.gateblitzz_student('catalog','{"branch":"ec"}');select (v->>'id')::uuid into testid from jsonb_array_elements(r) v where v->>'title'='Staging all-type test';
 a:=public.gateblitzz_student('test_start',jsonb_build_object('id',testid));
 for q in select value from jsonb_array_elements(a->'questions') loop
  if q ? 'answer' or q ? 'solution' then raise exception 'Answer leaked before submission';end if;
  answers:=answers||jsonb_build_object(q->>'id',case q->>'type' when 'MCQ' then '[1]'::jsonb when 'MSQ' then '[2,0]'::jsonb else '6'::jsonb end);
 end loop;
 r:=public.gateblitzz_student('test_submit',jsonb_build_object('id',a->>'id','answers',answers));
 if (r->>'score')::numeric<>5 or (r->>'total')::numeric<>5 then raise exception 'Expected 5/5: %',r;end if;
 r:=public.gateblitzz_student('test_submit',jsonb_build_object('id',a->>'id','answers','{}'::jsonb));if (r->>'score')::numeric<>5 then raise exception 'Retry changed grade';end if;
 r:=public.gateblitzz_student('leaderboard',jsonb_build_object('id',testid));if jsonb_array_length(r)<>1 then raise exception 'Leaderboard missing';end if;
 r:=public.gateblitzz_student('ticket','{"category":"question_report","title":"Incorrect answer report","body":"Please check question","question_id":"test"}');
 r:=public.gateblitzz_student('tickets');if jsonb_array_length(r)<1 then raise exception 'Student ticket missing';end if;
 perform public.gateblitzz_student('event','{"kind":"visit","branch":"ec","source":"test"}');
 begin perform 1 from private.exam_attempts;raise exception 'Student read raw answer snapshots';exception when insufficient_privilege then null;end;
end $$;
reset role;
select set_config('request.jwt.claim.sub',(select id::text from auth.users where email='loadtest-0003@example.invalid'),true);
set local role authenticated;
do $$declare r jsonb;a jsonb;q jsonb;answers jsonb:='{}';testid uuid;begin
 r:=public.gateblitzz_student('catalog','{"branch":"ec"}');select (v->>'id')::uuid into testid from jsonb_array_elements(r) v where v->>'title'='Staging all-type test';
 a:=public.gateblitzz_student('test_start',jsonb_build_object('id',testid));
 for q in select value from jsonb_array_elements(a->'questions') loop
  answers:=answers||jsonb_build_object(q->>'id',case q->>'type' when 'NAT' then 'null'::jsonb else '[0]'::jsonb end);
 end loop;
 r:=public.gateblitzz_student('test_submit',jsonb_build_object('id',a->>'id','answers',answers));
 if (r->>'score')::numeric<>-0.666666 then raise exception 'Wrong MCQ / partial MSQ scoring failed: %',r;end if;
end $$;
reset role;
insert into private.admin_members(user_id,role) select id,'editor' from auth.users where email='loadtest-0002@example.invalid';
select set_config('request.jwt.claim.sub',(select id::text from auth.users where email='loadtest-0002@example.invalid'),true);
set local role authenticated;
do $$begin
 perform public.gateblitzz_admin('records','{"module":"subjects"}');
 begin perform public.gateblitzz_admin('grants');raise exception 'Editor read member grants';exception when insufficient_privilege then null;end;
 begin perform private.gateblitzz_admin_legacy('grants');raise exception 'Editor bypassed wrapper';exception when insufficient_privilege then null;end;
 begin perform public.gateblitzz_admin('admin_role','{"email":"loadtest-0002@example.invalid","role":"owner"}');raise exception 'Editor escalated role';exception when insufficient_privilege then null;end;
end $$;
reset role;
select set_config('request.jwt.claim.sub',(select id::text from auth.users where email='loadtest-0000@example.invalid'),true);
set local role authenticated;
do $$declare student uuid;begin
 student:=(public.gateblitzz_admin('students','{"search":"loadtest-0001@example.invalid"}')->'items'->0->>'id')::uuid;
 perform public.gateblitzz_admin('student_status',jsonb_build_object('user_id',student,'suspended',true,'reason','Staging test'));
end $$;
reset role;
select set_config('request.jwt.claim.sub',(select id::text from auth.users where email='loadtest-0001@example.invalid'),true);
set local role authenticated;
do $$begin
 begin perform public.gateblitzz_student('catalog');raise exception 'Suspended user read catalog';exception when insufficient_privilege then null;end;
 begin perform public.sync_student_progress('ec','[]',gen_random_uuid(),'{}');raise exception 'Suspended user saved progress';exception when insufficient_privilege then null;end;
 begin perform private.sync_student_progress_core('ec','[]',gen_random_uuid(),'{}');raise exception 'Suspended user bypassed sync guard';exception when insufficient_privilege then null;end;
 if exists(select 1 from public.student_progress) then raise exception 'Suspended student read progress';end if;
end $$;
reset role;
select set_config('request.jwt.claim.sub',(select id::text from auth.users where email='loadtest-0000@example.invalid'),true);
set local role authenticated;
do $$declare student uuid;begin
 student:=(public.gateblitzz_admin('students','{"search":"loadtest-0001@example.invalid"}')->'items'->0->>'id')::uuid;
 perform public.gateblitzz_admin('student_status',jsonb_build_object('user_id',student,'suspended',false));
end $$;
reset role;
select set_config('request.jwt.claim.sub',(select id::text from auth.users where email='loadtest-0001@example.invalid'),true);
set local role authenticated;
do $$declare r jsonb;begin
 if public.gateblitzz_student('status')->>'active'<>'true' then raise exception 'Reactivated account still blocked';end if;
 r:=public.sync_student_progress('ec','[]',gen_random_uuid(),'{}');if (r->>'revision')::int<1 then raise exception 'Active progress sync failed';end if;
end $$;
reset role;
select 'PASS: course hierarchy, delete guard, MCQ/MSQ/NAT grading, private answers, retry safety, duplicate rejection, tickets, analytics, finance empty states, roles and suspension' as result;
rollback;
