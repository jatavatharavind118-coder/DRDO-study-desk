# Progress sync scheduling — December 19, 2026

Status: implemented and tested locally; not deployed. Supabase schema, plan, and production student records were not changed. This checkout already contains substantial unrelated work; deployment must isolate the sync change rather than publish the entire working directory accidentally.

## Behavior

- Clean startup reads the student's state/clock/revision through the existing owner-only SELECT policy. A missing row is treated as empty and is created by the existing RPC only on the first actual save.
- Clean flushes make no network request. Idle heartbeat writes are removed.
- Answer/progress changes upload after 3 seconds of quiet, with a maximum scheduling wait of 15 seconds during continuous editing. Progress is still written to browser storage immediately by the existing application save handlers.
- Study-clock changes share answer uploads or a maintenance tick every 60–75 seconds. Lifecycle events and logout attempt a final flush. A forced close can interrupt network requests; the persistent local outbox retries on reopening.
- Visible idle tabs check only the remote revision, no more often than every 120 seconds (normally 120–150 seconds with periodic scheduling). A remote revision change offers the existing reload control; active quiz state is not replaced.
- Successful checks are shared between same-origin tabs, with Web Locks where available. Pending writes recheck local metadata under the same lock.
- Hidden and offline tabs stop periodic work. Foreground/reconnect checks are staggered. Failed automatic requests back off exponentially from roughly 5 seconds to 120–150 seconds; fresh edits cannot bypass that cooldown. Explicit manual flush and logout may retry immediately.
- Hydration preserves answers and clock changes made while a request is running. Existing patch merging, account isolation, retry-safe histories, and per-device monotonic clock counters remain in use.

## Validation

Passed:

- `node tests/student-sync-scheduling.mjs`
- `node tests/student-sync.mjs`
- `node tests/student-startup.mjs`
- `node tests/revision-routines.mjs`
- `node tests/study-flow.mjs`
- `node tests/blank-attempts.mjs`
- `node tests/timed-desk.mjs`
- `node tests/cs-branch.mjs`
- `node tests/cs-scoring.mjs`
- `node tests/spaced-revision.mjs`
- `node tests/cs-desk-view.mjs`
- JavaScript syntax check for `student-sync.js`.

The scheduler test runs the actual module with isolated browser services and simulated Supabase responses. In its 2,000-session/10-minute idle scenario, it records **0 write RPCs and 8,020 revision reads**, excluding startup reads. The old 30-second interval would make **40,000 write RPCs** over the same duration, assuming one successful RPC per tick. Hidden tabs make no periodic requests. Active study-clock uploads are batched, but answers and lifecycle events add requests.

These are simulated client request counts, not measured backend throughput. They do not certify 2,000 concurrent users, total bandwidth, production response times, or a required compute size.

Read-only live database verification confirmed authenticated SELECT access, no anonymous SELECT access, enabled RLS, the owner SELECT policy, and the `(user_id, branch)` primary-key index. No live student data was changed.

Repository-wide `git diff --check` reports an existing trailing-space line in unrelated `exam-series.js`; it was left unchanged. The files edited for this task pass the scoped whitespace check.

## Release and capacity follow-up

The entry script and both sync imports use `20261219-sync2` for cache refresh. Deploy only the scoped changes, then verify browser login, quiz saves, study-clock totals, cross-device restore, offline/reconnect, hide/resume, and logout with test accounts. No email/password or production signup flow was exercised in this change.

Next, run a separately controlled backend load test in stages (100, 500, 1,000, 2,000 concurrent sessions) with realistic answer rates, growing state histories, login bursts, and reconnects. Measure latency percentiles, errors, DB CPU/memory/connections, lock waits, egress, and saved-state correctness before choosing compute or claiming capacity.
