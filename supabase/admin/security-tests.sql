-- Run ONLY against isolated staging. Everything, including test fixtures, rolls back.
begin;
insert into private.admin_members(user_id) select id from auth.users where email='loadtest-0000@example.invalid' on conflict do nothing;
select set_config('request.jwt.claim.sub',(select id::text from auth.users where email='loadtest-0000@example.invalid'),true);
set local role authenticated;
do $$
declare r jsonb; a jsonb; c jsonb; student uuid;
begin
 if public.gateblitzz_admin('access')->>'admin'<>'true' then raise exception 'Admin check failed'; end if;
 r:=public.gateblitzz_admin('overview');if (r->>'students')::int<2000 then raise exception 'Overview missing students';end if;
 r:=public.gateblitzz_admin('students','{"search":"loadtest-0001@example.invalid"}');
 if jsonb_array_length(r->'items')<>1 then raise exception 'Student search failed';end if;
 student:=(r->'items'->0->>'id')::uuid;
 r:=public.gateblitzz_admin('student_note',jsonb_build_object('user_id',student,'note','Test follow up','follow_up',true));
 r:=public.gateblitzz_admin('student',jsonb_build_object('user_id',student));
 if r->>'note'<>'Test follow up' or r->>'follow_up'<>'true' or r ? 'state' then raise exception 'Student detail failed';end if;
 a:=public.gateblitzz_admin('announcement_save','{"title":"Staging test","body":"Test announcement","branch":"ec","published":true}');
 r:=public.gateblitzz_admin('announcements');if jsonb_array_length(r)<1 then raise exception 'Announcement list failed';end if;
 perform public.gateblitzz_admin('announcement_save',a||'{"version":1,"title":"Staging test","body":"Updated","branch":"all","published":true}');
 begin perform public.gateblitzz_admin('announcement_save',a||'{"version":1,"title":"Staging test","body":"Stale","branch":"all","published":true}');raise exception 'Stale announcement accepted';exception when sqlstate 'PT409' then null;end;
 c:=public.gateblitzz_admin('content_save','{"kind":"question","title":"Staging member test","body":"Two plus two?","branch":"ec","status":"published","access_level":"member","choices":["3","4"],"correct_index":1,"explanation":"2+2=4"}');
 perform public.gateblitzz_admin('content_save','{"kind":"lesson","title":"Staging free test","body":"Lesson body","branch":"me","status":"published","access_level":"free","choices":[]}');
 perform public.gateblitzz_admin('content_save','{"kind":"lesson","title":"Staging draft test","body":"Draft body","branch":"cs","status":"draft","access_level":"free","choices":[]}');
 begin perform public.gateblitzz_admin('content_save','{"kind":"question","title":"Invalid question","body":"No answer","branch":"ec","status":"draft","access_level":"free","choices":["a","b"]}');raise exception 'Null correct answer accepted';exception when check_violation then null;end;
 perform public.gateblitzz_admin('grant_save','{"email":"loadtest-0001@example.invalid","reason":"Test access"}');
 r:=public.gateblitzz_admin('grants','{"search":"loadtest-0001@example.invalid"}');if r->0->>'effective'<>'true' then raise exception 'Grant missing';end if;
 if jsonb_array_length(public.gateblitzz_admin('audit'))<6 then raise exception 'Audit missing';end if;
end $$;
reset role;
select set_config('request.jwt.claim.sub',(select id::text from auth.users where email='loadtest-0001@example.invalid'),true);
select set_config('request.jwt.claims','{"user_metadata":{"admin":true,"role":"admin"}}',true);
set local role authenticated;
do $$
begin
 begin perform public.gateblitzz_admin('overview');raise exception 'Student gained admin';exception when insufficient_privilege then null;end;
 begin perform public.gateblitzz_admin('grant_save','{"email":"loadtest-0001@example.invalid"}');raise exception 'Student can grant access';exception when insufficient_privilege then null;end;
 begin perform 1 from private.admin_members;raise exception 'Private roles exposed';exception when insufficient_privilege then null;end;
 if not exists(select 1 from public.managed_content where title='Staging member test') then raise exception 'Member content missing for member';end if;
 if not exists(select 1 from public.managed_content where title='Staging free test') then raise exception 'Free content missing';end if;
 if exists(select 1 from public.managed_content where title='Staging draft test') then raise exception 'Draft leaked';end if;
 if not exists(select 1 from public.site_announcements where title='Staging test') then raise exception 'Published announcement missing';end if;
 begin insert into public.managed_content(kind,title,body,branch) values('lesson','Bad','Bad','ec');raise exception 'Student wrote content';exception when insufficient_privilege then null;end;
 begin update public.site_announcements set title='Bad';raise exception 'Student changed announcement';exception when insufficient_privilege then null;end;
 begin delete from public.managed_content;raise exception 'Student deleted content';exception when insufficient_privilege then null;end;
end $$;
reset role;
select set_config('request.jwt.claim.sub',(select id::text from auth.users where email='loadtest-0000@example.invalid'),true);
set local role authenticated;
do $$ declare g jsonb;begin
 g:=public.gateblitzz_admin('grants','{"search":"loadtest-0001@example.invalid"}')->0;
 perform public.gateblitzz_admin('grant_revoke',g);
 begin perform public.gateblitzz_admin('grant_revoke',g);raise exception 'Stale revoke accepted';exception when sqlstate 'PT409' then null;end;
end $$;
reset role;
select set_config('request.jwt.claim.sub',(select id::text from auth.users where email='loadtest-0001@example.invalid'),true);
set local role authenticated;
do $$begin if exists(select 1 from public.managed_content where title='Staging member test') then raise exception 'Revoked member still has access';end if;end $$;
reset role;
update private.member_grants set active=true,expires_at=now()-interval '1 second' where user_id=(select id from auth.users where email='loadtest-0001@example.invalid');
set local role authenticated;
do $$begin if exists(select 1 from public.managed_content where title='Staging member test') then raise exception 'Expired member still has access';end if;end $$;
reset role;
set local role anon;
do $$begin
 begin perform public.gateblitzz_admin('access');raise exception 'Anonymous admin access';exception when insufficient_privilege then null;end;
 begin perform 1 from public.managed_content;raise exception 'Anonymous content access';exception when insufficient_privilege then null;end;
 begin perform 1 from public.site_announcements;raise exception 'Anonymous announcement access';exception when insufficient_privilege then null;end;
end $$;
reset role;
select 'PASS: admin CRUD, stale-write protection, student and anonymous denials, published/free/member/draft RLS, revoke, expiry and audit' as result;
rollback;
