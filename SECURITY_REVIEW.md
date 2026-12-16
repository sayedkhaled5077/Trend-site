# TREND security review — working branch

Branch: `audit/permissions-approvals-hardening`

This review records frontend safeguards and the server-side checks that remain unverified. It is not a declaration that production is fully secure.

## Changes made on this branch

1. Withdrawal decisions now require `admin_decide_withdrawal` with the proof/note-capable signature. The frontend no longer falls back to legacy decision RPCs that cannot carry those fields.
2. Submission decisions now require `admin_review_submission`; the frontend no longer falls back to legacy `review_submission`.
3. The submission approval action is disabled unless the corresponding evidence row has `verification_status = 'verified'`. The handler repeats the check before sending the RPC.
4. Top-up approval is blocked in the UI unless a payment reference is present or a proof image has loaded and can be reviewed.

## Production/database verification still required

The repository snapshot does not contain a migrations directory or complete database schema. The checked-in `trend-sql.txt` is partial and does not define the following RPCs. Their live definitions and grants have not been inspected:

- `admin_review_submission`
- `admin_decide_withdrawal`
- `admin_topup_decide`
- `admin_credit` / `admin_debit`
- `admin_verify_all_accounts`
- `request_withdrawal` / `withdrawal_precheck`

Before merging/deploying, verify each security-sensitive RPC in the live database:

- Admin authorization is checked inside the function; never trust frontend route visibility.
- Any `SECURITY DEFINER` function pins `search_path` to trusted schemas.
- Execute is revoked from `PUBLIC` and `anon`, and granted only to intended roles.
- Wallet changes and state transitions are atomic, idempotent, and ledger-backed.
- Approval requires a valid pending state and the required evidence; duplicate/replayed decisions cannot credit twice.
- Rejection reasons, withdrawal transfer proof, and reviewer identity are persisted.
- Bulk account verification cannot approve accounts without individually sufficient evidence.
- RLS policies protect all user-owned rows; admin access is separately authorized.

## Important limits

- Frontend guards are defense-in-depth only. They can be bypassed by direct RPC calls unless the database enforces the same rules.
- Aggregate TikTok follower counts do not prove that a particular user followed a particular target. `inconclusive` or `manual_review` must not be treated as verified.
- No production database change, deployment, merge to `main`, or balance modification was performed as part of this review.
- No automated build/test run is recorded for this branch; the repository snapshot has no `package.json` or visible test configuration.


## Live database audit findings (read-only inspection)

A focused read-only audit of the live Supabase project confirmed:

- `guard_submission_approval()` blocks a transition to `approved` unless the latest verification check is exactly `verified`. The database trigger is the authoritative safeguard; frontend checks are supplementary.
- `review_submission()` locks the pending submission row and performs the wallet/ledger updates in the same transaction. Its approval update is covered by the trigger above.
- `tg_referral_payout()` only processes approved submissions and uses a unique `submission_id` conflict guard before crediting the referrer. This is an idempotency safeguard; keep the unique constraint in place.
- `admin_verify_all_accounts()` loops through every pending TikTok account request and calls `admin_verify_account()`, marking each account manually verified without individual evidence checks. This is unsafe for bulk approval.
- `admin_topup_decide()` credits campaign balance without checking `proof_path` or `pay_from` in the database. The frontend proof check is not sufficient as a security boundary.
- `topup_attach_proof()` checks the authenticated owner and pending request, but accepts an arbitrary non-empty path. It does not verify that the object exists in the expected Storage bucket or that the path is constrained to the member/request.
- `decide_withdrawal()` has PUBLIC execute and repeats an admin check internally. It should be restricted to the intended wrapper/owner execution path; do not remove the internal admin check.
- Several trigger functions have PUBLIC execute grants. Review and revoke unnecessary direct execute grants while preserving trigger execution.
- Sensitive tables have RLS enabled. Authenticated SELECT grants exist on several tables and are constrained by their RLS policies; this audit does not establish a public data-read path. Some anon grants shown are non-data privileges (TRUNCATE/REFERENCES/TRIGGER/MAINTAIN), not SELECT/INSERT/UPDATE/DELETE.

### Additional frontend safeguard

The bulk account-confirmation control has been disabled on this working branch. Individual manual verification remains available. This does not disable the live database RPC: `admin_verify_all_accounts()` must be safely changed or revoked in a separately approved database migration before the production system can be considered protected against direct RPC invocation.

### Remaining database blockers before production

1. Enforce top-up evidence in `admin_topup_decide()` using a verified payment reference or a validated Storage object path; do not trust a client-supplied arbitrary path.
2. Restrict `topup_attach_proof()` to a canonical path such as the authenticated member/request and validate the object in the private `topup-proofs` bucket.
3. Disable or redesign `admin_verify_all_accounts()` so it cannot mark accounts verified without per-account evidence and reviewer action.
4. Revoke unnecessary PUBLIC/anon execute grants from administrative and trigger functions, retaining only the grants needed by authenticated admin wrappers, service jobs, and PostgreSQL trigger execution.
5. Review schema CREATE privileges before relying on `search_path=public` in SECURITY DEFINER functions; do not mass-change search_path without reviewing every referenced object.

No live database changes, deployment, merge, or balance updates were performed by this audit.
## Follow-up live checks reported after the SQL hardening

The project owner ran read-only checks after applying the database hardening script. The returned results showed:

- admin_verify_all_accounts(text) contains the bulk-disable behavior.
- admin_topup_decide(uuid,boolean,text) includes a storage.objects evidence check.
- The submission approval trigger remains enabled.
- anon cannot execute decide_withdrawal(uuid,boolean).
- authenticated can execute topup_attach_proof(uuid,text), as required for member proof uploads.
- Neither anon nor authenticated has CREATE on schema public.
- app_secrets has RLS enabled, no policies, and no authenticated SELECT privilege.

These are read-only verification results supplied by the project owner; they do not constitute an independent connection to Supabase from this repository workflow.

### Remaining compatibility check before release

The frontend supports two top-up image naming paths:
- Before request creation: <member_id>/topup-<timestamp>-<random>.<ext>.
- After request creation: <member_id>/<request_id>.<ext>.

The database check confirmed a Storage object lookup exists, but the reported probe did not establish that the live admin_topup_decide path validator accepts both naming patterns. Verify that exact compatibility before production release. Also, a user-entered pay_from value is a review reference, not independent proof that funds arrived; an administrator must confirm receipt before approving a credit.

The detailed per-member administration view remains incomplete. The current page shows member status, balances, approved-task count, and linked accounts, but it does not yet provide a protected per-member history of submissions, withdrawals, top-ups, and ledger entries. Do not add those records by broad client-side table reads; first define or verify a narrowly scoped admin-only detail RPC with explicit authorization and bounded results.
