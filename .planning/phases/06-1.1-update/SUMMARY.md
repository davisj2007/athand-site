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

Wave 2 (EXECUTE 2026-12-11, local session on Jake's Mac, branch execute/06-1.1-update-wave2 from main bbf9cb5; PLAN.md Approved 2026-12-11, including the REVISE for wave 2, PR #62):

- Source of every wave 2 PNG: the REVISE captures in handoff/screenshots-1.1/ (gitignored), taken 2026-12-11 from a read-only export of the app repo davisj2007/athandapp at 116fdd4 (app code equal to the released 1.1.0), on the iPhone 17 Pro Max simulator, iOS 26.4 (48A39101-AFC0-4DB1-B906-5107B1E9C917), 1320 by 2868. Each file matches its sha256 in PLAN.md, Facts confirmed at REVISE (S42).
- 06-07: 02-person-top and 04-check-what-we-read replaced with the 1.1 captures. PhoneFrame's glob no longer excludes the 04 pair. The `fields` crop keeps rows 172 to 2299 (1320 / 2128 at 50% 23.243%). Home row 2's stage holds the ScanCard and the `frame-sm` 04 frame with alt UA-5; the Features page top's alt is UA-4.
- 06-08: new 09-keep-something pair on the Features Scanning stage (`keep` crop, rows 240 to 2125, 1320 / 1886 at 50% 24.44%), alt UA-6, in place of the ScanCard (Home keeps it). UF-7 as changed by Jake (decision 20) replaces the old paragraph.
- 06-09: new 11-check-pdf pair on the Codes and PDFs stage (`pdf` crop, rows 172 to 2140, 1320 / 1969 at 50% 19.132%), alt UA-8, in place of the UF-15 card. The Wi-Fi pair is not placed (decision 20).
- 06-10: new 08-reminder pair on the Reminders stage (`reminder` crop, rows 394 to 1254, 1320 / 861 at 50% 19.631%), alt UA-9, in place of the live banner and UF-28 card (Home keeps its reminder banner, UH-5). The `.stage-stack > .mock` and `.mock .expires` rules are deleted.

Live site after wave 2: every screenshot comes from the 1.1 tree: 01-home (app repo store pair), and 02-person-top, 04-check-what-we-read, 09-keep-something, 11-check-pdf, and 08-reminder (REVISE captures). Every Features stage holds one visual.

## Brief citations

Each string is verbatim from CONTEXT.md, Copy drafts (all Approved, decision 19), with the citation given there. Brief sections are Brief v4.27 at app repo 116fdd4.

- UH-2, UH-4 to UH-7, UC-1: brief, Home; Global Add; Document capture; QR codes and barcodes; Contextual suggestions; Expiration reminders; Concept.
- UP-1 to UP-3: brief, Business model and entitlement (Free vs paid); Paywall copy.
- UF-1, UF-3 to UF-15: brief, Home; Global Add; Document capture (Tier A, driver’s license; Tier A, passport; Tier B); Scan-first creation; QR codes and barcodes; PDF import; Privacy.
- UF-17 to UF-21: brief, Contextual suggestions; Privacy.
- UF-22 to UF-28: brief, Expiration reminders; Next milestone: v1.1, Out of scope (Notifications).
- UF-29 to UF-34: brief, Accessibility floor; Brand; Home.
- UA-1 to UA-3: the 1.1 Home pair as viewed (decision 14).
- Wave 2: UF-7 as changed ("Nothing is saved until you check it. On “Check what we read,” atHand marks any field it is unsure of with “Check this,” and you can correct any field or retake the photo before saving."): brief, Document capture; Global Add. UA-4, UA-5, UA-6, UA-8, and UA-9: the REVISE captures as viewed (decisions 15 and 20).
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
- ed72c2e phase 06 task 06-07: the 02-person-top and 04-check-what-we-read retakes (also sets PLAN.md Approved)
- badea0c phase 06 task 06-08: the Keep something sheet on the Features Scanning stage
- 72356b0 phase 06 task 06-09: the medical record PDF on the Features Codes and PDFs stage
- d6abc93 phase 06 task 06-10: the reminder pair on the Features Reminders stage

## Deviations

- 06-05, fixture: PLAN step 8 lists the features.txt lines that become `!` lines. Two replaced strings could not follow that list as written. FE13 (line 29, replaced by UF-7) was not in the list; it became a `!` line under the step's general rule ("each replaced string becomes a `!` line"). FE30 (line 64) is a prefix of UF-34, so a `!` line for it would always fail; it stays a positive line, and UF-34 is added in full, which pins the whole new paragraph.
- 06-06, fixture: likewise, Support's old S41 answer ("Driver’s licenses, … and business cards.") is the first sentence of US-5, so it stays a positive line and US-5 is added in full. The other replaced answers (S46, S49, S51) became `!` lines as planned, with `!Contextual Surfacing` and `!Context mode`.
- 06-05, CSS: the planned `.expires` selector is `.mock .expires`, because `.mock p { margin: 0; }` outranked `.expires` and removed its top margin; it also keeps the label on the card, never on a stage (Facts, contrast).
- 06-05, CSS bug fixed in the task's files: in the Reminders column stage, `.mock`'s `flex: 1 1 17rem` set the card's height to 17rem, leaving empty space below Sam Rivera's row. `.stage-stack > .mock { flex: none; width: 100%; }` keeps its natural height. Separate commit 38d07f3.
- measure.mjs and CONTEXT.md unchanged; no blocker.
- Wave 2: none. Every step was applied as written. PLAN.md's Approved status was committed with 06-07 rather than on its own.

## Check results (end of wave 1)

`npm ci`, `npm run build`, `npm run check` (0 errors, 0 warnings), `npm run tokens:check`, `npm run check:external`, `npm run check:links` (61 links), `npm run check:content` (404), `npm run check:layout`, and `npm run check:a11y` pass. check-text passes on all six fixtures. Every task's verify command passed. The VERIFY static checks S2, S6″, S8′, S9′, S14″ (with the 04 pair absent), S20, S26′, S33 (all eight phase 06 measurements), S34, S35, S36, S37, S39, S40, and S41 pass. S38 needs the merge commit and runs at VERIFY.

## Check results (end of wave 2)

After each task, its verify command passed in full, with `npm run build`, `npm run check` (0 errors, 0 warnings), `npm run tokens:check` (116fdd4), `npm run check:external`, `npm run check:layout`, and `npm run check:a11y`; `npm ci` ran at the start. After 06-10: check:links (61 links), check:content (404), check-text on all six fixtures, and the VERIFY static checks S2, S6″, S8′, S9′, S10′, S14‴, S20, S26′, S33 (all twelve phase 06 measurements), S34, S36, S37, S39, S40, and S42 pass.

Browser check (local preview of dist/, 2026-12-11): Features at 1280 in dark shows the Keep something sheet, the medical record PDF on Check what we read, and the reminder frame, each cropped as planned; in light, the page top shows the 1.1 record with blood type in Personal, and Home row 2 shows the ScanCard beside the 1.1 Check what we read frame. At 375 the reminder frame reads as a phone screen with no sideways scroll (scrollWidth 375).

## Backlog items added

None in EXECUTE (PLAN added the one-word last lines on Support and the privacy overview).

## Follow-ups

- Merge the wave 1 PR today (2026-12-10), since the policy reads "Last updated: December 10, 2026" (decision 18). If it merges later, ask for a one-line REVISE of the date first.
- Wave 1 merged (PR #61) on 2026-12-10, so the policy's "Last updated: December 10, 2026" is the date it published (decision 18). Wave 2 merged (PR #63).
- VERIFY (2026-12-11): result PASS, UPD-01 to UPD-09 and FEAT-01 PASS, no Fix wave, no BACKLOG items. Merged as 9af218f (PR #64) and deployed.
- SHIP (2026-12-11): VERIFY.md result PASS; Jake's browser checklist on https://athandapp.com: PASS, all 23 steps, after the Deploy workflow on main finished green at 9af218f; no notes. UPD-01 to UPD-09 and FEAT-01 are Done in REQUIREMENTS.md and phase 06 is Done in ROADMAP.md.
- Next: no phase is planned. Jake adds the next phase to ROADMAP.md, then DISCUSS. Outside this site, the stale app version line at athand-project-brief.md:3 stays in the app repo's BACKLOG.md.
