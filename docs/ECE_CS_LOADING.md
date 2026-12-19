# ECE and CS loading

ECE now starts with a small catalog and core topic metadata. Past-paper questions are loaded by the selected source-paper group; the 1,000-question practice bank is loaded when Additional practice is opened. Revision fetches the paper/practice groups needed for saved or wrong question IDs. Timed tests use a lightweight catalog and fetch the selected exam's item data before starting/resuming its clock. The existing shared attempt loader handles reuse, retry and navigation cancellation. Explicit All papers continues to load all matching paper groups.

The ECE split is generated from the preserved source modules with `node content/ec/split-bank.mjs`. Its 2,073 question records, 1,000 practice records and all 69 test item sets retain their IDs, full values, answer keys and references. Undefined optional JS fields are omitted by JSON serialization; their access semantics are unchanged. Original source modules remain available for compatibility and rebuilds, and original image/PDF files are untouched.

Shared topic modules now import only the selected branch's curriculum. Mechanical lesson rendering moved unchanged into me-lesson-view.js, imported only by ME. ECE no longer imports ME's question renderer/KaTeX dependency; CS no longer imports either other branch's content/KaTeX. CS aptitude setup is deferred until that route is opened, deduplicates pending imports, and shows retry UI on failure. Existing CS GATE/ISRO question-bank loading remains per paper.

## Validation

Same isolated local browser setup, comparing the deployed pre-change modules with the new modules:

| Startup JS module bodies, uncompressed | Before | After (approximately) |
|---|---:|---:|
| ECE | 5,260,043 bytes | 0.88 MB |
| CS | 1,863,394 bytes | 198,430 bytes |

This is about 83% less ECE startup script data and 89% less CS startup script data, including .js and .mjs resources. The new ECE/CS dashboards request no question/practice JSON. These are decoded resource-body sizes in a local test harness, not production transferred-byte sizes or promised time reductions. A small catalog metadata adjustment after the measurement changes the exact ECE total slightly. Network latency, compression and device performance affect actual load time.

The default 2026 ECE question group is 51,819 bytes; all 29 source-paper groups are below 97 KB. ECE timed item data is fetched per exam (GATE 112,806 bytes, ISRO 17,929 bytes). The practice bank is still loaded together only when requested.

Automated ec-loading.mjs checks every serialized ECE question and practice record against its original, all 69 test item sets and grades, no startup requests, concurrent request reuse, failure/incomplete-data retry, and saved-question/practice revision loading. Existing ME loading, CS scoring/layout, account startup/sync, revision/routine and EC/ME/CS study-flow tests pass.

Browser checks covered 54 mobile branch routes at 390×844 without page-wide overflow/errors, ECE paper switching and closed answers, bookmark restoration after reload, timed response resume and scoring, deferred CS aptitude submission/explanation, CS GATE/ISRO question rendering and closed solutions, and shared ME lesson rendering. Tests use isolated local state; no real student data is modified and production auth/email delivery is not re-tested by this performance change.
