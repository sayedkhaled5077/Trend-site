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
