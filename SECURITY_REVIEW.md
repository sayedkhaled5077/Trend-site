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
- The legacy `settle_task()` definition in the setup SQL independently approved pending submissions and released wallet funds using aggregate campaign follower growth and an increase in a member account's total following count. The setup SQL has now been changed to make this legacy function return 0 without approving or paying anything. This only affects databases where the updated SQL is actually applied; the live production function and all callers still require read-only verification and a separately approved migration.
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

## Latest branch hardening

- Commit `106389450dcaac601fd4efe60f9c3e25e8d09aae` updates the setup SQL so `account_verify_check()` cannot set `verified=true` from aggregate following-count changes. Unverified accounts receive a manual-review message instead.
- The same commit disables the legacy `settle_task()` implementation in the setup SQL; it now returns `0` and performs no approval, wallet, or ledger mutations.
- These are repository/setup-script changes only. They have not been applied to the live Supabase database. Do not treat the live system as protected by these changes until the exact SQL is reviewed and separately authorized for application.

## Build and release status

- The repository snapshot has no `package.json` or visible automated test configuration.
- Cloudflare's Workers Builds check for the current branch head `4acec7a165aa1d5ff3d5b1697c484601dabf39b8` completed successfully on 2026-12-17, and Cloudflare posted a preview deployment at `https://e62e4408-lingering-tree-1704.trendsite1.workers.dev`. This confirms the preview build/deployment completed, not that the site or its payment/database flows passed end-to-end tests.
- The pull request remains draft and unmerged. No production deployment or merge to `main` was performed as part of this review.
- Do not treat a green frontend check as proof of database security, nor a successful SQL definition check as proof that an end-to-end payment flow is safe.

## Important limits

- Frontend guards are defense-in-depth only. They can be bypassed by direct RPC calls unless the database enforces the same rules.
- Aggregate TikTok following counts do not prove that a particular user followed a particular target. The setup SQL now changes `account_verify_check()` to fail closed for unverified accounts and never set `verified=true` from a count increase; it preserves an already verified account so individually approved/manual records are not automatically revoked. This is a setup-script change only and does not alter the live database until separately applied. The setup SQL also disables the legacy `settle_task()` payout path by making it return 0. Before release, verify the live `guard_submission_approval()` trigger fires on UPDATE OF status (not only INSERT), and verify no cron, trigger, or external caller can settle tasks through another legacy route. The setup SQL no longer bulk-marks legacy accounts as verified, but none of these script changes retroactively undo earlier live verification or payout records.
- A user-entered payment reference is not proof of settlement. Confirm funds independently before approving a top-up.
- No production balance changes or live deployment were performed by this review.


## Payment-flow audit — owner-supplied live SQL results (2026-12-17)

The following are observations from SQL output supplied by the project owner. They are not changes to the live database.

### Confirmed findings

- The live `admin_topup_decide(p_id, p_approve, p_note)` function locks the pending top-up request and checks that it is still pending before processing. This protects that individual request from concurrent repeat decisions.
- That function accepts a non-empty `pay_from` text value as an alternative when a valid object in `topup-proofs` is absent. A reference string alone is not proof of settlement; the database should require an existing, owner/request-bound proof object before crediting campaign balance.
- The top-up ledger insert currently omits `ref_id`, so the transaction row is not explicitly linked to the originating top-up request.
- The live `topup_attach_proof(p_id, p_path)` checks the authenticated owner, pending status, canonical `<uid>/<request_uuid>.<ext>` path, and existence of the object in `topup-proofs`. The frontend's current top-up upload path matches that canonical format.
- The live `decide_withdrawal(p_withdrawal_id, p_approve)` locks the withdrawal and requires pending status. It updates the status and ledger in the same transaction. Its ledger insert references enum labels `withdrawal_paid` and `withdrawal_refund`.
- The supplied query of distinct values actually present in `transactions` returned `admin_adjust, approve, campaign_refund, credit_pending, reject_release, task_refund, task_release, task_reserve, topup`. This is a list of values currently used in rows; it does **not** establish the complete set of labels declared by the enum type. The enum's actual type name and complete labels must be queried from `pg_type/pg_enum` before any enum migration is drafted.
- The live top-up and withdrawal table indexes shown so far are primary keys and ordinary lookup indexes. No unique ledger idempotency index was shown. This alone does not prove duplicate payouts are possible because the RPCs also lock request rows and check pending status, but a request-linked ledger uniqueness rule may be appropriate after historical duplicates and all transaction kinds are audited.
- The storage policies supplied show member-scoped reads/uploads for `topup-proofs`, and admin-only writes plus withdrawal-owner/admin reads for `pay-proofs`. The withdrawal read policy expects the first path segment to equal the withdrawal UUID. The frontend currently uploads withdrawal proofs as `<withdrawal_uuid>/<timestamp>.<ext>`.

### Payment repair blockers before writing a production migration

1. Query the complete enum type name and all declared labels. Do not assume it is `transaction_kind` or `tx_kind`; the setup script references `public.tx_kind`, while the live catalog result has not yet shown the actual type name.
2. Fetch the exact live definition and return type of `admin_decide_withdrawal(uuid, boolean, text, text)` (or its actual signature). The wrapper must validate that `p_proof` belongs to the requested withdrawal and exists in `pay-proofs` before calling the state-changing decision function.
3. Before adding a unique constraint/index on `transactions.ref_id`, audit all existing rows grouped by `kind, ref_id`, identify which kinds legitimately share references, and decide whether a partial unique index for only `topup`, `withdrawal_paid`, and `withdrawal_refund` is compatible with existing history.
4. When revising `admin_topup_decide`, require the actual object at the canonical path for the same member and request, and write the request UUID to `transactions.ref_id`. Preserve the existing row lock and pending-status check.
5. Keep enum alteration separate from statements that use newly added labels, because PostgreSQL may require the new enum value to commit before it can be used.

