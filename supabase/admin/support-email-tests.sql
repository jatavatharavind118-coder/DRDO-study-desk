-- Staging only. All tickets, fake credentials, network requests and replies roll back.
begin;
select set_config('email_test.student',(select id::text from auth.users where email='loadtest-1993@example.invalid'),true);
select set_config('email_test.owner',(select id::text from auth.users where email='loadtest-0000@example.invalid'),true);
select set_config('email_test.support',(select id::text from auth.users where email='loadtest-0002@example.invalid'),true);
select set_config('request.jwt.claim.sub',current_setting('email_test.student'),true);
select set_config('request.jwt.claims','{"aal":"aal1"}',true);
set local role authenticated;
do $$declare r jsonb;begin
 r:=public.gateblitzz_student('ticket','{"category":"feedback","title":"Synthetic feedback notification","body":"Private synthetic message that must stay in admin"}');
 perform set_config('email_test.ticket',r->>'id',true);
 begin perform public.gateblitzz_admin('feedback');raise exception 'Student read admin feedback';exception when insufficient_privilege then null;end;
 begin perform public.gateblitzz_admin('support_mail_status');raise exception 'Student read notifications';exception when insufficient_privilege then null;end;
 begin perform private.process_support_emails();raise exception 'Student invoked sender';exception when insufficient_privilege then null;end;
 begin perform 1 from private.support_email_outbox;raise exception 'Outbox exposed';exception when insufficient_privilege then null;end;
 begin perform private.send_support_alert('fake','{}','fake');raise exception 'Private sender exposed';exception when insufficient_privilege then null;end;
end $$;
reset role;
insert into private.admin_records(module,title,status,data) values('deletion_requests','Excluded privacy request','open',jsonb_build_object('user_id',current_setting('email_test.student'),'category','deletion_request','body','Synthetic excluded request'));
do $$begin if exists(select 1 from private.support_email_outbox q join private.admin_records r on r.id=q.ticket_id where r.title='Excluded privacy request') then raise exception 'Out-of-scope request queued';end if;end $$;
do $$begin
 if not exists(select 1 from private.support_email_outbox where ticket_id=current_setting('email_test.ticket')::uuid and status='queued') then raise exception 'New ticket not enqueued';end if;
 if private.process_support_emails()->>'paused'<>'true' then raise exception 'Sender did not stay paused';end if;
end $$;
select set_config('request.jwt.claim.sub',current_setting('email_test.owner'),true);
select set_config('request.jwt.claims','{"aal":"aal2"}',true);
set local role authenticated;
do $$declare r jsonb;begin
 r:=public.gateblitzz_admin('feedback','{"search":"Synthetic feedback notification"}');
 if (r->>'total')::int<>1 or r->'items'->0->>'sender_email'<>'loadtest-1993@example.invalid' then raise exception 'Feedback/sender missing';end if;
 perform public.gateblitzz_admin('feedback_reply',jsonb_build_object('id',current_setting('email_test.ticket'),'version',1,'reply','Synthetic owner reply','status','resolved'));
 begin perform public.gateblitzz_admin('feedback_reply',jsonb_build_object('id',current_setting('email_test.ticket'),'version',1,'reply','Stale','status','open'));raise exception 'Stale feedback reply accepted';exception when sqlstate 'PT409' then null;end;
 r:=public.gateblitzz_admin('support_mail_status');if r->>'email'<>'gateblitzz@gmail.com' then raise exception 'Wrong notification destination';end if;
end $$;
reset role;
select set_config('request.jwt.claim.sub',current_setting('email_test.student'),true);
set local role authenticated;
do $$declare r jsonb;begin
 r:=public.gateblitzz_student('tickets');if not exists(select 1 from jsonb_array_elements(r) x where x->>'id'=current_setting('email_test.ticket') and x->>'reply'='Synthetic owner reply') then raise exception 'Student cannot see owner reply';end if;
end $$;
reset role;
insert into private.admin_members(user_id,role) values(current_setting('email_test.support')::uuid,'support') on conflict(user_id) do update set role='support';
select set_config('request.jwt.claim.sub',current_setting('email_test.support'),true);
set local role authenticated;
do $$begin
 perform public.gateblitzz_admin('feedback');
 begin perform public.gateblitzz_admin('support_mail_toggle','{"enabled":true}');raise exception 'Support enabled sending';exception when insufficient_privilege then null;end;
 begin perform public.gateblitzz_admin('support_mail_status');raise exception 'Support read owner notification status';exception when insufficient_privilege then null;end;
end $$;
reset role;
-- Replace only the transport inside this rollback transaction. No real email is sent.
create or replace function private.send_support_alert(api_key text,payload jsonb,idempotency text) returns jsonb language plpgsql security invoker set search_path='' as $$
begin
 if api_key<>'fake-rollback-only-key' or payload->'to'<>'["gateblitzz@gmail.com"]'::jsonb or payload::text like '%Private synthetic%' or payload::text like '%loadtest-1993%' then raise exception 'Notification leaked message or changed recipient';end if;
 if idempotency<>'gateblitzz-support/'||current_setting('email_test.ticket') then raise exception 'Missing idempotency key';end if;
 return jsonb_build_object('status',coalesce(nullif(current_setting('email_test.response',true),''),'200')::int,'id','synthetic-provider-id');
end $$;
select vault.create_secret('fake-rollback-only-key','gateblitzz_support_resend_key');
update private.support_email_settings set enabled=true where id;
select set_config('email_test.response','429',true);
do $$declare r jsonb;begin
 r:=private.process_support_emails();if (r->>'processed')::int<>1 then raise exception 'Expected one queued request';end if;
 if not exists(select 1 from private.support_email_outbox where ticket_id=current_setting('email_test.ticket')::uuid and status='queued' and attempts=1 and next_attempt_at>now() and last_error='Provider HTTP 429') then raise exception 'Provider failure not queued for retry';end if;
end $$;
update private.support_email_outbox set next_attempt_at=now() where ticket_id=current_setting('email_test.ticket')::uuid;
select set_config('email_test.response','200',true);
do $$declare r jsonb;begin
 r:=private.process_support_emails();if (r->>'accepted')::int<>1 then raise exception 'Expected provider success';end if;
 if not exists(select 1 from private.support_email_outbox where ticket_id=current_setting('email_test.ticket')::uuid and status='accepted' and provider_id='synthetic-provider-id') then raise exception 'Provider success not recorded';end if;
 if (private.process_support_emails()->>'processed')::int<>0 then raise exception 'Duplicate notification submitted';end if;
end $$;
-- Daily allowance must stop a backlog without losing queued tickets.
insert into private.admin_records(module,title,status,data)
 select 'tickets','Synthetic quota notification','open',jsonb_build_object('user_id',current_setting('email_test.student'),'category','support','body','Synthetic quota fixture') from generate_series(1,50);
update private.support_email_outbox set status='accepted',last_attempt_at=now(),accepted_at=now()
 where ticket_id in(select id from private.admin_records where title='Synthetic quota notification');
update private.support_email_outbox set status='queued',next_attempt_at=now() where ticket_id=current_setting('email_test.ticket')::uuid;
do $$begin if (private.process_support_emails()->>'processed')::int<>0 then raise exception 'Daily cap ignored';end if;end $$;
rollback;
select 'PASS feedback permissions/replies/stale versions, student visibility, private outbox/sender credentials, paused sending, notification recipient/privacy, provider reconciliation and deduplication; all rolled back' as result;
