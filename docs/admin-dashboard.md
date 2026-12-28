# GateBlitzz admin workspace

Review branch: `codex/admin-dashboard`, based on production commit `5ce1317fba912c1e7787b1376c04dbcb3ae5b99b`.

The implementation is in an isolated worktree. Production has not been changed. Staging: `mydufkfzlrfzmsyufwrt`. The owner email is **gateblitzz@gmail.com**. That account did not exist in production at the last read-only check; no production admin role has been granted.

## What works

| Area | Included behavior |
| --- | --- |
| Overview | Real registered/confirmed/recent-sign-in/saved-progress counts; branch save activity. These are not concurrent-user capacity measurements. |
| Students | Paginated name/email search, account profile, branch saves, stored practice correct/attempt totals, portal test scores, internal notes, follow-up markers, free/complimentary/premium status, suspension/reactivation and matching-student CSV export. |
| Free Access | Separate section. Grant existing accounts complimentary membership, optional expiry/reason, revoke with stale-write protection. It grants no admin privileges. |
| Courses | Subject → chapter → topic hierarchy, PDF upload, formula/revision notes, publish/archive/delete, ECE/CSE/EE/ME/CE and custom branch records. Deleting parents with dependents is blocked. |
| Question bank | MCQ/MSQ/NAT, answer keys, marks, difficulty, PYQ/year/source, detailed solutions, CSV/XLSX/XLS imports with preview, atomic draft import and normalized-text duplicate checks. |
| Tests | Full/subject/topic metadata, question picker, duration, MCQ negative-marking fraction, optional open/close times, free/member access, one attempt per account, server-scored submissions, saved answers in the browser, pseudonymous ranking, results and CSV export. MSQ uses all-or-nothing scoring without negative marks; NAT uses an inclusive numeric range. |
| Payments | Private provider ledger and read-only transaction/status/revenue screens, report export and refund-request tracking. No checkout or money movement is enabled. |
| Subscriptions | Actual subscription ledger view plus editable plan and coupon catalogs. Publishing a plan does not charge students. |
| Analytics | New portal authenticated DAU/MAU, estimated visible-tab study time, subject categories, referrer hostname, registration chart, day-7 retention, current premium ratio and difficult questions from submitted portal tests. No historical/anonymous traffic is invented. |
| Notifications | Working student-library announcements plus email campaign/reminder drafts and scheduled-draft metadata. No email delivery service or scheduler is connected. |
| Support | Student complaints, feedback, reported questions, feature requests, support tickets and account-deletion requests; support replies visible to that student. |
| Security | Owner/editor/support/finance/analyst roles enforced on every RPC; TOTP setup and verification UI; AAL2 required for enrolled admins or all admins when enabled; audit trail; provider authentication events; explicit integration/backup status. |
| Settings | Remembered Dark / Light / System admin themes, original logo in sidebar/login, site name, portal SEO title/description, banner records, pricing plans, privacy/terms text and informational portal maintenance notice. |
| Student portal | `portal.html` consumes published course/material/test/support/settings records; `resources.html` consumes announcements and managed lessons/practice questions. Existing study banks remain intact. |

## Boundaries before production

- Razorpay, email, anonymous traffic, automated suspicious-login alerts and backup automation are **not connected**, as requested. See `supabase/admin/integrations.md` for the remaining adapter work. Email drafts are not sends; refund requests are not refunds; CSV reports are not invoices.
- Existing static question/PYQ files are not migrated into the new database bank. Existing IDs, media and student saves are preserved. The new modules publish to the new portal/library.
- New EE/CE/custom branch catalogs can be managed and used in the portal; the existing study desk still has EC/CS/ME. No missing branch curriculum has been invented.
- Original study-page metadata/homepage content is not dynamically replaced by portal settings. Maintenance is a notice in the new portal, not a server-side shutdown or access control.
- Suspension blocks database progress reads/writes and portal services, including existing tokens. It is an application suspension, not deletion of Auth credentials or already-downloaded offline material.
- Private PDFs retain original bytes. Signed URLs live for 60 seconds; a URL already issued can continue to work until expiry after membership is revoked. Newly requested URLs are denied immediately.
- Exact normalized-text duplicate protection does not find semantically similar or image-only questions.
- TOTP UI and database enforcement exist; an owner must enroll and verify their actual device. No owner authenticator was provisioned on their behalf.
- Current staging security advisor warning: [leaked-password protection disabled](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection). Verify plan support and configure this before launch. Private tables intentionally have RLS with no client policies and no client grants; definer functions are the controlled access path.

## Deployment order

1. Review source and tests. Apply `supabase/admin/schema.sql`, then `modules.sql`, then `student-modules.sql` to a fresh authorized target. These files represent the final schema; do not replay them on the already-migrated staging project. Generate repository migration files with the Supabase CLI when available.
2. Run the SQL test suites on staging only. They use synthetic load-test accounts and roll back fixtures.
3. Confirm the owner account and apply `owner.sql` only to the intended project. Do not provision the earlier email.
4. Publish the new standalone frontend files and bundled SheetJS library/license. The existing public student configuration remains production; local preview configuration is a separate staging-only copy and must never replace it.
5. Open `/admin.html` with the confirmed owner account, enroll TOTP, verify and then enable the all-admin MFA policy if desired.
6. Complete provider adapters and sandbox tests before enabling payments or email. Require owner approval before a campaign send or money-moving workflow.

## Verification

- `node --check` on all new frontend modules.
- `node tests/admin/ui.mjs` after installing the pinned test-only dependencies from `tests/admin/package-lock.json`: all 16 routes, logo, theme selection/persistence/system preference changes, XSS escaping, form payloads, disconnected payment state, CSV formula escaping and Excel round trip.
- `security-tests.sql`: baseline admin CRUD, optimistic conflicts, membership revoke/expiry, anonymous/student denials and published/draft RLS.
- `mfa-tests.sql`: database AAL1 denial and trusted AAL2 acceptance when admin MFA is required. This does not provision or verify a real authenticator device.
- `module-tests.sql`: course hierarchy, MCQ/MSQ/NAT 5/5 server grading, retry safety, private answer keys, roles, duplicate checks, tickets, finance/analytics queries and suspended progress denial.
- `tests/admin/rest.mjs`: guarded to the staging hostname; actual Auth/REST/Storage tests with synthetic accounts, private PDF entitlement and byte preservation. It reads credentials from restricted local files, never stores them in source.
- Safari: actual staging account, overview and logo, all module navigation, question form and security/integration screen inspected. No actual owner login, MFA device, payment or email send was tested.

## Local preview

A separate copy in `../gateblitzz-admin-preview` points only to staging. Serve with `python3 -m http.server 18081 --bind 127.0.0.1 --directory ../gateblitzz-admin-preview`, then open `http://127.0.0.1:18081/admin.html`. It uses synthetic staging accounts; a real production login will not work there. Do not publish test passwords, sessions or the preview configuration.

The deployment preflight reran the additional reactivation/active-sync assertion successfully on staging. All local route/theme/form tests also passed.