No payment migration has been applied or included as executable SQL yet. This is intentional: the missing catalog facts and exact wrapper definition must be verified first. No wallet balances, historical transactions, production deployment, or PR merge were changed.


### Correction — complete live enum catalog received (2026-12-17)

The owner subsequently queried the enum labels through the `transactions.kind` column's actual type. The type is `public.tx_kind`, and the complete labels returned include both `withdrawal_paid` and `withdrawal_refund`. Therefore the earlier concern that the live withdrawal decision function references missing enum labels is withdrawn. No enum alteration is required for these two labels. The prior distinct-values query against transaction rows was not a complete enum catalog and must not be used to infer missing labels.


### Confirmed live withdrawal proof-wrapper gap (2026-12-17)

The owner supplied the complete live definition of `admin_decide_withdrawal(uuid, boolean, text, text)`. It checks admin status and requires a rejection note, then calls `decide_withdrawal` before updating `withdrawals.proof_path`. It does not validate that `p_proof` is non-empty, belongs under the requested withdrawal's UUID folder, uses an allowed image extension, or exists in Storage bucket `pay-proofs`. Consequently, the wrapper can mark a withdrawal paid and write an arbitrary/nonexistent proof path. Both operations occur in one database transaction, but that atomicity does not supply the missing evidence validation. The database wrapper must validate the proof object before calling `decide_withdrawal`; rejection should continue to require a note and should not require a payout proof.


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


### Withdrawal request RPC authentication (2026-12-17)

Live inspection confirmed `request_withdrawal(numeric,text,text)` was executable by `anon`, `authenticated`, and `service_role`, and had no explicit null-`auth.uid()` guard. A branch-only migration draft now rejects null auth immediately, qualifies table references, revokes `PUBLIC` and `anon`, and grants `authenticated`. Existing `service_role` execution is deliberately preserved for backend compatibility pending caller inventory. The website invokes this RPC from its authenticated member withdrawal flow. This migration has NOT been applied to live Supabase.


### Top-up request creation hardening draft (2026-12-17)

The owner supplied the live `request_topup(numeric,text,text,text)` definition and grants. The live function is authenticated-only, rejects a null auth UID, but permits a transfer-reference string without a proof object and only checks that a supplied proof path starts with the member UUID; it does not verify the exact object in `storage.objects`. It also validates the unrounded amount, allowing a positive sub-cent value to round to zero at insert time.

A review-only migration draft was added at `supabase/migrations/20261217_harden_topup_request.sql`. It requires a real object in `topup-proofs`, validates the current frontend draft path format `<member_id>/topup-<timestamp>-<random>.<jpg|png|webp>`, validates the rounded amount, and preserves authenticated-only execution. This matches the existing `app.js` draft upload flow. The migration has NOT been applied to live Supabase; no requests, balances, or production data were changed. Before application, test Storage naming and RLS on a non-production environment and verify the UI's draft upload can create and submit a request.


### Campaign cancellation authentication and refund safety review (2026-12-17)

A source review of the repository's cancel_task(uuid) definition found that its ownership check used advertiser_id <> auth.uid() without first rejecting a null UID. In PL/pgSQL, a comparison with NULL is not true, so an unauthenticated call could pass that ownership branch. The branch now includes a review-only migration at supabase/migrations/20261217_harden_cancel_task_auth.sql: it rejects null authentication, uses a null-safe ownership comparison, and aborts the transaction if a positive refund cannot be credited because the advertiser wallet row is missing. It preserves the existing reserved-pool refund calculation and authenticated-only grant. This finding is based on the repository SQL source; the current live function definition and grants still need confirmation before applying. NOT applied to live Supabase.


### Legacy decision helper cleanup (2026-12-17)

The branch app.js contained two unused helper functions that called the legacy review_submission and decide_withdrawal RPCs directly. Both functions had no call sites in the bundled source, but they were removed to reduce the chance of future code reintroducing a path around the proof/note-capable review wrappers. The active paths continue to use admin_review_submission and admin_decide_withdrawal. This is a branch-only frontend cleanup; it does not change live database grants or apply SQL.


### Campaign money RPC review (2026-12-17)

The owner supplied live definitions and EXECUTE grants for cancel_task, pause_task, resume_task, publish_task, transfer_to_campaign, and withdrawal_precheck. The live cancel/pause/resume owner checks compare advertiser_id <> auth.uid() without an explicit null-auth rejection; the three owner RPCs were hardened in branch drafts with an early auth.uid() guard, null-safe ownership checks, and task row locks for state transitions. The cancel_task draft was corrected to preserve the live behavior that rejects pending submissions, reduces their pending wallet amounts, caps the advertiser refund to actual escrow, and writes a campaign_refund ledger row. If a positive refund is expected but the advertiser wallet row is missing, the draft now aborts the entire cancellation transaction instead of silently closing without refund.

The live publish_task definition did not explicitly reject null auth before its wallet work. Its branch draft adds the guard, qualifies public references, and retains the existing price calculation and task_reserve ledger behavior. publish_like_task delegates to publish_task before any balance mutation, so the callee guard protects the money-changing path.

The live transfer_to_campaign catches and ignores all errors from inserting the transfer_to_campaign transaction after changing wallet balances. The branch draft removes that exception-swallowing block so a ledger failure aborts and rolls back the wallet update atomically. These changes are branch-only drafts; none has been applied to live Supabase.

withdrawal_precheck already rejects null auth and inserts a deduction only when one does not exist. A concurrency review remains open: verify whether deductions.submission_id has a UNIQUE constraint/index before deciding whether simultaneous prechecks can create duplicate deductions.


### Withdrawal precheck concurrency verification (2026-12-17)

