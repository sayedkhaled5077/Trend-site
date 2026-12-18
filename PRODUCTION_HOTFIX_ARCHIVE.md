# Archived production hotfix SQL (historical reference only)

> **DO NOT EXECUTE OR REPLAY THIS FILE.** These two operations were already applied to the live production database and include one-time wallet/escrow data repairs and ledger backfill. Replaying them can move real balances a second time. This file is an audit archive, not a Supabase migration.

Recovered read-only from `supabase_migrations.schema_migrations.statements` on 2026-12-18.

## 20261218065221 — live_task_escrow_accounting_and_reserve_repair

```sql
BEGIN;

ALTER TABLE public.tasks
  ADD COLUMN IF NOT EXISTS escrow_remaining numeric(14,2) NOT NULL DEFAULT 0;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
     WHERE conrelid='public.tasks'::regclass
       AND conname='tasks_escrow_remaining_nonnegative'
  ) THEN
    ALTER TABLE public.tasks
      ADD CONSTRAINT tasks_escrow_remaining_nonnegative
      CHECK (escrow_remaining >= 0);
  END IF;
END $$;

CREATE TEMP TABLE trend_task_escrow_repair ON COMMIT DROP AS
WITH usage AS (
  SELECT t.id,t.advertiser_id,t.status,t.cancelled_at,t.slots,t.reward,t.pool_total,
         COALESCE(SUM(s.reward) FILTER (WHERE s.status='pending'),0)::numeric(14,2) AS pending_amount,
         COALESCE(SUM(s.reward) FILTER (WHERE s.status='approved'),0)::numeric(14,2) AS approved_amount,
         COALESCE(SUM(s.units) FILTER (WHERE s.status<>'rejected'),0)::integer AS occupied_units
    FROM public.tasks t
    LEFT JOIN public.submissions s ON s.task_id=t.id
   GROUP BY t.id
), refunds AS (
  SELECT s.task_id,COALESCE(SUM(x.amount),0)::numeric(14,2) AS rejected_refund
    FROM public.submissions s
    LEFT JOIN public.transactions x
      ON x.ref_id=s.id AND x.kind='task_refund'
   GROUP BY s.task_id
), calc AS (
  SELECT u.*,
         COALESCE(r.rejected_refund,0)::numeric(14,2) AS rejected_refund,
         (u.pending_amount +
           CASE WHEN u.status IN ('open','paused') AND u.cancelled_at IS NULL
                THEN ROUND(GREATEST(u.slots-u.occupied_units,0)*u.reward,2)
                ELSE 0 END
         )::numeric(14,2) AS required_amount,
         GREATEST(
           ROUND(COALESCE(u.pool_total,COALESCE(u.reward,0)*COALESCE(u.slots,0))
                 -u.approved_amount-COALESCE(r.rejected_refund,0),2),
           0
         )::numeric(14,2) AS estimated_old_escrow
    FROM usage u
    LEFT JOIN refunds r ON r.task_id=u.id
)
SELECT id,advertiser_id,required_amount,
       GREATEST(ROUND(required_amount-estimated_old_escrow,2),0)::numeric(14,2) AS topup
  FROM calc
 WHERE required_amount>0 OR estimated_old_escrow>0;

DO $$
DECLARE
  r record;
  v_available numeric(14,2);
BEGIN
  FOR r IN
    SELECT advertiser_id,ROUND(SUM(topup),2)::numeric(14,2) AS topup
      FROM trend_task_escrow_repair
     GROUP BY advertiser_id
    HAVING SUM(topup)>0
  LOOP
    SELECT campaign_available INTO v_available
      FROM public.wallets
     WHERE user_id=r.advertiser_id
     FOR UPDATE;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Wallet missing for campaign advertiser %',r.advertiser_id;
    END IF;
    IF COALESCE(v_available,0)<r.topup THEN
      RAISE EXCEPTION 'Insufficient campaign_available to repair escrow for advertiser %: need %, have %',
        r.advertiser_id,r.topup,COALESCE(v_available,0);
    END IF;

    UPDATE public.wallets
       SET campaign_available=campaign_available-r.topup,
           escrow=escrow+r.topup,
           updated_at=now()
     WHERE user_id=r.advertiser_id;
  END LOOP;
END $$;

UPDATE public.tasks t
   SET escrow_remaining=r.required_amount
  FROM trend_task_escrow_repair r
 WHERE r.id=t.id;

INSERT INTO public.transactions(user_id,kind,amount,ref_id,note)
SELECT advertiser_id,'task_reserve',-topup,id,
       'إعادة تأمين فرق الحجز للحملة بعد مراجعة الأرصدة'
  FROM trend_task_escrow_repair
 WHERE topup>0;

CREATE OR REPLACE FUNCTION public.set_task_initial_escrow_remaining()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public','pg_temp'
AS $function$
BEGIN
  IF COALESCE(NEW.escrow_remaining,0)=0 THEN
    NEW.escrow_remaining := ROUND(
      COALESCE(NEW.pool_total,COALESCE(NEW.reward,0)*COALESCE(NEW.slots,0)),2
    );
  END IF;
  RETURN NEW;
END;
$function$;

DROP TRIGGER IF EXISTS trg_set_task_initial_escrow_remaining ON public.tasks;
CREATE TRIGGER trg_set_task_initial_escrow_remaining
BEFORE INSERT ON public.tasks
FOR EACH ROW EXECUTE FUNCTION public.set_task_initial_escrow_remaining();

CREATE OR REPLACE FUNCTION public.review_submission(
    p_submission_id uuid,
    p_approve boolean
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public','pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_task_id uuid;
    v_sub public.submissions%ROWTYPE;
    v_task public.tasks%ROWTYPE;
    v_wallet_count integer;
    v_rows integer;
BEGIN
    IF v_uid IS NULL THEN RAISE EXCEPTION 'يجب تسجيل الدخول'; END IF;
    IF p_submission_id IS NULL OR p_approve IS NULL THEN
        RAISE EXCEPTION 'بيانات المراجعة غير مكتملة';
    END IF;
    IF NOT public.is_admin() THEN RAISE EXCEPTION 'المراجعة لصاحب الموقع بس'; END IF;

    SELECT s.task_id INTO v_task_id
      FROM public.submissions s WHERE s.id=p_submission_id;
    IF NOT FOUND OR v_task_id IS NULL THEN
        RAISE EXCEPTION 'التسليم أو المهمة مش موجودة';
    END IF;

    SELECT * INTO v_task FROM public.tasks WHERE id=v_task_id FOR UPDATE;
    IF NOT FOUND THEN RAISE EXCEPTION 'المهمة مش موجودة'; END IF;

    SELECT * INTO v_sub FROM public.submissions
     WHERE id=p_submission_id FOR UPDATE;
    IF NOT FOUND OR v_sub.task_id IS DISTINCT FROM v_task_id THEN
        RAISE EXCEPTION 'التسليم اتغير أثناء المراجعة؛ حدّث الصفحة وحاول تاني';
    END IF;
    IF v_sub.status IS DISTINCT FROM 'pending' THEN
        RAISE EXCEPTION 'التسليم ده اتراجع قبل كده';
    END IF;
    IF v_sub.reward IS NULL OR v_sub.reward<=0 OR v_sub.member_id IS NULL THEN
        RAISE EXCEPTION 'بيانات التسليم المالية غير سليمة';
    END IF;
    IF v_task.advertiser_id IS NULL OR v_sub.member_id=v_task.advertiser_id THEN
        RAISE EXCEPTION 'بيانات صاحب المهمة أو العضو غير سليمة';
    END IF;

    PERFORM 1 FROM public.wallets
     WHERE user_id IN (v_sub.member_id,v_task.advertiser_id)
     ORDER BY user_id FOR UPDATE;
    SELECT count(*) INTO v_wallet_count FROM public.wallets
     WHERE user_id IN (v_sub.member_id,v_task.advertiser_id);
    IF v_wallet_count<>2 THEN RAISE EXCEPTION 'محفظة العضو أو المعلن غير موجودة'; END IF;

    IF p_approve THEN
        UPDATE public.tasks
           SET escrow_remaining=escrow_remaining-v_sub.reward
         WHERE id=v_task.id AND escrow_remaining>=v_sub.reward;
        GET DIAGNOSTICS v_rows=ROW_COUNT;
        IF v_rows<>1 THEN RAISE EXCEPTION 'حجز الحملة غير كافٍ لتسوية المكافأة'; END IF;

        UPDATE public.wallets
           SET pending=pending-v_sub.reward,
               available=available+v_sub.reward,
               updated_at=now()
         WHERE user_id=v_sub.member_id AND pending>=v_sub.reward;
        GET DIAGNOSTICS v_rows=ROW_COUNT;
        IF v_rows<>1 THEN RAISE EXCEPTION 'رصيد العضو المعلق غير كافٍ'; END IF;

        UPDATE public.wallets
           SET escrow=escrow-v_sub.reward,updated_at=now()
         WHERE user_id=v_task.advertiser_id AND escrow>=v_sub.reward;
        GET DIAGNOSTICS v_rows=ROW_COUNT;
        IF v_rows<>1 THEN RAISE EXCEPTION 'الرصيد المحجوز للمعلن غير كافٍ'; END IF;

        INSERT INTO public.transactions(user_id,kind,amount,ref_id,note)
        VALUES(v_sub.member_id,'approve',v_sub.reward,v_sub.id,'مهمة اتقبلت — المبلغ بقى متاح');
        INSERT INTO public.transactions(user_id,kind,amount,ref_id,note)
        VALUES(v_task.advertiser_id,'task_release',-v_sub.reward,v_sub.id,'صرف مكافأة عضو');

        UPDATE public.submissions
           SET status='approved',reviewed_at=now(),reviewed_by=v_uid
         WHERE id=v_sub.id;
    ELSE
        UPDATE public.wallets
           SET pending=pending-v_sub.reward,updated_at=now()
         WHERE user_id=v_sub.member_id AND pending>=v_sub.reward;
        GET DIAGNOSTICS v_rows=ROW_COUNT;
        IF v_rows<>1 THEN RAISE EXCEPTION 'رصيد العضو المعلق غير كافٍ'; END IF;

        -- Rejection frees the slot. Keep its reward reserved in escrow so a
        -- replacement submission can use the same funded slot.
        IF v_task.status NOT IN ('open','paused') THEN
            UPDATE public.tasks
               SET escrow_remaining=escrow_remaining-v_sub.reward
             WHERE id=v_task.id AND escrow_remaining>=v_sub.reward;
            GET DIAGNOSTICS v_rows=ROW_COUNT;
            IF v_rows<>1 THEN RAISE EXCEPTION 'حجز الحملة غير كافٍ لإرجاع المكافأة'; END IF;

            UPDATE public.wallets
               SET escrow=escrow-v_sub.reward,
                   campaign_available=campaign_available+v_sub.reward,
                   updated_at=now()
             WHERE user_id=v_task.advertiser_id AND escrow>=v_sub.reward;
            GET DIAGNOSTICS v_rows=ROW_COUNT;
            IF v_rows<>1 THEN RAISE EXCEPTION 'الرصيد المحجوز للمعلن غير كافٍ'; END IF;

            INSERT INTO public.transactions(user_id,kind,amount,ref_id,note)
            VALUES(v_task.advertiser_id,'task_refund',v_sub.reward,v_sub.id,
                   'إرجاع مكافأة تسليم مرفوض من حملة مغلقة');
        END IF;

        INSERT INTO public.transactions(user_id,kind,amount,ref_id,note)
        VALUES(v_sub.member_id,'reject_release',-v_sub.reward,v_sub.id,'تسليم اترفض');

        UPDATE public.submissions
           SET status='rejected',reviewed_at=now(),reviewed_by=v_uid
         WHERE id=v_sub.id;
    END IF;
END;
$function$;

REVOKE ALL ON FUNCTION public.review_submission(uuid,boolean) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.review_submission(uuid,boolean) TO authenticated;

CREATE OR REPLACE FUNCTION public.cancel_task(p_task_id uuid)
RETURNS numeric
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public','pg_temp'
AS $function$
DECLARE
    v_uid uuid:=auth.uid();
    v_t public.tasks%ROWTYPE;
    v_refund numeric(14,2):=0;
    v_sub record;
BEGIN
    IF v_uid IS NULL THEN RAISE EXCEPTION 'لازم تدخل بحسابك الأول'; END IF;

    SELECT * INTO v_t FROM public.tasks WHERE id=p_task_id FOR UPDATE;
    IF NOT FOUND THEN RAISE EXCEPTION 'الحملة مش موجودة'; END IF;
    IF v_t.advertiser_id IS DISTINCT FROM v_uid THEN RAISE EXCEPTION 'الحملة دي مش بتاعتك'; END IF;
    IF v_t.cancelled_at IS NOT NULL THEN RAISE EXCEPTION 'الحملة دي ملغية خلاص'; END IF;
    IF v_t.status NOT IN ('open','paused') THEN RAISE EXCEPTION 'الحملة دي مقفولة'; END IF;

    UPDATE public.tasks SET status='closed',cancelled_at=now()
     WHERE id=p_task_id;

    FOR v_sub IN
      SELECT s.id,s.member_id,s.reward
        FROM public.submissions s
       WHERE s.task_id=p_task_id AND s.status='pending'
       FOR UPDATE
    LOOP
      UPDATE public.submissions
         SET status='rejected',reviewed_at=now(),reviewed_by=v_uid
       WHERE id=v_sub.id;

      IF COALESCE(v_sub.reward,0)>0 THEN
        UPDATE public.wallets
           SET pending=pending-v_sub.reward,updated_at=now()
         WHERE user_id=v_sub.member_id AND pending>=v_sub.reward;
        IF NOT FOUND THEN
          RAISE EXCEPTION 'رصيد العضو المعلق غير كافٍ أو محفظته غير موجودة؛ تم إلغاء العملية بالكامل';
        END IF;
      END IF;
    END LOOP;

    v_refund:=COALESCE(v_t.escrow_remaining,0);
    IF v_refund>0 THEN
      PERFORM 1 FROM public.wallets WHERE user_id=v_uid FOR UPDATE;
      IF NOT FOUND THEN RAISE EXCEPTION 'محفظة صاحب الحملة غير موجودة'; END IF;

      UPDATE public.wallets
         SET campaign_available=campaign_available+v_refund,
             escrow=escrow-v_refund,
             updated_at=now()
       WHERE user_id=v_uid AND escrow>=v_refund;
      IF NOT FOUND THEN
        RAISE EXCEPTION 'الحجز الفعلي أقل من رصيد الحملة المسجل؛ لم يتم الإلغاء';
      END IF;

      INSERT INTO public.transactions(user_id,kind,amount,ref_id,note)
      VALUES(v_uid,'campaign_refund',v_refund,p_task_id,
             'مرتجع حملة ملغية — الرصيد غير المستخدم بعد تسوية التسليمات');
    END IF;

    UPDATE public.tasks SET escrow_remaining=0 WHERE id=p_task_id;
    RETURN v_refund;
END;
$function$;

CREATE OR REPLACE FUNCTION public.resume_task(p_task_id uuid)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public','pg_temp'
AS $function$
DECLARE
    v_uid uuid:=auth.uid();
    v_t public.tasks%ROWTYPE;
    v_member_status text;
    v_status_until timestamptz;
    v_pending numeric(14,2);
    v_occupied integer;
    v_required numeric(14,2);
    v_gap numeric(14,2);
    v_available numeric(14,2);
BEGIN
    IF v_uid IS NULL THEN RAISE EXCEPTION 'لازم تدخل بحسابك الأول'; END IF;

    SELECT p.status,p.status_until INTO v_member_status,v_status_until
      FROM public.profiles p WHERE p.id=v_uid FOR SHARE;
    IF v_member_status='banned'
       OR (v_member_status='suspended' AND (v_status_until IS NULL OR v_status_until>now())) THEN
      RAISE EXCEPTION 'حسابك موقوف، مش مسموح باستئناف الحملات';
    END IF;

    SELECT * INTO v_t FROM public.tasks WHERE id=p_task_id FOR UPDATE;
    IF NOT FOUND THEN RAISE EXCEPTION 'الحملة مش موجودة'; END IF;
    IF v_t.advertiser_id IS DISTINCT FROM v_uid THEN RAISE EXCEPTION 'الحملة دي مش بتاعتك'; END IF;
    IF v_t.status='open' THEN RETURN 'open'; END IF;
    IF v_t.status<>'paused' THEN RAISE EXCEPTION 'الحملة مش موقوفة عشان ترجع'; END IF;

    SELECT COALESCE(SUM(s.reward) FILTER(WHERE s.status='pending'),0)::numeric(14,2),
           COALESCE(SUM(s.units) FILTER(WHERE s.status<>'rejected'),0)::integer
      INTO v_pending,v_occupied
      FROM public.submissions s WHERE s.task_id=p_task_id;

    v_required:=ROUND(v_pending+GREATEST(v_t.slots-COALESCE(v_occupied,0),0)*v_t.reward,2);
    v_gap:=GREATEST(ROUND(v_required-COALESCE(v_t.escrow_remaining,0),2),0);

    IF v_gap>0 THEN
      SELECT campaign_available INTO v_available
        FROM public.wallets WHERE user_id=v_uid FOR UPDATE;
      IF NOT FOUND THEN RAISE EXCEPTION 'محفظة الحملات مش موجودة'; END IF;
      IF COALESCE(v_available,0)<v_gap THEN
        RAISE EXCEPTION 'رصيد الحملات غير كافٍ لتأمين المهمات المتبقية. مطلوب % ج.م',v_gap;
      END IF;

      UPDATE public.wallets
         SET campaign_available=campaign_available-v_gap,
             escrow=escrow+v_gap,
             updated_at=now()
       WHERE user_id=v_uid;

      UPDATE public.tasks SET escrow_remaining=escrow_remaining+v_gap
       WHERE id=p_task_id;

      INSERT INTO public.transactions(user_id,kind,amount,ref_id,note)
      VALUES(v_uid,'task_reserve',-v_gap,p_task_id,
             'إعادة تأمين الحملة قبل استئنافها');
    END IF;

    UPDATE public.tasks SET status='open' WHERE id=p_task_id;
    RETURN 'open';
END;
$function$;

COMMIT;
```

