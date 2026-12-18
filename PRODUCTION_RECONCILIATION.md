# Production migration reconciliation — 2026-12-18

## Scope and safety

This document records the current comparison between the live Supabase migration registry and the GitHub branch `audit/permissions-approvals-hardening`.

- Supabase project: `tcxegebyoxpshjosbxow`
- Repository: `sayedkhaled5077/Trend-site`
- Branch: `audit/permissions-approvals-hardening`
- Pull request: #1 (keep draft and unmerged)
- Production database: PostgreSQL 17.12

**Do not replay the branch migrations against production.** Production has its own migration registry and direct hotfix history. The live registry names and timestamps are authoritative; branch files are a source archive, not a byte-for-byte replay plan.

## Live Supabase migration registry

The live registry currently contains 45 entries:

| Version | Registered migration |
|---|---|
| 20261218063936 | live_harden_review_submission_lock_order |
| 20261218063939 | live_manual_admin_account_and_submission_review |
| 20261218063942 | live_disable_automatic_withdrawal_deductions |
| 20261218064007 | live_harden_mutable_search_paths |
| 20261218064011 | live_serialize_admin_bootstrap |
| 20261218064014 | live_harden_admin_credit_atomicity |
| 20261218064016 | live_revoke_excess_table_privileges |
| 20261218064020 | live_retire_legacy_submit_task |
| 20261218064023 | live_serialize_tiktok_account_additions |
| 20261218064026 | live_harden_campaign_cancellation |
| 20261218064030 | live_harden_withdrawal_decision_atomic |
| 20261218064033 | live_harden_topup_approval |
| 20261218064037 | live_harden_topup_request |
| 20261218064042 | live_harden_withdrawal_proof |
| 20261218064051 | live_set_exact_withdrawal_note |
| 20261218064054 | live_admin_withdrawal_review_note |
| 20261218064101 | live_restrict_withdrawal_request_to_authenticated |
| 20261218064123 | live_harden_campaign_money_flows_exact_unit_pool |
| 20261218064139 | live_tiktok_follow_manual_evidence |
| 20261218064142 | live_harden_submission_evidence_scope |
| 20261218064145 | live_disable_automatic_instagram_withdrawal_deduction |
| 20261218064247 | live_serialize_task_submissions |
| 20261218064341 | live_temporarily_disable_campaign_resume |
| 20261218064404 | live_validate_withdrawal_methods |
| 20261218064623 | live_fix_withdrawal_proof_extension_regex |
| 20261218064639 | live_fix_withdrawal_proof_filename_match |
| 20261218064657 | live_harden_withdrawal_request_search_path |
| 20261218064738 | live_restrict_public_security_definer_rpc_grants |
| 20261218064745 | live_harden_exposed_rpc_privileges_safe |
| 20261218064838 | live_fix_topup_proof_regex |
| 20261218064908 | live_harden_exposed_rpc_privileges |
| 20261218064910 | live_limit_task_board_to_open_tasks |
| 20261218064924 | live_pause_campaign_creation_and_resume |
| 20261218064928 | live_harden_task_submission_reward_allocation |
| 20261218065020 | live_fix_campaign_target_username_whitespace |
| 20261218065221 | live_task_escrow_accounting_and_reserve_repair |
| 20261218065229 | live_prevent_duplicate_campaign_refunds_and_backfill_pending_ledger |
| 20261218065331 | live_reconcile_two_pending_wallet_mismatches |
| 20261218065422 | live_cancel_task_from_tracked_escrow |
| 20261218065602 | live_cancel_task_refund_actual_escrow |
| 20261218065617 | fix_campaign_cancel_refund_accounting |
| 20261218065646 | live_cancel_task_refund_from_tracked_escrow_v2 |
| 20261218065702 | restore_tracked_escrow_cancel |
| 20261218065744 | live_submit_task_pending_use_tracked_escrow |
| 20261218065918 | live_cancel_task_stable_lock_order_and_tracked_escrow |

The intermediate cancellation variants are superseded. The latest authoritative live cancellation implementation is `live_cancel_task_stable_lock_order_and_tracked_escrow`, preserving the tracked escrow and stable lock order; the final submission implementation is `live_submit_task_pending_use_tracked_escrow`.



## Git branch migration files

The audit branch currently contains 30 SQL migration files:

```
202612180001_harden_campaign_money_flows.sql
202612180002_harden_cancel_task_auth.sql
202612180003_harden_decide_withdrawal_atomic.sql
202612180004_harden_exposed_rpc_privileges.sql
202612180005_harden_review_submission.sql
202612180006_harden_topup_approval.sql
202612180007_harden_topup_request.sql
202612180008_harden_withdrawal_precheck.sql
202612180009_harden_withdrawal_proof.sql
202612180010_harden_withdrawal_request_auth.sql
202612180011_tiktok_follow_manual_evidence.sql
202612180012_limit_task_board_to_open_tasks.sql
202612180013_harden_mutable_search_paths.sql
202612180014_harden_submission_evidence_scope.sql
202612180015_harden_instagram_withdrawal_precheck.sql
202612180016_serialize_task_submissions.sql
202612180017_review_submission_lock_order.sql
202612180018_serialize_admin_bootstrap.sql
202612180019_harden_admin_credit_atomicity.sql
202612180020_revoke_excess_table_privileges.sql
202612180021_retire_legacy_submit_task.sql
202612180022_serialize_tiktok_account_additions.sql
202612180023_admin_withdrawal_review_note.sql
202612180024_set_exact_withdrawal_note.sql
202612180025_manual_admin_account_and_submission_review.sql
202612180026_fix_topup_proof_regex.sql
202612180027_pause_campaign_creation_and_resume.sql
202612180028_cancel_task_from_tracked_escrow.sql
202612180029_restore_tracked_escrow_cancel.sql
202612180030_submit_task_pending_use_tracked_escrow.sql
202612180030_submit_task_pending_use_tracked_escrow.sql
```