The owner confirmed the live partial unique index deductions_submission_once on public.deductions(submission_id) WHERE submission_id IS NOT NULL. A separate branch-only migration, supabase/migrations/20261217_harden_withdrawal_precheck.sql, row-locks eligible submissions in stable ID order, inserts each deduction with ON CONFLICT (submission_id) WHERE submission_id IS NOT NULL DO NOTHING, and debits the wallet only when INSERT ... RETURNING confirms that this transaction created the deduction row. This uses the live partial unique index as the final concurrency guard, so a concurrent losing call cannot debit again. The migration also preserves authenticated-only execution and explicitly rejects null auth. It remains unapplied; test with concurrent sessions in non-production before release.


### Administrative RPC authorization review (2026-12-17)

The owner supplied the live definitions and grants for `admin_credit`, `admin_debit`, `admin_decide_withdrawal`, and `admin_topup_decide`, plus catalog EXECUTE results for the financial RPC set.

- The catalog shows `anon` cannot execute the listed administrative RPCs. The exception in the set is `request_withdrawal`, whose ACL includes PUBLIC EXECUTE (`{=X/postgres}`) and therefore reports `anon_execute = true`. The existing branch draft `20261217_harden_withdrawal_request_auth.sql` revokes PUBLIC/anon and grants authenticated only, with an explicit null-auth guard. It is not applied to production.
- `admin_credit` and `admin_debit` both call `is_admin()` before wallet mutation, validate amount and bucket, require a note, and write an `admin_adjust` ledger row. `admin_debit` locks the wallet row before checking and subtracting funds; `admin_credit` uses a single atomic UPDATE. Confirm the live `is_admin()` implementation and its grants before release.
- `admin_decide_withdrawal` calls `public.is_admin()` and requires a rejection note, but the supplied live definition invokes `decide_withdrawal` before writing `proof_path` and does not validate the proof object. The branch draft `20261217_harden_withdrawal_proof.sql` requires a withdrawal-scoped path and an exact existing object in `pay-proofs` before calling the decision function. It is not applied to production.
- `admin_topup_decide` verifies the caller's profile role is admin and locks the pending request, but the supplied live definition still permits a non-empty `pay_from` string instead of a valid proof object. The branch draft `20261217_harden_topup_approval.sql` removes this fallback, locks the exact Storage object, rejects proof reuse, and records the top-up request UUID in `transactions.ref_id`. It is not applied to production.
- All these RPCs are SECURITY DEFINER and executable by authenticated users, so their internal authorization checks remain essential. The owner-supplied definitions show checks in the four admin wrappers; they do not by themselves establish the safety of nested helpers.

Next verification: inspect the exact live definitions of `public.is_admin()` and `public.decide_withdrawal(uuid, boolean)`, including their EXECUTE grants. Confirm the helper independently enforces admin authorization and performs its status, wallet, and ledger changes atomically. No live SQL, balance, merge, or production deployment was performed by this review.


### Withdrawal decision helper review (2026-12-17)

The owner supplied the live definitions and ACLs for `is_admin()` and `decide_withdrawal(uuid, boolean)`.

- `is_admin()` checks the caller's `auth.uid()` against `profiles.id` and requires `role = 'admin'`. Its live EXECUTE ACL is limited to `postgres` and `authenticated`.
- `decide_withdrawal()` independently calls `is_admin()`, locks the withdrawal row, and rejects missing or already-decided requests. It is SECURITY DEFINER but its live ACL grants EXECUTE only to `postgres`, so direct authenticated/anon invocation is not allowed; the admin wrapper invokes it under its SECURITY DEFINER owner.
- Approval writes a `withdrawal_paid` ledger marker with amount zero. This is consistent with the observed request flow where the amount is reserved at request time; the marker records settlement and must not debit the wallet a second time.
- Rejection credits the wallet and writes the refund ledger row in the same database transaction. However, the supplied live function did not verify that the wallet UPDATE matched a row; a missing wallet could therefore allow the request to become rejected without restoring the reserved amount.
- Both functions used `SET search_path TO 'public'` and unqualified object references. The branch draft explicitly qualifies objects and sets `search_path = public, pg_temp`.

A branch-only migration draft was added at `supabase/migrations/20261217_harden_decide_withdrawal_atomic.sql`. It preserves the narrow direct EXECUTE contract for `decide_withdrawal` (postgres only), preserves authenticated/postgres access to `is_admin()`, rejects a NULL decision and invalid withdrawal amount, and aborts a rejection/refund if the wallet row is missing. The zero-value paid ledger marker is retained intentionally. This draft has not been applied or tested against live Supabase.

Next test gate: on a non-production database, test approval, rejection/refund, missing wallet rollback, repeated decisions, null decision, and proof-wrapper behavior together. Confirm the app's actual wallet constraints and that the SQL migration applies cleanly before any production approval.


### Top-up proof attachment and bulk account verification review (2026-12-17)

The owner supplied the live definitions and EXECUTE ACLs for both functions.

- `topup_attach_proof(uuid,text)` is SECURITY DEFINER and executable by `authenticated` and `postgres` only; no PUBLIC or anon grant was shown. It rejects a null auth UID, selects only a pending top-up request owned by the caller and locks that row, requires the canonical `<uid>/<request_uuid>.(jpg|png|webp)` path, verifies the exact object exists in `topup-proofs`, and updates only that caller's still-pending request. This closes the earlier documentation concern that the function accepted an arbitrary path without checking Storage. No function-body repair is indicated by the supplied definition.
- `admin_verify_all_accounts(text)` is SECURITY DEFINER, checks `public.is_admin()`, then unconditionally raises an exception stating bulk verification is disabled. Its direct EXECUTE ACL is postgres-only. The live definition and grant therefore enforce both the admin check and disabled behavior; no additional branch migration is indicated.
- `topup_attach_proof` uses `SET search_path TO 'public'`, but the supplied body schema-qualifies application tables and the `auth.uid()` call. A future cleanup could standardize it to `public, pg_temp`; this audit did not identify an exploitable unqualified application-object reference in the supplied body.

