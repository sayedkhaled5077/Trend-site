-- Restrict SECURITY DEFINER RPCs to authenticated callers and scope Instagram snapshots.
-- quote_price remains public intentionally: it returns only the public pricing quote.
-- Trigger/event-trigger functions are not client RPCs and are made non-executable by API roles.

begin;

create or replace function public.ig_snapshot(p_member uuid, p_ig_id text)
returns table(
    username text,
    follows_now integer,
    follows_before integer,
    delta integer,
    checked timestamptz
)
language plpgsql
security definer
set search_path = public, pg_temp
as $function$
begin
    if auth.uid() is null then
        raise exception 'لازم تسجل الدخول';
    end if;

    if auth.uid() is distinct from p_member
       and not public.is_admin() then
        raise exception 'مش مسموح لك تشوف بيانات الحساب ده';
    end if;

    return query
    select m.username,
           m.follows_count,
           m.baseline_follows,
           coalesce(m.follows_count, 0) - coalesce(m.baseline_follows, 0),
           m.checked_at
      from public.meta_accounts m
     where m.member_id = p_member
       and m.ig_user_id = p_ig_id;
end;
$function$;

create or replace function public.request_phone_code(p_phone text)
returns void
language plpgsql
security definer
set search_path = public, extensions, pg_temp
as $function$
declare
    v_code text;
    v_uid uuid := auth.uid();
begin
    if v_uid is null then
        raise exception 'لازم تسجل الدخول الأول';
    end if;

    if p_phone is null or btrim(p_phone) = '' then
        raise exception 'رقم الهاتف غير صالح';
    end if;

    v_code := lpad((floor(random() * 1000000))::int::text, 6, '0');

    insert into public.phone_verifications (user_id, phone, code_hash, expires_at)
    values (v_uid, p_phone, crypt(v_code, gen_salt('bf')), now() + interval '10 minutes');

    -- TODO: SMS delivery requires a configured provider.
    raise notice 'الكود اتسجل، لكن مفيش SMS اتبعت (محتاج مزوّد).';
end;
$function$;

create or replace function public.verify_phone_code(p_phone text, p_code text)
returns boolean
language plpgsql
security definer
set search_path = public, extensions, pg_temp
as $function$
declare
    v_row public.phone_verifications%rowtype;
    v_uid uuid := auth.uid();
begin
    if v_uid is null then
        raise exception 'لازم تسجل الدخول الأول';
    end if;

    select * into v_row
      from public.phone_verifications
     where user_id = v_uid
       and phone = p_phone
       and consumed_at is null
     order by created_at desc
     limit 1
     for update;

    if v_row.id is null or v_row.expires_at < now() or v_row.attempts >= 5 then
        return false;
    end if;

    if v_row.code_hash = crypt(p_code, v_row.code_hash) then
        update public.phone_verifications set consumed_at = now() where id = v_row.id;
        update public.profiles set phone = p_phone, phone_verified = true where id = v_uid;
        return true;
    end if;

    update public.phone_verifications set attempts = attempts + 1 where id = v_row.id;
    return false;
end;
$function$;

-- Legacy submission RPC is retained for historical compatibility but remains revoked by migration 021.
create or replace function public.submit_task(p_task_id uuid, p_units integer, p_answer text)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $function$
declare
    v_task public.tasks%rowtype;
    v_taken integer;
    v_paid numeric;
    v_reward numeric;
    v_sub uuid;
    v_uid uuid := auth.uid();
