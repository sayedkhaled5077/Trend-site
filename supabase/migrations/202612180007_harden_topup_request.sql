-- Harden member top-up request creation.
-- REVIEW ONLY: committed to the audit branch; NOT applied to live Supabase.
-- The current UI uploads a draft proof to <member_id>/topup-<timestamp>-<random>.<ext>
-- before calling request_topup, so this function validates that exact object.

begin;

create or replace function public.request_topup(
    p_amount numeric,
    p_note text default null,
    p_pay_from text default null,
    p_proof_path text default null
)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $function$
declare
    v_uid uuid := auth.uid();
    v_id uuid;
    v_amount numeric;
    v_pay text;
    v_proof text;
begin
    if v_uid is null then
        raise exception 'لازم تدخل بحسابك الأول';
    end if;

    -- Validate the rounded value, not the unrounded input.
    v_amount := round(coalesce(p_amount, 0), 2);
    if v_amount <= 0 then
        raise exception 'اكتب مبلغ صحيح';
    end if;
    if v_amount > 100000 then
        raise exception 'المبلغ كبير أكتر من المسموح';
    end if;

    v_pay := nullif(btrim(coalesce(p_pay_from, '')), '');
    v_proof := nullif(btrim(coalesce(p_proof_path, '')), '');

    -- A real proof image is mandatory; transfer-reference text is supplementary only.
    if v_proof is null then
        raise exception 'صورة إثبات التحويل مطلوبة';
    end if;

    -- Match the draft-upload naming scheme used by app.js and keep it in the caller's folder.
    if v_proof !~ (
        '^' || v_uid::text || '/topup-[0-9]+-[A-Za-z0-9]+\.(jpg|png|webp)$'
    ) then
        raise exception 'مسار صورة التحويل غير صالح أو لا يخصك';
    end if;

    -- Confirm the exact object exists in the private top-up proof bucket.
    if not exists (
        select 1
          from storage.objects o
         where o.bucket_id = 'topup-proofs'
           and o.name = v_proof
    ) then
        raise exception 'صورة إثبات التحويل مش موجودة في مخزن الملفات';
    end if;

    insert into public.topup_requests (
        member_id, amount, note, pay_from, proof_path
    )
    values (
        v_uid,
        v_amount,
        nullif(btrim(coalesce(p_note, '')), ''),
        left(v_pay, 200),
        v_proof
    )
    returning id into v_id;

    return v_id;
end;
$function$;

-- Preserve the live authenticated-only execution surface.
revoke all on function public.request_topup(numeric, text, text, text)
    from public, anon, service_role;
grant execute on function public.request_topup(numeric, text, text, text)
    to authenticated;

commit;
