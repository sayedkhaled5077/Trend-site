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
- The complete enum catalog for the live `transactions.kind` column confirms its type is `public.tx_kind` and includes `withdrawal_paid` and `withdrawal_refund`; no enum alteration is needed.
- Storage policy output indicates withdrawal proof objects are expected under `<withdrawal_uuid>/...`; the frontend currently uploads to `<withdrawal_uuid>/<timestamp>.<ext>`.

## Required read-only facts before drafting executable SQL

1. Exact full definition and return type of the live proof-capable `admin_decide_withdrawal` function.
2. Existing duplicate counts grouped by `kind, ref_id` for candidate payment kinds, plus counts of null `ref_id` values.
3. Exact function signatures/grants for the RPCs to be replaced, to preserve intended callers and avoid accidentally broadening execution rights.

## Intended migration design (not yet executable)

- No enum migration is required for `withdrawal_paid` or `withdrawal_refund`; both labels are confirmed present in `public.tx_kind`.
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


### Confirmed live withdrawal wrapper finding

The live `admin_decide_withdrawal(p_withdrawal_id, p_approve, p_note, p_proof)` checks admin authorization and a minimum rejection note, but calls `decide_withdrawal` before writing `proof_path`. It does not validate the proof path or confirm an object exists in `pay-proofs`. This means a paid state can be committed with a blank, unrelated, or nonexistent proof path. Repair must validate a non-empty path under `<withdrawal_id>/`, allow only `.jpg`, `.png`, or `.webp`, and confirm exact object existence in `storage.objects` for bucket `pay-proofs` before calling the locked decision function. For rejection, preserve the note requirement and clear proof_path without requiring an image.


### Withdrawal proof SQL draft added (not applied)

A review-only migration draft is now present at `supabase/migrations/20261217_harden_withdrawal_proof.sql` on the audit branch. It requires an authenticated admin, a non-empty proof for approval, a path scoped to the exact withdrawal UUID with JPG/PNG/WEBP extension, and an exact matching object in Storage bucket `pay-proofs` before calling `decide_withdrawal`. Rejection still requires a note and clears proof_path. The migration also explicitly preserves the authenticated-only RPC grant. **This file has not been run against live Supabase; no database, wallet, transaction, or production state has been changed.** It still needs SQL review and live schema/permission validation before any application.


### Historical duplicate audit update (2026-12-17)

The owner ran the grouped duplicate check on `transactions` for non-null `ref_id`, grouped by `kind, ref_id`, and reported **no rows returned**. This is evidence that the queried non-null reference groups currently have no duplicates. It does not cover rows with `ref_id IS NULL`, nor does it prove that all transaction kinds use the intended reference semantics. Keep the proposed unique index deferred until the null-reference audit and per-kind semantics are reviewed.


### Null transaction-reference audit update (2026-12-17)

The owner reported these existing `transactions` rows with `ref_id IS NULL`: `admin_adjust = 6`, `campaign_refund = 5`, and `topup = 2`; no other kinds appeared in the grouped result. Do not create a blanket NOT NULL constraint or unique index over all transactions. The six `admin_adjust` rows may legitimately lack a linked request reference, but must be confirmed against the admin-adjustment semantics. The five `campaign_refund` and two `topup` rows need historical review before any backfill; preserve all rows and balances, and do not infer their references. Future top-up approvals should write the originating top-up request UUID into `ref_id`; historical rows remain unchanged unless individually reconciled from reliable source records.


### Confirmed live top-up approval gap and branch repair draft (2026-12-17)

The owner supplied the live `admin_topup_decide(uuid, boolean, text)` definition. It currently permits approval using a non-empty `pay_from` even when no valid proof object exists, and inserts the `topup` ledger row without `ref_id`. The audit branch now contains `supabase/migrations/20261217_harden_topup_approval.sql`, which requires an actual member-scoped proof object in `topup-proofs`, rejects reuse of one proof path across multiple requests, writes the top-up request UUID to `transactions.ref_id`, and preserves authenticated-only execution. The existing UI uploads either a canonical request path or a unique draft path; the SQL draft accepts both formats while checking exact object existence and preventing cross-request reuse. The branch `app.js` now requires an uploaded image before submitting a top-up request and clarifies that the transfer number is supplemental only. These are branch-only drafts; no live SQL or production deployment has occurred.

The historical audit found 2 `topup` rows with null `ref_id`; leave them unchanged pending individual reconciliation. The non-null duplicate query returned no rows, but a unique index is still deferred until transaction-reference semantics are reviewed by kind.


### Proof-object concurrency hardening review (2026-12-17)

