# Test series status

ECE 2026 and 2025 failed because the scored-bank loader compared reference entries' empty arrays with an undefined question count. Those entries now validate as zero items. The same code path is covered by ec-loading.mjs, and both tests opened and submitted in the browser.

## New conversions

Ten ECE GATE papers now use existing individual questions and worked solutions in the interactive test.
- 2007–2011 contain 360 questions. Scoring uses the worked-solution answer labels. These are not newly certified official keys.
- 2012 and the four 2013 booklets contain 325 questions and archived published keys.
- 2008 Q37 has no valid option in the source and is excluded from automatic scoring. The scored maximum is 148 of the original 150 marks.
- Original instructions were checked for the historical penalty rules, linked-answer dependencies and 180-minute duration.
- The 2012 key awards marks to all for Q4, Q16 and Q40.
- All 685 questions retain their existing IDs, artwork and worked steps.

## Summaries and retakes

Each new submission records submission time and elapsed time, capped at the official deadline. The summary includes score, percentage, answer counts, penalties, exclusions, linked questions, review flags and section totals. Earlier attempts without recorded start time show that elapsed time was not recorded.

ECE and ME retakes preserve the previous attempt, responses and summary in a history array. CS already keeps submitted history. All branches allow repeated fresh attempts without a retake count limit. Original paper durations are preserved. Original practice-set durations remain unchanged.

Legacy CS archive response-sheet links now show matching interactive sessions, while retaining previously saved notes.

## Remaining work

This release does not convert every reference entry.
- ECE has 19 GATE reference entries remaining: three 2015 sessions and 1991–2006.
- ECE has 16 ISRO reference entries remaining, including 2020 and externally hosted years.
- ME ISRO 2023 is now interactive, with 95 original vector questions, 94 official answer keys, 99 scored marks and 120-minute attempts. Q55 is excluded by the official key. Artwork loads on demand in 13 packs, each smaller than 441 KB. Q89 retains the official key with an explanation of the ambiguity in the printed operator examples.
- CS's local GATE and ISRO papers already have interactive sessions.

The remaining entries still need complete reviewed question, key, worked-solution and marking-rule records. Downloadable PDFs and hosted pages were located for some entries. They have not been represented as completed conversions.

## Validation

All JavaScript test suites passed. Browser tests opened ECE 2026 and 2025 and all ten new conversions and performed first submissions and retakes. Shared summary behavior was also exercised in ME and CS with isolated local profiles. No real student accounts or cloud sync transport were used.
