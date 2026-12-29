-- Owner-only support alerts. No historical messages are emailed on installation.
-- The API key is installed separately in Vault; no secret belongs in this file.
create extension if not exists http with schema extensions;
create extension if not exists pg_cron with schema pg_catalog;
create table private.support_email_settings(id boolean primary key default true check(id),enabled boolean not null default false);
insert into private.support_email_settings default values;
create table private.support_email_outbox(
 ticket_id uuid primary key references private.admin_records(id) on delete cascade,
 category text not null,created_at timestamptz not null default now(),
 status text not null default 'queued' check(status in ('queued','accepted','failed')),
 attempts int not null default 0,provider_id text,
 next_attempt_at timestamptz not null default now(),first_attempt_at timestamptz,last_attempt_at timestamptz,accepted_at timestamptz,last_error text not null default ''
);
create index support_email_pending on private.support_email_outbox(status,next_attempt_at);
alter table private.support_email_settings enable row level security;
alter table private.support_email_outbox enable row level security;
revoke all on private.support_email_settings,private.support_email_outbox from public,anon,authenticated;

create function private.enqueue_support_email() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if new.module='tickets' and new.status='open'
  and new.data->>'category' in ('feedback','support')
  and exists(select 1 from auth.users where id::text=new.data->>'user_id') then
  insert into private.support_email_outbox(ticket_id,category) values(new.id,new.data->>'category') on conflict do nothing;
 end if;
 return new;
end $$;
revoke all on function private.enqueue_support_email() from public,anon,authenticated;
create trigger enqueue_support_email after insert on private.admin_records for each row execute function private.enqueue_support_email();

-- Runs only from the private scheduled worker. Never stores HTTP credentials.
create function private.send_support_alert(api_key text,payload jsonb,idempotency text) returns jsonb language plpgsql security invoker set search_path='' as $$
declare response extensions.http_response;body jsonb;
begin
 select * into response from extensions.http(('POST','https://api.resend.com/emails',
  array[extensions.http_header('Authorization','Bearer '||api_key),extensions.http_header('Idempotency-Key',idempotency)],'application/json',payload::text)::extensions.http_request);
 begin body:=response.content::jsonb;exception when others then body:='{}';end;
 return jsonb_build_object('status',response.status,'id',body->>'id');
exception when others then return jsonb_build_object('status',0);
end $$;
revoke all on function private.send_support_alert(text,jsonb,text) from public,anon,authenticated;
create function private.process_support_emails() returns jsonb language plpgsql security definer set search_path='' as $$
declare job private.support_email_outbox;response jsonb;api_key text;payload jsonb;code int;sent int:=0;handled int:=0;
 day_start timestamptz:=date_trunc('day',now() at time zone 'UTC') at time zone 'UTC';
 month_start timestamptz:=date_trunc('month',now() at time zone 'UTC') at time zone 'UTC';
begin
 if not pg_try_advisory_xact_lock(716493221) then return jsonb_build_object('busy',true);end if;
 if not (select enabled from private.support_email_settings where id) then return jsonb_build_object('paused',true);end if;
 select decrypted_secret into api_key from vault.decrypted_secrets where name='gateblitzz_support_resend_key';
 if api_key is null then return jsonb_build_object('configured',false);end if;
 -- Reserve less than the provider's Free quota, leaving room for auth emails.
 for job in select * from private.support_email_outbox where status='queued' and next_attempt_at<=now() order by created_at limit 5 for update skip locked loop
  if job.first_attempt_at<now()-interval '23 hours' then
   update private.support_email_outbox set status='failed',last_error='Retry window expired; review required before resending' where ticket_id=job.ticket_id;continue;
  end if;
  if (select count(*) from private.support_email_outbox where last_attempt_at>=day_start)>=50
   or (select count(*) from private.support_email_outbox where last_attempt_at>=month_start)>=1500 then exit;end if;
  -- Immutable reference-only payload lets retries reuse the provider idempotency key.
  payload:=jsonb_build_object('from','GateBlitzz Support <support@auth.gateblitzz.com>','to',jsonb_build_array('gateblitzz@gmail.com'),
   'subject','GateBlitzz: new '||replace(job.category,'_',' ')||' request',
   'text','A new '||replace(job.category,'_',' ')||' request was received on GateBlitzz.'||E'\n\nReference: '||job.ticket_id||E'\nReceived: '||to_char(job.created_at at time zone 'UTC','YYYY-MM-DD HH24:MI:SS')||E' UTC\n\nRead and reply securely in your admin page:\nhttps://www.gateblitzz.com/admin#support\n\nStudent messages remain saved in the admin support system. Reply there so the student can see your response. This is an automated owner notification.');
  update private.support_email_outbox set attempts=attempts+1,first_attempt_at=coalesce(first_attempt_at,now()),last_attempt_at=now() where ticket_id=job.ticket_id;
  response:=private.send_support_alert(api_key,payload,'gateblitzz-support/'||job.ticket_id);code:=coalesce((response->>'status')::int,0);
  if code between 200 and 299 and response->>'id' is not null then
   update private.support_email_outbox set status='accepted',provider_id=response->>'id',accepted_at=now(),last_error='' where ticket_id=job.ticket_id;sent:=sent+1;
  else
   update private.support_email_outbox set status=case when attempts>=8 or code in (400,401,403,422) then 'failed' else 'queued' end,
    next_attempt_at=now()+make_interval(mins=>least(60,power(2,least(attempts,6))::int)),
    last_error=case when code=0 then 'Delivery connection failed; retry scheduled' else 'Provider HTTP '||code end where ticket_id=job.ticket_id;
  end if;
  handled:=handled+1;
 end loop;
 return jsonb_build_object('accepted',sent,'processed',handled);
end $$;
revoke all on function private.process_support_emails() from public,anon,authenticated;
-- Runs independently of student submissions; at most five short requests per run.
select cron.schedule('gateblitzz-support-alerts','* * * * *','select private.process_support_emails();');
