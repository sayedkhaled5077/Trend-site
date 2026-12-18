# Security and Financial-Flow Test Plan

Status: test plan only. No tests in this document have been executed against production.

## Preconditions

1. Reconstruct a disposable test database from the exact production schema baseline and the reviewed branch migrations. The live project currently has no usable `supabase_migrations.schema_migrations` history, so do not run `supabase db push` or paste the numbered files into production until the baseline/deployment path is reconciled.
2. Use PostgreSQL 17 / Supabase local or a separate disposable project. Use synthetic users, synthetic wallets, and synthetic payment proofs only.
3. Never use production member IDs, payment proofs, access tokens, or wallet records as test fixtures.
4. Capture the schema version and migration checksums before and after each test run.

## Required regression tests

### Authorization and API grants

- Anonymous requests cannot execute any sensitive SECURITY DEFINER RPC; `quote_price` is the only intentionally public pricing RPC.
- Authenticated non-admin cannot execute admin actions successfully, including wallet credit/debit, member suspension, account verification, top-up approval, withdrawal decision, support moderation, and evidence review.
- Authenticated admin can use the intended admin RPCs.
- `process_internal_verification` is executable only by `service_role`; it cannot mark a check verified, approve a submission, or alter a wallet.
- Legacy `submit_task(uuid,integer,text)` returns permission denied for anon, authenticated, and service_role. The current `submit_task_pending` flow remains available to authenticated members.
- API roles have no `TRUNCATE`, `MAINTAIN`, `REFERENCES`, or `TRIGGER` privilege on public tables. New tables created by postgres in public do not receive those privileges by default.
- API roles cannot CREATE objects in schema public.

### First-admin bootstrap

- Two different authenticated users submit the valid first-admin code concurrently: at most one becomes admin.
- Wrong code, blank code, missing code row, and missing profile all fail without changing roles.
- When an admin already exists, another user cannot claim admin.
- Verify the stored admin code remains a 64-character lowercase SHA-256 hex digest; never log or expose the code.

### Campaign and task lifecycle

- Owner can publish, pause, resume, and cancel only their own campaign.
- Non-owner and anonymous calls fail.
- Publishing debits campaign_available, moves the correct pool to escrow, creates one task, and writes one matching ledger entry; forced ledger failure rolls back the wallet and task changes.
- Cancellation rejects pending submissions, releases only the escrow actually held, and rolls back all changes if a member or advertiser wallet is missing.
- Closed/paused tasks do not appear in task_board/task_board2.
- Two members race for the final task slot: no more than the available units can be reserved.

### Submission review and proof

- Submission approval requires the latest verification check to be `verified`.
- Evidence upload is limited to the member/task folder and an existing pending TikTok-follow submission.
- A proof object cannot be reused for a different submission.
- Missing, mismatched, or deleted proof blocks approval.
- Admin approval/rejection updates submission, wallets, and both ledger entries atomically.
- Race review_submission against cancel_task and verify no deadlock, duplicate settlement, or negative wallet balance.

### Top-ups and withdrawals

- A top-up approval requires an existing, member-scoped proof object; proof reuse is rejected; request decision and wallet credit/ledger insert happen once.
- A rejected top-up does not change the wallet or ledger.
- Withdrawal request rejects invalid methods, invalid amounts, insufficient available balance, and inactive members.
- A withdrawal creates one hold and one matching ledger entry.
- A withdrawal cannot be decided twice; rejection refunds once; approval requires a valid payout proof and does not refund the hold.
- Concurrent duplicate withdrawal-precheck calls create at most one deduction per submission and never overdraw available balance.

### Admin wallet adjustments

- Concurrent admin_credit calls serialize on the target wallet row.
- Each successful credit produces exactly one matching wallet increase and one `admin_adjust` ledger row.
- Missing wallet, invalid bucket, zero-after-rounding amount, invalid amount, and missing note all fail without a ledger-only write.
- admin_debit cannot reduce either balance below zero.

### Scheduled verification and triggers

- The active `trend-auto-verify` endpoint rejects missing/wrong secret, non-POST requests, invalid JSON, oversized bodies, and limits outside 1..200.
- The internal verification RPC only moves pending checks to inconclusive/manual_review based on internal rules; it never approves a submission or credits funds.
- Referral payout trigger is idempotent under concurrent approval events and creates at most one payout per submission.
- Inactive-member triggers block new submissions and withdrawals for suspended/banned members.

## Final acceptance gates