begin
    if v_uid is null then
        raise exception 'لازم تسجل الدخول الأول';
    end if;

    select * into v_task from public.tasks where id = p_task_id for update;
    if v_task.id is null then
        raise exception 'المهمة مش موجودة';
    end if;
    if v_task.advertiser_id = v_uid then
        raise exception 'مش مسموح تبعت لمهمة انت صاحبها. جرّب من حساب تاني';
    end if;
    if v_task.status <> 'open' then
        raise exception 'المهمة مقفولة';
    end if;
    if p_units is null or p_units < 1 then
        raise exception 'اكتب عدد التفاعلات اللي نفّذتها';
    end if;

    select coalesce(sum(units), 0)::integer, coalesce(sum(reward), 0)
      into v_taken, v_paid
      from public.submissions
     where task_id = p_task_id and status <> 'rejected';

    if v_taken + p_units > v_task.slots then
        raise exception 'فاضل % بس في المهمة دي', v_task.slots - v_taken;
    end if;

    if v_task.pool_total is null then
        v_reward := round(v_task.reward * p_units, 2);
    else
        v_reward := round(v_task.pool_total * (v_taken + p_units) / v_task.slots, 2) - v_paid;
        v_reward := round(v_reward, 2);
        if v_reward <= 0 then
            raise exception 'نصيب الوحدة أقل من قرش — كلّم صاحب الموقع يظبط سعر الألف';
        end if;
    end if;

    insert into public.submissions (task_id, member_id, answer, reward, units)
    values (p_task_id, v_uid, p_answer, v_reward, p_units)
    returning id into v_sub;

    update public.wallets
       set pending = pending + v_reward,
           updated_at = now()
     where user_id = v_uid;

    if not found then
        raise exception 'محفظتك مش موجودة؛ لم يتم تسجيل التسليم';
    end if;

    insert into public.transactions (user_id, kind, amount, ref_id, note)
    values (v_uid, 'credit_pending', v_reward, v_sub, 'مكافأة مستنية المراجعة');

    return v_sub;
end;
$function$;

-- A changed phone number must never inherit verification from the previous number.
CREATE OR REPLACE FUNCTION public.update_my_profile(p_name text, p_phone text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_phone text := nullif(btrim(p_phone), '');
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'لازم تسجل الدخول الأول';
    END IF;

    UPDATE public.profiles
       SET name = coalesce(nullif(btrim(p_name), ''), name),
           phone = v_phone,
           phone_verified = CASE
               WHEN phone IS DISTINCT FROM v_phone THEN false
               ELSE phone_verified
           END
     WHERE id = v_uid;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'الملف الشخصي مش موجود';
    END IF;
END;
$function$;

-- Client RPCs: authenticated users only (each function still enforces its own row/admin scope).
revoke all on function public.add_tiktok_account(text) from public, anon;
grant execute on function public.add_tiktok_account(text) to authenticated;
revoke all on function public.claim_admin(text) from public, anon;
grant execute on function public.claim_admin(text) to authenticated;
revoke all on function public.following_daily_increase() from public, anon;
grant execute on function public.following_daily_increase() to authenticated;
revoke all on function public.following_snapshot(uuid) from public, anon;
grant execute on function public.following_snapshot(uuid) to authenticated;
revoke all on function public.ig_snapshot(uuid, text) from public, anon;
grant execute on function public.ig_snapshot(uuid, text) to authenticated;
revoke all on function public.my_campaigns() from public, anon;
grant execute on function public.my_campaigns() to authenticated;
revoke all on function public.my_meta_accounts() from public, anon;
grant execute on function public.my_meta_accounts() to authenticated;
revoke all on function public.platform_revenue() from public, anon;
grant execute on function public.platform_revenue() to authenticated;
revoke all on function public.remove_tiktok_account(uuid) from public, anon;
grant execute on function public.remove_tiktok_account(uuid) to authenticated;
revoke all on function public.request_withdrawal(numeric, text, text) from public, anon;
grant execute on function public.request_withdrawal(numeric, text, text) to authenticated;
revoke all on function public.request_phone_code(text) from public, anon;
grant execute on function public.request_phone_code(text) to authenticated;
revoke all on function public.submit_task(uuid, integer, text) from public, anon;
-- Legacy submit_task remains revoked; clients must use submit_task_pending.
revoke all on function public.task_submissions(uuid) from public, anon;
grant execute on function public.task_submissions(uuid) to authenticated;
revoke all on function public.update_my_profile(text, text) from public, anon;
grant execute on function public.update_my_profile(text, text) to authenticated;
revoke all on function public.verify_phone_code(text, text) from public, anon;
grant execute on function public.verify_phone_code(text, text) to authenticated;

-- Trigger and event-trigger handlers are internal implementation details.
revoke all on function public.handle_new_user() from public, anon, authenticated, service_role;
revoke all on function public.rls_auto_enable() from public, anon, authenticated, service_role;
revoke all on function public.tg_block_inactive_member() from public, anon, authenticated, service_role;
revoke all on function public.tg_profiles_member_no() from public, anon, authenticated, service_role;
revoke all on function public.tg_profiles_name_guard() from public, anon, authenticated, service_role;
revoke all on function public.tg_require_verified_account() from public, anon, authenticated, service_role;

commit;
