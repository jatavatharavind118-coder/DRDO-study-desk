# CS question practice coverage

The 24 supplied original PDFs produce 30 distinct sessions and 1,985 questions. The four 2013 booklet orders represent one paper; only the first order is counted. Original PDFs and source-artwork bundles are unchanged by this content release.

## Current content

- 1,985 individual source-artwork questions.
- 1,977 scoring keys: 1,690 published/archived source-key entries for 2011–2026 and 287 independently derived entries for 2007–2010.
- 1,205 original on-site worked solutions/analyses: every question in 2007–2013 (490), both 2026 sessions (130), all 2020–2025 papers (585).
- 780 questions still need an on-site worked solution, across 2014–2019. Question-specific external discussion links remain clearly labelled; a link does not count as an on-site solution.

This is not complete worked-solution coverage of the entire archive. No claim of a published official 2007–2010 key is made. Their keys are independent mathematical/programmatic derivations from the supplied master questions, labelled separately from published source keys.

## Eight reviewed, unscored source issues

All 295 questions from 2007–2010 now have worked analyses. The following eight do not have a sufficiently justified automatic key. They stay outside both numerator and denominator; no unofficial marks-to-all award is invented.

| Paper | Question | Issue |
| --- | --- | --- |
| 2007 | 15 | Exact loop-test count is floor(log2(n))+2; printed options omit it. |
| 2008 | 3 | Unique-solution condition is alpha != 5; no option states the complete set. |
| 2008 | 30 | The printed first-order formulas have incorrect quantifier scopes/predicates. |
| 2008 | 74 | Recursive runtime is Theta(phi^n), while the offered exponential pair prints Theta(2^n). |
| 2008 | 79 | Source asks x5=13; choices omit 13 (8 would be x4). |
| 2008 | 85 | Intended boundary-update repair alone still fails at the last endpoint. |
| 2009 | 47 | TCP minimum-rate wording does not uniquely follow from the given clock/lifetime model. |
| 2009 | 55 | Nested NOT IN query means no blue supplies; none of the printed choices exactly expresses it. |

Historical conventions and modelling assumptions are stated within the affected worked solutions, including obsolete subnet exclusion, pipeline buffering, and go-back-N sequence-space accounting. These derivations are not represented as an official exam ruling.

## Published-key discrepancies

Published source-key answers and marks-to-all decisions are preserved. For example, 2012 Code-A Q15 is C in the supplied key, while ordinary modern SQL gives P and S (B). Its worked solution explicitly explains the discrepancy and that the score follows the published key. It must not teach that historical answer as a modern SQL rule. Other officially awarded items show the award alongside the mathematical analysis.

The 2021 scanned key leaves CS-1 Q35/Q36 blank; those entries were checked against https://gate.iitk.ac.in/GATE2023/doc/papers/2021/cs_2021.pdf#page=44 and independently solved. Alternative accepted answers and disjoint NAT intervals remain intact.

## Student flow and preservation

Stable question IDs, PDF links, full-size zoom views and original artwork are preserved. Practice answers/bookmarks and checked mistakes remain separate from timed attempts. Timed attempts start blank, autosave with absolute deadlines, lock on submission/expiry and preserve frozen historical results. New keys apply to new grading; saved historical attempt totals are not silently rewritten. Wrong scored answers enter revision; a checked correct practice retry clears the mistake. Unscored source issues do not become incorrect-answer penalties.

## Checks

Run:

- `node tests/cs-scoring.mjs`
- `python3 tests/cs-old-content.py`
- `python3 tests/cs-recent-solutions.py`
- `python3 tests/cs-2020-2022.py`
- `node tests/cs-desk-view.mjs`
- `node tests/cs-branch.mjs`
- `node tests/study-flow.mjs`
- `node tests/spaced-revision.mjs`

The content check independently calculates truth tables, parse-tree counts, finite-state transitions, cache/page replacement, CRC division, shortest paths, hashing permutations, digit counts and source-defect counterexamples. It checks mathematical results against the shipped records rather than simply echoing their answer letters. This catches concrete content errors but is not a substitute for an independent human editorial review of every derivation.

## CS interface alignment

The CS dashboard now uses the same shared hero, statistic cards, grouped/icon navigation, route cards and profile controls as ECE and ME. Its statistics use CS checked answers and profile-specific study logs. Daily goals persist for the selected profile/branch. Only available CS destinations are shown.

Continued question artwork starts at the top of its next source page, restoring introductory lines previously hidden by a 55-point continuation crop. Original PDFs and lossless artwork bundles are unchanged. Browser verification covered the restored 2020 CS Q2 statement, correct-answer feedback, and goal saving.

New 2020–2022 checks independently calculate 61 answers and verify truth tables, exact SOP minimization, CRC, LRU, scheduling, and preserved alternative key ranges. The 780 remaining questions are twelve sessions from 2014–2019; this release is not full archive completion.
