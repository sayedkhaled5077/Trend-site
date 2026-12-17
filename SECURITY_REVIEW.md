# TREND security review — working branch

Branch: `audit/permissions-approvals-hardening`

This review records frontend safeguards and selected live database checks. It is not a declaration that production is fully secure.

## Changes made on this branch

1. Withdrawal decisions require `admin_decide_withdrawal` with the proof/note-capable signature. The frontend no longer falls back to legacy decision RPCs that cannot carry those fields.
2. Submission decisions require `admin_review_submission`; the frontend no longer falls back to legacy `review_submission`.
3. Submission approval is disabled unless the corresponding evidence row has `verification_status = 'verified'`. The handler repeats the check before sending the RPC.
4. Top-up approval is blocked in the UI unless an uploaded proof image has loaded and can be reviewed; a user-entered payment reference alone is not accepted by the UI.
5. The bulk account-confirmation action and its dormant confirmation UI were removed from the frontend branch; individual manual review remains available.

## Live database audit findings (read-only inspection)

A focused read-only audit and subsequent owner-run checks confirmed:

- `guard_submission_approval()` blocks a transition to `approved` unless the latest verification check is exactly `verified`. The database trigger is the authoritative safeguard.
- `review_submission()` locks the pending submission row and performs wallet/ledger updates in the same transaction. Its approval update is covered by the trigger above.
- The legacy `settle_task()` SQL function independently calculates eligible approvals from aggregate campaign follower growth and an increase in a member account's total following count, then attempts to approve pending submissions and release wallet funds. The approval trigger should reject rows without a latest `verified` check, but this legacy path must be retired or rewritten to use the same per-submission verification workflow; do not rely on follower-count deltas as proof.
- `tg_referral_payout()` only processes approved submissions and uses a unique `submission_id` conflict guard before crediting the referrer. Keep the unique constraint in place.
- `admin_verify_all_accounts()` originally bulk-verified pending TikTok account requests without individual evidence checks. The owner later confirmed the live function contains the bulk-disable behavior. Verify its grants as well; frontend removal alone is not sufficient.
- `admin_topup_decide()` now checks that a proof object exists in the `topup-proofs` Storage bucket. A subsequent live definition inspection confirmed the path validator accepts both frontend formats: `<member_id>/<request_id>.<ext>` and `<member_id>/topup-<timestamp>-<random>.<ext>`, with `jpg/png/webp` extensions.
- The database top-up function still permits a non-empty `pay_from` reference as an alternative to an image. The frontend now requires a visible uploaded proof image, but direct RPC callers may bypass that UI check. Enforce the proof-object requirement in the database function before release.
- `topup_attach_proof()` checks the authenticated owner and pending request, but its earlier inspected definition accepted an arbitrary non-empty path without validating the Storage object or constraining the path. Recheck/fix this at the database layer before release.
- `decide_withdrawal()` originally had PUBLIC execute and repeats an admin check internally. The owner later confirmed anon cannot execute it. Recheck authenticated/PUBLIC grants and retain the internal admin check.
- Several trigger functions had PUBLIC execute grants. Review and revoke unnecessary direct execute grants while preserving trigger operation.
- Sensitive tables have RLS enabled. Authenticated SELECT grants on several tables are constrained by RLS policies; this audit did not establish a public data-read path.
- Neither anon nor authenticated has CREATE on schema `public`. `app_secrets` has RLS enabled, no policies, and no authenticated SELECT privilege.

These database observations were based on SQL results supplied by the project owner and inspected function definitions; they are not an independent database connection from this repository workflow.

## Remaining database blockers before production

1. Recheck `topup_attach_proof()` so it accepts only a canonical path owned by the authenticated member/request and validates the object in the private `topup-proofs` bucket. Also remove the `pay_from`-only approval route inside `admin_topup_decide()`.
2. Verify the final grants for administrative and trigger functions, especially `admin_verify_all_accounts()`, `decide_withdrawal()`, and trigger entry points. Revoke unnecessary PUBLIC/anon execution while preserving intended app/service/trigger behavior.
3. Enforce withdrawal payout proof requirements inside `admin_decide_withdrawal()` itself: validate that `p_proof` belongs to the pending withdrawal and references an existing object in the private `pay-proofs` bucket before marking it paid. The frontend now requires an uploaded proof image, but this is not sufficient against direct RPC calls.
4. Review all remaining SECURITY DEFINER RPCs, their fixed search paths, authorization checks, row locks, idempotency, and grants.
5. The detailed per-member administration view remains incomplete. The current page shows member status, balances, approved-task count, and linked accounts, but not a protected per-member history of submissions, withdrawals, top-ups, and ledger entries. Do not add broad client-side reads of sensitive tables; define and verify a narrowly scoped admin-only detail RPC with bounded results first.

## Build and release status

- The repository snapshot has no `package.json` or visible automated test configuration.
- Cloudflare's Workers Builds check for the current branch head `4acec7a165aa1d5ff3d5b1697c484601dabf39b8` completed successfully on 2026-12-17, and Cloudflare posted a preview deployment at `https://e62e4408-lingering-tree-1704.trendsite1.workers.dev`. This confirms the preview build/deployment completed, not that the site or its payment/database flows passed end-to-end tests.
- The pull request remains draft and unmerged. No production deployment or merge to `main` was performed as part of this review.
- Do not treat a green frontend check as proof of database security, nor a successful SQL definition check as proof that an end-to-end payment flow is safe.

## Important limits

- Frontend guards are defense-in-depth only. They can be bypassed by direct RPC calls unless the database enforces the same rules.
- Aggregate TikTok follower counts do not prove that a particular user followed a particular target. The legacy `account_verify_check()` flow still marks an account verified when its total following count increases; that is not target-specific proof and must be replaced with a reliable individual signal or documented manual verification before relying on it for payouts. The legacy `settle_task()` flow also uses aggregate campaign/member count deltas to select pending submissions for automatic approval and wallet settlement; keep the database approval trigger as a hard gate and retire this path before release. The setup SQL no longer bulk-marks legacy accounts as verified, but this change does not retroactively undo any earlier live backfill.
- A user-entered payment reference is not proof of settlement. Confirm funds independently before approving a top-up.
- No production balance changes or live deployment were performed by this review.
