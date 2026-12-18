# Dashboard and revision routines

The shared desktop/mobile dashboard uses the selected Focused Study (A) direction. It keeps the student's saved palette, with Customize theme in the top-right header. Mobile quick navigation has an accessible modal menu, Escape handling and focus restoration. The CS dashboard no longer advertises an onsite solution count; question solutions remain available.

Daily recap lists studied topics whose spaced review is due or overdue. Weekly and monthly recap sessions revisit previously studied topics and link to their lessons and recall quizzes. Completion is recorded per day, Monday-based week, or calendar month. Completing a recap does not change the existing spaced-review ratings or dates.

Weekly and monthly reminders are opt-in for each browser profile and branch. Students choose a weekday/day of month and IST time. In-app reminder banners appear on the dashboard on the scheduled day after the selected time, unless that period's recap is complete. For short months, day 29–31 is clamped to the last day. Downloadable recurring calendar events use Asia/Kolkata and include a 10-minute alarm. The student must import the downloaded event into a calendar for closed-site notifications; the static website does not send email or background push notifications.

Study time starts automatically in an open study desk. It counts visible-tab time, pauses when hidden or offline, saves every five seconds and on page hide, and resumes on return. A browser storage lease prevents ordinary duplicate tabs from counting simultaneously. Sleeping/long suspended intervals are excluded, and elapsed time is split at midnight IST. Unexpected browser termination can lose the final unsaved seconds. Automatic totals use a separate profile/branch clock key so existing progress saves cannot overwrite them. Old manually logged minutes remain intact; future manual entries are labelled additional offline minutes. Profiles and reminders remain browser-local and do not sync between devices.

Validation: revision period boundaries, short months, reminder enable/time guards, midnight splitting, timer save/pause/resume/reopen; existing study-flow, spaced-revision, CS branch/scoring/content checks. Browser checks cover CS/ECE/ME dashboards, 390px mobile layout, navigation/focus, top-right theme dialog, reminder persistence and a recap with an existing studied topic.

## Matching study pages

Lessons, topic quizzes, matching practice, the daily study planner and revision pages share the Focused Study header, palette-aware cards, navigation, spacing and touch targets. Desktop lessons and quizzes retain a topic navigator alongside the content; narrower layouts move it above the content as a collapsible list. Quiz choices, question positions, feedback and revision retry forms use the same surfaces and button sizing. Revision navigation links back into planning, learning and practice. This is a presentation change: scoring, question IDs, review schedules and original illustrations/PDFs remain unchanged.

Verified in-browser: desktop lesson; 390px quiz and revision without page overflow; lesson-to-quiz transition; wrong-answer feedback; correct revision retry clearing the mistake; collapsed mobile topic navigation. Existing study-flow, spaced-revision, timer, CS branch and scoring checks pass.

The timer also listens for browser offline/online events: disconnecting pauses counting immediately, and reconnecting starts a new elapsed-time interval without adding the offline gap. This uses the browser connection signal; it does not claim to verify Internet reachability beyond that signal.

## Matching papers and test series

GATE/ISRO past papers and test series, DRDO papers, the CS original archive and CS question/attempt screens now share the same palette-aware page headers, navigation tabs, cards, filters, buttons and result styling. Catalogs use two columns on wide desktops and one column on smaller screens. Mobile answer options, test toolbars, question navigation and PDF links use larger touch targets. The mobile Papers tab covers these routes. Original source images, PDF files, question IDs, answer keys, timers and scoring logic are unchanged.

Validation: existing scoring, storage isolation, study flow, revision and offline timer checks. Browser checks in a QA profile cover CS desktop catalog; timed start, selected answer persistence after refresh, submission, negative marking and answer locking; CS mobile attempt/result without horizontal overflow; ECE test filtering and a nine-question timed practice screen at 390px; and the ME desktop test catalog. No browser console errors were observed.

## Matching roadmap and daily progress