These are read-only observations from SQL output supplied by the project owner. They do not change the live database.


### Submission review balance and wallet hardening draft (2026-12-17)

The owner supplied the live `review_submission(uuid, boolean)` definition and the constraints on `wallets`, `tasks`, and `submissions`.

- The live schema enforces nonnegative wallet buckets (`available`, `pending`, `escrow`, and `campaign_available`), positive task/submission rewards, and foreign keys from submissions to members/tasks. These constraints prevent persisted negative balances and orphaned submission references, but they do not guarantee that both required wallet rows exist or that the pending/escrow amounts are sufficient.
- The live review function already locks the pending submission and performs wallet/ledger/status changes transactionally. It did not explicitly reject a NULL decision, check that the task row was found, lock both wallets, or verify that each wallet update affected exactly one row.
- A branch-only migration draft was added at `supabase/migrations/20261217_harden_review_submission.sql`. It rejects null auth/input, confirms the task exists, locks the task and both wallet rows (in stable user-ID order), requires both wallets to exist, checks sufficient pending/escrow amounts, and verifies each wallet UPDATE changed exactly one row. Ledger entries and submission status remain in the same transaction. It does not disable or bypass the existing approval-verification trigger; the approved status update must still pass that trigger.
- The migration revokes PUBLIC/anon execution and grants the helper to authenticated users; the admin wrapper continues to call it under its SECURITY DEFINER owner after its own admin check.

This is a review-branch SQL draft only. It has not been applied to Supabase or tested against a non-production database. Before release, confirm the live approval trigger is active on status updates and run approve/reject, missing-wallet, insufficient-balance, repeated-review, and NULL-decision tests in staging. No live balances or submission statuses were changed.

## TikTok follow screenshot evidence workflow (draft migration)

A branch-only migration, `supabase/migrations/20261217_tiktok_follow_manual_evidence.sql`, and matching frontend changes add a manual evidence path for TikTok follow submissions:

- Members must attach a JPG/PNG/WEBP screenshot (maximum 5 MiB) before submitting a TikTok follow task.
- The screenshot is uploaded to the private `submission-proofs` bucket under the authenticated member/task folder. Storage insert is owner-scoped; reads are restricted to the owner or an admin.
- `attach_submission_evidence()` associates the uploaded object with the member's latest pending submission for the selected task/account and marks its latest verification check `manual_review` / `manual_evidence`.
- Admins can view the private screenshot and call `admin_review_submission_evidence()` to record an explicit review. Only an admin acceptance sets the verification row to `verified`; the existing database approval guard remains authoritative.
- This screenshot is supporting evidence of the displayed account state, not cryptographic proof of when the follow action occurred. Human review remains necessary.

The migration is a draft on this branch only. It has NOT been applied to Supabase, and the frontend change has NOT been deployed. Before production use, test against a non-production database, confirm the `submit_task_pending` RPC populates `submissions.tiktok_account_id` as expected, confirm the Storage policies/bucket, and test the full upload/review/approval path. Do not mark submissions verified manually or bypass the approval trigger.


### Manual TikTok evidence rejection UI update (2026-12-17)

The admin pending-submission panel now exposes a separate evidence-review rejection action alongside acceptance. The reviewer must enter a reason of at least three characters; the frontend passes that reason to `admin_review_submission_evidence(p_submission_id, false, p_note)`, and the database function independently enforces the same minimum. Rejecting an image leaves the submission pending and does not approve/reject the task or move wallet funds. The admin can request a replacement image and review again. The updated `app.js` passed a JavaScript syntax compilation check. This is a branch-only change; it has not been deployed.


### Follow-up security and ledger consistency review (2026-12-17)

A second live-database review found that the SECURITY DEFINER function `public.ig_snapshot(uuid,text)` was executable by anon and accepted an arbitrary member UUID without checking that the caller owned that member record. The app does not call this RPC. A new branch-only migration, `20261217_harden_exposed_rpc_privileges.sql`, scopes the function to the authenticated owner or an admin and restricts its RPC execution to authenticated users. The same migration narrows other user-scoped RPCs to authenticated callers, adds missing authentication guards to legacy submission and phone-code functions, and removes API-role execution from trigger/event-trigger handlers. The public `quote_price` function is intentionally left public because it returns only a pricing quote.

The review also found two wallet-consistency edge cases in the draft repairs: campaign cancellation could clamp a member's pending balance to zero when the wallet row or reserved amount was missing, and withdrawal precheck could record a deduction while clamping an insufficient available balance. The branch drafts now fail the whole transaction in those cases, so neither a deduction nor a partial cancellation can be committed without the corresponding wallet movement. The top-up approval draft now rejects a NULL decision explicitly.

A grant compatibility correction was made to `20261217_harden_withdrawal_request_auth.sql`: it revokes PUBLIC/anon access but explicitly preserves `service_role` execution, matching the intended backend compatibility noted in the earlier review.

All of these remain branch-only changes. They have not been tested on a Supabase development branch or applied to production. The three SECURITY DEFINER views flagged by Supabase remain under review; they currently have authenticated-only SELECT grants and intentionally expose the task-board projection, while `my_campaign_posts` filters by `auth.uid()`. Do not change them to security-invoker until the effect of the profiles RLS policy on advertiser names and the frontend task board has been tested.


## Latest read-only advisor review (2026-12-18)

