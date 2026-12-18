-- Harden campaign owner RPCs and make campaign ledger writes atomic.
-- Branch-only review draft; validate against a non-production database first.

CREATE OR REPLACE FUNCTION public.pause_task(p_task_id uuid)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_t public.tasks%rowtype;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'لازم تدخل بحسابك الأول';
    END IF;

    SELECT * INTO v_t
      FROM public.tasks
     WHERE id = p_task_id
     FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'الحملة مش موجودة';
    END IF;
    IF v_t.advertiser_id IS DISTINCT FROM v_uid THEN
        RAISE EXCEPTION 'الحملة دي مش بتاعتك';
    END IF;
    IF v_t.status = 'paused' THEN
        RETURN 'paused';
    END IF;
    IF v_t.status <> 'open' THEN
        RAISE EXCEPTION 'الحملة مش شغالة عشان تتوقف';
    END IF;

    UPDATE public.tasks SET status = 'paused' WHERE id = p_task_id;
    RETURN 'paused';
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.pause_task(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.pause_task(uuid) TO authenticated;


CREATE OR REPLACE FUNCTION public.resume_task(p_task_id uuid)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_t public.tasks%rowtype;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'لازم تدخل بحسابك الأول';
    END IF;

    SELECT * INTO v_t
      FROM public.tasks
     WHERE id = p_task_id
     FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'الحملة مش موجودة';
    END IF;
    IF v_t.advertiser_id IS DISTINCT FROM v_uid THEN
        RAISE EXCEPTION 'الحملة دي مش بتاعتك';
    END IF;
    IF v_t.status = 'open' THEN
        RETURN 'open';
    END IF;
    IF v_t.status <> 'paused' THEN
        RAISE EXCEPTION 'الحملة مش موقوفة عشان ترجع';
    END IF;

    UPDATE public.tasks SET status = 'open' WHERE id = p_task_id;
    RETURN 'open';
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.resume_task(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.resume_task(uuid) TO authenticated;


CREATE OR REPLACE FUNCTION public.publish_task(
    p_title text,
    p_platform text,
    p_interaction text,
    p_quantity integer,
    p_brief text,
    p_steps text[],
    p_proof text,
    p_username text DEFAULT NULL::text
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_rate numeric;
    v_margin numeric;
    v_total numeric;
    v_fee numeric;
    v_pool numeric;
    v_unit numeric;
    v_available numeric;
    v_task uuid;
    v_user text;
    v_platform_label text;
    v_interaction_label text;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'لازم تدخل بحسابك الأول';
    END IF;

    IF p_quantity IS NULL OR p_quantity <= 0 OR p_quantity > 100000 THEN
        RAISE EXCEPTION 'العدد المطلوب لازم يكون بين 1 و 100000';
    END IF;
    IF p_platform IS NULL OR p_platform NOT IN ('tiktok','facebook','instagram','x') THEN
        RAISE EXCEPTION 'اختار المنصة الأول';
    END IF;
    IF p_interaction IS NULL OR p_interaction NOT IN ('follow','like') THEN
        RAISE EXCEPTION 'اختار نوع التفاعل الأول';
    END IF;

    IF p_username IS NULL OR btrim(p_username) = '' THEN
        RAISE EXCEPTION 'اكتب اسم المستخدم المستهدف — الحساب اللي الأعضاء هيتابعوه';
    END IF;
    v_user := btrim(regexp_replace(btrim(p_username), '^@+', ''));
    IF v_user = '' THEN RAISE EXCEPTION 'اسم المستخدم المستهدف فاضي'; END IF;
    IF v_user ~ '[[:space:]]' THEN RAISE EXCEPTION 'اسم المستخدم من غير مسافات'; END IF;
    IF position('/' in v_user) > 0 THEN RAISE EXCEPTION 'اسم المستخدم من غير / — اكتب الاسم بس'; END IF;
    IF length(v_user) > 60 THEN RAISE EXCEPTION 'اسم المستخدم طويل أوي (أقصى 60 حرف)'; END IF;

    v_rate := public.setting_number('rate_' || p_platform || '_' || p_interaction, 100);
    v_margin := public.setting_number('margin_pct', 20);
    IF v_rate <= 0 THEN RAISE EXCEPTION 'سعر الألف للتفاعل ده مش متسجل في الإعدادات'; END IF;
    IF v_margin < 0 OR v_margin >= 100 THEN RAISE EXCEPTION 'نسبة الموقع لازم تكون بين 0 و 99'; END IF;

    v_total := round(v_rate * p_quantity / 1000, 2);
    v_fee := round(v_total * v_margin / 100, 2);
    v_pool := v_total - v_fee;
    -- Floor the per-unit reward to cents, then derive the exact reserved pool
    -- from that reward so reward * slots always equals escrow exactly.
    v_unit := trunc(v_pool / p_quantity, 2);
    IF v_total <= 0 THEN RAISE EXCEPTION 'السعر طلع صفر — زوّد العدد أو سعر الألف'; END IF;
    IF v_unit < 0.01 THEN
        RAISE EXCEPTION 'نصيب الوحدة أقل من قرش واحد (%). زوّد سعر الألف أو قلّل العدد', v_unit;
    END IF;
    v_pool := round(v_unit * p_quantity, 2);
    v_fee := round(v_total - v_pool, 2);

    SELECT w.campaign_available
      INTO v_available
      FROM public.wallets w
     WHERE w.user_id = v_uid
     FOR UPDATE;

    IF v_available IS NULL THEN RAISE EXCEPTION 'مفيش محفظة للحساب ده'; END IF;
    IF v_available < v_total THEN
        RAISE EXCEPTION 'رصيد الحملات مش كافي: محتاج % ج.م وعندك % ج.م', v_total, v_available;
    END IF;

    UPDATE public.wallets
       SET campaign_available = campaign_available - v_total,
           escrow = escrow + v_pool,
           updated_at = now()
     WHERE user_id = v_uid;

    v_platform_label := CASE p_platform
        WHEN 'tiktok' THEN 'تيك توك'
        WHEN 'facebook' THEN 'فيسبوك'
        WHEN 'instagram' THEN 'إنستجرام'
        ELSE 'X'
    END;
    v_interaction_label := CASE p_interaction
        WHEN 'follow' THEN 'متابعة'
        ELSE 'لايك'
    END;

    INSERT INTO public.tasks (
        advertiser_id, title, category, brief, steps, proof, reward, slots,
        platform, interaction, rate_per_1000, margin_pct, price_total, fee_total,
        pool_total, target_username
    )
    VALUES (
        v_uid, p_title, v_interaction_label, coalesce(p_brief, ''),
        coalesce(p_steps, '{}'), coalesce(p_proof, ''), v_unit, p_quantity,
        p_platform, p_interaction, v_rate, v_margin, v_total, v_fee, v_pool,
        v_user
    )
    RETURNING id INTO v_task;

    INSERT INTO public.transactions (user_id, kind, amount, ref_id, note)
    VALUES (
        v_uid, 'task_reserve', -v_total, v_task,
        format('حجز حملة %s %s — %s على @%s (هامش الموقع %s ج.م)',
               v_platform_label, v_interaction_label, p_quantity, v_user, v_fee)
    );

    PERFORM public.refresh_followers(v_task);
    RETURN v_task;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.publish_task(text,text,text,integer,text,text[],text,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.publish_task(text,text,text,integer,text,text[],text,text) TO authenticated;


CREATE OR REPLACE FUNCTION public.transfer_to_campaign(p_amount numeric)
RETURNS numeric
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_amount numeric := round(coalesce(p_amount, 0), 2);
    v_available numeric;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'لازم تدخل بحسابك الأول';
    END IF;
    IF v_amount <= 0 THEN
        RAISE EXCEPTION 'المبلغ لازم يكون أكبر من صفر';
    END IF;

    SELECT coalesce(w.available, 0)
      INTO v_available
      FROM public.wallets w
     WHERE w.user_id = v_uid
     FOR UPDATE;

    IF v_available IS NULL THEN
        RAISE EXCEPTION 'مفيش محفظة للحساب ده';
    END IF;
    IF v_available < v_amount THEN
        RAISE EXCEPTION 'رصيد المهمات مش كفاية';
    END IF;

    UPDATE public.wallets
       SET available = available - v_amount,
           campaign_available = coalesce(campaign_available, 0) + v_amount,
           updated_at = now()
     WHERE user_id = v_uid;

    -- Do not swallow ledger failures: PostgreSQL rolls back the balance update too.
    INSERT INTO public.transactions (user_id, kind, amount, note)
    VALUES (v_uid, 'transfer_to_campaign', v_amount, 'تحويل من رصيد المهمات لرصيد الحملات');

    RETURN v_amount;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.transfer_to_campaign(numeric) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.transfer_to_campaign(numeric) TO authenticated;


-- Keep the like-campaign wrapper aligned with the hardened publish_task RPC.
-- The old regex used escaped dots in a standard-conforming SQL string and
-- rejected valid TikTok URLs. Character class [.] matches a literal dot.
CREATE OR REPLACE FUNCTION public.publish_like_task(
    p_title text,
    p_platform text,
    p_quantity integer,
    p_post_url text,
    p_brief text DEFAULT ''::text,
    p_steps text[] DEFAULT '{}'::text[],
    p_proof text DEFAULT ''::text
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_url text := btrim(coalesce(p_post_url, ''));
    v_handle text;
    v_task uuid;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'لازم تدخل بحسابك الأول';
    END IF;

    IF p_platform NOT IN ('tiktok', 'instagram') THEN
        RAISE EXCEPTION 'حملات اللايك متاحة لتيك توك بس دلوقت';
    END IF;
    IF p_platform = 'instagram' THEN
        RAISE EXCEPTION 'حملات لايك إنستجرام مش متاحة دلوقتي — تيك توك بس';
    END IF;
    IF v_url = '' THEN
        RAISE EXCEPTION 'حط لينك البوست المطلوب عليه اللايك';
    END IF;
    IF length(v_url) > 500 THEN
        RAISE EXCEPTION 'اللينك طويل أوي';
    END IF;

    IF v_url !~* '^https?://([a-z0-9-]+[.])?tiktok[.]com/' THEN
        RAISE EXCEPTION 'ده مش لينك تيك توك. حط لينك البوست من تيك توك';
    END IF;
    IF v_url !~* '(/video/[0-9]{6,}|^https?://vm[.]tiktok[.]com/|/t/[A-Za-z0-9]+)' THEN
        RAISE EXCEPTION 'اللينك لازم يكون لينك فيديو فيه /video/ مش لينك بروفايل';
    END IF;

    v_handle := substring(v_url from '/@([A-Za-z0-9._]+)');
    IF coalesce(v_handle, '') = '' THEN
        v_handle := 'post';
    END IF;

    v_task := public.publish_task(
        p_title,
        p_platform,
        'like',
        p_quantity,
        coalesce(p_brief, ''),
        coalesce(p_steps, '{}'),
        coalesce(p_proof, ''),
        v_handle
    );

    UPDATE public.tasks
       SET post_url = v_url,
           target_username = NULL,
           follower_baseline = NULL,
           followers_now = NULL,
           likes_baseline = NULL,
           likes_now = NULL,
           likes_attempted_at = NULL
     WHERE id = v_task;

    DELETE FROM public.follower_reads
     WHERE task_id = v_task
       AND processed_at IS NULL;

    PERFORM public.refresh_post_likes(v_task);

    RETURN v_task;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.publish_like_task(text,text,integer,text,text,text[],text)
FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.publish_like_task(text,text,integer,text,text,text[],text)
TO authenticated;


-- Suspension policy:
-- Actively suspended members may still create new campaigns, but cannot resume
-- paused campaigns or transfer earnings into campaign funds. They may still
-- pause/cancel existing campaigns so escrow can be safely released. Permanent
-- ban behavior for campaign creation is intentionally left unchanged.
CREATE OR REPLACE FUNCTION public.resume_task(p_task_id uuid)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_t public.tasks%rowtype;
    v_member_status text;
    v_status_until timestamptz;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'لازم تدخل بحسابك الأول';
    END IF;

    SELECT p.status, p.status_until
      INTO v_member_status, v_status_until
      FROM public.profiles p
     WHERE p.id = v_uid
     FOR SHARE;

    IF v_member_status = 'banned'
       OR (v_member_status = 'suspended'
           AND (v_status_until IS NULL OR v_status_until > now())) THEN
        RAISE EXCEPTION 'حسابك موقوف، مش مسموح باستئناف الحملات';
    END IF;

    SELECT * INTO v_t
      FROM public.tasks
     WHERE id = p_task_id
     FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'الحملة مش موجودة';
    END IF;
    IF v_t.advertiser_id IS DISTINCT FROM v_uid THEN
        RAISE EXCEPTION 'الحملة دي مش بتاعتك';
    END IF;
    IF v_t.status = 'open' THEN
        RETURN 'open';
    END IF;
    IF v_t.status <> 'paused' THEN
        RAISE EXCEPTION 'الحملة مش موقوفة عشان ترجع';
    END IF;

    UPDATE public.tasks SET status = 'open' WHERE id = p_task_id;
    RETURN 'open';
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.resume_task(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.resume_task(uuid) TO authenticated;


CREATE OR REPLACE FUNCTION public.transfer_to_campaign(p_amount numeric)
RETURNS numeric
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_amount numeric := round(coalesce(p_amount, 0), 2);
    v_available numeric;
    v_member_status text;
    v_status_until timestamptz;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'لازم تدخل بحسابك الأول';
    END IF;

    SELECT p.status, p.status_until
      INTO v_member_status, v_status_until
      FROM public.profiles p
     WHERE p.id = v_uid
     FOR SHARE;

    IF v_member_status = 'banned'
       OR (v_member_status = 'suspended'
           AND (v_status_until IS NULL OR v_status_until > now())) THEN
        RAISE EXCEPTION 'حسابك موقوف، مش مسموح بتحويل الرصيد للحملات';
    END IF;

    IF v_amount <= 0 THEN
        RAISE EXCEPTION 'المبلغ لازم يكون أكبر من صفر';
    END IF;

    SELECT w.available
      INTO v_available
      FROM public.wallets w
     WHERE w.user_id = v_uid
     FOR UPDATE;

    IF v_available IS NULL THEN
        RAISE EXCEPTION 'مفيش محفظة للحساب ده';
    END IF;
    IF v_available < v_amount THEN
        RAISE EXCEPTION 'رصيد المهمات مش كفاية';
    END IF;

    UPDATE public.wallets
       SET available = available - v_amount,
           campaign_available = coalesce(campaign_available, 0) + v_amount,
           updated_at = now()
     WHERE user_id = v_uid;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'تعذر تحديث المحفظة';
    END IF;

    INSERT INTO public.transactions (user_id, kind, amount, note)
    VALUES (v_uid, 'transfer_to_campaign', v_amount,
            'تحويل من رصيد المهمات لرصيد الحملات');

    RETURN v_amount;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.transfer_to_campaign(numeric) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.transfer_to_campaign(numeric) TO authenticated;
