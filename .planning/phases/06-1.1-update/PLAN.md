# Phase 06: 1.1-update - Plan

Status: Approved (Jake, 2026-12-10)

## Goal

Bring athandapp.com in line with atHand 1.1.0, released on the App Store on 2026-12-10, using only the Approved copy in CONTEXT.md (decision 19). Wave 1 publishes every Copy draft: Home rows 2 and 3, the comparison's row 5 and new row 6, the two-chip suggestion banner, the live reminder banner, the Free and One-time purchase card in place of 07-paywall-perks on Home and Pricing, the Features page with nine sections (new Codes and PDFs, Reminders, and Accessibility for FEAT-01), the privacy policy and overview, and Support; it also swaps in the app repo's 1.1 Home pair and takes the 1.0 Check what we read frame off Home (UPD-01 to UPD-09, FEAT-01). Wave 2 places Jake's 1.1 captures (decision 15) and is completed at REVISE once the captures and their alt text exist. Metadata does not change (decision 9).

## Facts confirmed at PLAN time (2026-12-10)

- This repo: main at 211b1d5 (phase 06 ANSWERS PR #59 merged). CONTEXT.md status Ready; every Copy draft Approved; decisions 1 to 19.
- App repo davisj2007/athandapp: origin/main 116fdd4, the commit CONTEXT.md read. `npm run tokens:check` matches 116fdd4.
- The app repo's 1.1 Home pair at 116fdd4: docs/store/screenshots/01-home-suggestion.png (sha256 3130d35f20b2fbe7e6ee962bdc44d25fa0fa05a94bab514c3d80ee3c97f23cfd) and 08-home-dark.png (sha256 baf1f6c8a7859c9731bcab97b6779def538c825998c9ccff7d630a21142f0d04), both 1320 by 2868 with identical layouts. Viewed: greeting, the Flight to Denver banner, search, Your People (Sam Rivera, Jordan Rivera, Add a person), Your Vehicles, Your Pets, and the Keep something bar; no price, paywall, lock badge, or Suggested for you.
- The `suggest` crop, re-measured on that pair with sharp: rows 172 to 1595 (1320 by 1424 at `object-position: 50% 11.911%`). Row 172 is plain background below the status bar in both files, and rows 1537 to 1652 are plain background in both (the gap between Add a person and Your Vehicles), so the crop ends inside that gap and shows the banner and all of Your People. Today's values (1320 by 1388 at 11.62%) end at row 1560, through the Add a person circle. The hero's `full` crop (rows 172 to 2868) needs no change.
- Baseline on main 211b1d5 after `npm ci` and `npm run build`: build, check, tokens:check, check:external, check:links (61 links), check:content, check:layout, check:a11y, phase 04.2's headings, stragglers, measure, and band, and phase 04.3's slot, rows, compare, features, and wrap pass. Phase 04's S1, S3 to S5, S6′, S7, S11 to S15, and S18 pass.
- Failing on main before this phase, all left by the App Store launch work (phase 05, PRs #55 to #57, outside the loop), none caused by phase 06:
  - check-text (S10) on index, features, pricing, and support: the fixtures still expect C1 "Coming soon to the App Store for iPhone.", the badge's two `alt=""` images are not allowed by any `alt:` line, and Support's fixture lacks "on the App Store" in its price answer. check-text cannot express an empty alt today: a fixture line `alt: ` is trimmed to `alt:`, which is read as text. privacy-overview passes.
  - S2: src/components/AppStoreBadge.astro:2 has a straight apostrophe in its comment ("Apple's").
  - S9 and phase 04.3's measure hero: both expect C1, which phase 05 replaced with the badge.
  Task 06-01 restores S10 and S2; S9 and measure hero are superseded below.
- `npm run check:content` (S8) checks the privacy policy and 404 main text against the pre-port HTML at 52d8d1a (scripts/check-main-text.mjs:10-12). Phase 06 changes the policy (UPP-1 to UPP-9), so the policy moves to a check-text fixture with its full text (06-06; see Superseded checks).
- PhoneFrame's glob (src/components/PhoneFrame.astro:29-34) emits every matched PNG, and Astro deletes an original only once a page converts it. When the 04-check-what-we-read frame leaves Home, no page uses that pair, so 06-04 adds it to the glob's exclusions or the PNGs would ship (S14 would fail). Wave 2 removes the exclusion when the frame returns.
- `--warning` contrast (WCAG): light #92661C is 5.07 on `--surface-card` #FFFFFF but 4.41 on `--surface-chip` #F1EFE9; dark #D2A24A is 7.38 on #191B22 and 6.55 on #23252E. So the Expires soon label sits inside a `.mock` card (`--surface-card`), never directly on a stage.
- `.shot-panel` is used only by the two 07-paywall-perks frames (src/pages/index.astro:184, src/pages/pricing.astro:11), and "perks" appears in src only in those frames, PhoneFrame's crop type, and site.css:401-403. `.pair` stays (SecretPair).
- Every icon the new cards need already exists in src/components/Icon.astro: calendar, clock, scan, check, chevron. No icon is added.
- Phase 04's S6′ (as phase 04.3) joins a period-less fragment to the next sentence. UP-2's item "No subscription, no ads, no account" has no period, so S6″ below cuts it, as S6′ cuts H-7 and F-B2.
- Phase 06's measure.mjs (below) on today's build: hero, rows, compare, pricing, features, label, and shots fail, each only on what wave 1 changes (the hero alt, Home rows 2 and 3, five comparison rows, no plan card, seven Features sections, no reminder or label, the 04 and 07 requests and the old suggest crop); wrap passes. Run with Support and the privacy overview, wrap finds two older one-word last lines there (both end on the support address or one word of the "What atHand leaves out" list); they predate this phase and go to BACKLOG.md, so wrap covers Home, Features, and Pricing.
- zsh expands unquoted globs and `=`-words, so every grep below quotes its patterns. Commands with `<(...)` work in zsh and bash.

## Measurement helper

.planning/phases/06-1.1-update/measure.mjs, written at PLAN from phase 04.3's helper (same server, page, `linesOf`, and request helpers), measures what needs a browser. It is a planning artifact: not a site check, not in package.json, and not changed by EXECUTE. If it is wrong, EXECUTE stops and records a blocker. Usage: `node .planning/phases/06-1.1-update/measure.mjs <check>`; each check exits 1 on failure. Copy constants are taken verbatim from CONTEXT.md, Copy drafts.

- hero: phase 04.3's hero check as launched: the slot holds only `a.store-badge` named "Download atHand on the App Store", and both hero images carry UA-1.
- rows (UPD-01 to UPD-04): Home at 390 and 1280, light and dark. Five rows with their h3s and lines (UH-2, UH-4); no row has an image or frame; row 2's ScanCard unchanged; row 3's stage holds, in source order, the suggestion banner, the chip list "What suggestions use" with UC-1's two chips, and a `div.banner.reminder` reading UH-5 (with its hidden prefix); both banners compute to `--text-on-cobalt` on `--accent`; no control in the rows; every icon aria-hidden; after scrolling, Home requests only 01-home.
- compare (UPD-01, UPD-04): phase 04.3's compare check with six rows (UH-6 in row 5, UH-7 as row 6) at 320, 390, 1280, and 400% zoom; the ARIA snapshot reads six level-3 headings, each column name as a term six times, and 18 definitions.
- pricing (UPD-06): Home's pricing section and the Pricing page top at 320, 390, and 1280, light and dark. One `[role=group]` card named UP-3 on a `.stage`, two `.plan` blocks whose `.mock-title` and `.fact-list` items read UP-1 and UP-2, aria-hidden item icons, no image, no perks frame or `.shot-panel` on the page, no sideways scroll, nothing outside the 16px gutters, no text below 16px, no 07-paywall request; the snapshot reads a group named UP-3 holding two lists.
- features (UPD-01 to UPD-04, FEAT-01): Features at 390 and 1280, light and dark. The page top as today; a nine-link jump list (UF-1); nine `section.fsec` sections in order with their ids, h2s, intros, and one stage each; the full prose of Scanning (UF-4 to UF-8), Codes and PDFs (UF-11 to UF-14), Suggestions (UF-17 to UF-21), Reminders (UF-24 to UF-27), and Accessibility (UF-31 to UF-34); FE24 only in Hidden; the Codes and PDFs card (UF-15); the Suggestions banner with two chips; the Reminders stage as a reminder banner then a `.mock` with Sam Rivera, Self, and Expires soon (UF-28); the Accessibility pair as two `suggest` frames with one image each, light then dark whatever the theme, alts UA-2 and UA-3, captions Light and Dark, 120 to 220px wide; images only in Accessibility; only 01-home and 02-person-top requested.
- label (UPD-04): Home and Features at 390 and 1280, light and dark. Each page has one reminder banner with an aria-hidden icon and no control; Features has one `.expires` label reading "Expires soon" with an aria-hidden icon, text and a 1px or wider border in the computed `--warning`, at least 16px, with contrast at least 4.5 against its first opaque background; Home has none; every banner's text contrast is at least 4.5.
- shots (UPD-05): all seven pages at 1280. No `perks` frame; every `suggest` frame computes to `1320 / 1424` at `50% 11.911%`; after scrolling, no shot other than 01-home and 02-person-top is requested.
- wrap: phase 04.3's wrap check on Home, Features, and Pricing at 320, 390, and 1280.

## Superseded checks

Each of these asserts something an approved decision already changed. This plan replaces each with the equivalent below instead of keeping the old assertion. Jake approves these with the plan.

- Phase 04 S8 (`npm run check:content` on the privacy policy): the policy changes by UPP-1 to UPP-9. 06-06 changes scripts/check-main-text.mjs's default pages from privacy and 404 to 404 only, and adds .planning/phases/04-visuals-and-polish/copy/privacy.txt with every heading, paragraph, and list item of the new policy and its six link targets, so the whole policy is still pinned (S10′). 404 keeps its check:content check (S8′).
- Phase 04 S9 (C1 on Home twice and on Features and Pricing): phase 05 replaced C1 with the App Store badge. S9′ checks that C1 is gone and the badge link appears on Home twice and on Features and Pricing once.
- Phase 04 S6′ (as phase 04.3): S6″ also cuts UP-2's period-less "No subscription, no ads, no account".
- Phase 04.3 S14′: 07-paywall-perks is deleted (decision 13), and in wave 1 04-check-what-we-read is unused. S14″ checks both.
- Phase 04.3 measure hero (C1 in the slot, since phase 05), rows (the 04 pair in row 2, three signal chips), compare (five rows), and features (seven sections, Light and dark): replaced by this phase's hero, rows, compare, and features checks. Phase 04.3's slot and wrap keep running (S26′).
- Phase 04.3 S28 to S30 and S32 compare against 8e854d9 for that phase's diff; this phase's S35 to S37 and S40 do the same against 211b1d5.
- scripts/check-text.mjs gains one form, `alt:` with nothing after the colon, which requires an `<img alt="">` in main and allows empty alts (06-01). Nothing it checks today is relaxed: a fixture without that line still rejects an empty alt.

## Expected-copy fixtures

As phases 04.2 and 04.3: the fixtures in .planning/phases/04-visuals-and-polish/copy/ change in the task that changes each page, in the same commit, so check-text passes on main after every merge. Each task gives the edits; every new text line is verbatim from CONTEXT.md, Copy drafts (or the live phase 05 string it names), and each replaced string becomes a `!` line. 06-06 adds privacy.txt. Apart from these edits, EXECUTE does not edit fixtures; if one is wrong, stop and record a blocker.

## Requirement coverage

- UPD-01 (suggestions from calendar and location only): 06-04 (UH-4, UH-6, UC-1), 06-05 (UF-18, UF-20, UF-21), 06-06 (UPP-7, UPO-5, US-9, US-10); measure rows, compare, features; S34.
- UPD-02 (Keep something): 06-04 (UH-2), 06-05 (UF-3, UF-4, UF-7, UF-8), 06-06 (US-4); S34.
- UPD-03 (QR codes, barcodes, PDFs): 06-04 (UH-2), 06-05 (UF-9 to UF-15, UF-6), 06-06 (UPP-2 to UPP-6, UPO-1 to UPO-4, US-5 to US-8); measure features.
- UPD-04 (expiration reminders): 06-04 (UH-4, UH-5, UH-7), 06-05 (UF-22 to UF-28; UF-20 scopes "never names a category" to the suggestion banner), 06-06 (UPP-8, UPO-5, US-11 to US-14); measure rows, compare, features, label; S41.
- UPD-05 (1.1 screenshots): 06-02 (the 1.1 Home pair, UA-1 to UA-3), 06-04 (the 1.0 04 frame leaves Home), wave 2 (06-07 to 06-10); measure hero, shots; S14″.
- UPD-06 (07-paywall-perks removed): 06-03; measure pricing; S14″.
- UPD-07 (privacy policy and overview): 06-06; S38, S39, S10′.
- UPD-08 (Support): 06-06; S10′, S39.
- UPD-09 (metadata reviewed, unchanged): decision 9; S35.
- FEAT-01 (Features accessibility section): 06-05 (UF-29 to UF-35, UA-2, UA-3); measure features.

## Files in scope

Changed by EXECUTE, wave 1:

- scripts/check-text.mjs (06-01, the `alt:` form only)
- src/components/AppStoreBadge.astro (06-01, the comment's apostrophe only)
- src/assets/shots/01-home-light.png and 01-home-dark.png (06-02, replaced from the app repo)
- src/assets/shots/07-paywall-perks-light.png and 07-paywall-perks-dark.png (06-03, deleted)
- src/styles/site.css (06-02, 06-03, 06-04, 06-05)
- src/components/PlanCard.astro, new (06-03)
- src/components/PhoneFrame.astro (06-03, 06-04)
- src/components/SuggestionBanner.astro (06-04)
- src/components/ReminderBanner.astro, new (06-04)
- src/pages/index.astro (06-02, the hero alt only; 06-03; 06-04)
- src/pages/features.astro (06-02, the pair's light alt only; 06-05)
- src/pages/pricing.astro (06-03)
- src/pages/privacy.astro, src/pages/privacy-overview.astro, src/pages/support.astro (06-06)
- scripts/check-main-text.mjs (06-06, the default page list and its comment only)
- .planning/phases/04-visuals-and-polish/copy/index.txt (06-01 to 06-04), features.txt (06-01, 06-02, 06-04, 06-05), pricing.txt (06-01, 06-03), support.txt (06-01, 06-06), privacy-overview.txt (06-06), and privacy.txt, new (06-06)
- .planning/phases/06-1.1-update/PLAN.md (task boxes and status), SUMMARY.md (new), and .planning/STATE.md, as every EXECUTE session

Wave 2 (completed at REVISE): src/assets/shots/ (the six capture pairs), src/styles/site.css (crops), src/components/PhoneFrame.astro (glob), src/pages/index.astro and features.astro (frames and alts), and the index and features fixtures.

Not changed: src/styles/tokens/ and every token file; src/layouts/Base.astro; scripts/make-og-image.mjs and public/og-image.png; public/ otherwise; the title, meta descriptions, and JSON-LD of every page (decision 9); src/pages/404.astro and sitemap.xml.ts; src/components/Icon.astro, Chips.astro, RecordTypes.astro, ScanCard.astro, SecretPair.astro, PrivacyBand.astro, JumpList.astro, PageTop.astro, Header.astro, Footer.astro, ThemeControl.astro; every other script; package.json and package-lock.json; .github/; the unused shot pairs 03-person-documents, 05-masked, 05-revealed, and 06-lock (decision 11); .planning/phases/06-1.1-update/measure.mjs and CONTEXT.md; earlier phases' design folders and measure.mjs files.

## Steps for Jake outside the repo

- Wave 1: merge the wave 1 EXECUTE PR on the day it is opened, since 06-06 sets the policy's Last updated date to that day (decision 18). If it cannot merge that day, ask for a one-line REVISE of the date before merging.
- Wave 2: put the six capture pairs in handoff/screenshots-1.1/ (gitignored, like handoff/ before) with the names under Wave 2, then run REVISE so the plan gets each crop and the drafted alt text for approval (decision 15). Wave 2's EXECUTE waits for that approval.
- No GitHub settings change and no new dependency.

## PR description for copy

Each EXECUTE PR that places copy lists, under "Claims and citations", every Copy draft ID it places with its exact string and the citation CONTEXT.md gives for it (for example "UF-14 'Codes and PDFs are read on your iPhone, and nothing is sent.': brief, Privacy"). Wave 1 lists UH-2, UH-4 to UH-7, UC-1, UP-1 to UP-3, UF-1, UF-3 to UF-15, UF-17 to UF-21 (UF-17 and UF-19 unchanged), UF-22 to UF-34, UA-1 to UA-3, UPP-1 to UPP-9, UPO-1 to UPO-5, and US-1 to US-16. It also names the source commit of the 01-home pair (116fdd4) in SUMMARY.md.

## Wave 1

Copy, privacy, live cards, the 1.1 Home pair, and the removal of the 1.0 frame and the paywall image (decisions 3 and 12). Run the tasks in order: each edits fixtures the next one extends. Wave 1 merges as one PR.

- [x] 06-01: Restore the checks the launch work left failing
  Requirements: UPD-05, UPD-08 (fixture baseline for every later task)
  Files: scripts/check-text.mjs, src/components/AppStoreBadge.astro, .planning/phases/04-visuals-and-polish/copy/index.txt, features.txt, pricing.txt, support.txt
  Copy entries: none (records the live phase 05 strings)
  Steps:
  1. scripts/check-text.mjs: in the header comment, add that a line `alt:` with nothing after the colon requires an `<img>` in main whose alt is empty and allows empty alts. In the loop, treat `line === "alt:"` like an `alt: ` line with an empty wanted alt (for example `line === "alt:" || line.startsWith("alt: ")`, then `want = line.slice(5)`, which is "" for `alt:`). Nothing else changes.
  2. src/components/AppStoreBadge.astro:2: "Apple's" becomes "Apple’s". No other change.
  3. index.txt, features.txt, pricing.txt: replace the C1 line "Coming soon to the App Store for iPhone." with `!Coming soon to the App Store for iPhone.`, and change its comment to say C1 left the site in phase 05 (App Store badge, PRs #55 to #57). Add, at the end, a comment naming phase 05, then `href: https://apps.apple.com/app/apple-store/id6817842698?pt=129145504&ct=site&mt=8` and `alt:`. index.txt also gains "Get atHand on the App Store for iPhone." (the closing h2 since phase 05).
  4. support.txt:50 becomes "atHand is a free download on the App Store. The unlock is a one-time purchase, and the App Store shows its price in your local currency before you buy. See Pricing for what is free and what the unlock adds." and the same href line is added after it.
  Acceptance: check-text passes on all five pages with no page source changed; an `alt:` fixture fails on a page with no empty-alt image and a fixture whose only alt line names another alt still rejects the badge; S2 passes.
  Verify command: `npm run build && for p in index features pricing privacy-overview support; do node scripts/check-text.mjs dist/$p.html .planning/phases/04-visuals-and-polish/copy/$p.txt || exit 1; done && T=$(mktemp) && printf 'alt:\n' > $T && ! node scripts/check-text.mjs dist/404.html $T && printf 'alt: X\n' > $T && ! node scripts/check-text.mjs dist/features.html $T && rm $T && ! grep -rnE "[A-Za-z]'[A-Za-z]" src/pages src/components && git diff --quiet 211b1d5 -- src/pages src/layouts src/styles && test "$(git diff -U0 211b1d5 -- src/components/AppStoreBadge.astro | grep -cE '^[-+][^-+]')" = 2 && npm run check`

- [x] 06-02: The 1.1 Home pair and its crops
  Requirements: UPD-05, FEAT-01
  Files: src/assets/shots/01-home-light.png, src/assets/shots/01-home-dark.png, src/styles/site.css, src/pages/index.astro, src/pages/features.astro, .planning/phases/04-visuals-and-polish/copy/index.txt, features.txt
  Copy entries: UA-1, UA-2 (UA-3 unchanged)
  Steps:
  1. Replace the two PNGs byte for byte from the app repo (read only): `git -C ../athandapp show 116fdd4:docs/store/screenshots/01-home-suggestion.png > src/assets/shots/01-home-light.png` and `git -C ../athandapp show 116fdd4:docs/store/screenshots/08-home-dark.png > src/assets/shots/01-home-dark.png`. Record the source commit and both sha256 values (Facts) in SUMMARY.md.
  2. site.css:391-392, the `suggest` crop: `aspect-ratio: 1320 / 1424;` and `object-position: 50% 11.911%;`, with a comment above that it keeps rows 172 to 1595 of the 1.1 01-home pair (through Your People, ending in the gap above Your Vehicles).
  3. index.astro:60, the hero PhoneFrame alt becomes UA-1. features.astro:165, the light frame's alt becomes UA-2. Nothing else in either page changes in this task.
  4. Fixtures: index.txt's hero alt line becomes `alt: ` plus UA-1; features.txt's light-frame alt line becomes `alt: ` plus UA-2.
  Acceptance: both PNGs equal the app repo's files; the hero shows the 1.1 Home with UA-1 in both themes; the Features pair shows the banner and all of Your People, cut in the gap above Your Vehicles, in both frames; the old alts are gone.
  Verify command: `cmp <(git -C ../athandapp show 116fdd4:docs/store/screenshots/01-home-suggestion.png) src/assets/shots/01-home-light.png && cmp <(git -C ../athandapp show 116fdd4:docs/store/screenshots/08-home-dark.png) src/assets/shots/01-home-dark.png && grep -qF '.frame[data-crop="suggest"] .screen { aspect-ratio: 1320 / 1424; }' src/styles/site.css && grep -qF '.frame[data-crop="suggest"] img { object-position: 50% 11.911%; }' src/styles/site.css && ! grep -rqF 'three suggested records' src && ! grep -rqF 'and the Suggested for you list' src && npm run build && npm run check && node scripts/check-text.mjs dist/index.html .planning/phases/04-visuals-and-polish/copy/index.txt && node scripts/check-text.mjs dist/features.html .planning/phases/04-visuals-and-polish/copy/features.txt && node .planning/phases/06-1.1-update/measure.mjs hero && npm run check:layout && npm run check:a11y`

- [x] 06-03: The Free and One-time purchase card replaces the paywall image
  Requirements: UPD-06, UPD-05
  Files: src/components/PlanCard.astro (new), src/components/PhoneFrame.astro, src/styles/site.css, src/pages/index.astro, src/pages/pricing.astro, src/assets/shots/07-paywall-perks-light.png and -dark.png (deleted), .planning/phases/04-visuals-and-polish/copy/index.txt, pricing.txt
  Copy entries: UP-1, UP-2, UP-3
  Steps:
  1. src/components/PlanCard.astro: a header comment (live HTML in place of the paywall image, decision 13; no price; the group name is read, not shown). Markup: `<div class="mock plan-card" role="group" aria-label="What’s free and what the unlock adds">` holding two `<div class="plan">` blocks, each a `<p class="mock-title">` heading (UP-1 "Free", UP-2 "One-time purchase") followed by `<ul class="fact-list">` with one `<li><Icon name="check" size={20} />item</li>` per item, items exactly as UP-1 and UP-2. No link, button, or heading element.
  2. index.astro: replace the `.shot-panel` div (lines 184-186) with `<div class="stage"><PlanCard /></div>`; import PlanCard. pricing.astro: replace the `.shot-panel` div (lines 11-13) with `<div class="stage" slot="visual"><PlanCard /></div>`; import PlanCard and drop the PhoneFrame import. No other text changes.
  3. Delete src/assets/shots/07-paywall-perks-light.png and -dark.png (decision 10). PhoneFrame.astro: remove `"perks"` from the `crop` union.
  4. site.css: delete the `.shot-panel` block and the perks comment and two `perks` rules (401-403). Add a "Plan card" block after the mock card rules: `.plan-card { gap: var(--space-6); }`, `.plan { display: flex; flex-direction: column; gap: var(--space-3); }`, `.plan + .plan { padding-top: var(--space-6); border-top: 1px solid var(--divider); }`. Token variables only.
  5. Fixtures: index.txt and pricing.txt drop the paywall `alt:` line (so the alt rule now rejects that image) and add, under a comment naming decision 13, each UP-1 and UP-2 item as a line.
  Acceptance: Home and Pricing show the card on a stage in both themes, read as a group named UP-3 holding two lists; no 07-paywall file, reference, crop, or request remains; no price appears; the Pricing page top and Home pricing keep their layout at 320, 390, and 1280.
  Verify command: `test ! -e src/assets/shots/07-paywall-perks-light.png && test ! -e src/assets/shots/07-paywall-perks-dark.png && ! grep -rnE '07-paywall|perks|shot-panel' src && npm run build && npm run check && test -z "$(find dist -name '*07-paywall*')" && node scripts/check-text.mjs dist/index.html .planning/phases/04-visuals-and-polish/copy/index.txt && node scripts/check-text.mjs dist/pricing.html .planning/phases/04-visuals-and-polish/copy/pricing.txt && node .planning/phases/06-1.1-update/measure.mjs pricing && npm run check:layout && npm run check:a11y`

- [x] 06-04: Home rows 2 and 3, the reminder banner, and the comparison
  Requirements: UPD-01, UPD-02, UPD-03, UPD-04, UPD-05
  Files: src/components/ReminderBanner.astro (new), src/components/SuggestionBanner.astro, src/components/PhoneFrame.astro, src/styles/site.css, src/pages/index.astro, .planning/phases/04-visuals-and-polish/copy/index.txt, features.txt
  Copy entries: UH-2, UH-4, UH-5, UH-6, UH-7, UC-1 (UH-1 and UH-3 unchanged)
  Steps:
  1. src/components/ReminderBanner.astro: a header comment (an example reminder, live HTML; the icon is decoration, the words carry the meaning; no dismiss mark, since a static page has nothing to dismiss). Markup: `<div class="banner reminder"><Icon name="calendar" /><p><span class="vh">Example reminder banner: </span>Your passport expires in 45 days</p><Icon name="chevron" /></div>` (UH-5).
  2. SuggestionBanner.astro: remove the "Time of day" chip item (UC-1); the other two stay as written.
  3. index.astro row 2: the line becomes UH-2; remove the 04-check-what-we-read PhoneFrame (line 111), so the stage holds ScanCard only (decision 14). Row 3: the line becomes UH-4; the stage becomes `<div class="stage"><SuggestionBanner /><ReminderBanner /></div>` (decision 7); import ReminderBanner. Comparison: row 5's atHand cell becomes UH-6, and row 6 (UH-7) is added after it in the `compare` array (decision 17).
  4. PhoneFrame.astro: add `"!../assets/shots/04-check-what-we-read-*.png"` to the glob and name it in the comment (unused until wave 2).
  5. site.css: if the leading calendar icon shrinks in the banner's flex row at 320, add `.banner > svg { flex: none; }` beside the banner rules; nothing else.
  6. Fixtures. index.txt: the row 2 line (60) becomes `!` plus the old line, then UH-2; the row 3 line (70) likewise, then UH-4; "Time of day" (73) becomes `!Time of day`; the row 5 atHand note (120) becomes `!` plus the old note, then UH-6's note; add "Your passport expires in 45 days", UH-7's question and its two distinct notes; remove the 04 frame's `alt:` line. features.txt: "Time of day" (110) becomes `!Time of day`.
  Acceptance: Home rows and comparison match measure rows and compare in both themes and at 400% zoom; Home loads only 01-home; the 04 pair is in no page and not in dist; "time of day" appears in no Home string or component.
  Verify command: `! grep -rniF 'time of day' src/pages/index.astro src/components && grep -qF '"!../assets/shots/04-check-what-we-read-*.png"' src/components/PhoneFrame.astro && npm run build && npm run check && test -z "$(find dist -name '*04-check-what-we-read*')" && node scripts/check-text.mjs dist/index.html .planning/phases/04-visuals-and-polish/copy/index.txt && node scripts/check-text.mjs dist/features.html .planning/phases/04-visuals-and-polish/copy/features.txt && for c in hero rows compare; do node .planning/phases/06-1.1-update/measure.mjs $c || exit 1; done && npm run check:layout && npm run check:a11y`

- [ ] 06-05: The Features page for 1.1 and FEAT-01
  Requirements: UPD-01, UPD-02, UPD-03, UPD-04, FEAT-01
  Files: src/pages/features.astro, src/styles/site.css, .planning/phases/04-visuals-and-polish/copy/features.txt
  Copy entries: UF-1 to UF-35, UA-2, UA-3 (UF-2, UF-5, UF-16, UF-17, UF-19, and UF-35 unchanged)
  Steps:
  1. Jump list (UF-1): nine links in page order, ids `records`, `scanning`, `codes-and-pdfs`, `suggestions`, `reminders`, `hidden`, `app-lock`, `backups`, `accessibility` (decision 4).
  2. Scanning: intro UF-3; prose UF-4, UF-5, UF-6, UF-7, UF-8 in that order, replacing the four paragraphs at lines 60-63. Stage unchanged (ScanCard until wave 2).
  3. New section after Scanning, `section.fsec` labelled by `h2#codes-and-pdfs` (UF-9), intro UF-10, prose UF-11 to UF-14, and a stage holding the Backups card pattern: `.mock` with a `.record` row (aria-hidden `.glyph` with the `scan` icon; `p.record-name` "Read on your iPhone", no sub) and a `.fact-list` with UF-15's three items, each with an aria-hidden check icon.
  4. Suggestions: prose UF-17, UF-18, UF-19 (its link unchanged), UF-20, UF-21, replacing lines 79 and 81. Stage unchanged (the banner now has two chips from 06-04).
  5. New section after Suggestions, `h2#reminders` (UF-22), intro UF-23, prose UF-24 to UF-27, and `<div class="stage stage-stack"><ReminderBanner />` then a `.mock` holding `.record` with `<span class="badge" aria-hidden="true">P</span>` and `p.record-name` "Sam Rivera", `p.record-sub` "Self", and `<p class="expires"><Icon name="clock" size={20} />Expires soon</p>` (UF-28). Import ReminderBanner.
  6. The last section: id `accessibility`, h2 UF-29, intro UF-30, prose UF-31 to UF-34 (UF-34 replaces the one Light and dark paragraph); the theme pair stays as it is with captions Light and Dark (UF-35) and alts UA-2 and UA-3 from 06-02.
  7. site.css, beside the mock card rules: `.expires { display: inline-flex; align-items: center; gap: var(--space-2); margin-top: var(--space-2); padding: 2px var(--space-3) 2px var(--space-2); border: 1px solid var(--warning); border-radius: var(--radius-chip); color: var(--warning); font-size: 1rem; font-weight: 600; line-height: 1.3; }` (one declaration per line). The label stays inside the `.mock` card, never on the stage (Facts, contrast).
  8. features.txt: each replaced string becomes a `!` line (lines 27, 31, 37, 42, 64, 88, and 93; "Light and dark" at 62 and 84 becomes one `!Light and dark`); `href: #light-and-dark` becomes `href: #accessibility`; the jump list gains "Codes and PDFs", "Reminders", and "Accessibility" with `href: #codes-and-pdfs`, `href: #reminders`, and `href: #accessibility`; add every new string in page order (UF-3, UF-4, UF-6 to UF-15, UF-18, UF-20 to UF-34); remove `!VoiceOver` (66), since UF-30 and UF-31 now say it, and keep `!Dynamic Type`.
  Acceptance: measure features, label, shots, and wrap pass; the page has nine sections with one stage each; the old anchors #scanning and #suggestions still land on their sections; no Features string names time of day, weekday, Scan to add, or Suggested for you.
  Verify command: `! grep -niE 'time of day|weekday|scan to add|suggested for you|light-and-dark|opened recently' src/pages/features.astro && npm run build && npm run check && node scripts/check-text.mjs dist/features.html .planning/phases/04-visuals-and-polish/copy/features.txt && for c in features label shots wrap; do node .planning/phases/06-1.1-update/measure.mjs $c || exit 1; done && npm run check:links && npm run check:layout && npm run check:a11y`

- [ ] 06-06: Privacy policy, privacy overview, and Support
  Requirements: UPD-01, UPD-02, UPD-03, UPD-04, UPD-07, UPD-08
  Files: src/pages/privacy.astro, src/pages/privacy-overview.astro, src/pages/support.astro, scripts/check-main-text.mjs, .planning/phases/04-visuals-and-polish/copy/privacy.txt (new), privacy-overview.txt, support.txt
  Copy entries: UPP-1 to UPP-9, UPO-1 to UPO-5, US-1 to US-16
  Steps:
  1. privacy.astro: UPP-1 sets "Last updated: <Month D, YYYY>" to the date EXECUTE runs, which is the day the wave 1 PR is opened and merged (decisions 8 and 18). UPP-2 replaces In short's first item. UPP-9 replaces What the developer receives' first item. UPP-3 replaces What stays on your iPhone's paragraph and UPP-8 follows it as a new paragraph. The h2 "Document scanning" becomes UPP-4; UPP-5 replaces its paragraph and UPP-6 follows it. UPP-7's two sentences are appended to the Calendar paragraph. Everything else stays byte for byte; the URL does not change.
  2. privacy-overview.astro: UPO-1 replaces What stays on your iPhone's first paragraph and UPO-2 its third; UPO-3 is added as its fourth. UPO-4 replaces the connections intro. UPO-5 is added as Optional permissions' third paragraph.
  3. support.astro: the jump list becomes US-1 ("Adding documents" links to #scanning; "Reminders" to #reminders, inserted after Suggestions). Backups gains US-2 as its last question. `h2#scanning` becomes US-3 with questions in this order: US-4, US-5, US-6, US-7, the two unchanged questions, US-8. Suggestions: US-9 and US-10 replace the two answers. A new `h2#reminders` (US-11) after Suggestions holds US-12, US-13, US-14. About atHand gains US-15 and US-16 after "Which devices does atHand support?", with support@athandapp.com in US-16 as a mailto link. The URL does not change.
  4. scripts/check-main-text.mjs:12: the default pages become `["404"]`, and the comment at :11 adds that the privacy policy was rewritten in phase 06 and is checked by check-text.mjs against privacy.txt.
  5. Fixtures. privacy.txt (new): a header like the other fixtures, the page title and description lines, then every h1, h2, h3, paragraph, and list item of the new policy in order (unchanged ones copied from today's built page, which check:content proves equal to 52d8d1a; changed ones verbatim from UPP-1 to UPP-9), the five outside links and the mailto as `href:` lines, and `!` lines for "Last updated: October 23, 2026", "The information you enter or scan is stored only on your iPhone.", "Document scanning", and "Your images and the text read from them are never sent anywhere." privacy-overview.txt: the three replaced strings become `!` lines; add UPO-1 to UPO-5. support.txt: "Scanning" (87) becomes "Adding documents" with `!` lines for the old 93, 101, 108, and 112 answers, "Contextual Surfacing", and "Context mode"; add US-2, US-4 to US-16.
  Acceptance: check-text passes on all six fixtures; check:content passes on 404; the policy date is today's date; /privacy.html and /support.html build at their URLs with every existing anchor plus #reminders; no page says time of day, Scan to add, Contextual Surfacing, or Context mode.
  Verify command: `npm run build && npm run check && for p in index features pricing privacy-overview support privacy; do node scripts/check-text.mjs dist/$p.html .planning/phases/04-visuals-and-polish/copy/$p.txt || exit 1; done && npm run check:content && grep -qF "<p class=\"meta\">Last updated: $(date '+%B %-d, %Y')</p>" src/pages/privacy.astro && ! grep -rniE 'time of day|scan to add|contextual surfacing|context mode' src/pages src/components && test -f dist/privacy.html && test -f dist/support.html && for id in backups purchases app-lock scanning suggestions reminders permissions about; do grep -q "id=\"$id\"" dist/support.html || exit 1; done && npm run check:links && npm run check:external && npm run check:layout && npm run check:a11y`

Live site after wave 1: every page describes 1.1.0; Home shows the 1.1 Home pair, live cards only below the hero, and the plan card; Pricing shows the plan card; Features has nine sections; the policy carries the merge date. Every URL and existing anchor still resolves (#light-and-dark becomes #accessibility; it is an in-page anchor, not a permanent URL, decision 4). No new request host, token, or dependency. 02-person-top stays on the Features page top until wave 2 (decision 14).

## Wave 2

Jake's 1.1 captures, each a light and dark pair (decision 15). Not ready to execute: REVISE completes each task once the files exist, with the measured crop, the drafted alt text (approved by Jake before EXECUTE), the fixture lines, and the verify command. Capture rules: the app repo's docs/store/screenshots.md (sample household, 9:41 status bar, 1320 by 2868), no price, paywall, lock badge, or "Locked" row. File names in handoff/screenshots-1.1/, each with `-light.png` and `-dark.png`: 02-person-top, 04-check-what-we-read, 08-reminder, 09-keep-something, 10-check-wifi, 11-check-pdf. Each task copies only its own pair into src/assets/shots/ and places it in the same commit, so no unused PNG ships.

- [ ] 06-07: 02-person-top and 04-check-what-we-read retakes. Replace both pairs; Features page top keeps `full`; Home row 2 regains the 04 frame (`fields`, re-measured) beside ScanCard; PhoneFrame drops the 04 exclusion. Requirements: UPD-05.
- [ ] 06-08: Keep something sheet pair on the Features Scanning stage, in place of ScanCard there (Home keeps ScanCard). Requirements: UPD-02, UPD-05.
- [ ] 06-09: Wi-Fi QR and Medical record PDF Check what we read pairs on the Features Codes and PDFs stage, side by side like the theme pair, in place of the UF-15 card. Requirements: UPD-03, UPD-05.
- [ ] 06-10: Reminder pair on the Features Reminders stage, a crop of the banner and Sam Rivera's row with the label. CONTEXT.md says "beside or in place of" the UF-28 card; REVISE settles it (recommended: in place of, so every stage holds one visual, like 06-08 and 06-09; the measure label check then moves to Home's banner only). Requirements: UPD-04, UPD-05.

Live site after wave 2: every screenshot on the site comes from the 1.1 tree (UPD-05).

## Static checks for VERIFY

Run from the repo root after `npm run build`.

- S1, S3 to S5, S7, S11 to S13, S15, S17 to S19: as phase 04. S2 as phase 04 (passes after 06-01).
- S6″. As phase 04.3's S6′ with "No subscription, no ads, no account" added to `cut` (UP-2): `! grep -rniw -e android -e ipad -e icloud -e carplay -e bluetooth -e ai -e 'apple health' -e 'artificial intelligence' -e 'car connectivity' dist --include='*.html' && node -e 'const fs=require("fs");const ok=["There is no subscription.","There is no subscription, no ads, and no account.","A backup is a one-time copy, not sync.","No subscription, no ads, no account."];const cut=["One-time purchase, no subscription","A one-time copy, not sync","No subscription, no ads, no account"];for(const f of fs.readdirSync("dist").filter(f=>f.endsWith(".html"))){let m=fs.readFileSync("dist/"+f,"utf8").match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1].replace(/<[^>]*>/g,"").replace(/\s+/g," ");for(const c of cut)m=m.split(c).join(" ");for(const s of m.match(/[^.?]*\b(subscriptions?|sync)\b[^.]*\./gi)||[])if(!ok.includes(s.trim())){console.error(f+": "+s.trim());process.exitCode=1}}'`
- S8′. 404 main text unchanged: `npm run check:content` (404 only after 06-06).
- S9′. C1 is gone and the badge link is where phase 05 put it: `! grep -rl 'Coming soon' dist --include='*.html' && test "$(grep -o 'aria-label="Download atHand on the App Store"' dist/index.html | wc -l | tr -d ' ')" = 2 && for p in features pricing; do test "$(grep -o 'aria-label="Download atHand on the App Store"' dist/$p.html | wc -l | tr -d ' ')" = 1 || exit 1; done`
- S10′. Approved copy and alt text on every changed page, the policy included: `for p in index features pricing privacy-overview support privacy; do node scripts/check-text.mjs dist/$p.html .planning/phases/04-visuals-and-polish/copy/$p.txt || exit 1; done`
- S14″. No served image can show a price or the paywall, and unused pairs stay out of dist/: `test ! -e src/assets/shots/07-paywall-perks-light.png && test ! -e src/assets/shots/07-paywall-perks-dark.png && ! grep -rnE '07-paywall|"perks"|data-crop="perks"' src && test -z "$(find dist -name '*.png' ! -name favicon.png ! -name favicon-32.png ! -name apple-touch-icon.png ! -name og-image.png)" && test -z "$(find dist -name '*03-person-documents*' -o -name '*05-masked*' -o -name '*05-revealed*' -o -name '*06-lock*' -o -name '*07-paywall*')" && for f in 03-person-documents 05-masked 05-revealed 06-lock; do test -f src/assets/shots/$f-light.png && test -f src/assets/shots/$f-dark.png || exit 1; done`. After wave 1 and before 06-07, also `test -z "$(find dist -name '*04-check-what-we-read*')"`.
- S16′. As phase 04.3 (04-19 and 04-23 verifies as written; 04-21's with og:image:alt OG-3).
- S20. Phase 04.2's measurements: `for c in headings stragglers measure band; do node .planning/phases/04.2-design-polish/measure.mjs $c || exit 1; done`
- S26′. Phase 04.3's measurements this phase does not supersede: `for c in slot wrap; do node .planning/phases/04.3-conversion/measure.mjs $c || exit 1; done`
- S33. Every phase 06 measurement: `for c in hero rows compare pricing features label shots wrap; do node .planning/phases/06-1.1-update/measure.mjs $c || exit 1; done`
- S34. The stale 1.0 strings are gone from source and build: `! grep -rniE 'time of day|weekday or the weekend|opened recently|scan to add|suggested for you|contextual surfacing|context mode|three suggested records|unlock everything athand knows' src/pages src/components && ! grep -rniE 'time of day|weekday or the weekend|opened recently|scan to add|suggested for you|contextual surfacing|context mode|three suggested records|unlock everything athand knows' dist --include='*.html'`
- S35. UPD-09: titles, descriptions, structured data, og:image:alt, and the Open Graph image are unchanged since PLAN: `git diff --quiet 211b1d5 -- src/layouts/Base.astro scripts/make-og-image.mjs public/og-image.png && for f in index features pricing privacy-overview privacy support 404; do diff <(git show 211b1d5:src/pages/$f.astro | grep -E '^<Base ') <(grep -E '^<Base ' src/pages/$f.astro) || exit 1; done && diff <(git show 211b1d5:src/pages/index.astro | sed -n '/^const ld = {/,/^};/p') <(sed -n '/^const ld = {/,/^};/p' src/pages/index.astro)`
- S36. Tokens, typefaces, and dependencies unchanged: `npm run tokens:check && git diff --quiet 211b1d5 -- src/styles/tokens package.json package-lock.json`
- S37. Only the planned files changed in src/, scripts/, and public/: `test -z "$(git diff --name-only 211b1d5 -- src scripts public | grep -vxE 'src/styles/site.css|src/pages/(index|features|pricing|privacy|privacy-overview|support)\.astro|src/components/(AppStoreBadge|PhoneFrame|SuggestionBanner|ReminderBanner|PlanCard)\.astro|src/assets/shots/0[1-9]-[a-z-]+-(light|dark)\.png|src/assets/shots/1[01]-[a-z-]+-(light|dark)\.png|scripts/check-(text|main-text)\.mjs')"`
- S38. The policy's Last updated date is the wave 1 merge date (decision 18): `M=$(git log --merges --reverse --format=%H --grep='execute/06' main | head -1) && test -n "$M" && grep -qF "Last updated: $(git log -1 --format=%cd --date=format:'%B %-d, %Y' $M)</p>" src/pages/privacy.astro` (the first merge of an execute/06 branch is wave 1's).
- S39. Permanent URLs and anchors: `test -f dist/privacy.html && test -f dist/support.html && test ! -e dist/privacy && test ! -e dist/support && for id in backups purchases app-lock scanning suggestions reminders permissions about; do grep -q "id=\"$id\"" dist/support.html || exit 1; done && for id in records scanning codes-and-pdfs suggestions reminders hidden app-lock backups accessibility; do grep -q "id=\"$id\"" dist/features.html || exit 1; done`
- S40. Design contracts and earlier helpers unchanged, and no EXECUTE task commit edited this phase's measure.mjs: `git diff --quiet 211b1d5 -- .planning/phases/04-visuals-and-polish/design .planning/phases/04.3-conversion/design .planning/phases/04.2-design-polish/measure.mjs .planning/phases/04.3-conversion/measure.mjs && ! git log --format=%s 211b1d5..HEAD -- .planning/phases/06-1.1-update/measure.mjs | grep -q ' task '`
- S41. No notification claim: every "notification" in main text is "doesn’t send notifications" (brief, Next milestone: v1.1, Out of scope): `node -e 'const fs=require("fs");for(const f of fs.readdirSync("dist").filter(f=>f.endsWith(".html"))){const m=fs.readFileSync("dist/"+f,"utf8").match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1].replace(/<[^>]*>/g,"").replace(/&#39;|&#x27;/g,"’").replace(/\s+/g," ");const all=(m.match(/notif\w*/gi)||[]).length,ok=(m.match(/doesn’t send notifications/g)||[]).length;if(all!==ok){console.error(f);process.exitCode=1}}'`

VERIFY also reads Home, Features, Pricing, the privacy policy, the privacy overview, and Support against the Copy drafts in order and heading level (fixtures prove presence, not order), compares screenshots at 390 and 1280 in both themes with phase 04.3's design contract, and records axe and layout results.

## Risks and rollback

- Rollback: revert the wave's PR on main; the deploy workflow republishes the previous build. Reverting wave 1 brings back 1.0 copy that is wrong for every user today, so prefer a FIX wave unless the site breaks.
- Policy date (decision 18): 06-06 sets the date EXECUTE runs. If the PR merges on a later day, the date is a day early; Jake asks for a one-line REVISE before merging, or accepts it and VERIFY records it.
- Expires soon contrast: `--warning` fails AA on `--surface-chip` in light (4.41). The label sits on the `.mock` card (5.07); measure label fails if it is ever moved onto a stage.
- Unused 04 pair: without 06-04's glob exclusion, the 04 PNGs ship in dist/ (S14″ fails). 06-07 must remove the exclusion in the same commit that places the frame.
- Fixture drift: 06-01 restores fixtures phase 05 left behind; if check-text still fails on a string not listed here, EXECUTE stops and records a blocker rather than editing fixtures beyond the plan.
- check:content's policy check moves to a fixture (Superseded checks). The fixture's unchanged lines come from today's build, which check:content proves equal to 52d8d1a, so nothing unchecked slips in.
- The helper was run against today's build only (every check fails on what wave 1 changes, wrap passes). Markup that differs from the steps (for example another class name for the reminder banner or plan blocks) fails it; EXECUTE follows the steps' markup, and if the helper itself is wrong, stops and records a blocker.
- New copy may wrap to a one-word last line; measure wrap in 06-05 catches it, and the fix stays in site.css text-wrap rules within the task.
- Wave 2 depends on Jake's captures and an alt text approval; wave 1 stands on its own (02-person-top was checked against 1.1, decision 14).
- The app repo's brief line 3 still names version 1.0.0; the site cites no version (CONTEXT.md, Brief conflict).

## Self-check

Run 2026-12-10 at PLAN.

- All phase requirements covered: yes. UPD-01 to UPD-09 and FEAT-01 each map to tasks and checks under Requirement coverage; UPD-05 completes with wave 2.
- Every task has acceptance and verify: yes for 06-01 to 06-06. 06-07 to 06-10 are placeholders by decision 15; REVISE adds their crops, alt text, acceptance, and verify before wave 2's EXECUTE.
- No conflict with the brief or CLAUDE.md: yes. All copy is Approved and cited; no price; no paywall image (Brief conflict resolved by decision 13); no new request host, token, or dependency; @Hand nowhere; American English, sentence case, Oxford comma, curly apostrophes; the reminder label has an icon and words, not color alone, and meets AA where it sits.
- Files in scope complete: yes. Every file a step edits is listed, including the fixtures, the two scripts, and the two deleted PNGs; S37 enforces it.
- Every wave leaves the live site whole: yes. Wave 1 keeps every page and permanent URL, every link (check:links), and every existing anchor except #light-and-dark, an in-page anchor replaced by #accessibility (decision 4); no unused PNG ships. Wave 2 adds each pair with its placement in one commit.

## Fix wave

(added by VERIFY if needed)
