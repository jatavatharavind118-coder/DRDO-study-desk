# Integration preparation

No payment, campaign email, anonymous traffic or automated backup provider is connected. Resend is used for existing account emails and the separately configured owner support alerts described below. The dashboard represents this explicitly. No secret keys belong in browser files, database site settings, Git, screenshots or chat.

## Razorpay

The private `payment_transactions`, `subscriptions` and `refund_requests` tables are ready for a server-side adapter. Only a trusted server can write provider transactions. The admin UI reads actual ledger records; it cannot mark a student paid.

Before enabling checkout:

1. Select Razorpay test mode and install server-side credentials through Supabase Edge Function secrets.
2. Implement order creation from a server-validated published plan and coupon, never a browser-supplied price. Bind order notes to the authenticated student ID.
3. Verify payment/webhook signatures with the provider's supported library against the original request bytes. Deduplicate event IDs, persist order/payment references, reconcile captured/failed/refunded events and prevent state regression from reordered events.
4. Activate a subscription only after a verified captured payment. Enforce expiry through the existing membership helper.
5. Process refunds with idempotency and captured-minus-refunded amount checks. A dashboard refund request currently records intent only. Do not connect it directly to an unrestricted money-moving action.
6. Integrate provider invoices and retain official invoice IDs. CSV reports currently export recorded ledger data, not tax invoices.
7. Complete test-mode capture/failure/refund/duplicate-webhook tests before owner-approved live enablement.

## Email

Select an email service, verify the sending domain and configure SPF/DKIM/DMARC. Notifications currently save drafts or scheduled drafts. No delivery job exists and no email is sent. Provider delivery status is unavailable until an adapter is connected.

The delivery adapter needs: explicit owner approval of campaign audience and message, unsubscribe/suppression handling for promotions, recipient snapshot, idempotent per-recipient queue, rate limits, retries and verified delivery/bounce/complaint webhooks. Welcome/test/GATE reminders require an approved schedule and trigger integration. Do not treat a saved scheduled draft as a sent email.

## Traffic and study analytics

The new student portal records authenticated visits and visible-tab study heartbeats. These are estimates, not anonymous traffic analytics or proof of attention. Source is only the referrer hostname, not its full URL. Historical events cannot be reconstructed.

Connect a chosen visitor analytics service for anonymous visitors and source attribution. The current premium metric is active paid membership divided by registered accounts; a historical conversion funnel requires purchase events and cohorts. Day-7 retention is defined in the UI.

## Backups and authentication monitoring

The console shows Supabase audit events and integration status. It does not claim automated anomaly detection or verified backup coverage. Verify the project's current backup entitlement and restoration procedure in Supabase before setting a status to healthy. Database backups do not contain Storage PDF bytes; back those up separately. Set retention, encryption, access control and a restore drill before enabling scheduled exports.

## Account deletion requests

Requests and support replies work. Actual deletion is a separate owner-reviewed procedure: verify identity, apply payment/legal retention rules, revoke sessions, remove personal database and Storage records, and use the Auth Admin API. Existing access tokens must not retain usable access. No automatic deletion job is enabled.

## Owner support email alerts

The Free Resend account has the verified `auth.gateblitzz.com` sending domain. A separate sending-only key, restricted to that domain, is kept in Supabase Vault under `gateblitzz_support_resend_key`. It must never appear in source, browser settings, chat, SQL literals committed to Git, or network queues.

`support-email.sql` queues only newly submitted website Feedback and Support/contact requests. No historical tickets are backfilled. A private pg_cron worker runs once a minute and sends at most five alerts using the `http` extension's default five-second timeout. Student submissions do not wait for email delivery. The fixed recipient is `gateblitzz@gmail.com`; there is no caller-supplied recipient. The notification contains only category, reference, received time and the admin link. Full student content stays in the support system. Reply inside admin; Gmail replies are not imported into the student portal.

Local caps are 50 unique attempted notifications/day and 1,500/month (UTC), leaving part of the provider's shared Free quota for authentication mail. Provider throttling is still possible if account emails use the remaining quota. Sending remains on the Free plan with pay-as-you-go disabled. Requests stay saved and queued when paused or capped. Retry backoff is bounded to eight attempts within 23 hours of the first recorded attempt, using a stable Resend idempotency key and immutable payload. Failed/expired jobs need manual review; there is no automatic replay after the provider's 24-hour deduplication window. An accepted provider response is not a claim of inbox delivery.

Only the owner can view notification status or pause/enable sending; existing role, active-session and MFA checks apply. `feedback.sql` adds support-role feedback search and version-checked replies without changing student branches, grants, account MFA or progress. Private sender/config/outbox objects have no public/client privileges. Campaign notifications and promotional mail remain unconnected.

Apply and verify staging first. Keep alerts disabled until the key is in Vault and the account/domain/free-plan checks pass. `support-email-tests.sql` replaces the private transport only within a rollback transaction; it never sends real emails. Actual delivery validation must use one clearly labelled owner test, never a real student's request.
