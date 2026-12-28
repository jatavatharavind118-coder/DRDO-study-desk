-- Apply after schema.sql. Staging first. No real payment or email provider is enabled.
alter table private.admin_members add column role text not null default 'owner' check(role in ('owner','editor','support','finance','analyst'));
create table private.suspended_accounts(user_id uuid primary key references auth.users on delete cascade,reason text not null check(length(reason)<=500),created_at timestamptz not null default now());
create table private.admin_records(
 id uuid primary key default gen_random_uuid(), module text not null check(module in ('branches','subjects','chapters','topics','materials','formulas','questions','tests','plans','coupons','banners','tickets','notifications','deletion_requests')),
 title text not null check(length(trim(title)) between 1 and 200),branch text not null default 'all' check(branch ~ '^[a-z][a-z0-9_-]{1,19}$'),
 status text not null default 'draft' check(status in ('draft','published','closed','open','resolved','scheduled','archived','deleted')),
 data jsonb not null default '{}' check(jsonb_typeof(data)='object' and octet_length(data::text)<=100000),
 version int not null default 1,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create index admin_records_module on private.admin_records(module,updated_at desc);
create table private.site_settings(id boolean primary key default true check(id),data jsonb not null default '{}',version int not null default 1,updated_at timestamptz not null default now());
insert into private.site_settings(data) values('{"site_name":"GateBlitzz","seo_title":"GATEBlitzz · GATE preparation","seo_description":"Prepare for GATE with lessons, practice questions and revision.","maintenance":false,"privacy":"","terms":"","support_email":"","require_mfa":false}');
create table private.payment_transactions(id text primary key,user_id uuid references auth.users on delete set null,amount_paise bigint not null check(amount_paise>=0),currency text not null default 'INR',status text not null check(status in ('created','authorized','captured','failed','refunded')),provider text not null default 'razorpay',created_at timestamptz not null default now());
create index payment_user on private.payment_transactions(user_id);
create table private.subscriptions(id text primary key,user_id uuid not null references auth.users on delete cascade,plan_id uuid references private.admin_records,status text not null check(status in ('active','cancelled','expired','pending')),expires_at timestamptz,created_at timestamptz not null default now());
create index subscriptions_user on private.subscriptions(user_id);create index subscriptions_plan on private.subscriptions(plan_id);
create table private.refund_requests(id uuid primary key default gen_random_uuid(),payment_id text not null references private.payment_transactions,amount_paise bigint not null check(amount_paise>0),reason text not null check(length(reason) between 1 and 500),status text not null default 'requested' check(status in ('requested','processing','succeeded','failed')),created_by uuid not null references auth.users,created_at timestamptz not null default now());
create index refund_payment on private.refund_requests(payment_id);create index refund_creator on private.refund_requests(created_by);
create table private.study_events(id bigint generated always as identity primary key,user_id uuid not null references auth.users on delete cascade,branch text not null,subject text not null default '' check(length(subject)<=100),kind text not null check(kind in ('visit','study','test')),seconds int not null default 0 check(seconds between 0 and 120),source text not null default '' check(length(source)<=100),created_at timestamptz not null default now());
create index study_events_date on private.study_events(created_at,user_id);create index study_events_user on private.study_events(user_id,created_at);
create table private.exam_attempts(id uuid primary key default gen_random_uuid(),test_id uuid not null references private.admin_records,user_id uuid not null references auth.users on delete cascade,snapshot jsonb not null,started_at timestamptz not null default now(),deadline timestamptz not null,submitted_at timestamptz,answers jsonb,score numeric,total numeric,breakdown jsonb,unique(test_id,user_id));
create index attempts_user on private.exam_attempts(user_id,started_at);
create table private.integration_status(name text primary key,state text not null default 'not_connected',last_event_at timestamptz,detail text not null default '');
insert into private.integration_status(name,detail) values('razorpay','No payment provider connected. No payments, refunds or invoices have been processed.'),('email','No email provider connected. Messages can be drafted and scheduled; delivery is unavailable.'),('traffic','No external visitor analytics provider connected. Authenticated study events are recorded separately.'),('backups','Provider-managed backups must be verified in the Supabase dashboard; no backup is claimed by this console.');
-- Deny direct access to every private table. Admin RPC is the only write path.
do $$declare t text;begin foreach t in array array['suspended_accounts','admin_records','site_settings','payment_transactions','subscriptions','refund_requests','study_events','exam_attempts','integration_status'] loop execute format('alter table private.%I enable row level security',t);execute format('revoke all on private.%I from public,anon,authenticated',t);end loop;end $$;
create function private.gateblitzz_active() returns boolean language sql stable security definer set search_path='' as $$select auth.uid() is not null and not exists(select 1 from private.suspended_accounts where user_id=auth.uid()) and exists(select 1 from auth.users where id=auth.uid() and deleted_at is null and (banned_until is null or banned_until<now()));$$;
revoke all on function private.gateblitzz_active() from public,anon;grant execute on function private.gateblitzz_active() to authenticated;
create policy active_progress on public.student_progress as restrictive for select to authenticated using((select private.gateblitzz_active()));
create policy active_announcements on public.site_announcements as restrictive for select to authenticated using((select private.gateblitzz_active()));
create policy active_content on public.managed_content as restrictive for select to authenticated using((select private.gateblitzz_active()));
-- Preserve the tested merge implementation, but put an active-account guard on both RPC entry points.
alter function private.sync_student_progress(text,jsonb,uuid,jsonb) rename to sync_student_progress_core;
revoke all on function private.sync_student_progress_core(text,jsonb,uuid,jsonb) from public,anon,authenticated;
create function private.sync_student_progress(p_branch text,p_operations jsonb,p_device uuid,p_clock jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$begin if not private.gateblitzz_active() then raise exception 'This account is suspended. Contact support.' using errcode='42501';end if;return private.sync_student_progress_core(p_branch,p_operations,p_device,p_clock);end $$;
revoke all on function private.sync_student_progress(text,jsonb,uuid,jsonb) from public,anon;grant execute on function private.sync_student_progress(text,jsonb,uuid,jsonb) to authenticated;
alter function private.gateblitzz_admin(text,jsonb) rename to gateblitzz_admin_legacy;
revoke all on function private.gateblitzz_admin_legacy(text,jsonb) from public,anon,authenticated;
create function private.gateblitzz_admin(p_action text,p_data jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare actor uuid:=auth.uid(); admin_role text; module_name text:=p_data->>'module'; rec private.admin_records; target uuid; result jsonb; rows jsonb; d jsonb:=coalesce(p_data->'data','{}'); n int; page_no int:=greatest(0,least(10000,coalesce((p_data->>'page')::int,0))); search text:=left(coalesce(p_data->>'search',''),100); permissions text[]; old private.admin_records;
begin
 select m.role into admin_role from private.admin_members m join auth.users u on u.id=m.user_id where m.user_id=actor and u.email_confirmed_at is not null and u.deleted_at is null and (u.banned_until is null or u.banned_until<now()) and not exists(select 1 from private.suspended_accounts where user_id=actor);
 if admin_role is null then raise exception 'Administrator access required' using errcode='42501';end if;
 if (exists(select 1 from auth.mfa_factors where user_id=actor and status='verified') or (select (data->>'require_mfa')::boolean from private.site_settings)) and coalesce(auth.jwt()->>'aal','aal1')<>'aal2' then raise exception 'Verify your authenticator code to continue' using errcode='PT428';end if;
 permissions:=case admin_role when 'owner' then array['overview','students','announcements','content','grants','audit','courses','questions','tests','payments','subscriptions','analytics','notifications','support','security','settings'] when 'editor' then array['overview','announcements','content','courses','questions','tests'] when 'support' then array['overview','students','support'] when 'finance' then array['overview','payments','subscriptions'] else array['overview','analytics'] end;
 if p_action='access' then return jsonb_build_object('admin',true,'role',admin_role,'sections',permissions);end if;
 if p_action in ('records','record_save','record_delete','bulk_questions') then
  if module_name not in ('branches','subjects','chapters','topics','materials','formulas','questions','tests','plans','coupons','banners','tickets','notifications','deletion_requests') or module_name is null then raise exception 'Unknown module';end if;
  if not (case when module_name in ('subjects','chapters','topics','materials','formulas','branches') then 'courses' when module_name in ('plans','coupons') then 'subscriptions' when module_name='banners' then 'settings' when module_name in ('tickets','deletion_requests') then 'support' else module_name end =any(permissions)) then raise exception 'Your role cannot manage this module' using errcode='42501';end if;
  if p_action='records' then
   select jsonb_build_object('total',count(*),'items',coalesce((select jsonb_agg(x) from(select * from private.admin_records where module=module_name and status<>'deleted' and (search='' or position(lower(search) in lower(title||' '||data::text))>0) order by updated_at desc,id limit 50 offset page_no*50)x),'[]')) into result from private.admin_records where module=module_name and status<>'deleted' and (search='' or position(lower(search) in lower(title||' '||data::text))>0);return result;
  elsif p_action='bulk_questions' then
   if jsonb_typeof(p_data->'rows')<>'array' or jsonb_array_length(p_data->'rows') not between 1 and 200 then raise exception 'Import 1–200 questions at a time';end if;
   n:=0;for d in select value from jsonb_array_elements(p_data->'rows') loop perform private.gateblitzz_admin('record_save',d||jsonb_build_object('module','questions','version',0));n:=n+1;end loop;return jsonb_build_object('imported',n);
  elsif p_action='record_delete' then
   target:=(p_data->>'id')::uuid;
   if exists(select 1 from private.admin_records where status<>'deleted' and (data->>'parent_id'=target::text or data->>'subject_id'=target::text or data->>'topic_id'=target::text or data->'question_ids' ? target::text)) then raise exception 'Remove or reassign dependent records before deleting';end if;
   update private.admin_records set status='deleted',version=version+1,updated_at=now() where id=target and module=module_name and version=(p_data->>'version')::int returning * into rec;
   if rec.id is null then raise exception 'Record changed. Refresh before deleting.' using errcode='PT409';end if;
  else
   if jsonb_typeof(d)<>'object' or octet_length(d::text)>100000 then raise exception 'Invalid record data';end if;
   target:=coalesce(nullif(p_data->>'id','')::uuid,gen_random_uuid());
   if module_name='branches' and coalesce(d->>'code','') !~ '^[a-z][a-z0-9_-]{1,19}$' then raise exception 'Use a lowercase branch code';end if;
   if module_name in ('chapters','topics') and not exists(select 1 from private.admin_records where id=nullif(d->>'parent_id','')::uuid and module=case module_name when 'chapters' then 'subjects' else 'chapters' end and status<>'deleted' and branch=p_data->>'branch') then raise exception 'Choose a parent in the same branch';end if;
   if module_name='materials' and (coalesce(d->>'path','') !~ '^[a-zA-Z0-9/_ .-]+$' or left(d->>'path',1)='/' or position('..' in (d->>'path'))>0 or coalesce(d->>'access','') not in ('free','member')) then raise exception 'Upload a valid material and choose its access level';end if;
   if module_name='questions' then
    if coalesce(d->>'type','') not in ('MCQ','MSQ','NAT') or coalesce(d->>'difficulty','') not in ('easy','medium','hard') or length(trim(coalesce(d->>'body',''))) not between 1 and 20000 then raise exception 'Choose question type, difficulty and question text';end if;
    if exists(select 1 from private.admin_records where module='questions' and status<>'deleted' and id<>target and lower(regexp_replace(trim(data->>'body'),'\s+',' ','g'))=lower(regexp_replace(trim(d->>'body'),'\s+',' ','g'))) then raise exception 'Duplicate question text found. Edit the existing question instead.' using errcode='PT409';end if;
    if d->>'type' in ('MCQ','MSQ') then
     if jsonb_typeof(d->'choices') is distinct from 'array' or jsonb_array_length(d->'choices') not between 2 and 6 or jsonb_typeof(d->'answer') is distinct from 'array' or jsonb_array_length(d->'answer')<1 then raise exception 'Supply 2–6 choices and correct choice indices';end if;
     if d->>'type'='MCQ' and jsonb_array_length(d->'answer')<>1 then raise exception 'MCQ needs exactly one correct answer';end if;
     if exists(select 1 from jsonb_array_elements(d->'choices') v where jsonb_typeof(v)<>'string' or length(v#>>'{}') not between 1 and 2000) or exists(select 1 from jsonb_array_elements_text(d->'answer') v where v !~ '^[0-5]$' or v::int>=jsonb_array_length(d->'choices')) then raise exception 'Invalid choice or correct answer';end if;
    else if (d->>'min')::numeric>(d->>'max')::numeric or nullif(d->>'min','') is null or nullif(d->>'max','') is null then raise exception 'NAT needs a numeric answer range';end if;end if;
    if (d->>'marks')::numeric not between 0.01 and 100 or nullif(d->>'marks','') is null then raise exception 'Marks must be between 0.01 and 100';end if;
   elsif module_name='tests' then
    if nullif(d->>'duration','') is null or (d->>'duration')::int not between 1 and 300 or (nullif(d->>'negative','') is null or (d->>'negative')::numeric not between 0 and 1) or jsonb_typeof(d->'question_ids') is distinct from 'array' or jsonb_array_length(d->'question_ids') not between 1 and 200 then raise exception 'Test needs 1–200 questions, a 1–300 minute duration and a negative-marking fraction from 0 to 1';end if;
    if (select count(distinct value) from jsonb_array_elements_text(d->'question_ids'))<>jsonb_array_length(d->'question_ids') then raise exception 'Select each test question once';end if;
    if exists(select 1 from jsonb_array_elements_text(d->'question_ids') q where not exists(select 1 from private.admin_records where id=q::uuid and module='questions' and status='published' and branch=p_data->>'branch')) then raise exception 'Every test question must be published in the same branch';end if;
    if nullif(d->>'ends_at','')::timestamptz<=nullif(d->>'starts_at','')::timestamptz then raise exception 'End time must be after start time';end if;
   elsif module_name in ('plans','coupons') then
    if module_name='plans' and ((d->>'price_paise')::numeric<0 or nullif(d->>'price_paise','') is null) then raise exception 'Enter the plan price in paise';end if;
    if module_name='coupons' and (nullif(d->>'percent','') is null or (d->>'percent')::numeric not between 1 and 100 or coalesce(d->>'code','') !~ '^[A-Z0-9_-]{3,30}$') then raise exception 'Coupon needs a code and a 1–100 percent discount';end if;
   end if;
   if coalesce((p_data->>'version')::int,0)=0 then
    insert into private.admin_records(id,module,title,branch,status,data) values(target,module_name,trim(p_data->>'title'),coalesce(p_data->>'branch','all'),coalesce(p_data->>'status','draft'),d) returning * into rec;
   else
    update private.admin_records set title=trim(p_data->>'title'),branch=coalesce(p_data->>'branch','all'),status=p_data->>'status',data=d,version=version+1,updated_at=now() where id=target and module=module_name and version=(p_data->>'version')::int returning * into rec;
    if rec.id is null then raise exception 'Record changed. Refresh before saving.' using errcode='PT409';end if;
   end if;
  end if;
  insert into private.admin_audit(actor,action,target) values(actor,p_action||':'||module_name,rec.id::text);return to_jsonb(rec);
 elsif p_action='student_status' then
  if admin_role<>'owner' then raise exception 'Owner access required' using errcode='42501';end if;
  target:=(p_data->>'user_id')::uuid;if target=actor or exists(select 1 from private.admin_members where user_id=target) then raise exception 'Admin accounts cannot be suspended here';end if;
  if (p_data->>'suspended')::boolean then insert into private.suspended_accounts(user_id,reason) values(target,left(coalesce(p_data->>'reason',''),500)) on conflict(user_id) do update set reason=excluded.reason,created_at=now();else delete from private.suspended_accounts where user_id=target;end if;
  insert into private.admin_audit(actor,action,target) values(actor,p_action,target::text);return '{"saved":true}';
 elsif p_action='overview' then
  result:=private.gateblitzz_admin_legacy(p_action,p_data);
  return result||jsonb_build_object('published_content',(select count(*) from public.managed_content where status='published')+(select count(*) from private.admin_records where status='published' and module in ('questions','materials','formulas','topics')),'premium',(select count(distinct user_id) from private.subscriptions where status='active' and (expires_at is null or expires_at>now())),'active_24h',(select count(distinct user_id) from private.study_events where created_at>now()-interval '24 hours'),'monthly_paise',case when admin_role in ('owner','finance') then(select coalesce(sum(amount_paise),0) from private.payment_transactions where status='captured' and created_at>=date_trunc('month',now()))else null end,'growth',(select coalesce(jsonb_agg(x),'[]') from(select created_at::date as day,count(*) as students from auth.users where created_at>now()-interval '30 days' group by created_at::date order by day)x),'recent_activity',(select coalesce(jsonb_agg(x),'[]') from(select action,created_at from private.admin_audit order by id desc limit 5)x));
 elsif p_action='students' then
  if not 'students'=any(permissions) then raise exception 'Student access required' using errcode='42501';end if;
  result:=private.gateblitzz_admin_legacy(p_action,p_data);
  return jsonb_set(result,'{items}',coalesce((select jsonb_agg(v||jsonb_build_object('suspended',exists(select 1 from private.suspended_accounts where user_id=(v->>'id')::uuid),'premium',exists(select 1 from private.subscriptions where user_id=(v->>'id')::uuid and status='active' and (expires_at is null or expires_at>now())),'branches',(select coalesce(jsonb_agg(branch),'[]') from public.student_progress where user_id=(v->>'id')::uuid))) from jsonb_array_elements(result->'items') v),'[]'));
 elsif p_action='student' then
  if not 'students'=any(permissions) then raise exception 'Student access required' using errcode='42501';end if;
  result:=private.gateblitzz_admin_legacy(p_action,p_data);target:=(p_data->>'user_id')::uuid;
  result:=jsonb_set(result,'{progress}',coalesce((select jsonb_agg(jsonb_build_object('branch',p.branch,'revision',p.revision,'updated_at',p.updated_at,'attempts_count',(select count(*) from jsonb_each(case when jsonb_typeof(p.state->'attempts')='object' then p.state->'attempts' else '{}' end) days cross join lateral jsonb_each(case when jsonb_typeof(days.value)='object' then days.value else '{}' end) answers where jsonb_typeof(answers.value)='boolean'),'correct_count',(select count(*) from jsonb_each(case when jsonb_typeof(p.state->'attempts')='object' then p.state->'attempts' else '{}' end) days cross join lateral jsonb_each(case when jsonb_typeof(days.value)='object' then days.value else '{}' end) answers where answers.value='true'::jsonb))) from public.student_progress p where p.user_id=target),'[]'));
  return result||jsonb_build_object('suspended',exists(select 1 from private.suspended_accounts where user_id=target),'complimentary',exists(select 1 from private.member_grants where user_id=target and active and (expires_at is null or expires_at>now())),'premium',exists(select 1 from private.subscriptions where user_id=target and status='active' and (expires_at is null or expires_at>now())),'tests',(select coalesce(jsonb_agg(x),'[]') from(select id,score,total,submitted_at from private.exam_attempts where user_id=target and submitted_at is not null order by submitted_at desc limit 20)x));
 elsif p_action in ('settings','settings_save') then
  if not 'settings'=any(permissions) then raise exception 'Settings access required' using errcode='42501';end if;
  if p_action='settings_save' then
   if jsonb_typeof(d)<>'object' or octet_length(d::text)>30000 then raise exception 'Invalid settings';end if;
   if (d->>'require_mfa')::boolean and coalesce(auth.jwt()->>'aal','aal1')<>'aal2' then raise exception 'Enroll and verify your authenticator before requiring MFA';end if;
   update private.site_settings set data=d,version=version+1,updated_at=now() where version=(p_data->>'version')::int;if not found then raise exception 'Settings changed. Refresh first.' using errcode='PT409';end if;
   insert into private.admin_audit(actor,action) values(actor,p_action);
  end if;return(select to_jsonb(s) from private.site_settings s);
 elsif p_action='security' then
  if not 'security'=any(permissions) then raise exception 'Security access required' using errcode='42501';end if;
  return jsonb_build_object('admins',(select coalesce(jsonb_agg(x),'[]') from(select m.user_id,m.role,u.email,exists(select 1 from auth.mfa_factors where user_id=m.user_id and status='verified') as mfa from private.admin_members m join auth.users u on u.id=m.user_id)x),'integrations',(select jsonb_agg(s) from private.integration_status s),'login_events',(select coalesce(jsonb_agg(x),'[]') from(select created_at,payload->>'action' as action,payload->>'actor_username' as email from auth.audit_log_entries where payload->>'action' in ('login','logout','token_revoked','user_signedup','login_failed') order by created_at desc limit 30)x));
 elsif p_action='admin_role' then
  if admin_role<>'owner' then raise exception 'Owner access required' using errcode='42501';end if;
  select id into target from auth.users where lower(email)=lower(trim(p_data->>'email')) and email_confirmed_at is not null and deleted_at is null;if target is null then raise exception 'A confirmed existing account is required';end if;
  if target=actor then raise exception 'You cannot change your own role';end if;
  if p_data->>'role'='remove' then delete from private.admin_members where user_id=target;else insert into private.admin_members(user_id,role) values(target,p_data->>'role') on conflict(user_id) do update set role=excluded.role;end if;
  insert into private.admin_audit(actor,action,target) values(actor,p_action,target::text);return '{"saved":true}';
 elsif p_action in ('payments','subscriptions') then
  if not p_action=any(permissions) then raise exception 'Finance access required' using errcode='42501';end if;
  return jsonb_build_object('integrations',(select jsonb_agg(s) from private.integration_status s where name='razorpay'),'transactions',(select coalesce(jsonb_agg(x),'[]') from(select p.*,u.email from private.payment_transactions p left join auth.users u on u.id=p.user_id order by p.created_at desc limit 50 offset page_no*50)x),'subscriptions',(select coalesce(jsonb_agg(x),'[]') from(select s.*,u.email,r.title as plan from private.subscriptions s join auth.users u on u.id=s.user_id left join private.admin_records r on r.id=s.plan_id order by s.created_at desc limit 50 offset page_no*50)x),'daily_paise',(select coalesce(sum(amount_paise),0) from private.payment_transactions where status='captured' and created_at>=current_date),'monthly_paise',(select coalesce(sum(amount_paise),0) from private.payment_transactions where status='captured' and created_at>=date_trunc('month',now())),'refunds',(select coalesce(jsonb_agg(x),'[]') from(select * from private.refund_requests order by created_at desc limit 50)x));
 elsif p_action='refund_request' then
  if not 'payments'=any(permissions) then raise exception 'Finance access required' using errcode='42501';end if;
  if not exists(select 1 from private.payment_transactions where id=p_data->>'payment_id' and status='captured' and amount_paise>=(p_data->>'amount_paise')::bigint) then raise exception 'Refund requires an existing captured payment and valid amount';end if;
  insert into private.refund_requests(payment_id,amount_paise,reason,created_by) values(p_data->>'payment_id',(p_data->>'amount_paise')::bigint,p_data->>'reason',actor) returning id into target;
  insert into private.admin_audit(actor,action,target) values(actor,p_action,target::text);return jsonb_build_object('id',target,'status','requested');
 elsif p_action='analytics' then
  if not 'analytics'=any(permissions) then raise exception 'Analytics access required' using errcode='42501';end if;
  return jsonb_build_object('dau',(select count(distinct user_id) from private.study_events where created_at>=now()-interval '24 hours'),'mau',(select count(distinct user_id) from private.study_events where created_at>=now()-interval '30 days'),'average_study_seconds',(select avg(seconds) from(select user_id,sum(seconds) as seconds from private.study_events where kind='study' and created_at>=now()-interval '30 days' group by user_id)x),'subjects',(select coalesce(jsonb_agg(x),'[]') from(select subject,count(distinct user_id) as students,sum(seconds) as seconds from private.study_events where created_at>=now()-interval '30 days' and subject<>'' group by subject order by students desc limit 10)x),'sources',(select coalesce(jsonb_agg(x),'[]') from(select source,count(*) as visits from private.study_events where kind='visit' and created_at>=now()-interval '30 days' group by source order by visits desc limit 10)x),'growth',(select coalesce(jsonb_agg(x),'[]') from(select created_at::date as day,count(*) as students from auth.users where created_at>=now()-interval '30 days' group by created_at::date order by day)x),'premium',(select count(distinct user_id) from private.subscriptions where status='active' and (expires_at is null or expires_at>now())),'registered',(select count(*) from auth.users where deleted_at is null),'retention',(select case when count(*)=0 then null else 100.0*count(*) filter(where exists(select 1 from private.study_events e where e.user_id=u.id and e.created_at>=u.created_at+interval '7 days' and e.created_at<u.created_at+interval '8 days'))/count(*) end from auth.users u where u.created_at between now()-interval '30 days' and now()-interval '8 days'),'difficult_questions',(select coalesce(jsonb_agg(x),'[]') from(select b->>'title' as title,count(*) as attempts,count(*) filter(where (b->>'correct')::boolean) as correct from private.exam_attempts a cross join lateral jsonb_array_elements(a.breakdown) b where a.submitted_at is not null group by b->>'title' order by count(*) filter(where (b->>'correct')::boolean)::numeric/count(*) limit 10)x));
 elsif p_action='test_results' then
  if not 'tests'=any(permissions) then raise exception 'Test access required' using errcode='42501';end if;
  return (select coalesce(jsonb_agg(x),'[]') from(select a.id,a.test_id,r.title,u.email,a.score,a.total,a.started_at,a.submitted_at from private.exam_attempts a join auth.users u on u.id=a.user_id join private.admin_records r on r.id=a.test_id order by a.started_at desc limit 50 offset page_no*50)x);
 end if;
 if not (case when p_action in ('student_note','students') then 'students' when p_action in ('announcement_save','announcements') then 'announcements' when p_action in ('content_save','content') then 'content' when p_action in ('grant_save','grant_revoke','grants') then 'grants' else p_action end=any(permissions)) then raise exception 'Your role cannot perform this action' using errcode='42501';end if;
 return private.gateblitzz_admin_legacy(p_action,p_data);
end $$;
revoke all on function private.gateblitzz_admin(text,jsonb) from public,anon;grant execute on function private.gateblitzz_admin(text,jsonb) to authenticated;
-- Storage keeps the original PDF bytes; private bucket access is checked for every download.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('study-materials','study-materials',false,52428800,array['application/pdf']) on conflict(id) do nothing;
create function private.admin_can_edit() returns boolean language sql stable security definer set search_path='' as $$select private.gateblitzz_active() and exists(select 1 from private.admin_members m join auth.users u on u.id=m.user_id where m.user_id=auth.uid() and m.role in ('owner','editor') and u.email_confirmed_at is not null) and (coalesce(auth.jwt()->>'aal','aal1')='aal2' or (not exists(select 1 from auth.mfa_factors where user_id=auth.uid() and status='verified') and not (select (data->>'require_mfa')::boolean from private.site_settings)));$$;
revoke all on function private.admin_can_edit() from public,anon;grant execute on function private.admin_can_edit() to authenticated;
create policy admin_material_upload on storage.objects for insert to authenticated with check(bucket_id='study-materials' and (select private.admin_can_edit()));
create policy admin_material_read on storage.objects for select to authenticated using(bucket_id='study-materials' and (select private.admin_can_edit()));
create function private.material_can_read(object_name text) returns boolean language sql stable security definer set search_path='' as $$select private.gateblitzz_active() and exists(select 1 from private.admin_records r where r.module='materials' and r.status='published' and r.data->>'path'=object_name and (r.data->>'access'='free' or private.has_gateblitzz_member_access()));$$;
revoke all on function private.material_can_read(text) from public,anon;grant execute on function private.material_can_read(text) to authenticated;
create policy student_material_read on storage.objects for select to authenticated using(bucket_id='study-materials' and private.material_can_read(name));

insert into private.admin_records(module,title,branch,status,data) values
('branches','ECE','all','published','{"code":"ec"}'),('branches','CSE','all','published','{"code":"cs"}'),('branches','EE','all','published','{"code":"ee"}'),('branches','ME','all','published','{"code":"me"}'),('branches','CE','all','published','{"code":"ce"}');

create unique index question_body_duplicate_guard on private.admin_records ((md5(lower(regexp_replace(trim(data->>'body'),'\s+',' ','g'))))) where module='questions' and status<>'deleted';