## Candidate feature correspondence (not an exact replay map)

- Campaign funding, per-unit rounding, task submission serialization, and escrow lifecycle: files 001, 002, 016, 027–030; live entries include exact unit-pool rounding, task-level escrow repair, tracked cancellation, and tracked submission checks.
- Withdrawal review, proof paths, methods, and authorization: files 003, 008–010, 015, 023, 024; live entries include atomic decisions, manual-only checks, proof validation, method validation, and request authorization.
- Top-up approval and proof validation: files 006, 007, 026; live entries include proof-object locking, path validation, and request/approval hardening.
- Submission review/evidence and account confirmation: files 005, 011, 014, 017, 025; live entries include lock-order hardening, manual review, evidence scoping, and manual account verification.
- Privileges, search paths, bootstrap, and legacy RPC retirement: files 004, 013, 018, 020–022; live entries include the corresponding privilege, search-path, bootstrap, and account-serialization operations.

This mapping is feature-level only. Production has additional hotfixes and revisions that do not map one-to-one to branch files. `PRODUCTION_HOTFIX_ARCHIVE.md` preserves the one-time escrow repair, pending-ledger backfill, 0.11 EGP pending-bucket reallocation, and final live function definitions. Never replay its one-time data operations.

## Confirmed live implementation details

1. `publish_task` floors per-unit rewards to cents and derives the exact pool as unit reward × quantity.
2. A `BEFORE INSERT` trigger named `trg_set_task_initial_escrow_remaining` initializes `tasks.escrow_remaining` from `pool_total` (or reward × slots).
3. `submit_task_pending` serializes on the task row, requires a verified member-owned TikTok account, checks the tracked escrow can cover existing pending rewards plus the new reward, increments the member pending bucket, and inserts one `credit_pending` ledger row.
4. `review_submission` decreases task and advertiser escrow on approval. Rejection in an open/paused campaign releases the member pending amount but keeps the slot's reward reserved so a replacement can use it.
5. `cancel_task` uses `tasks.escrow_remaining` as the authoritative per-campaign reserve, locks submissions and wallets in stable order, rejects pending submissions atomically, checks the advertiser's actual escrow, blocks duplicate refunds, and returns only that task's tracked reserve.
6. `withdrawal_precheck()` returns a zero deduction and directs requests to manual review. No automatic follow-count deduction is performed by this function.
7. The legacy `submit_task(uuid,integer,text)` remains in the catalog but its execute grants are revoked; clients must use `submit_task_pending`.

## Live balance and permission snapshot

Latest read-only checks:

| Check | Result |
|---|---:|
| Open campaigns | 0 |
| Paused campaigns | 5 |
| Pending submissions | 35 |
| Total pending submission liability | 3.85 EGP |
| Wallet pending total | 3.85 EGP |
| Members with pending-wallet mismatch | 0 |
| Pending submissions missing a `credit_pending` ledger row | 0 |
| Pending submissions with duplicate `credit_pending` ledger rows | 0 |
| Advertiser escrow | 4.84 EGP |
| Tracked task escrow remaining | 4.84 EGP |
| Unverified TikTok accounts | 32 |
| Unverified accounts with an admin-review request | 0 |
| Pending checks marked inconclusive | 12 |
| Pending submissions with no verification-check row | 23 |
| Pending top-up requests | 0 |
| Pending withdrawal requests | 0 |
| authenticated can execute `publish_task` | no |
| authenticated can execute `publish_like_task` | no |
| authenticated can execute `resume_task` | no |
| authenticated can execute `pause_task` | yes |
| authenticated can execute `cancel_task` | yes |

No production submission was approved or rejected during this work. Two balance-bucket corrections were applied with ledger entries and no change to aggregate value: 0.53 EGP moved from `campaign_available` to `escrow` to cover the exact outstanding campaign liabilities, and 0.11 EGP was reallocated between two pending buckets to match the actual pending submissions. The five campaigns remain paused.

## Tests completed

- A test TikTok submission was created against a temporarily opened paused task inside a transaction; the submission and verification-check trigger succeeded, then the transaction was rolled back.
- Admin approve and reject paths were exercised against pending submissions inside a transaction and rolled back.
- Campaign resume and cancellation were exercised inside rollback transactions. Cancellation returned the task's tracked reserve (44 piastres in the test case), then rolled back.
- The task escrow and wallet escrow totals were reconciled exactly at 4.84 EGP.
- Pending member wallet balances were reconciled against pending submissions; zero mismatched members remain.
- A temporary campaign creation test was rolled back; no test campaign remains.

Storage proof upload and the full withdrawal/top-up end-to-end UI paths have not yet been exercised through a real browser. No production submission or campaign was approved, rejected, or cancelled during these tests.

## Remaining work and release gates

1. Complete the live-vs-branch comparison for every function definition, trigger, policy, and grant; this is not yet a byte-for-byte schema diff.
2. Complete browser-level tests for proof upload, evidence review, account review requests, and withdrawal/top-up flows.
3. Run the remaining security regression suite on a disposable database and resolve the known high-severity advisor findings without breaking the task-board views.
4. No Cloudflare deployment has been performed from this session. Deploy only to the isolated preview Worker, verify member/admin screens in a real browser, and check build/runtime logs before production release.
5. Keep PR #1 draft and unmerged until reconciliation, tests, and deployment checks are complete.
