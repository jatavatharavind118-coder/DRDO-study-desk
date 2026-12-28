begin;
update private.site_settings set data=jsonb_set(data,'{require_mfa}','true');
select set_config('request.jwt.claim.sub',(select id::text from auth.users where email='loadtest-0000@example.invalid'),true);
select set_config('request.jwt.claims','{"aal":"aal1"}',true);
set local role authenticated;
do $$begin
 begin perform public.gateblitzz_admin('access');raise exception 'AAL1 bypassed required MFA';exception when sqlstate 'PT428' then null;end;
 if private.admin_can_edit() then raise exception 'AAL1 storage bypassed required MFA';end if;
end $$;
reset role;
select set_config('request.jwt.claims','{"aal":"aal2"}',true);
set local role authenticated;
do $$begin
 if public.gateblitzz_admin('access')->>'admin'<>'true' then raise exception 'AAL2 admin denied';end if;
 if not private.admin_can_edit() then raise exception 'AAL2 editor denied';end if;
end $$;
reset role;
select 'PASS: AAL1 blocked and trusted AAL2 accepted for admin RPC and PDF writes when MFA is required' as result;
rollback;