- The live security advisor still reports 22 anonymous-executable SECURITY DEFINER functions because branch migrations have not been applied. Review of the privilege migration found one omission: `request_withdrawal(numeric,text,text)`. The branch migration now explicitly revokes PUBLIC/anon and grants EXECUTE to authenticated, matching the frontend RPC call. `quote_price` intentionally remains public because it returns only a pricing quote.
- The live advisor reports three owner-executed views: `task_board`, `task_board2`, and `my_campaign_posts`. They are not granted to anon; authenticated users can SELECT. The task-board migration restricts both task-board views to `status = 'open'`; `my_campaign_posts` is filtered to `advertiser_id = auth.uid()`. They remain owner-executed because authenticated users do not have direct SELECT on all underlying task/profile columns. This still appears in the advisor and must be treated as a documented residual risk, not as a clean advisor result.
- The advisor reports eight RLS-enabled tables without policies: `admin_section_views`, `app_secrets`, `follower_reads`, `member_reads`, `post_like_reads`, `referral_payouts`, `submission_verification_checks`, and `verify_rejections`. Do not add broad policies just to silence the warning; inspect each table's intended access and keep inaccessible/internal tables closed unless a verified application path requires access.
- Five functions have mutable search paths: `site_settings_touch`, `_parse_followers`, `_parse_following`, `tg_sub_approved_at`, and `_parse_post_likes`. These need separate body/trigger review before changing their configuration.
- This review was read-only against production. No live grants, policies, wallet rows, or transactions were changed.


## Migration packaging and additional hardening (2026-12-18)

- All 14 SQL migrations in this PR now have unique, ordered numeric versions (`202612180001` through `202612180014`). The earlier duplicate `20261217` / `20261218` prefixes were replaced so a migration runner will not encounter duplicate version identifiers.
- The withdrawal RPC now accepts only the three methods exposed by the current UI: `vodafone`, `instapay`, and `bank`. Unknown or null methods are rejected before any wallet mutation.
- The five advisor-flagged functions have fixed search paths set to `pg_catalog`. The trigger functions use schema-qualified `auth.uid()` where needed; the parser routines use built-ins only.
- The phone-code RPCs remain an incomplete feature: the live function stores a hash but does not send an SMS, and the current frontend does not call either phone-code RPC. Do not describe phone verification as operational until an SMS provider, rate limits, and an end-to-end test are configured. No SMS provider was configured as part of this PR.
- The live project does not currently expose `supabase_migrations.schema_migrations` (read-only check returned no relation). Therefore the repository migration runner's applied-history state is not established. Do not run `supabase db push` or manually paste these files into production until the project's migration baseline and deployment method are reconciled.

- `update_my_profile()` now clears `phone_verified` whenever the stored phone number changes, so a previous verification cannot carry over to a new number. The current frontend still has no SMS verification flow; that feature remains unconfigured.

- Added a matching Instagram withdrawal-precheck hardening migration (`202612180015`): it locks pending approved submissions, inserts a deduction through the existing partial unique index, and debits the wallet only when that unique deduction was newly inserted and sufficient available balance exists. This closes the gap where the TikTok precheck was idempotent but the Instagram precheck still used `greatest(..., 0)` and could record a deduction without collecting the full amount.

- Added `202612180016_serialize_task_submissions.sql`: `submit_task_pending` now locks the task row before checking remaining slots and inserting a pending submission. This serializes concurrent submissions against each other and against task cancellation, preventing multiple requests from claiming the same final slot. The migration preserves the existing one-unit submission, verified-account requirement, wallet reservation, and manual-verification flow.

- Added `202612180017_review_submission_lock_order.sql`: submission review now locks the parent task before locking the submission, matching `cancel_task` and `submit_task_pending`. This removes the identified task/submission lock-order inversion that could otherwise cause avoidable deadlocks during simultaneous review and cancellation. Wallet rows are then locked in stable user-id order.
- Cross-checked the withdrawal method allow-list against `app.js`: `vodafone`, `instapay`, and `bank` match the UI. Cross-checked top-up proof upload naming and accepted image extensions against `app.js`; the migration's request proof path pattern matches the current uploader (`topup-<timestamp>-<random>.(jpg|png|webp)`).
- Live `transactions` columns confirm `ref_id` is nullable UUID and the table currently has only its primary-key index plus `(user_id, created_at DESC)`. A duplicate scan for non-NULL `(kind, ref_id)` returned no rows; no historical rows were changed and no uniqueness constraint was added in this pass.

- Storage review (live, read-only): `pay-proofs` and `topup-proofs` are private buckets with 5 MiB limits and JPEG/PNG/WebP MIME allow-lists. `pay-proofs` object reads are scoped to admins or the withdrawal owner based on the first folder segment; writes/updates/deletes are admin-only. `topup-proofs` insert/read/update/delete policies scope member access to the caller's first folder segment, with admin read access. These match the current upload paths in `app.js`.
- The live database does **not** currently contain the `submission-proofs` bucket (`storage.buckets` count = 0). The branch's migration `202612180011_tiktok_follow_manual_evidence.sql` creates it as private with a 5 MiB image allow-list, and migration `202612180014_harden_submission_evidence_scope.sql` narrows member uploads to `<member_uuid>/<task_uuid>/<filename>` and a pending member-owned TikTok-follow submission. Since these migrations are branch-only, the live app's TikTok evidence upload will remain unavailable until the migration set is deliberately applied; do not claim the feature is live.
- Cross-checked the submission evidence upload path in `app.js`: it uses `<user_uuid>/<task_uuid>/<timestamp-random>.<ext>`, matching the hardened bucket policy and attachment RPC path checks in migration 14.

- Latest live Supabase Security Issues scan (read-only, after branch changes) is still reporting 3 critical `SECURITY DEFINER` views (`my_campaign_posts`, `task_board`, `task_board2`), 22 anon-executable SECURITY DEFINER functions, 90 authenticated-executable SECURITY DEFINER functions, 5 mutable-search-path functions, and leaked-password protection disabled. These findings are expected to remain on production until the reviewed branch migrations are applied; the scan does not validate branch-only SQL. Do not mark production secured based on GitHub commits alone. Advisor details: https://supabase.com/docs/guides/database/database-linter?lint=0010_security_definer_view and https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable.


### First-admin bootstrap concurrency hardening (2026-12-18)

