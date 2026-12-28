-- Run only after the owner signs up and confirms this exact email.
-- Do not grant access to a different email or assume an account is confirmed.
do $$declare owner_id uuid;begin
 select id into owner_id from auth.users where lower(email)='gateblitzz@gmail.com' and email_confirmed_at is not null and deleted_at is null;
 if owner_id is null then raise exception 'Create and confirm the gateblitzz@gmail.com GateBlitzz account first';end if;
 insert into private.admin_members(user_id,role) values(owner_id,'owner') on conflict(user_id) do update set role='owner';
end $$;
