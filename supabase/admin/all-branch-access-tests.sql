-- Staging fixtures only; caller wraps schema and these assertions in a rollback transaction.
select set_config('branch_test.special',(select id::text from auth.users where email='loadtest-0001@example.invalid'),true);
select set_config('branch_test.normal',(select id::text from auth.users where email='loadtest-0002@example.invalid'),true);
insert into private.student_branches(user_id,branch,source) select current_setting('branch_test.special')::uuid,'ec','student' on conflict(user_id) do update set branch='ec';
insert into private.student_branches(user_id,branch,source) select current_setting('branch_test.normal')::uuid,'ec','student' on conflict(user_id) do update set branch='ec';
insert into private.student_branch_exceptions(user_id,reason) values(current_setting('branch_test.special')::uuid,'Synthetic rollback-only exception test');
insert into public.managed_content(kind,title,body,branch,status,access_level) values('lesson','All branch fixture EC','Synthetic lesson','ec','published','free'),('lesson','All branch fixture CE','Synthetic lesson','ce','published','free');
select set_config('request.jwt.claim.sub',current_setting('branch_test.special'),true);
select set_config('request.jwt.claims','{"aal":"aal1"}',true);
set local role authenticated;
do $$declare b text;r jsonb;begin
 if not private.student_all_branches() then raise exception 'Exception missing';end if;
 foreach b in array array['ec','cs','me','ce'] loop
  r:=public.gateblitzz_student_branch(b);
  if r->>'branch'<>b or r->>'can_switch'<>'true' or r->>'locked'<>'false' or jsonb_array_length(r->'allowed_branches')<>4 then raise exception 'Cannot choose %',b;end if;
  perform public.gateblitzz_student('catalog',jsonb_build_object('branch',b));
  perform public.sync_student_progress(b,jsonb_build_array(jsonb_build_object('kind','set','path',jsonb_build_array('allbranch_probe'),'value',b)),gen_random_uuid(),'{}');
 end loop;
 if (select count(*) from public.student_progress where user_id=auth.uid() and state->>'allbranch_probe'=branch)<>4 then raise exception 'Branch saves mixed or missing';end if;
 if exists(select 1 from public.student_progress where user_id<>auth.uid()) then raise exception 'Another student progress exposed';end if;
 if (select count(*) from public.managed_content where title in ('All branch fixture EC','All branch fixture CE'))<>2 then raise exception 'All branch content unavailable';end if;
 begin perform 1 from private.student_branch_exceptions;raise exception 'Private exceptions exposed';exception when insufficient_privilege then null;end;
 begin insert into private.student_branch_exceptions(user_id,reason) values(current_setting('branch_test.normal')::uuid,'Self grant');raise exception 'Student granted exception';exception when insufficient_privilege then null;end;
end $$;
reset role;
do $$begin if (select branch from private.student_branches where user_id=current_setting('branch_test.special')::uuid)<>'ec' then raise exception 'Switching overwrote permanent assignment';end if;end $$;
select set_config('request.jwt.claim.sub',current_setting('branch_test.normal'),true);
select set_config('request.jwt.claims','{"aal":"aal1","user_metadata":{"all_branches":true,"role":"owner"},"app_metadata":{"all_branches":true}}',true);
set local role authenticated;
do $$declare r jsonb;begin
 if private.student_all_branches() then raise exception 'Unlisted student got exception';end if;
 r:=public.gateblitzz_student_branch('cs');if r->>'branch'<>'ec' or r->>'can_switch'<>'false' or r->>'locked'<>'true' then raise exception 'Normal branch lock changed';end if;
 begin perform public.sync_student_progress('ce','[]',gen_random_uuid(),'{}');raise exception 'Normal cross-branch save allowed';exception when insufficient_privilege then null;end;
 if exists(select 1 from public.student_progress where branch<>'ec' or user_id<>auth.uid()) then raise exception 'Normal cross-branch/account read allowed';end if;
 if exists(select 1 from public.managed_content where title='All branch fixture CE') then raise exception 'Normal cross-branch content allowed';end if;
 begin perform public.gateblitzz_student('catalog','{"branch":"ce"}');raise exception 'Normal foreign catalog allowed';exception when insufficient_privilege then null;end;
end $$;
reset role;
update auth.users set email_confirmed_at=null where id=current_setting('branch_test.special')::uuid;
select set_config('request.jwt.claim.sub',current_setting('branch_test.special'),true);
set local role authenticated;
do $$begin if private.student_all_branches() then raise exception 'Unconfirmed account got exception';end if;end $$;
reset role;
update auth.users set email_confirmed_at=now() where id=current_setting('branch_test.special')::uuid;
insert into private.suspended_accounts(user_id,reason) values(current_setting('branch_test.special')::uuid,'Synthetic suspension') on conflict do nothing;
set local role authenticated;
do $$begin
 if private.student_all_branches() then raise exception 'Suspended exception active';end if;
 begin perform public.gateblitzz_student_branch('cs');raise exception 'Suspended branch access';exception when insufficient_privilege then null;end;
 if exists(select 1 from public.student_progress) then raise exception 'Suspended progress exposed';end if;
end $$;
reset role;
set local role anon;
do $$begin begin perform private.student_all_branches();raise exception 'Anonymous access';exception when insufficient_privilege then null;end;end $$;
reset role;
