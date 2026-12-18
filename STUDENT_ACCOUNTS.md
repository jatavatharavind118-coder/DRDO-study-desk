# Student accounts and progress

Production website: https://www.gateblitzz.com (apex redirects to www).

This update adds Supabase email/password signup, login, recovery and local-device logout. Progress is keyed by authenticated user ID and branch. Only a public publishable key is shipped in the browser; no service-role key is used.

Apply the migrations in order. Row-level security restricts reads to auth.uid(). Direct writes are revoked. The public invoker RPC calls a private definer function which derives user_id from auth.uid(), validates patches, locks the row and merges independent edits. Exact same fields use last submitted values. History append operations and per-device monotonic clock counters tolerate retry. Local pending changes retry after reconnect. Other-device updates show a reload control rather than replacing active quiz state.

Existing browser progress is imported only with the student's explicit choice. Original browser data remains untouched. Import markers prevent duplicate study-time imports. Browser storage still differs by domain: import existing progress while visiting the old vercel.app address, then log in on the new domain to load it.

## Launch gate

Keep this update on its preview branch until custom SMTP is configured and a real signup confirmation + password recovery email round-trip is tested. Supabase's default email sender cannot deliver normal student signups. Do not disable email confirmation to work around delivery.

Supabase Site URL: https://www.gateblitzz.com
Allowed redirects: https://www.gateblitzz.com/, https://gateblitzz.com/, https://drdo-study-desk.vercel.app/
Use a verified transactional sender, e.g. Resend, with DNS records copied from that provider. Keep SMTP credentials in Supabase dashboard only. Preserve existing DNS mail records unless the chosen provider explicitly requires an update.

## Verification

Run `node tests/student-sync.mjs` and the existing study-flow, CS branch, scoring, revision and view tests. The new suite covers independent device fields, history retry, deletions, browser import precedence, account isolation, offline outbox recovery and repeated-import time safety.

Remote transactional SQL tests verified two user identities cannot read each other's rows, two device patches merge, retry does not duplicate attempts or clock, anonymous RPC is denied and direct authenticated UPDATE is revoked. Fixtures were rolled back. Supabase security advisors reported no lints after moving the definer writer to the private schema.

Still required before production: email-delivery round trip and authenticated browser end-to-end verification on both devices.