- A live read-only privilege inventory found that `claim_admin(text)` was executable through the PUBLIC grant (and therefore appeared executable by anon/service_role), although its body already rejects a NULL `auth.uid()` and requires the one-time setup code.
- The live `profiles` indexes do not include a uniqueness rule for `role = 'admin'`. The existing check-then-update flow could therefore race if two authenticated users submit the correct bootstrap code at nearly the same time before either transaction commits.
- Added branch-only migration `202612180018_serialize_admin_bootstrap.sql`. It takes a transaction-scoped advisory lock before checking whether another admin exists, validates the setup code, verifies the caller profile update, and restricts direct execution to authenticated callers (explicitly revoking PUBLIC, anon, and service_role).
- The migration has not been applied to production or tested against a non-production database. Before applying it, verify the existing `app_secrets.admin_code` hash format and test two concurrent first-admin claims, wrong code, missing code, already-existing admin, and missing profile rollback.
- This does not rotate or reveal the admin setup code and does not change any existing admin role or wallet.


### Admin RPC review and wallet-credit atomicity (2026-12-18)

- Re-queried live function ACLs: the reviewed `admin_*` RPCs are not executable by `anon`; authenticated execution is guarded in the function bodies by `is_admin()` or an equivalent direct profile-role check. `admin_verify_all_accounts` remains disabled (always raises) and has no client-role EXECUTE grant.
- Reviewed sensitive live admin routines: `admin_credit`, `admin_debit`, `admin_verify_account`, `admin_unverify_account`, `admin_set_member_status`, `admin_message_member`, `admin_broadcast_notification`, support moderation/reply, verification rejection, top-up decision and withdrawal decision. Role checks are present. `admin_debit` locks its wallet row; the original `admin_credit` only checked existence before updating, so a concurrent wallet removal could theoretically leave a ledger row without the corresponding balance update.
- Added branch-only migration `202612180019_harden_admin_credit_atomicity.sql`: locks the target wallet row, rounds once and rejects a zero-after-rounding amount, checks the wallet update succeeded, then writes the matching `admin_adjust` ledger row in the same transaction. It retains the existing admin authorization, amount ceiling, bucket choices and note requirement.
- Live `claim_admin` uses a 64-character lowercase SHA-256 hex value in `app_secrets.admin_code`; this metadata was checked without reading or disclosing the secret. Migration 18's hash comparison is compatible with that format.
- Live `account_verify_check` is already owner-scoped and explicitly returns manual-review guidance; live `settle_task` returns 0 and has no direct trigger references. Neither function was modified in this pass.
- No production DDL or data was changed. Migrations 18 and 19 are branch-only and still require non-production concurrency/rollback tests before deployment.


### RLS table grants, scheduled verifier and default ACL review (2026-12-18)

- Rechecked every public base table's RLS state, policies and API-role table grants. Tables with RLS enabled but no policies (`app_secrets`, `follower_reads`, `member_reads`, `post_like_reads`, `referral_payouts`, `submission_verification_checks`, `verify_rejections`, `admin_section_views`) have no ordinary anon/authenticated row-operation grant, or in the case of `admin_section_views` only SELECT with no applicable policy. No broad policies were added.
- Existing authenticated direct writes to `site_settings` remain protected by the admin-only ALL policy. Public SELECT is filtered to non-sensitive settings (excludes `rate_%` and `margin_pct`). `support_messages` direct INSERT/SELECT is constrained to the caller's own row or admin. Other user-facing SELECT policies remain owner/admin scoped.
- Found a separate excessive-privilege issue: default ACLs created by role `postgres` in schema `public` grant `TRUNCATE`, `REFERENCES`, and `TRIGGER` to `anon` and `authenticated` on new tables; existing tables inherited the same non-row-level privileges. These capabilities are not needed by the frontend and are not governed by RLS. Added branch-only migration `202612180020_revoke_excess_table_privileges.sql` to revoke those three privileges from API roles on existing public tables and in future postgres-created public tables, preserving ordinary DML grants and service_role grants.
- Reviewed the active `trend-auto-verify` Edge Function and its scheduled caller. The function requires the dedicated secret header, caps request size and batch limit, and invokes `process_internal_verification` using the server secret. The database RPC is executable only by service_role (not anon/authenticated). Its current implementation marks pending checks `inconclusive` or `manual_review`; it does not mark them `verified`, approve submissions, or credit wallets. Therefore the cron job named `trend_auto_verify` is misleadingly named but is not an automatic approval/payout path in the inspected live definition. Do not disable it without considering the pending-check cleanup workflow.
- The active cron jobs also refresh follower/member reads and like reads; no cron command directly calls `settle_task` or an admin payout RPC.
- No production objects, grants, schedules, balances, or records were changed. Migration 20 is branch-only and requires deployment-role/default-privilege testing before use.


- PostgreSQL 17 also exposes the `MAINTAIN` table privilege (ACL code `m`). The default ACL inspection showed it was granted alongside `TRUNCATE`, `REFERENCES`, and `TRIGGER`. Migration 20 therefore revokes all four non-row-level privileges from `anon` and `authenticated` on existing public tables and in future postgres-created public tables. It leaves normal DML grants and service_role permissions intact.
- Rechecked public schema privileges: API roles have USAGE but not CREATE, so they cannot create objects in `public`.
- The three live owner-executed views still need the branch migration 12 before their task visibility is corrected in production. The live definitions currently include tasks based on baseline presence rather than `status = 'open'`; this is a confirmed production finding, not yet deployed.


### Legacy task submission RPC retired (2026-12-18)

