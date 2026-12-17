# TREND payment repair plan

Branch: `audit/permissions-approvals-hardening`

Status: investigation only; no production SQL is included in this plan yet.

## Goal

Harden top-up and withdrawal decisions at the database layer without changing existing wallet balances or rewriting historical ledger rows.

## Verified from owner-supplied live definitions

- `admin_topup_decide` locks the pending request, but currently accepts `pay_from` text instead of a valid proof object when the proof is missing/invalid.
- The top-up ledger row is inserted without `ref_id`.
- `topup_attach_proof` checks ownership, pending status, canonical member/request path, and Storage object existence.
- `decide_withdrawal` locks the request and checks pending status, but records `withdrawal_paid` or `withdrawal_refund` in the ledger.
- The distinct values currently present in ledger rows do not reveal every enum label declared by PostgreSQL.
- Storage policy output indicates withdrawal proof objects are expected under `<withdrawal_uuid>/...`; the frontend currently uploads to `<withdrawal_uuid>/<timestamp>.<ext>`.

## Required read-only facts before drafting executable SQL

1. Actual enum type name and full enum labels from `pg_type` and `pg_enum`.
2. Exact full definition and return type of the live proof-capable `admin_decide_withdrawal` function.
3. Existing duplicate counts grouped by `kind, ref_id` for candidate payment kinds, plus counts of null `ref_id` values.
4. Exact function signatures/grants for the RPCs to be replaced, to preserve intended callers and avoid accidentally broadening execution rights.

## Intended migration design (not yet executable)

- If the complete enum catalog confirms the withdrawal labels are absent, add the exact missing labels in a standalone migration step, commit it, and only then deploy functions that use them.
- Replace top-up approval so a successful approval requires a Storage object in private bucket `topup-proofs` at the canonical path `<member_id>/<request_id>.<jpg|png|webp>`; do not accept `pay_from` as proof. Keep `FOR UPDATE` and the pending-only transition.
- Link each top-up ledger entry to its request with `ref_id = topup_requests.id`.
- Replace the proof-capable withdrawal admin wrapper so it validates the path prefix `<withdrawal_id>/`, extension, bucket `pay-proofs`, and actual object existence before invoking the existing locked decision function. Rejection remains note-based and does not require a payout proof.
- Add a partial unique index for payment ledger idempotency only after the historical duplicate audit proves it will not reject legitimate existing rows. Candidate kinds must be confirmed against the actual enum and application semantics first.
- Preserve all existing balances and historical transactions. No data backfill or balance adjustment is part of the initial repair.

## Release gates

- Review generated SQL and function grants.
- Apply only after separate explicit approval for the live Supabase database.
- Test top-up approval with valid proof, missing proof, wrong-owner proof, wrong-request proof, and repeated decision.
- Test withdrawal approval with valid proof, missing proof, wrong-withdrawal proof, and repeated decision; test rejection/refund separately.
- Confirm transaction rows and wallet deltas are atomic and each request can settle only once.
- Keep PR draft/unmerged and do not deploy production until all gates pass.
