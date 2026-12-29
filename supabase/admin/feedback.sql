-- Dedicated feedback view. Existing support permission and MFA guard are reused.
alter function private.gateblitzz_admin(text,jsonb) rename to gateblitzz_admin_before_feedback;
revoke all on function private.gateblitzz_admin_before_feedback(text,jsonb) from public,anon,authenticated;
create function private.gateblitzz_admin(p_action text,p_data jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare access jsonb;result jsonb;target uuid;rec private.admin_records;
 search text:=left(trim(coalesce(p_data->>'search','')),100);
 wanted_status text:=coalesce(p_data->>'status','all');
 category text:=coalesce(p_data->>'category','all');
 page_no int:=greatest(0,least(10000,coalesce((p_data->>'page')::int,0)));
begin
 if p_action in ('feedback','feedback_reply','support_mail_status','support_mail_toggle') then
  access:=private.gateblitzz_admin_before_feedback('access','{}');
  if p_action in ('support_mail_status','support_mail_toggle') then
   if access->>'role' is distinct from 'owner' then raise exception 'Owner access required' using errcode='42501';end if;
   if p_action='support_mail_toggle' then
    if jsonb_typeof(p_data->'enabled') is distinct from 'boolean' then raise exception 'Choose whether notifications are enabled';end if;
    update private.support_email_settings set enabled=(p_data->>'enabled')::boolean where id;
    insert into private.admin_audit(actor,action,target) values(auth.uid(),'support_mail_toggle',p_data->>'enabled');
   end if;
   return jsonb_build_object('email','gateblitzz@gmail.com','enabled',(select enabled from private.support_email_settings where id),
    'configured',exists(select 1 from vault.secrets where name='gateblitzz_support_resend_key'),
    'queued',(select count(*) from private.support_email_outbox where status in ('queued','sending')),
    'failed',(select count(*) from private.support_email_outbox where status='failed'),
    'items',(select coalesce(jsonb_agg(x),'[]') from(select q.ticket_id,q.category,q.status,q.created_at,q.accepted_at,q.attempts,q.last_error,r.title
     from private.support_email_outbox q join private.admin_records r on r.id=q.ticket_id order by q.created_at desc limit 50)x));
  end if;
  if not coalesce((access->'sections') ? 'support',false) then raise exception 'Support access required' using errcode='42501';end if;
  if p_action='feedback' then
   if wanted_status not in ('all','open','resolved','closed') or category not in ('all','feedback','feature_request') then raise exception 'Invalid feedback filter';end if;
   select jsonb_build_object('total',count(*),'items',coalesce((select jsonb_agg(x) from(
    select r.id,r.title,r.status,r.version,r.created_at,r.updated_at,r.data->>'category' as category,r.data->>'body' as body,r.data->>'reply' as reply,
     r.data->>'user_id' as user_id,u.email as sender_email,left(coalesce(u.raw_user_meta_data->>'display_name',''),80) as sender_name
    from private.admin_records r left join auth.users u on u.id=case when r.data->>'user_id' ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then (r.data->>'user_id')::uuid else null end
    where r.module='tickets' and r.status<>'deleted' and r.data->>'category' in ('feedback','feature_request')
     and (wanted_status='all' or r.status=wanted_status) and (category='all' or r.data->>'category'=category)
     and (search='' or position(lower(search) in lower(r.title||' '||coalesce(r.data->>'body','')))>0)
    order by r.updated_at desc,r.id limit 50 offset page_no*50)x),'[]')) into result
   from private.admin_records r where r.module='tickets' and r.status<>'deleted' and r.data->>'category' in ('feedback','feature_request')
    and (wanted_status='all' or r.status=wanted_status) and (category='all' or r.data->>'category'=category)
    and (search='' or position(lower(search) in lower(r.title||' '||coalesce(r.data->>'body','')))>0);
   return result;
  end if;
  target:=(p_data->>'id')::uuid;
  if wanted_status not in ('open','resolved','closed') or length(coalesce(p_data->>'reply',''))>5000 then raise exception 'Choose a valid status and keep replies within 5000 characters';end if;
  update private.admin_records set status=wanted_status,data=jsonb_set(data,'{reply}',to_jsonb(coalesce(p_data->>'reply',''))),version=version+1,updated_at=now()
   where id=target and module='tickets' and status<>'deleted' and data->>'category' in ('feedback','feature_request') and version=(p_data->>'version')::int returning * into rec;
  if rec.id is null then raise exception 'Feedback changed. Refresh before saving.' using errcode='PT409';end if;
  insert into private.admin_audit(actor,action,target) values(auth.uid(),'feedback_reply',target::text);
  return jsonb_build_object('saved',true,'id',rec.id,'version',rec.version);
 end if;
 return private.gateblitzz_admin_before_feedback(p_action,p_data);
end $$;
revoke all on function private.gateblitzz_admin(text,jsonb) from public,anon;
grant execute on function private.gateblitzz_admin(text,jsonb) to authenticated;