- Live `public.submit_task(uuid, integer, text)` was still executable by authenticated users and its body inserted submissions without setting `tiktok_account_id`. The `tg_require_verified_account` trigger explicitly skips rows with a NULL account id, so this legacy RPC could bypass the verified-account requirement enforced by the current `submit_task_pending` flow.
- Searched the current PR's `app.js`: the only submission RPC call is `submit_task_pending`; there are no calls to legacy `submit_task`.
- Added branch-only migration `202612180021_retire_legacy_submit_task.sql` revoking EXECUTE from PUBLIC, anon, authenticated, and service_role. The function body and historical submissions are preserved; current frontend flow remains unchanged.
- Production remains unchanged until migrations are safely reconciled and deployed.


### Disposable test plan

- Added `SECURITY_TEST_PLAN.md` with authorization, ACL, bootstrap concurrency, campaign, submission, proof, top-up, withdrawal, admin wallet, trigger, and scheduled-verification regression cases.
- This is a checklist, not evidence that the tests have passed. The project still needs a reconstructed disposable PostgreSQL 17/Supabase baseline before any migrations can be meaningfully applied or exercised.


### Additional concurrency and default-ACL findings (2026-12-18)

- Confirmed the live `add_tiktok_account(text)` checks the five-account limit with a count-then-insert sequence but had no per-member serialization. Concurrent requests could pass the count check together. Added branch-only migration `202612180022_serialize_tiktok_account_additions.sql`, which takes a transaction-scoped advisory lock derived from the authenticated member UUID before counting/inserting, preserves the username validation and initial following refresh, and retains authenticated-only RPC execution.
- Confirmed the existing unique index on `(member_id, lower(username))` already prevents duplicate usernames; the advisory lock addresses the separate five-account cap race.
- Default ACL caveat: the live database has public-table default ACLs for both `postgres` and `supabase_admin`. The connected `postgres` role is not a member of `supabase_admin`, so it cannot alter that role's default privileges. Migration 20 can revoke excess privileges from existing public tables (all 25 are owned by postgres) and prevent recurrence for postgres-created tables, but it cannot change the separate `supabase_admin` default ACL. This residual is documented rather than attempting an unauthorized role change.
- The live referral payout trigger has a unique constraint on `referral_payouts(submission_id)` and uses `ON CONFLICT DO NOTHING` before wallet/ledger writes, providing idempotency for duplicate approval events. This still requires concurrency regression testing on a disposable database.


### Confirmed live API exposure requiring migration deployment (2026-12-18)

- Re-ran the live Supabase Security Issues scan. It still reports 3 SECURITY DEFINER views, 22 anon-executable SECURITY DEFINER functions, 90 authenticated-executable SECURITY DEFINER functions, 5 mutable-search-path functions, and leaked-password protection disabled. The database migration registry is empty; none of the branch migrations have been applied.
- Confirmed a concrete data exposure in live `public.ig_snapshot(uuid,text)`: it is SECURITY DEFINER, executable by `anon`, and its current body filters only by caller-supplied `p_member` and `p_ig_id` without checking `auth.uid()` or admin status. An unauthenticated caller can therefore request another member's Instagram account snapshot fields (username, current/baseline follows, delta, checked timestamp). Migration 4 replaces it with an authenticated owner/admin check and revokes anon execution, but that fix is branch-only.
- Confirmed the live `task_board` and `task_board2` views are owner-executed, accessible to authenticated users, and filter by baseline presence rather than task status. This can expose paused/closed campaign task details to signed-in members. Migration 12 adds `status='open'`; that fix is also branch-only.
- `my_campaign_posts` is owner-executed but its predicate is `advertiser_id = auth.uid()` and it returns only the caller's own post URL and like metrics. Keep its access model under review; do not widen its predicate.
- The current app reads `task_board2` and `my_campaign_posts` directly. A full conversion of these views to SECURITY INVOKER requires a carefully scoped base-table grant/RLS design or authenticated RPC replacements; do not flip `security_invoker` blindly because the current app has no SELECT grant on `tasks`, and its board count subquery depends on rows hidden by the current submissions RLS policy.
- Priority: deploy the already-reviewed ig_snapshot and task-board restrictions only after the migration baseline is reconciled and a disposable regression test is available. Until then, treat the Instagram snapshot RPC exposure and closed-task visibility as live production findings.


- The 22-function anon advisor count includes trigger/event-trigger handlers (which are not ordinary callable RPCs) and client RPCs that already reject a NULL `auth.uid()`. The key confirmed direct data leak is `ig_snapshot`; migration 4 also revokes anon access from the other client RPCs and internal trigger handlers while retaining public `quote_price`.
- The live `request_phone_code` implementation does not send SMS (it contains a TODO and only stores a hash). Migration 4 adds an authenticated-user check, but the phone-verification flow still needs a configured SMS provider and rate limiting before it should be considered a usable verification feature.


### Admin balance UI bucket mismatch corrected in branch (2026-12-18)

- The live admin balance UI sends `p_bucket='campaign'` for campaign funds and `p_bucket='available'` for member earnings. The live `admin_credit` and `admin_debit` routines accepted only `campaign` or `earnings`, so the earnings selection failed despite the UI offering it.
- Updated branch migration 19 to accept the UI's `available` value and retain `earnings` as a backward-compatible alias.
- The same migration now hardens both credit and debit: validate after rounding, lock the target wallet, check the row update, and write the matching ledger entry in the same transaction. Debit checks the rounded amount before subtracting.
- This is a branch-only correction. It has not been executed against production; the disposable regression plan covers both bucket values and both directions.


### TikTok like URL validator corrected (2026-12-18)

- The live `publish_like_task` URL checks used `\\.` inside standard-conforming SQL string literals, which caused valid TikTok domains to fail the regex. Read-only SQL tests returned false for both a valid `www.tiktok.com` video URL and a valid `vm.tiktok.com` short URL.
- Updated branch migration 1 to replace escaped dots with the regex character class `[.]`, add an explicit authenticated-user guard, preserve the existing TikTok-only behavior, and retain the current RPC signature/grants.
- Read-only SQL checks against the corrected domain regex returned true for both valid domains and false for fake/lookalike domains. This tested the regex expression, not the full function or transaction flow.