Roadmap and progress pages share the dashboard header, palette-aware cards, navigation tabs, form controls and responsive layout across CS, ECE and ME. CS subject cards display studied-lesson counts and progress bars using existing topic progress. CS daily progress separates automatic website time, additional manually logged minutes and their total, with a side-by-side log/history layout on desktop and stacked mobile cards. Saving a CS log immediately refreshes the totals and history. The daily total updates as the automatic clock advances. ECE/ME retain their subject completion controls, ratings and seven-day chart.

Validation: CS/ECE logs, notes, ratings and ECE subject completion survive refresh; 25 manually logged minutes plus one automatic minute display as 26 total; 390px progress layouts fit without horizontal overflow; CS desktop roadmap and ECE desktop progress were visually checked, and the ME roadmap renders 21 subject controls. Timer tests also verify that combined totals do not overwrite manually logged time. Existing scoring, study flow, revision and storage tests pass.

## Matching theory notes and formula revision

The existing ECE/ME theory and formula reference pages share the dashboard's headers, palette-aware cards, topic filters, navigation and touch targets. Formula cards use two columns on wide desktops and one column on smaller screens. Worked examples, caution notes, symbol definitions and expandable lesson formulas have consistent spacing. Original equations remain rendered at their existing size with horizontal scrolling inside equation containers for long expressions; no source data, images or PDFs were changed.

Validation: existing study-flow, spaced-revision, offline timer and dashboard tests pass. Browser checks cover desktop theory notes, ECE Fourier search (12 of 360 cards), no-results feedback, subject filtering, linked notes preserving the selected subject, expanded MathML formulas at 390px, and ME entropy search (2 of 135 cards) with rendered KaTeX. Both mobile references fit without page overflow; no browser console errors were observed.

## Matching interview preparation and mock interviews

The existing ECE/ME interview pages share the dashboard's headers, navigation, cards, filters, expandable answers and touch targets. Preparation cards use two desktop columns and a single mobile column. Mock sessions use a focused answer card, visible countdown, question progress bar, larger answer field and responsive navigation. Completed review cards distinguish typed answers from model answers. This changes presentation only: prompts, model answers, five-minute timing and existing saved-review behavior are unchanged. In-progress answers remain in memory as before; completed reviews persist in browser storage.

Validation: existing study-flow, revision, offline timer and dashboard tests pass. Browser checks in a QA profile cover ECE topic filtering/answer reveal, countdown, next/previous response retention, erase, three-question completion, saved review after refresh, and 390px mock sessions without page overflow. ME interview preparation renders 42 prompts with the shared layout. No browser console errors were observed.

## Matching additional and aptitude practice

Existing ECE/ME additional practice and aptitude pages share dashboard headers, navigation, filters, cards, choice buttons, feedback and touch targets. Aptitude bank tabs, original-question PDF/zoom links, next/previous controls and the question jump selector adapt to mobile. A position bar reflects the current question within the filtered selection. Question banks, keys, explanations, artwork and saved-answer/revision logic are unchanged.

Validation: existing study-flow, revision, timer, dashboard and CS isolation tests pass. Browser checks in a QA profile cover a correct capacitor calculation, erase, next question and bookmark appearing in revision; correct original aptitude scoring retained after refresh; previous-paper mode and year filtering; 390px layout without page overflow; and ME additional practice. The local test copy lacked the published 2025 aptitude SVG; restoring the unchanged GitHub asset verified its original rendering and PDF/zoom controls. That source asset is not part of this release's changes.

## Matching welcome and profile/branch selection

The welcome page uses the same Focused Study hero, palette, cards and button sizing. A two-step layout separates profile selection from discipline selection, with three desktop discipline cards and a stacked mobile layout. Profile creation has labelled fields, whitespace validation, cancel/focus restoration and inline status feedback. The chosen profile is remembered within the browser tab when switching desks. Existing progress keys, branch isolation and browser-local profile behavior are preserved.

Validation: creating a new QA profile, cancelling profile creation, rejecting whitespace names, CS/EC/ME entry, remembered profile selection, and switching between a new empty profile and an existing profile with saved notes. Existing notes remained intact and did not appear in the new profile. Welcome and open profile forms fit at 390px without horizontal overflow. Existing study-flow, revision, timer, dashboard and profile isolation tests pass.
