# DRDO / GATE ECE Study Desk

Complete source of the existing GATE ECE, ISRO and DRDO study website, including lessons, topic quizzes, progress tracking, diagrams and exam papers.

## Run locally

No dependency installation or build is required. From this project folder run:

```sh
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000 in your browser. Progress is stored in that browser.

## Files

- `dist/index.html`: website entry point
- `dist/*.js`: application, lessons, quizzes and curriculum
- `dist/style.css`: styles
- `dist/topic-images/` and `dist/topic-maps/`: lesson diagrams
- `dist/papers/`: exam papers and answer keys
- `.openai/hosting.json`: existing ChatGPT Sites deployment configuration

The `dist` directory contains the editable source for this buildless website. Publish its contents as the static website root.

## Additional practice bank

Each of the 10 subjects has 100 questions (1,000 in total): 10 retained core-concept questions and 90 original GATE-style MCQs. The new questions cover 15 problem families per subject with six numerical variants per family. They are original practice material, not official GATE past-paper questions. Solutions show the principle, intermediate calculations, answer, and a check or interpretation. Existing question IDs and browser progress are preserved.

The generated questions are in `dist/practice-bank.js`. To regenerate and validate them, from this project folder run:

```sh
node scripts/generate-gate-practice.mjs
node scripts/check-practice.mjs
```

The checks cover subject counts, unique IDs and prompts, choices and explanation integrity, numerical integration, sampled-waveform equivalence, circuit conservation, and selected device/control consistency conditions.

## Dedicated aptitude practice

Open `#aptitude` from the sidebar or dashboard. Its two banks contain 200 original GATE-style questions and 100 genuine GA PYQs, with topic/year filters, first-attempt accuracy, saved answers, question navigation, bookmarks and worked solutions. Original material includes numerical variants and authored verbal/analytical problems. The separate 1,000-question subject bank is retained.

PYQs identify year, session, question number, source PDF page and answer key. The 2016 GA4 odd-one-out question accepts either officially allowed MCQ answer; the 2025 marks-to-all question is excluded. Original question artwork is supplied as SVG crops from the existing source papers, preserving vector paths and source raster samples. Full-size artwork and untouched PDF pages remain available for zooming. Existing image/PDF files are not recompressed, replaced or resampled.

```sh
node scripts/generate-aptitude-practice.mjs
node scripts/check-aptitude.mjs
node scripts/check-practice.mjs
```

Artwork extraction is a maintenance-only step using PyMuPDF. Export `aptitudePyqs` to JSON and pass that file to `python scripts/extract-aptitude-artwork.py`. It opens original PDFs read-only and produces only the new SVG assets.

## Upload to GitHub

Target repository: https://github.com/jatavatharavind118-coder/DRDO-study-desk

For an empty remote repository, after authenticating Git with GitHub:

```sh
git init -b main
git add .
git commit -m "Add complete DRDO study website"
git remote add origin https://github.com/jatavatharavind118-coder/DRDO-study-desk.git
git push -u origin main
```

If the remote already has commits, fetch and reconcile its history before pushing. GitHub Pages should serve the contents of `dist`, for example through a Pages workflow.

## Source snapshot

Copied from the existing Sites repository on 20 November 2026.
Source commit: `771f489a9e8c6c5b82db4ecefe2de2eca96a6a1c`.
All 169 original tracked files were copied and verified byte-for-byte.

## Deploy on Vercel

Import the GitHub repository, set Root Directory to `DRDO-Preparation-Website`, and use the Other framework preset. The included `vercel.json` serves `dist` directly; no dependency installation or build is needed.

## EC and ME desks

The landing page selects a local student profile and EC or ME. Both branches use
one app, navigation, progress tools, topic-study engine and exam-series renderer.
The default EC profile retains `gate-ece-desk-v1`; all other profile/branch pairs
use disjoint keys. Existing question IDs, study banks and images are retained.
Profiles are browser-local, not authenticated cloud accounts. Separate devices
have independent data; the navigation offers JSON backups to transfer progress.
Restore retains a pre-restore snapshot under the profile key plus `:before-restore`.

ME currently contains 21 subjects, 135 substantive grouped lessons and worked
examples, 675 original topic questions, and 159 source-linked worked PYQs:
65 GATE ME 2026 questions and the 94 evaluated ISRO ME 2025 Series A questions.
All 26 supplied 2007–2026 PDFs remain available unchanged. Earlier GATE papers
and ISRO 2023 have paper-based timed/manual-review sessions; they are not claimed
to have complete in-page worked solutions. No unverified DRDO paper is labelled
as authentic: the DRDO page contains original RAC-syllabus practice and official
references. Core coverage follows the published GATE ME syllabus, with RAC
extensions in renewable energy, maintenance, mechatronics and robotics.
These are grouped preparation lessons, not an official endorsement or a claim
of exhaustive textbook coverage.

GATE 2026 is auto-scored out of 100. ISRO 2025 reports technical marks out of 80
and separate aptitude accuracy: its paper does not specify individual aptitude
mark weights, so the app does not invent a 100-mark total. Excluded Q82 is omitted.
Interpretation caveats in the original papers are shown in the worked solutions.
The general aptitude bank is shared content with independent per-profile progress.

`dist/me-content.js` is the editable ME lesson/quiz/interview source.
`dist/me-pyqs.js` and `dist/me-isro-pyqs.js` contain worked source references.
Question SVGs are packaged losslessly in `scripts/me-assets` and extracted by
the existing Vercel build command. Hash checks verify original artwork and PDFs.
Run `node scripts/unpack-pyq-assets.mjs` before local preview or verification.

```sh
node scripts/check-dual-desk.mjs ec
node scripts/check-dual-desk.mjs me
node scripts/check-practice.mjs
node scripts/check-aptitude.mjs
node scripts/check-formulas.mjs
node scripts/check-exam-presentation.mjs
```