### Remaining workflow/policy checks (2026-12-18)

- Repository-wide text inspection of the current app, HTML, SQL guide, worker config, and payment repair notes found no call to `withdrawal_precheck_ig`. The app calls only `withdrawal_precheck`. Migration 15 therefore hardens a dormant/legacy RPC, not an active frontend flow; keep it only if Instagram withdrawal prechecks are still a supported backend entry point.
- The active TikTok precheck is called from the withdrawal UI and is covered by migration 8.
- The inactive-member trigger currently blocks new `submissions` and `withdrawals`, but there is no corresponding trigger on `tasks`. The live `publish_task` and `transfer_to_campaign` routines do not check `member_state`, and `resume_task` likewise has no status check. A suspended advertiser may therefore still transfer funds, publish, or resume campaigns if their wallet permits it. Whether suspension should block all advertiser actions is a product-policy decision; do not silently change this behavior until the owner confirms the intended rule. Pausing/cancelling campaigns may need to remain available to release funds safely.


### Confirmed suspended-member campaign policy implemented in branch (2026-12-18)

- Owner decision: an actively suspended member may create new campaigns, but may not resume paused campaigns or transfer earnings into campaign funds.
- Updated migration 1 accordingly: `publish_task` and its `publish_like_task` wrapper remain available to authenticated suspended members (subject to normal balance/validation checks); `resume_task` and `transfer_to_campaign` reject an active suspension. Permanent-ban behavior for campaign creation was not decided here; the existing separate ban rules remain unchanged.
- `pause_task` and `cancel_task` remain available to the campaign owner so an already-running campaign can be stopped or cancelled and escrow safely released.
- A timed suspension whose `status_until` is in the past is treated as active, matching the existing `member_state` logic. The new checks also block permanent bans from resume/transfer, without changing campaign-creation behavior for bans.
- These checks are branch-only and have not been deployed or runtime-tested.


## Production verification update — 2026-12-18 (supersedes older observations above)

This section records direct checks performed against the connected live Supabase project after the latest production hardening. Earlier entries in this document are historical snapshots and should not be read as the current live state where they conflict with this section.

### Current live security and storage state

- The private Storage bucket `submission-proofs` now exists with a 5 MiB limit and JPEG/PNG/WebP allow-list. Its authenticated INSERT policy restricts uploads to the caller's own first folder segment, the task UUID as the second folder segment, an image extension, and a matching pending submission owned by that caller. Its SELECT policy permits the owner or admin. No member UPDATE/DELETE policy was found; the frontend uses non-upsert uploads with unique names.
- The private `topup-proofs` and `pay-proofs` buckets also exist with the same 5 MiB image allow-list.
- The live `task_board` and `task_board2` definitions now filter to `status = 'open'`; `my_campaign_posts` filters by `advertiser_id = auth.uid()`. All three views are selectable by authenticated users but not by anon. They remain SECURITY DEFINER and are still reported by the Supabase linter. Do not flip them to SECURITY INVOKER blindly: authenticated has no direct SELECT grant on `tasks`, and the task-board count subquery depends on rows hidden by submissions RLS. Any replacement must preserve correct global slot counts while exposing only the intended task-board projection.
- A current privilege scan found exactly one anon-executable SECURITY DEFINER function: `quote_price(text,text,integer)`, the intentionally public, read-only price calculator. The prior 22-function anon count was stale and included internal/trigger functions or pre-hardening grants.
- Eighty-five SECURITY DEFINER functions are executable by authenticated users. Most are user-scoped or admin-scoped in their bodies. The three with no obvious `auth.uid()` / `is_admin()` text guard are `admin_exists()`, `quote_price(...)`, and `verify_target_username()`; the frontend references the admin-existence and verification-target helpers, and their outputs are limited to a boolean, public price quote, and configured verification target respectively. Continue reviewing function bodies and grants rather than bulk-revoking authenticated execution.
- The `site_settings` multiple-permissive-policy warning is caused by the general read policy plus the admin ALL policy. The read policy excludes `rate_%` and `margin_pct`; writes remain admin-only.
- Supabase still reports three SECURITY DEFINER view findings, leaked-password protection disabled, 17 RLS init-plan performance findings, and the overlapping `site_settings` policy warning. Leaked-password protection requires enabling the setting in the Supabase Auth dashboard; no connected tool in this workflow can change that Auth setting.
- The pending wallet bucket currently matches pending submission rewards for every member (zero mismatches).

### Additional rollback-only payment tests

- A positive top-up approval with a real-shaped Storage object and member-scoped path credited the campaign bucket exactly once and wrote one linked `topup` ledger row. A second pending request reusing that proof path was rejected before credit. Both test requests, objects, ledger rows, and wallet changes were rolled back.
- A positive withdrawal payout with a matching object in `pay-proofs` reached `paid`, stored the proof path and admin note, and wrote a zero-amount settlement ledger row without a second wallet debit. A rejection test reached `rejected`, returned the reserved amount to the available bucket, and wrote the refund ledger row. These tests used synthetic withdrawals and were rolled back; no real payout or member funds were changed.
- A post-test read confirmed no rollback test top-ups, withdrawals, Storage objects, tasks, submissions, or ledger rows remain.

### Preview deployment status

- The audit branch is synced with the latest `main` commit (0 commits behind); the PR remains draft and unmerged.
- The isolated preview workflow runs on audit-branch pushes and checks `node --check app.js`, required static assets, and the deployment target before checking Cloudflare credentials.
- The first workflow attempt stopped at credential preflight because the repository Actions secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` were empty. A subsequent run passed the static asset checks and `node --check app.js`, then failed at the same credential preflight because the secrets remain empty. The deploy step was skipped; no preview deployment occurred.
- No production Worker deployment, PR merge, campaign reopen, or live payout was performed.
