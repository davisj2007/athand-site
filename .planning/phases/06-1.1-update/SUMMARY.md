# Phase 06: 1.1-update - Summary

## What changed

Wave 1 (EXECUTE 2026-12-10, branch execute/06-1.1-update-wave1 from main 9926688; PLAN.md Approved by Jake 2026-12-10, including its Superseded checks):

- 06-01: scripts/check-text.mjs gains the `alt:` form (with nothing after the colon it requires an `<img>` in main with an empty alt and allows empty alts). The index, features, pricing, and support fixtures record phase 05's App Store badge in place of C1 (C1 becomes a `!` line; the badge href and `alt:` are added; Home gains "Get atHand on the App Store for iPhone."; Support's price answer reads "free download on the App Store"). AppStoreBadge.astro's comment gets a curly apostrophe (S2).
- 06-02: src/assets/shots/01-home-light.png and 01-home-dark.png replaced byte for byte from the app repo davisj2007/athandapp at 116fdd4: docs/store/screenshots/01-home-suggestion.png (sha256 3130d35f20b2fbe7e6ee962bdc44d25fa0fa05a94bab514c3d80ee3c97f23cfd) and docs/store/screenshots/08-home-dark.png (sha256 baf1f6c8a7859c9731bcab97b6779def538c825998c9ccff7d630a21142f0d04). The `suggest` crop keeps rows 172 to 1595 (1320 / 1424 at 50% 11.911%). Hero alt UA-1; Features light alt UA-2.
- 06-03: new src/components/PlanCard.astro (a `role="group"` card named UP-3 with the Free and One-time purchase lists, UP-1 and UP-2, no price) replaces the 07-paywall-perks frame on Home and Pricing. The 07-paywall-perks PNGs, the `perks` crop type and rules, and `.shot-panel` are deleted.
- 06-04: new src/components/ReminderBanner.astro (UH-5). Home row 2 reads UH-2 and its stage holds ScanCard only; row 3 reads UH-4 and its stage holds the suggestion banner, then the reminder banner. The suggestion banner drops the Time of day chip (UC-1). Comparison row 5's atHand cell reads UH-6, and row 6 (UH-7) is added. PhoneFrame's glob excludes the 04-check-what-we-read pair until wave 2. `.banner > svg { flex: none; }` keeps the banner icons at 24px at 320 (they shrank to 8.7px).
- 06-05: Features has nine sections and a nine-link jump list (UF-1): Scanning rewritten (UF-3 to UF-8), new Codes and PDFs (UF-9 to UF-15) with a live fact-list card, Suggestions rewritten (UF-18, UF-20, UF-21), new Reminders (UF-22 to UF-28) with the reminder banner and Sam Rivera's record carrying the Expires soon label, and Light and dark becomes Accessibility (UF-29 to UF-34, FEAT-01). New `.mock .expires` label rule (contrast 5.07 light, 7.38 dark on the card).
- 06-06: the privacy policy (UPP-1 to UPP-9; Last updated: December 10, 2026), the privacy overview (UPO-1 to UPO-5), and Support (US-1 to US-16, new #reminders) are updated. check-main-text.mjs checks 404 only by default; the policy is pinned by the new privacy.txt fixture (every heading, paragraph, list item, and link target).

Live site after wave 1: every page describes 1.1.0; no page shows the paywall image or the 1.0 Check what we read frame; /privacy.html and /support.html keep their URLs and anchors, plus #reminders.

## Brief citations

Each string is verbatim from CONTEXT.md, Copy drafts (all Approved, decision 19), with the citation given there. Brief sections are Brief v4.27 at app repo 116fdd4.

- UH-2, UH-4 to UH-7, UC-1: brief, Home; Global Add; Document capture; QR codes and barcodes; Contextual suggestions; Expiration reminders; Concept.
- UP-1 to UP-3: brief, Business model and entitlement (Free vs paid); Paywall copy.
- UF-1, UF-3 to UF-15: brief, Home; Global Add; Document capture (Tier A, driver’s license; Tier A, passport; Tier B); Scan-first creation; QR codes and barcodes; PDF import; Privacy.
- UF-17 to UF-21: brief, Contextual suggestions; Privacy.
- UF-22 to UF-28: brief, Expiration reminders; Next milestone: v1.1, Out of scope (Notifications).
- UF-29 to UF-34: brief, Accessibility floor; Brand; Home.
- UA-1 to UA-3: the 1.1 Home pair as viewed (decision 14).
- UPP-1 to UPP-9: brief, Privacy; Tech stack; PDF import; QR codes and barcodes; Contextual suggestions; Expiration reminders; Settings (Contact support).
- UPO-1 to UPO-5: brief, Privacy; QR codes and barcodes; Contextual suggestions; Expiration reminders.
- US-1 to US-16: brief, Backup and restore; Home; Global Add; Document capture; PDF import; QR codes and barcodes; Privacy; Contextual suggestions; Expiration reminders; Next milestone: v1.1, Out of scope; Settings; Onboarding (US-14's button label from components/NudgeBanner.tsx:19 at 116fdd4).

## Commits

- 179ff36 phase 06 task 06-01: restore the checks the launch work left failing
- 54df824 phase 06 task 06-02: the 1.1 Home pair and its crops
- 008a8fc phase 06 task 06-03: the Free and One-time purchase card replaces the paywall image
- 5676324 phase 06 task 06-04: Home rows 2 and 3, the reminder banner, and the comparison
- 9496f50 phase 06 task 06-05: the Features page for 1.1 and FEAT-01
- cb55f50 phase 06 task 06-06: privacy policy, privacy overview, and Support
- 38d07f3 phase 06 task 06-05: keep the Reminders card at its natural height

## Deviations

- 06-05, fixture: PLAN step 8 lists the features.txt lines that become `!` lines. Two replaced strings could not follow that list as written. FE13 (line 29, replaced by UF-7) was not in the list; it became a `!` line under the step's general rule ("each replaced string becomes a `!` line"). FE30 (line 64) is a prefix of UF-34, so a `!` line for it would always fail; it stays a positive line, and UF-34 is added in full, which pins the whole new paragraph.
- 06-06, fixture: likewise, Support's old S41 answer ("Driver’s licenses, … and business cards.") is the first sentence of US-5, so it stays a positive line and US-5 is added in full. The other replaced answers (S46, S49, S51) became `!` lines as planned, with `!Contextual Surfacing` and `!Context mode`.
- 06-05, CSS: the planned `.expires` selector is `.mock .expires`, because `.mock p { margin: 0; }` outranked `.expires` and removed its top margin; it also keeps the label on the card, never on a stage (Facts, contrast).
- 06-05, CSS bug fixed in the task's files: in the Reminders column stage, `.mock`'s `flex: 1 1 17rem` set the card's height to 17rem, leaving empty space below Sam Rivera's row. `.stage-stack > .mock { flex: none; width: 100%; }` keeps its natural height. Separate commit 38d07f3.
- measure.mjs and CONTEXT.md unchanged; no blocker.

## Check results (end of wave 1)

`npm ci`, `npm run build`, `npm run check` (0 errors, 0 warnings), `npm run tokens:check`, `npm run check:external`, `npm run check:links` (61 links), `npm run check:content` (404), `npm run check:layout`, and `npm run check:a11y` pass. check-text passes on all six fixtures. Every task's verify command passed. The VERIFY static checks S2, S6″, S8′, S9′, S14″ (with the 04 pair absent), S20, S26′, S33 (all eight phase 06 measurements), S34, S35, S36, S37, S39, S40, and S41 pass. S38 needs the merge commit and runs at VERIFY.

## Backlog items added

None in EXECUTE (PLAN added the one-word last lines on Support and the privacy overview).

## Follow-ups

- Merge the wave 1 PR today (2026-12-10), since the policy reads "Last updated: December 10, 2026" (decision 18). If it merges later, ask for a one-line REVISE of the date first.
- Wave 2 (06-07 to 06-10) waits on Jake's six capture pairs in handoff/screenshots-1.1/, then REVISE and alt text approval.
