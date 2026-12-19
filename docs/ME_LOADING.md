# Mechanical loading

Mechanical no longer imports the entire GATE bank or the ECE paper/practice bank at startup. The lightweight catalog keeps stable paper/question IDs; the selected paper is fetched from `me-gate-bank/<paper-id>.json`. Requests share a promise, completed data is reused, and failed/incomplete responses can be retried. Loading an exam finishes before its timer starts. Navigation away cancels starting that attempt.

The dashboard, lessons, additional practice, ISRO and test catalog need no Mechanical GATE question data. Revision fetches only papers containing saved/wrong GATE questions. An explicit All papers selection still loads all 36 papers. Existing question IDs, response state, grading rules, diagrams and original PDFs are preserved. `me-native-gate.js` remains the source/compatibility copy; application startup does not import it.

Rebuild: `node content/me/split-gate-bank.mjs`. Validate: `node tests/me-loading.mjs`.

## Validation, 19 December 2026

- 2,375 records in 36 chunks compare deeply equal to the original module, including every solution, key, figure path and ID.
- Largest paper JSON is 187,533 bytes; 2026 is 173,193 bytes. Previous all-paper JS was 6,411,833 bytes.
- Same local isolated-auth browser harness, original deployed modules vs updated modules: startup decoded script resource bodies were 11,208,134 bytes before and 1,460,054 bytes after (about 87% less). New dashboard requested zero GATE question chunks and zero ECE data/practice banks. These are uncompressed script-body measurements, not production transferred bytes or a claim of 87% shorter load time. Browser timing on a real mobile network was not benchmarked.
- Browser verified default/selected paper, switching from a deep question link, answers hidden, bookmark restoration on revision reload, timed start/resume with saved response, timer preservation and submission scoring. Shared ECE test still renders 65 questions with a 180-minute timer. Mobile 390px paper content stays inside the viewport.
- Automated checks cover concurrent request reuse, retry after network failure, malformed-data rejection, no paper fetch at startup/catalog, delayed exam clock, cancellation during navigation, question equality and grading; existing CS scoring/layout, auth startup/sync, spaced revision, routines and branch study-flow checks pass.