- All tests above pass on the disposable database.
- Re-run Supabase security/performance advisors and compare against the reviewed baseline.
- Review the final SQL diff and generated schema diff.
- Confirm migration ordering and deployment baseline; do not use `db push` while migration history is unresolved.
- Take a verified database backup and arrange a rollback window before any production change.
- Apply production changes only after the owner explicitly approves the exact migration set and deployment method.


### Account-limit concurrency

- Start with a synthetic member linked to four TikTok accounts.
- Launch two authenticated `add_tiktok_account` calls concurrently with different valid usernames.
- Exactly one request may succeed; the member must end with five linked accounts, not six.
- Repeat with five existing accounts: both requests must fail without adding rows.
- Verify duplicate usernames still fail through the existing unique index and the first-following snapshot is created for each successful new account.

### Default ACL ownership caveat

- Verify excess privileges are removed from existing postgres-owned public base/partitioned tables and future postgres-created tables.
- Separately inspect the `supabase_admin` default ACL. The connected `postgres` role cannot alter it because it is not a member of `supabase_admin`; do not mark this acceptance item complete until an authorized owner reviews that role's defaults.


### Confirmed live exposure regressions

- Anonymous `ig_snapshot(member_uuid, ig_user_id)` must fail with permission denied after migration 4; it must not return another member's username, current/baseline counts, delta, or checked timestamp.
- An authenticated member may read only their own Instagram snapshot; another member may not read it; an admin may read it only if the intended support/admin workflow requires that access.
- Anonymous users cannot execute the account, phone, withdrawal, submission, campaign, or admin RPCs. `quote_price` is the sole intentionally public SECURITY DEFINER RPC.
- After migration 12, `task_board` and `task_board2` return only tasks with `status='open'`; paused and closed tasks are absent. Verify the current app still loads the open task board.
- `my_campaign_posts` returns only rows whose `advertiser_id` equals the authenticated caller; a second member cannot retrieve the first member's post URLs or like metrics.
- Review whether the three views can be replaced by narrowly scoped SECURITY INVOKER views or guarded authenticated RPCs without breaking the task board. Do not blindly set `security_invoker=true`: the current app reads the views directly and the underlying task/submission/profile grants and RLS policies do not currently support that execution model.


### Admin balance adjustment compatibility and atomicity

- From the current admin UI, add and subtract from both dropdown choices: `campaign` and `available`.
- Verify `available` maps to `wallets.available`; legacy `earnings` is accepted as an alias; `campaign` maps only to `wallets.campaign_available`.
- Each successful adjustment changes exactly one wallet bucket and inserts exactly one `admin_adjust` ledger row with the same rounded amount and correct sign.
- Invalid bucket, missing wallet, missing note, zero-after-rounding amount, insufficient debit balance, or forced ledger insert failure must leave both wallet and ledger unchanged.
- Run concurrent credit/debit operations against the same wallet and confirm row locking prevents lost updates or negative balances.


### TikTok like-campaign URL validation

- Verify the corrected regex accepts `https://www.tiktok.com/@creator/video/123456789` and `https://vm.tiktok.com/AbCdEf/`.
- Verify it rejects lookalike domains such as `https://tiktokXcom.evil.test/...` and `https://not-tiktok.com/...`.
- Confirm an anonymous caller cannot invoke `publish_like_task`; an authenticated advertiser with sufficient campaign balance can create a TikTok like task.
- Confirm an Instagram like request still returns the existing "not available" message and no wallet/ledger/task changes occur.
- Confirm failure in `refresh_post_likes` rolls back the task, escrow movement, and ledger entry.


### Suspended/banned advertiser campaign policy

- With an active suspension (status=suspended and status_until NULL/future), verify creating a new follow campaign succeeds when normal validation and campaign balance checks pass.
- Verify creating a new TikTok like campaign also remains available under the same conditions.
- Verify resuming an owned paused campaign fails with the suspension message.
- Verify transferring any amount from earnings/available to campaign balance fails and both wallet buckets and ledger remain unchanged.
- Verify pause and cancel remain available to the owner; cancellation returns only the correctly refundable escrow and does not bypass pending-submission handling.
- For status=banned, do not infer creation behavior from the suspended-member rule; confirm the intended permanent-ban policy with the owner before changing or asserting it. Resume and transfer are currently blocked in the branch.
- Repeat with an expired timed suspension: resume and transfer follow the active-member behavior, matching `member_state`.

- Suspension race regression: run `admin_set_member_status` concurrently with `resume_task` and `transfer_to_campaign`. The profile row lock must serialize the operations: if suspension commits first, resume/transfer must reject; if resume/transfer obtains the profile lock first, the admin status update must wait until that operation completes. No operation may proceed based on a stale pre-suspension status read.

