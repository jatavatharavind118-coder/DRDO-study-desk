# CS question practice coverage

The 24 supplied original PDFs produce 30 distinct sessions and 1,985 questions. The four 2013 booklet orders represent one paper; only the first order is counted. Original PDFs and source-artwork bundles are unchanged by this content release.

## Current content

- 1,985 individual source-artwork questions.
- 1,977 scoring keys: 1,690 published/archived source-key entries for 2011–2026 and 287 independently derived entries for 2007–2010.
- 1,985 original on-site worked solutions/analyses: every question across all 30 sessions from 2007–2026.
- Zero missing on-site solutions. External discussion links remain supplementary and do not count as solution coverage.

This completes worked-solution coverage of the supplied archive. No claim of a published official 2007–2010 key is made. Their keys are independent mathematical/programmatic derivations from the supplied master questions, labelled separately from published source keys.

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

New 2020–2022 checks independently calculate 61 answers and verify truth tables, exact SOP minimization, CRC, LRU, scheduling, and preserved alternative key ranges. All twelve 2014–2019 sessions now have question-specific worked analyses (780 added solutions).

## Completed 2014–2019 release

All 780 previously missing solutions are now present, preserving question IDs and original artwork. The new executable tests include 205 numerical regression checks for 2014–2017, 20 numerical checks for 2017 session 2, 24 for 2018 and 24 for 2019, together with independent scheduling, page-policy, DFA, Boolean, graph, matrix-chain, Huffman and interleaving checks. Run `python3 tests/cs-2014-2017.py`, `python3 tests/cs-verify-2017-2.py`, `python3 tests/cs-verify-2018.py` and `python3 tests/cs-verify-2019.py` in addition to the existing suite.

The final 2019 key mirror supersedes three provisional entries: website Q22 accepts C or D, Q52 accepts 3.7–3.8 or 4.0–4.1, and Q60 accepts 3 NOR gates. Source: https://media.geeksforgeeks.org/wp-content/cdn-uploads/20211005204953/2019-Keys1.pdf . New scoring follows these values; previously submitted attempt totals remain frozen.

Detailed analyses distinguish published scoring answers from mathematical assumptions. Examples include 2014 session 1 Q13 (two printed SCC-preserving constructions), Q54 (LRU reuse-distance boundary), 2014 session 2 Q35 (TTL endpoint convention), 2015 session 1 Q9 (unstated independence), Q36 (one-way versus round-trip delay), 2015 session 2 Q30 (deadlock choices), Q49 (partition return convention), Q63 (more than one valid formula), and Q65 (serial versus overlapping gate timing). These explanations preserve the historical keys and explicitly identify the discrepancy rather than teaching an unjustified result. Full coverage is not a claim that every historical question is unambiguous or that an independent human editorial review has been completed.

## Current interface preferences

The website is branded GATEBlitzz using the owner's unchanged PNG. Welcome opens branch selection directly while retaining the remembered browser profile. The top header uses logo/name/branch, the theme control is a square icon with an accessible name, and Log out clears the selected browser session without deleting progress. The mobile menu closes through its outside backdrop or Escape, with no Close menu row. Motivational quotes appear as plain emphasized text, without a colored box. These browser-local profiles are not server-authenticated student accounts.