## 20261218065229 — live_prevent_duplicate_campaign_refunds_and_backfill_pending_ledger

```sql
CREATE OR REPLACE FUNCTION public.cancel_task(p_task_id uuid)
RETURNS numeric
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_t public.tasks%rowtype;
    v_approved_units integer := 0;
    v_left integer := 0;
    v_paid numeric := 0;
    v_rejected numeric := 0;
    v_refund numeric := 0;
    v_escrow numeric := 0;
    v_sub record;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'لازم تدخل بحسابك الأول';
    END IF;

    SELECT *
      INTO v_t
      FROM public.tasks
     WHERE id = p_task_id
     FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'الحملة مش موجودة';
    END IF;
    IF v_t.advertiser_id IS DISTINCT FROM v_uid THEN
        RAISE EXCEPTION 'الحملة دي مش بتاعتك';
    END IF;
    IF v_t.cancelled_at IS NOT NULL THEN
        RAISE EXCEPTION 'الحملة دي ملغية خلاص';
    END IF;
    IF v_t.status NOT IN ('open', 'paused') THEN
        RAISE EXCEPTION 'الحملة دي مقفولة';
    END IF;

    -- Approved rewards were paid out; rejected rewards were already returned.
    -- Neither may be refunded a second time during campaign cancellation.
    SELECT coalesce(sum(s.units) FILTER (WHERE s.status = 'approved'), 0)::integer,
           coalesce(sum(s.reward) FILTER (WHERE s.status = 'approved'), 0)::numeric,
           coalesce(sum(s.reward) FILTER (WHERE s.status = 'rejected'), 0)::numeric
      INTO v_approved_units, v_paid, v_rejected
      FROM public.submissions s
     WHERE s.task_id = p_task_id;

    v_left := greatest(coalesce(v_t.slots, 0) - v_approved_units, 0);

    IF v_left > 0 THEN
        v_refund := greatest(
            round(
                coalesce(v_t.pool_total, coalesce(v_t.reward, 0) * coalesce(v_t.slots, 0))
                - v_paid - v_rejected,
                2
            ),
            0
        );
    END IF;

    UPDATE public.tasks
       SET status = 'closed',
           cancelled_at = now()
     WHERE id = p_task_id;

    -- Reject pending submissions and release each member's pending bucket.
    FOR v_sub IN
        SELECT s.id, s.member_id, s.reward
          FROM public.submissions s
         WHERE s.task_id = p_task_id
           AND s.status = 'pending'
         FOR UPDATE
    LOOP
        UPDATE public.submissions
           SET status = 'rejected',
               reviewed_at = now(),
               reviewed_by = v_uid
         WHERE id = v_sub.id;

        IF coalesce(v_sub.reward, 0) > 0 THEN
            UPDATE public.wallets
               SET pending = pending - v_sub.reward,
                   updated_at = now()
             WHERE user_id = v_sub.member_id
               AND pending >= v_sub.reward;
            IF NOT FOUND THEN
                RAISE EXCEPTION 'رصيد العضو المعلق غير كافٍ أو محفظته غير موجودة؛ تم إلغاء العملية بالكامل';
            END IF;

            INSERT INTO public.transactions (user_id, kind, amount, ref_id, note)
            VALUES (v_sub.member_id, 'reject_release', -v_sub.reward, v_sub.id,
                    'الحملة اتلغت — تم إلغاء المكافأة المعلقة');
        END IF;
    END LOOP;

    -- Lock the advertiser wallet and cap refund to escrow actually held.
    IF v_refund > 0 THEN
        SELECT coalesce(w.escrow, 0)
          INTO v_escrow
          FROM public.wallets w
         WHERE w.user_id = v_uid
         FOR UPDATE;

        IF NOT FOUND THEN
            RAISE EXCEPTION 'محفظة صاحب الحملة غير موجودة؛ تم إلغاء العملية بالكامل';
        END IF;

        v_refund := least(v_refund, v_escrow);
    END IF;

    IF v_refund > 0 THEN
        UPDATE public.wallets
           SET campaign_available = coalesce(campaign_available, 0) + v_refund,
               escrow = greatest(coalesce(escrow, 0) - v_refund, 0),
               updated_at = now()
         WHERE user_id = v_uid;

        INSERT INTO public.transactions (user_id, kind, amount, ref_id, note)
        VALUES (
            v_uid,
            'campaign_refund',
            v_refund,
            p_task_id,
            format('مرتجع حملة ملغية — %s وحدة متبقية بعد التسويات', v_left)
        );
    END IF;

    RETURN v_refund;
END;
$function$;

create unique index if not exists transactions_credit_pending_ref_unique
  on public.transactions (ref_id)
  where kind = 'credit_pending' and ref_id is not null;

insert into public.transactions (user_id,kind,amount,ref_id,note)
select s.member_id,'credit_pending',s.reward,s.id,'مكافأة مستنية المراجعة'
from public.submissions s
where s.reward > 0
  and not exists (
    select 1 from public.transactions tr
    where tr.kind='credit_pending' and tr.ref_id=s.id
  );
```
