# Production migration reconciliation — 2026-12-18

## Scope and safety

This document records a read-only comparison between the live Supabase migration registry and the GitHub branch `audit/permissions-approvals-hardening`.

- Supabase project: `tcxegebyoxpshjosbxow`
- Repository: `sayedkhaled5077/Trend-site`
- Branch: `audit/permissions-approvals-hardening`
- Pull request: #1 (keep draft and unmerged)
- Production database: PostgreSQL 17.12

**Do not replay the branch migrations against production.** Production already has its own migration registry and direct hotfix history. The registry names and timestamps are authoritative for what was recorded as applied; branch SQL files are not a byte-for-byte export of those live operations.

## Live Supabase migration registry

The current live registry contains 42 entries:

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
| 20261218065331 | live_reconcile_two_pending_wallet_mismatches |
| 20261218065422 | live_cancel_task_from_tracked_escrow |
| 20261218065602 | live_cancel_task_refund_actual_escrow |
| 20261218065617 | fix_campaign_cancel_refund_accounting |
| 20261218065646 | live_cancel_task_refund_from_tracked_escrow_v2 |
| 20261218065702 | restore_tracked_escrow_cancel |

## Git branch migration files

The branch currently contains 29 SQL migration files:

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
202612180028_fix_campaign_cancel_refund_accounting.sql
202612180029_restore_tracked_escrow_cancel.sql
```

## Candidate feature correspondence (not an exact replay map)

The branch files cover the same broad work areas as the live registry:

- Campaign funding, per-unit rounding, cancellation, and task submission serialization: files 001, 002, 016, 027; live entries include campaign cancellation, exact unit pool, task reward allocation, escrow repair, and duplicate-refund protection.
- Withdrawal review, proofs, methods, and authorization: files 003, 008, 009, 010, 015, 023, 024; live entries include atomic decision, proof/path fixes, manual-only precheck, method validation, request authorization, and review-note hardening.
- Top-up approval and proof validation: files 006, 007, 026; live entries include top-up approval/request and the proof-regex correction.
- Submission review/evidence and account confirmation: files 005, 011, 014, 017, 025; live entries include lock-order hardening, manual review, manual evidence, and evidence scoping.
- Privileges, search paths, bootstrap, and legacy RPC retirement: files 004, 013, 018, 020, 021, 022; live entries include the corresponding privilege, search-path, bootstrap, and account-serialization operations.

This grouping is deliberately feature-level. The production registry contains additional hotfixes and revisions that do not have a unique one-file counterpart in the branch. Eight production-only or superseded hotfix statements are preserved in `PRODUCTION_HOTFIX_ARCHIVE.md` as historical reference only; never replay them. The archive includes one-time escrow repairs, a pending-ledger backfill, and a guarded correction that moved 0.11 EGP of pending wallet balance from an over-credited member to an under-credited member, with matching `admin_adjust` ledger entries. That correction verified the exact expected wallet and submission values before changing anything.

## Confirmed live implementation details

Read-only inspection of the live database confirmed:

1. `publish_task` computes a per-unit reward by flooring the distributable pool to cents, then recomputes the exact pool as unit reward × quantity. The campaign reserve and reward pool therefore use the same rounded amount.
2. `cancel_task` now treats `tasks.escrow_remaining` as the source of truth, locks pending submissions and all affected wallets in stable order, rejects pending submissions while releasing their pending balances, verifies the advertiser's actual escrow covers the refund, prevents duplicate campaign-refund ledger rows, and clears the task escrow in the same transaction.
3. A `BEFORE INSERT` trigger named `trg_set_task_initial_escrow_remaining` initializes `tasks.escrow_remaining` from `pool_total` (or reward × slots) when it is zero.
4. `withdrawal_precheck()` returns a zero deduction and directs the request to manual review. No automatic follow-count deduction is performed by this function.
5. The legacy `submit_task` function still exists in the catalog for compatibility; its execute grants must remain revoked. Do not confuse function existence with client-call permission.

## Live balance and permission snapshot

The latest read-only checks returned:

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
| Wallet pending-bucket mismatches against pending submissions | 0 |
| Unverified TikTok accounts | 32 |
| Unverified accounts with an admin-review request | 0 |
| Pending verification checks marked inconclusive | 12 |
| Pending submissions with no verification-check row | 23 |
| Pending top-up requests | 0 |
| Pending withdrawal requests | 0 |
| Advertiser escrow | 4.84 EGP |
| Tracked task escrow remaining | 4.84 EGP |
| authenticated can execute `publish_task` | no |
| authenticated can execute `resume_task` | no |
| authenticated can execute `pause_task` | yes |
| authenticated can execute `cancel_task` | yes |

No production submission was approved or rejected as part of this reconciliation. The guarded 0.11 EGP pending-bucket correction is the only documented live member-wallet adjustment in the latest hotfix set; it was paired with an equal debit and matching ledger entries. All rollback-only test data was removed. The five paused campaigns remain paused.

## Remaining reconciliation work

1. Complete the full live-vs-branch comparison for all function definitions, triggers, policies, and grants; the current inventory is feature-level, not yet a byte-for-byte schema diff.
2. Produce a canonical, non-replaying baseline/snapshot for future migration history management. Do not fabricate historical migration files or insert fake migration registry rows.
3. Complete the remaining rollback-only payout, top-up, account-review, and evidence UI checks before any campaign publishing/resume permissions are restored.
4. Deploy the audit branch only to the isolated Cloudflare preview Worker and test member/admin screens in a real browser.
5. Keep PR #1 draft/unmerged until reconciliation, tests, and deployment checks are complete.