A code review identified a check-then-use race in the first payment migration drafts: a Storage proof object could potentially be deleted after existence validation but before the transaction completed; top-up proof reuse checks could also race when two different pending requests were approved concurrently against the same object. The branch drafts were updated to select the exact matching `storage.objects` row `FOR UPDATE` before proceeding. For top-ups, this serializes approvals that reference the same object before checking whether another request already uses its path. For withdrawals, it holds the exact proof object row through the payout decision transaction. These changes are branch-only and have not been applied or tested against live Supabase; verify that the deployed Storage schema/permissions and runtime behavior support this row lock before release.


### Top-up request creation finding and draft (2026-12-17)

The live `request_topup` function allows reference-text-only requests and does not confirm that a supplied proof path exists in `topup-proofs`. It checks the raw amount before rounding, so a positive amount below half a cent can become zero after rounding. The current frontend uploads a draft object named `<member_id>/topup-<timestamp>-<random>.<ext>` before invoking the RPC. A review-only migration now validates that exact format, requires the matching Storage object, validates the rounded amount, and preserves authenticated-only grants. Draft path: `supabase/migrations/20261217_harden_topup_request.sql`. NOT applied to live Supabase.


### Campaign cancellation auth/refund draft (2026-12-17)

Source review identified a null-auth ownership-check weakness in cancel_task(uuid): comparing the advertiser UUID with a null auth.uid() does not evaluate to true. A branch-only draft, supabase/migrations/20261217_harden_cancel_task_auth.sql, now rejects unauthenticated callers, performs a null-safe owner check, and rolls back cancellation if a positive refund cannot be credited to an existing wallet row. It does not change historical balances or run on live Supabase. Confirm the deployed function and grants, then test owner, non-owner, anonymous, no-refund, and positive-refund cases in a non-production project before release.


### Legacy RPC helper cleanup (2026-12-17)

Removed unused app.js helper functions that directly invoked legacy review_submission and decide_withdrawal RPCs. The active UI paths continue to use the newer proof/note-capable wrappers. No database grants or production state were changed.


### Campaign money RPC hardening drafts (2026-12-17)

Based on the live definitions supplied by the owner, branch-only drafts now harden cancel_task, pause_task, resume_task, and publish_task against null-auth calls; pause/resume lock the task row while checking and changing state. The cancel_task replacement preserves the deployed pending-submission rejection, pending-wallet decrement, and escrow-capped refund behavior, and fails closed if a positive refund cannot be credited. The transfer_to_campaign replacement removes a broad exception handler that could hide a failed ledger insert after balances changed; the ledger insert now participates in the same transaction and any failure rolls the balance update back. Not applied to live Supabase. Before release, test owner/non-owner/anonymous cases, cancellation with pending submissions, escrow below calculated refund, and forced ledger-insert failure in non-production.

Open concurrency check: inspect the unique indexes/constraints on deductions.submission_id to determine whether withdrawal_precheck is protected from concurrent duplicate deductions.


### Withdrawal precheck concurrency hardening (2026-12-17)

The live index deductions_submission_once is UNIQUE on submission_id for non-null values. The branch now includes a separate withdrawal_precheck migration that locks eligible submissions, inserts deductions using the matching partial-index ON CONFLICT target, and updates the wallet only when a new deduction row was actually inserted. This avoids a second wallet debit when concurrent precheck calls race. Not applied to live Supabase; concurrent-session testing remains required.

 
### Internal withdrawal helper hardening draft (2026-12-17)

The owner supplied the live `is_admin()` and `decide_withdrawal(uuid, boolean)` definitions and grants. The helper already checks admin status, locks the withdrawal, rejects repeat decisions, and performs status, wallet, and ledger changes in one transaction. Its direct EXECUTE grant is postgres-only. A missing wallet row on rejection was not detected, however, so the function could mark a request rejected without returning the reserved amount. The approval ledger row uses amount zero intentionally because the amount was reserved when the withdrawal request was created.

The branch-only draft `supabase/migrations/20261217_harden_decide_withdrawal_atomic.sql` qualifies object references, sets a safer explicit search path, rejects NULL decisions and invalid amounts, checks that the refund wallet UPDATE affected a row, and raises to roll back the entire rejection if the wallet is missing. It preserves postgres-only direct execution of `decide_withdrawal` and authenticated/postgres execution of `is_admin()`. Not applied to live Supabase.


### Top-up proof attachment and bulk verification checks (2026-12-17)

The owner supplied the live definitions and grants:

- `topup_attach_proof(uuid,text)` is callable by authenticated users and postgres only. It enforces authenticated ownership, pending status with a row lock, the exact member/request proof path, and exact object existence in `topup-proofs`. No body repair is currently indicated.
- `admin_verify_all_accounts(text)` checks `public.is_admin()` and always raises the bulk-verification-disabled exception. Its EXECUTE ACL is postgres-only. No body or grant repair is currently indicated.

This confirms the earlier open review notes about these two functions. It is a read-only verification, not a live database change.
