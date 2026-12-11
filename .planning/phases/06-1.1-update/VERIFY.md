# Phase 06: 1.1-update - Verify

Result: PASS
Date: 2026-12-11

Run on branch verify/06-1.1-update from main at 4f736fb (wave 2, PR #63, merged; wave 1 PR #61 and the wave 2 REVISE PR #62 merged before it), local Node, Playwright with its Chromium, axe-core through `npm run check:a11y`. App repo checkout at ~/dev/athandapp: origin/main 116fdd4, the commit CONTEXT.md and PLAN.md read; `git diff --quiet 116fdd4 origin/main -- athand-project-brief.md athand-design-handoff/_ds` succeeds. PLAN.md: all ten tasks in waves 1 and 2 (06-01 to 06-10) are checked.

## Automated checks

- `npm ci`: pass. Same fsevents install-scripts notice as earlier phases; no effect on the build.
- `npm run build`: pass, 7 pages.
- `npm run check`: pass, 0 errors, 0 warnings, 0 hints.
- `npm run tokens:check`: pass, prints the fonts.css exception line and "4 files match 116fdd471a46a7d7705bc2e9dc725c0ce9b56e44".
- `npm run check:external`: pass, 10 files scanned, no third-party requests.
- `npm run check:links`: pass, 61 internal links resolve.
- `npm run check:content`: pass, 404 main text and links match 52d8d1a (the policy moved to check-text, Superseded checks).
- `npm run check:layout`: pass, "7 pages, 2 themes, 5 viewports: no overflow, gutters kept" (320 by 640, 390 by 844, 768 by 1024, 1280 by 800, and 1280 at 400%, in light and dark).
- `npm run check:a11y`: pass, "7 pages, 4 theme states, 2 widths: no violations". This is axe-core with default rules on every page in light, dark, and System with the OS light and dark, at 390 and 1280 px, plus the 17px body, 16px minimum text, 44px standalone target, reduced-motion, and one-displayed-image-per-`.screen` checks.
- Static checks, parsed straight from the phase 04 and phase 06 PLAN.md files and run as written under bash; every one exits 0:
  - Phase 04 as named: S1 dashes, S2 straight apostrophes, S3 "@Hand", S4 "nothing leaves" wording, S5 prices, S7 page URLs, S11 token variables only, S12 one em breakpoint and no text under 16px, S13 tokens and dependencies, S15 no religious wording, S18 no script but the JSON-LD block, S19 check:layout and check:a11y.
  - S16′ and S17: the verify commands of 04-19, 04-21 (with og:image:alt OG-3, as phase 04.3's S16′ says), 04-22, and 04-23 pass, including 04-23's three check-external fixture cases.
  - 04-24's verify re-runs and passes, so its fixture page without theme CSS still fails check:a11y's one-image rule.
  - S6″: no out-of-scope feature word, and every subscription or sync sentence is an approved one once the three Approved fragments are cut.
  - S8′: check:content on 404.
  - S9′: no "Coming soon" in any page; the badge link twice on Home and once on Features and Pricing.
  - S10′: check-text passes on index, features, pricing, privacy-overview, support, and privacy.
  - S14″ (without its wave 1 clause) and S14‴: no 07-paywall file or reference, no PNG in dist/ beyond the four icons and the OG image, no 03, 05, 06-lock, or 07 file in dist/, the four unused pairs kept in src/assets/shots/, and 02-person-top, 04-check-what-we-read, 08-reminder, 09-keep-something, and 11-check-pdf each ship as light and dark WebP.
  - S20: phase 04.2 measure.mjs headings, stragglers, measure, and band pass.
  - S26′: phase 04.3 measure.mjs slot and wrap pass.
  - S33: every phase 06 measure.mjs check passes (results below).
  - S34: none of the stale 1.0 strings in src/pages, src/components, or built HTML.
  - S35: Base.astro, make-og-image.mjs, and og-image.png unchanged since 211b1d5; every page's `<Base` line and Home's JSON-LD unchanged.
  - S36: tokens:check passes; src/styles/tokens, package.json, and package-lock.json unchanged since 211b1d5.
  - S37: only the planned files changed in src/, scripts/, and public/ since 211b1d5.
  - S38: the policy reads "Last updated: December 10, 2026", the date of the wave 1 merge (cda53e3, PR #61).
  - S39: /privacy.html and /support.html exist, no /privacy or /support directory, every Support anchor (backups, purchases, app-lock, scanning, suggestions, reminders, permissions, about) and every Features anchor (records, scanning, codes-and-pdfs, suggestions, reminders, hidden, app-lock, backups, accessibility) present.
  - S40: both design folders and the phase 04.2 and 04.3 helpers unchanged since 211b1d5; no task commit touched this phase's measure.mjs.
  - S41: every "notification" in main text is "doesn’t send notifications".
  - S42: all ten wave 2 PNGs match their REVISE sha256 values.
- Every placed shot is 1320 by 2868 (sips on the twelve PNGs of 01-home, 02-person-top, 04-check-what-we-read, 08-reminder, 09-keep-something, and 11-check-pdf).

### measure.mjs results (S33)

- hero: pass. The slot holds only the badge link; both hero images carry UA-1.
- rows: pass at 390 and 1280 in light and dark. Shots requested: 01-home at 390; 01-home and 04-check-what-we-read at 1280.
- compare: pass at 320, 390, 1280, and 400% in light and dark; six level-3 headings, each column name six times, 18 definitions.
- pricing: pass on Home and the Pricing page at 320, 390, and 1280 in light and dark; one group named UP-3 holding two lists; no image or 07-paywall request.
- features: pass at 390 and 1280 in light and dark. Shots requested: 02-person-top, 09-keep-something, 11-check-pdf, 08-reminder, and 01-home; the Light and Dark frames are each 220px with one image.
- label: pass. One reminder banner on Home, none on Features, no live `.expires` label; every banner's text contrast at least 4.5.
- shots: pass at 1280. Home 01-home and 04-check-what-we-read; Features the five above; Pricing, privacy overview, privacy, Support, and 404 none. No `perks` frame; every crop computes to its measured values.
- top, keep, codes, reminder: pass at 390 and 1280 in light and dark; each frame computes to its crop with its approved alt.
- wrap: pass on Home, Features, and Pricing at 320, 390, and 1280.

### Copy order and heading levels

Read as Playwright ARIA snapshots of `main` at 1280 px in light, and by a script that finds each quoted Copy draft string of CONTEXT.md in the built main text (with alt text inlined) and reports any string missing or out of order within its page.

- Every Approved string is present except those that left the site by plan: UF-15's four card items (06-09) and UF-28's live card (06-10). UC-1's "What suggestions use" and UP-3 are accessible names, not text, and read as the list and group names in the snapshot. UPP-1's date is the merge date (S38).
- The order flags were all expected: UH-5's hidden prefix precedes its visible text; UP-1 and UP-2 words also appear in Home's hero chips and closing; Features strings also match on Home (UH-1 and UF-2 share "Scan instead of typing"); UF-28's banner text now sits in UA-9; and UPP-7 to UPP-9 and US-2 to US-3 follow the page order PLAN.md 06-06 sets (What the developer receives, then What stays on your iPhone, then Calendar; Backups before Adding documents).
- Home: h1, line, badge, and hero figure (UA-1); "What it does" with five h3 rows, row 2 the line UH-2 with the ScanCard and the 04 frame (UA-5), row 3 UH-4 with the suggestion banner, two chips, and the reminder banner (UH-5); the comparison with six rows, row 5 UH-6 and row 6 UH-7; "Free to start" with the plan card.
- Features: h1 "Features", line, badge, the nine-link jump list (UF-1), and the page-top figure (UA-4); nine regions, each an h2 then its intro and one stage: Records; Scan instead of typing (UA-6, then UF-4 to UF-8 with UF-7 as changed); QR codes, barcodes, and PDFs (UA-8, then UF-11 to UF-14); The right record at the right time (banner with two chips, UF-17 to UF-21); Reminders before things expire (UA-9, then UF-24 to UF-27); Hidden until you need it (FE24 there only); Locked to you; Backups you control; Accessibility (Light and Dark figures, then UF-31 to UF-34).
- Pricing: the plan card group on the page-top stage.
- Privacy policy: h2 order Who this applies to, In short, What the developer receives (UPP-9 first item), What stays on your iPhone (UPP-3, then UPP-8), Documents, PDFs, and codes (UPP-4 to UPP-6), Connections to outside services with its three h3 connections, Optional permissions (Calendar with UPP-7), Backups, Outside services and their policies, Retention and deletion, Children, Changes to this policy, Contact.
- Privacy overview: What stays on your iPhone (UPO-1 to UPO-3), When atHand connects to the internet (UPO-4, three h3 connections), What atHand leaves out, Optional permissions (UPO-5), The full policy.
- Support: jump list US-1; Backups ending with US-2; Purchases; App lock; Adding documents (US-3) with US-4 to US-8 in the planned order; Suggestions (US-9, US-10); Expiration reminders (US-11 to US-14); Permissions and your data; About atHand with US-15 and US-16.

### Screenshots

Full-page screenshots of Home, Features, and Pricing, and element screenshots of the Features page top, the Scanning, Codes and PDFs, and Reminders sections, and Home row 2, at 390 and 1280 in light and dark, after scrolling so lazy images load. No request left the local server.

- Features page top: the 1.1 record, Personal with blood type O+, then Medical with Add a document (Scan, Upload) above the blood type and insurance fields, as UA-4 says.
- Scanning: the "What do you want to keep?" sheet from Cancel through Medical record in the People group, cut above Vehicles.
- Codes and PDFs: Check what we read for the medical record PDF, Blood type O+ selected with "Check this" and `Page 1: "Blood type: O+"`, and the note below, cut above Update your record.
- Reminders: the banner "Your passport expires in 45 days", the search field, Your People, and Sam Rivera, Self, Expires soon. At 1280 the frame is about 300px wide and its text small, as PLAN.md's risk named; it reads as a phone screen and UA-9 carries the content.
- Home row 2 at 1280: the Check what we read card beside the 1.1 04 frame, Cancel through the What we read card with three "Check this" marks; at 390 the frame is hidden.
- Layout follows phase 04.3's design contract: copy beside the stage from the breakpoint, the stage below the copy and prose below it at 390, every Features stage holding one visual. Each frame shows its own theme's capture in both site themes.

## Requirement evidence

- UPD-01: PASS. src/components/SuggestionBanner.astro holds two chips (calendar, location); src/pages/index.astro:122 row 3 stage; Features #suggestions prose UF-17 to UF-21 (src/pages/features.astro:88-105); privacy UPP-7, overview UPO-5, Support US-9 and US-10. S34: no "time of day", "weekday or the weekend", or "opened recently" in src or dist. measure rows, compare (row 5 UH-6), and features pass.
- UPD-02: PASS. Home row 2 line UH-2 (src/pages/index.astro:107-115); Features Scanning intro UF-3 and prose UF-4 to UF-8 with UF-7 as Jake changed it, and the 09-keep-something frame with UA-6 (src/pages/features.astro:51-68); Support "Adding documents" with US-4. S34: no "Scan to add" in src or dist. measure keep passes; check-text on features.txt carries the old UF-7 as a `!` line.
- UPD-03: PASS. Home UH-2; Features #codes-and-pdfs with UF-10 to UF-14 and the 11-check-pdf frame with UA-8 (src/pages/features.astro:70-86); privacy UPP-4 to UPP-6 (src/pages/privacy.astro:32-34, the link opens only after a tap and confirming the full address); overview UPO-1 to UPO-4 (src/pages/privacy-overview.astro:15-21); Support US-5 to US-8. The Wi-Fi capture was dropped by Jake (decision 20) because 1.1.0 checks a Wi-Fi code on "Keep this document"; UF-11 and US-7 stay true of 1.1.0 (PLAN.md, Facts confirmed at REVISE). measure codes passes.
- UPD-04: PASS. Home row 3 reminder banner UH-5 and comparison row 6 UH-7 (src/pages/index.astro:26-33, 122); Features #reminders with UF-23 to UF-27 and the 08-reminder frame with UA-9 (src/pages/features.astro:107-123); UF-20 scopes "never names a category" to the suggestion banner; privacy UPP-8; Support US-11 to US-14. S41: the only notification wording is "doesn’t send notifications". measure label and reminder pass.
- UPD-05: PASS. Every placed screenshot is from the 1.1 tree: 01-home from the app repo at 116fdd4 (06-02, cmp), and 02-person-top, 04-check-what-we-read, 08-reminder, 09-keep-something, and 11-check-pdf from the REVISE captures (S42 sha256); all 1320 by 2868, light and dark pairs of the sample household; viewed here with no price, paywall, lock badge, or real data. Alt text UA-1 to UA-6, UA-8, and UA-9 describes each screen (check-text, measure hero, rows, top, keep, codes, reminder). S34: no "Suggested for you". S14‴: only placed pairs ship, as WebP. The Wi-Fi pair from decision 15 is not placed, by Jake's decision 20.
- UPD-06: PASS. 07-paywall-perks deleted, no reference, crop, or request (S14″); src/components/PlanCard.astro on Home (src/pages/index.astro:187) and Pricing (src/pages/pricing.astro:11), the replacement Jake chose (decision 13). measure pricing passes; S5 finds no price.
- UPD-07: PASS. Privacy policy UPP-1 to UPP-9 and overview UPO-1 to UPO-5 (check-text on privacy.txt and privacy-overview.txt); PDFs and QR codes read on the device and nothing sent (src/pages/privacy-overview.astro:17; src/pages/privacy.astro:33); a web address from a QR code opens only after a tap (src/pages/privacy.astro:34; src/pages/privacy-overview.astro:18); the three connections unchanged (three h3 in each page; "atHand makes three kinds of connection"); Last updated December 10, 2026, the wave 1 publish date (S38); /privacy.html keeps its URL (S39, check:links).
- UPD-08: PASS. src/pages/support.astro: Keep something (US-4), PDFs (US-5), QR codes (US-6, US-7), expiration reminders (#reminders, US-11 to US-14), the Use suggestions switch (US-10), backup progress (US-2), and How atHand works in Settings (US-15); no "time of day" or "Scan to add" (S34); /support.html keeps its URL and every anchor plus #reminders (S39).
- UPD-09: PASS. Reviewed at DISCUSS (decision 9): no claim in a title, meta description, JSON-LD, or the Open Graph image changes. S35 proves them unchanged since 211b1d5.
- FEAT-01: PASS. Its gate is met: the app repo's STATE.md at 116fdd4 records Jake's 1.1.0 (15) device run passing light, dark, VoiceOver, and the largest text size (CONTEXT.md). src/pages/features.astro:196-210: #accessibility with h2 UF-29, intro UF-30, prose UF-31 to UF-34, and the Light and Dark pair (UA-2, UA-3, UF-35). measure features passes; the old #light-and-dark anchor is replaced by #accessibility (decision 4), and check:links passes.

No FAIL, so no Fix wave.

## Browser acceptance checklist for Jake

Run after this PR merges and the Deploy workflow on main finishes green, on https://athandapp.com. Use Safari on Mac unless a step says iPhone. Reload each page once with the cache cleared (Develop menu, Empty Caches) so the new screenshots load.

1. Open https://athandapp.com/ with the header's theme control on Light. Expected: the hero shows the 1.1 home screen with the Flight to Denver banner and Your People, and the App Store badge beside or below the heading.
2. Scroll to "What it does", row 2, "Scan instead of typing", at full window width. Expected: the line starts "Tap Keep something to scan a license, passport, or insurance card"; the "Check what we read" card sits beside a small phone frame showing the 1.1 Check what we read screen for a health insurance card, with Member ID, Group #, and Insurance phone, each marked "Check this".
3. Narrow the window below about 840px wide. Expected: the small phone frame in row 2 disappears and the card stays; nothing is cut off.
4. Row 3, "The right record at the right time". Expected: a purple "Flight to Denver" banner, two labels (Your calendar, if you allow it; Your location, if you allow it), then a second purple banner, "Your passport expires in 45 days". No "Time of day" label.
5. Scroll to "Why not just use photos or notes?". Expected: six rows; the last asks "Reminds you before a document expires", answered No, No, and Yes.
6. Scroll to "Free to start". Expected: a card with "Free" and "One-time purchase" lists, each item with a check mark; no phone screenshot, no price.
7. Open Features from the header. Expected: nine jump links (Records, Scanning, Codes and PDFs, Suggestions, Reminders, Hidden until you need it, App lock, Backups, Accessibility); the page-top phone shows Sam Rivera’s record with Blood type O+ under Personal and a Medical section with Scan and Upload.
8. Click "Scanning". Expected: the page moves to "Scan instead of typing"; its phone frame shows "What do you want to keep?" with "Not sure? We’ll check" and the People list (Driver’s license through Medical record). The fourth paragraph begins "Nothing is saved until you check it. On “Check what we read,”".
9. Click back to the top, then "Codes and PDFs". Expected: the section "QR codes, barcodes, and PDFs" shows a phone frame with "Check what we read" for a medical record PDF, Blood type O+ selected and marked "Check this", and the line "Page 1: “Blood type: O+”".
10. Click "Reminders". Expected: a short, wide phone frame shows the "Your passport expires in 45 days" banner, the search field, and Sam Rivera with Self and an "Expires soon" label. Zoom in with a pinch or Command and plus; the frame stays sharp and inside the page.
11. Click "Accessibility". Expected: the section heading reads "Accessibility", with a Light phone frame and a Dark phone frame side by side, each showing its own appearance.
12. Switch the header's theme control to Dark, then visit Home, Features, and Pricing again. Expected: every phone frame now shows the dark capture (except the Accessibility pair, which always shows one light and one dark); all text is readable.
13. Switch the theme control to System, then change macOS appearance (System Settings, Appearance) between Light and Dark while Features is open. Expected: the page and its phone frames follow the change without a reload.
14. Open https://athandapp.com/pricing.html. Expected: the plan card from step 6 at the top, no phone screenshot, no price.
15. Open https://athandapp.com/privacy.html. Expected: it loads at that exact address; "Last updated: December 10, 2026"; a section "Documents, PDFs, and codes" saying a web address from a QR code opens only when you tap it and confirm the full address.
16. Open https://athandapp.com/privacy-overview.html. Expected: "Scanning runs on your iPhone, and so does reading PDFs and QR codes." in What stays on your iPhone.
17. Open https://athandapp.com/support.html. Expected: it loads at that exact address; the jump list includes "Adding documents" and "Reminders"; Backups ends with "Can I leave while a backup or restore is running?"; an "Expiration reminders" section sits after Suggestions.
18. Keyboard only, on Features: press Tab from the top. Expected: the skip link appears first and is visible; focus then moves through the header, the badge, and the nine jump links in order, with a visible focus ring on each. Press Return on a jump link and the page moves to that section.
19. VoiceOver in Safari (Command F5) on Features: open the rotor (Control Option U) and look at Headings. Expected: one level 1 "Features" and nine level 2 section headings in the jump list's order. Move to each phone frame image. Expected: VoiceOver reads a description such as "The “What do you want to keep?” sheet…", not a file name. On the header theme control, it announces the current setting.
20. Browser zoom to 400% (Command and plus until 400%) on Home and on Features. Expected: no sideways scrolling, no clipped text; the Home comparison rows stack as cards.
21. Turn on Reduce Motion (System Settings, Accessibility, Display) and reload Home. Expected: no animated movement when scrolling or using jump links.
22. Open the Web Inspector Network tab (Option Command I), reload Home, scroll to the bottom, then do the same on Features. Expected: every request goes to athandapp.com; none to any other host.
23. iPhone, Safari: open https://athandapp.com/ and https://athandapp.com/features.html in Light and Dark (Control Center appearance with the theme control on System). Expected: each phone frame fills the column width without sideways scrolling; the Reminders frame is readable when zoomed with a pinch; the App Store badge opens the App Store listing.

## Jake's browser result

PASS (recorded at SHIP, 2026-12-11). Jake ran the browser checklist on https://athandapp.com after the VERIFY PR merged (merge 9af218f, PR #64) and the Deploy workflow on main finished green; all 23 steps pass. Notes: none.
