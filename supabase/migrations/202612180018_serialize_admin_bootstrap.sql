-- Serialize first-admin bootstrap so two simultaneous claim attempts cannot both pass.
-- The global transaction advisory lock is intentionally held through the admin-role update.

begin;

create or replace function public.claim_admin(p_code text)
returns boolean
language plpgsql
security definer
set search_path = public, extensions, pg_temp
as $function$
declare
    v_uid uuid := auth.uid();
    v_stored text;
begin
    if v_uid is null then
        raise exception 'لازم تكون مسجل دخول';
    end if;

    if nullif(btrim(p_code), '') is null then
        raise exception 'كود التهيئة مطلوب';
    end if;

    -- Serialize bootstrap attempts across all users until this transaction commits.
    perform pg_catalog.pg_advisory_xact_lock(19791, 1);

    select s.value
      into v_stored
      from public.app_secrets s
     where s.name = 'admin_code';

    if v_stored is null then
        raise exception 'مفيش كود تهيئة متسجل. صاحب المشروع لازم يسجله من SQL Editor الأول';
    end if;

    if encode(extensions.digest(btrim(p_code), 'sha256'), 'hex') <> v_stored then
        raise exception 'كود التهيئة غلط';
    end if;

    if exists (
        select 1
          from public.profiles p
         where p.role = 'admin'
           and p.id <> v_uid
    ) then
        raise exception 'فيه صاحب موقع بالفعل';
    end if;

    update public.profiles
       set role = 'admin'
     where id = v_uid;

    if not found then
        raise exception 'الملف الشخصي مش موجود';
    end if;

    return true;
end;
$function$;

revoke all on function public.claim_admin(text) from public, anon, service_role;
grant execute on function public.claim_admin(text) to authenticated;

commit;