### Manual-only withdrawal verification (TikTok and Instagram)

- Submit a withdrawal while following counts match the task snapshots: the request is created as pending and is visible to administrators.
- Submit a withdrawal when one or more account following counts are lower than their task snapshots: the request is still created as pending for manual admin review; the member is not blocked by an automatic count comparison.
- Verify the withdrawal request path does not call `followAudit`, `withdrawal_precheck`, or `withdrawal_precheck_ig`.
- Call the legacy `withdrawal_precheck()` and `withdrawal_precheck_ig()` RPCs as the authenticated owner: both must return deducted=0 and must not insert into `deductions` or update `wallets`.
- Confirm that no withdrawal-time process automatically approves, rejects, or deducts a member's earnings based on follower-count deltas. Only the administrator's existing manual withdrawal decision may pay or reject/refund the held amount.
- Verify the member-facing confirmation states that the request is pending manual administrative review.
- Confirm all wallet balances and transaction history remain unchanged by the retired precheck functions.

### Admin withdrawal manual-review visibility

- The `admin_withdrawals()` RPC returns each withdrawal's member-supplied review note, while still rejecting non-admin callers.
- The admin withdrawal queue visibly labels every pending request for manual review and displays the stored note.
- A missing note still displays a safe default instruction to inspect the member's task/account history manually.
- Confirm the withdrawal admin RPC exposes no extra member-private fields beyond its existing queue fields plus the note.
- Confirm approved/rejected decisions still require the existing admin decision RPC and proof rules; displaying a review note must not approve or reject a withdrawal.

### Exact withdrawal-note ownership and concurrency

- `request_withdrawal` returns a withdrawal UUID; the client passes that exact UUID to `set_withdrawal_note`.
- A member can update the note only on a pending withdrawal whose `member_id = auth.uid()`; attempts to target another member's request update zero rows.
- A note cannot be attached to a different pending request when two requests are created close together.
- If saving the optional note fails, the client still reports the withdrawal as successfully submitted and explicitly says the note was not saved; it must not invite a duplicate withdrawal submission.
- Verify `set_last_withdrawal_note` is no longer called by the client.

### Manual account confirmation workflow
- A member can request manual confirmation only for an account owned by auth.uid(); a foreign account UUID must fail.
- Repeating a request within one hour returns the existing pending message and does not create duplicate notifications.
- The admin account queue lists every unverified account, including accounts without a prior request, and sorts requested accounts first.
- Confirming an account requires admin authorization, locks the account row, sets verified/verified_manual/verified_by/verified_at, clears stale request/rejection state, and sends one member notification.
- Two concurrent admin confirmation attempts cannot create duplicate confirmation notifications or overwrite each other's decision.
- Rejecting a pending account request requires a real pending request, records the rejection and reason, and notifies the member; an unrequested account cannot be rejected through the request-rejection RPC.
- Unverifying an account requires admin authorization and a row lock, clears verification fields, and notifies the member.
- Verify a non-admin cannot call any admin account decision RPC; anon cannot execute them.

### Manual task-submission decisions (including missing/inconclusive checks)
- Admin queue displays every pending submission, including submissions with no verification-check row and submissions marked inconclusive/manual_review.
- An admin can approve a pending submission after manually reviewing the linked account/task, even if automated verification is missing or inconclusive; the admin must enter a review note of at least 3 characters.
- The admin decision RPC creates or updates the latest verification row as admin_manual_review, records reviewer/time/note, then calls the existing locked review_submission settlement in the same transaction.
- An admin rejection requires a reason of at least 3 characters and records reviewer/time/note; it does not require a verified check.
- Non-admin and anonymous callers cannot execute admin_review_submission.
- Repeating approval/rejection, or racing two admin decisions for one submission, must result in exactly one terminal status and one settlement only.
- For approval, the member pending balance decreases once, available increases once, advertiser escrow decreases once, and exactly one approve plus one task_release ledger row are written with ref_id = submission UUID.
- For rejection, the member pending balance decreases once, advertiser escrow decreases once, campaign_available increases once, and exactly one reject_release plus one task_refund ledger row are written with ref_id = submission UUID.
- If any wallet row is missing, reserved balance is insufficient, ledger insert fails, or the approval guard fails, the whole decision rolls back with no partial wallet or ledger changes.
- An admin manual approval note is stored in the verification review record and submissions.owner_note; no external automated verification is represented as successful.
