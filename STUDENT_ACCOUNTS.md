# Student accounts and progress

Production website: https://www.gateblitzz.com (apex and .in hostnames redirect to www).

This update adds Supabase email/password signup, login, recovery and local-device logout. Progress is keyed by authenticated user ID and branch. Only a public publishable key is shipped in the browser; no service-role key is used.

Apply the migrations in order. Row-level security restricts reads to auth.uid(). Direct writes are revoked. The public invoker RPC calls a private definer function which derives user_id from auth.uid(), validates patches, locks the row and merges independent edits. Exact same fields use last submitted values. History append operations and per-device monotonic clock counters tolerate retry. Local pending changes retry after reconnect. Other-device updates show a reload control rather than replacing active quiz state.

Existing browser progress is imported only with the student's explicit choice. Original browser data remains untouched. Import markers prevent duplicate study-time imports. Browser storage still differs by domain: import existing progress while visiting the old vercel.app address, then log in on the new domain to load it.

## Email delivery

Resend sender domain `auth.gateblitzz.com` is verified. Supabase custom SMTP uses `smtp.resend.com:465`, username `resend`, sender `GATEBlitzz <noreply@auth.gateblitzz.com>`. Its sending-only key is restricted to this domain and stored only in Supabase's encrypted SMTP settings. It is not present in source code.

Supabase Site URL: https://www.gateblitzz.com
Allowed redirects: https://www.gateblitzz.com/, https://gateblitzz.com/, https://drdo-study-desk.vercel.app/
Email confirmation remains enabled. A real signup confirmation was delivered through Resend to a disposable alias of the owner's email. The account was confirmed, and the live password-recovery form delivered mail and opened the reset-password screen successfully. Signup and reset require at least 8 characters; Supabase enforces the same minimum.

## Verification

Run `node tests/student-sync.mjs` and the existing study-flow, CS branch, scoring, revision and view tests. The new suite covers independent device fields, history retry, deletions, browser import precedence, account isolation, offline outbox recovery and repeated-import time safety.

Remote transactional SQL tests verified two user identities cannot read each other's rows, two device patches merge, retry does not duplicate attempts or clock, anonymous RPC is denied and direct authenticated UPDATE is revoked. Fixtures were rolled back. Supabase security advisors reported no lints after moving the definer writer to the private schema.

Live public API checks passed for password login, two independent sessions, cross-device restore, merged edits, retry-safe history/time, cross-user RLS, denied anonymous/direct writes and logout. Browser login restored API-saved notes and saved a new daily log, verified in Supabase. Local student account and existing study/scoring/revision suites pass.

Final production smoke checks restored checked CS quiz answers from another session and verified logout. A startup-order regression test guards branch restoration before curriculum evaluation. The login heading reads “Welcome...”. Both .in hostnames have issued Vercel certificates expiring 2027-03-18, valid DNS and 308 redirects to www.gateblitzz.com. The testing network explicitly blocks .in as high-risk (HTTP block page); this is not pending certificate issuance and requires network policy review rather than further DNS changes.
