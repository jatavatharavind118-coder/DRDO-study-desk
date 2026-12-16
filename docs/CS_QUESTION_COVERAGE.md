# CS question practice coverage

The 24 supplied original PDFs produce 30 distinct sessions and 1,985 questions. The four booklet orders in 2013 are alternate orders of one paper; only the first booklet is counted. The original PDFs are unchanged.

## Current release

- Individual source-artwork question views: 1,985.
- Source-key scoring: 1,690 questions. All 2011–2026 sessions have complete keys; the 295 questions from 2007–2010 remain unscored pending reliable verification.
- Independently written on-site worked solutions: 132 (both 2026 sessions and two 2021 questions).
- Other question-specific discussions are outgoing links, explicitly labelled external. Their text has not been copied into the website. A discussion link is not proof that its answer is the scoring key.
- The UI reports key and solution coverage for each paper. A partial score excludes unverified questions from both numerator and denominator.

This release does not claim complete worked solutions for the whole archive. Remaining explanations need question-by-question authoring and review.

## Data and source quality

`cs-bank/*.json` holds stable session/question IDs, source page coordinates, response types, marks, negative marks, source-key references, and reviewed explanation steps where available. The page artwork is generated losslessly from the supplied PDFs as native SVG with embedded original raster images. JSON bundles use lossless gzip; source PDFs and existing images are not recompressed or overwritten. Every question links to the original PDF and full-size source artwork.

Scanned transcriptions can have OCR errors; the source artwork is the primary question display. Answer markers in the supplied 2015 document are excluded from the question crops, including markers continuing over page breaks.

The 2021 scanned key leaves CS-1 Q35 and Q36 blank. These entries were checked against the institute-hosted final key at https://gate.iitk.ac.in/GATE2023/doc/papers/2021/cs_2021.pdf#page=44 and independently solved. Alternative accepted MCQ answers and disjoint NAT intervals are preserved.

## Student flow

Practice answers, checked mistakes and bookmarks are separate from timed attempts. Each timed attempt starts with empty answers, autosaves with an absolute 180-minute deadline, locks on submission/expiry, and preserves result history. Incorrect timed answers join paper revision. A checked correct practice retry clears the revision mistake. All state uses the existing branch/profile storage key. Existing PDF response notes remain accessible from the original archive.

## Verification

Run `node tests/cs-scoring.mjs`, `node tests/cs-branch.mjs`, `node tests/study-flow.mjs`, and `node tests/spaced-revision.mjs`. The scoring suite checks historical penalties, exact-set MSQs, MCQ alternative answers, blank/invalid NAT values, multiple numerical intervals, marks-to-all, linked-question dependencies, incomplete-key denominators, timer expiry and frozen answer snapshots. It also checks question counts, paper marks, key metadata and every lossless source bundle.
