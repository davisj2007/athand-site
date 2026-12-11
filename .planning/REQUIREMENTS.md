# Requirements: athandapp.com

Source: athand-project-brief.md in the app repo (Brief v4.9 at setup) and CLAUDE.md in this repo. Each requirement belongs to exactly one phase. Status: Open / Done.

Brief sections are cited by name: Concept, Brand, Copy rules, Accessibility floor, Business model and entitlement, Privacy, Release requirements, and Open items.

## Policy correction (phase 01)

- POL-01: /privacy.html describes the app's network activity exactly as the brief's Privacy section does: purchase verification and restore through Apple and RevenueCat, and ML Kit's anonymous diagnostics to Google, with no scans, photos, recognized text, or user-entered information sent. Done
- POL-02: /support.html answers are accurate to the brief and use no "nothing leaves your phone" wording. Done
- POL-03: home page privacy summary is literally true under the brief's Privacy section. Done

## Foundation (phase 02)

- FND-01: Astro builds the site with static output and build.format "file"; the build emits /index.html, /privacy.html, /support.html, and /404.html. Done
- FND-02: a GitHub Actions workflow builds and deploys dist/ to GitHub Pages on push to main and on manual dispatch, using the official Pages actions. Jake's settings change (Pages source: GitHub Actions) is a named step in the PLAN. Done
- FND-03: CNAME lives at public/CNAME with the content athandapp.com, and the root CNAME is removed. Done
- FND-04: colors.css, effects.css, spacing.css, and typography.css are byte-for-byte copies of the app repo's _ds tokens apart from a leading header comment that names the app repo and the source commit hash. Done
- FND-05: `npm run tokens:check` removes each header, diffs the file against the app repo's _ds tokens (app repo path from ATHAND_APP_DIR, default ../athandapp), prints any difference, exits non-zero on a difference or a missing app repo, and reports fonts.css as the documented exception. Done
- FND-06: Space Grotesk and Inter are self-hosted from npm packages and bundled into dist/; only the weights named in tokens/typography.css and fonts.css ship; no request goes to fonts.googleapis.com or fonts.gstatic.com. Done
- FND-07: a theme control offers System, Light, and Dark, adapted from the design system's theme-toggle.js: the choice applies before first paint, persists in localStorage, follows the OS while on System, exposes its state to assistive tech (aria-pressed or an equivalent), has 44px targets, and the site still renders in the OS theme with JavaScript off. Done
- FND-08: one base layout sets lang="en", a skip link, landmarks, meta color-scheme, viewport, and per-page title and description. Done
- FND-09: the header shows the logo lockup (the design system's logo-lockup-mark.svg "@" mark with "Hand") linking home, with the accessible name "atHand, home". Done
- FND-10: the footer shows "Made by Jacob Davis" linking to https://jacobdavis.co, plus links to Privacy, Support, and support@athandapp.com. Done
- FND-11: a 404 page in the base layout links home and to Support. Done
- FND-12: the main content of index, privacy, support, and 404 is unchanged by the port: the visible text of each page's main element matches the pre-port HTML on main. Done
- FND-13: `npm run check:external` scans dist/ and fails on any src, srcset, link href, CSS url(), @import, or script that loads from a host other than athandapp.com. Outbound <a href> links are allowed. Done
- FND-14: README.md describes the build, the deploy, the token check, and the external request check. Done

## Pages and copy (phase 03)

- PAGE-01: Home page states what atHand is and who it is for, from the brief's Concept and in-scope list. Done
- PAGE-02: Features page covers the v1.0 in-scope features only (brief, Current milestone in-scope list, Document capture, Contextual suggestions, Backup and restore, App lock). Nothing out of scope appears, including AI suggestions, Android, iPad, sync, or subscriptions. Done
- PAGE-03: Pricing page says the app is a free download with a one-time purchase that unlocks full use, what stays free (brief, Business model and entitlement, Free vs paid), that purchases belong to the Apple ID and can be restored, and that a backup never unlocks. It says "one-time purchase" and states no amount. Done
- PAGE-04: Privacy explainer page summarizes the brief's Privacy section in plain language, names every network connection the policy names, and links to /privacy.html as the full policy. It never says "nothing leaves your phone". Done
- PAGE-05: Support and FAQ at /support.html expand the existing answers (backup, restore purchase, lock, scanning, permissions, contact), keeping the URL. Done
- PAGE-06: every string on these pages was drafted in DISCUSS, approved by Jake in ANSWERS, and cites a brief section; the PR lists each claim with its citation. Done
- PAGE-07: header navigation reaches every page, marks the current page with aria-current, and works at 400% zoom. Done
- PAGE-08: the coming-soon state stays on every page that mentions availability. Done

## Visuals and polish (phase 04)

Design contract: .planning/phases/04-visuals-and-polish/design/HOME-DESIGN.md. Where a requirement says "as HOME-DESIGN.md specifies", that file's section is the acceptance detail.

- VIS-01: product images are the App Store screenshots in src/assets/shots/ (1320 by 2868, light and dark pairs, fictional sample data), emitted through astro:assets as WebP at 360w and 720w with explicit width and height, eager on the hero and lazy elsewhere, each with Approved alt text. The lock screen uses the 1320 by 2868 06-lock pair (9:41 status bar) added in ANSWERS; the live site never shows a placeholder (phase 04 CONTEXT.md, decision 19). Done
- VIS-02: PhoneFrame.astro wraps every screenshot with the props, crops, sizes, and theme pairs HOME-DESIGN.md specifies; the visible image follows both the explicit theme choice and the OS setting while on System, and the hidden image is out of the accessibility tree. Done
- VIS-03: an Open Graph image (1200 by 630) and Open Graph and Twitter card tags on every page. Done
- VIS-04: favicon and apple-touch-icon generated from the app repo's assets/icon.png. Done
- VIS-05: site.css defines the site variables, the single `@media (min-width: 52.5em)` breakpoint, the shared container, the type scale, and the motion rules HOME-DESIGN.md specifies, using token variables only; the 56px hero and 96px section gap are calc() values, and no token is added. Done
- VIS-06: the header and footer follow HOME-DESIGN.md on every page: two header rows below the breakpoint and one from it, no menu button or hidden navigation, and a segmented System, Light, and Dark control with icons, labels read by screen readers at every width, aria-pressed state, and 44px targets, still hidden until JavaScript runs. Done
- VIS-07: Home follows HOME-DESIGN.md's page order and sections: hero, moments, five feature rows in the stated order, the full-bleed privacy band, pricing, and closing, with Approved copy only. The network disclosures are not on Home and remain in full on /privacy-overview.html. Done
- VIS-08: Features, Pricing, Privacy overview, and Support get the page tops HOME-DESIGN.md's Other pages section specifies (Features and Support jump lists, the Pricing fact row, the privacy band, the Support contact card), with their existing text below in a prose column. /privacy.html and /404.html keep their main text unchanged. Done
- VIS-09: no price or currency appears in the built HTML or in any image file the site serves; the paywall image is served pre-cropped above its price card. Done
- VIS-10: the reference builds' known defects are absent: below the breakpoint every section after the hero keeps the side gutter, and at 320px no feature row or shot panel overflows. A layout check at 320, 390, and 768 CSS px and at 400% zoom of a 1280px window, in light and dark, fails on any horizontal scroll, any element past the viewport, or any main section starting less than 16px from a viewport edge. Done
- VIS-11: every new string in this phase was drafted in DISCUSS, approved by Jake in ANSWERS, and cites a brief section; each PR that places copy lists every claim with its citation. Done
- SEO-01: sitemap.xml lists every page and is referenced from robots.txt. Done
- SEO-02: robots.txt allows crawling. Done
- SEO-03: SoftwareApplication JSON-LD names atHand, operatingSystem iOS, applicationCategory, and no price. Done
- SEO-04: titles, descriptions, and JSON-LD separate atHand from "Athan" (brief, Brand) without religious or devotional imagery or wording beyond the disambiguation. Done
- A11Y-01: axe reports no violations on any page in light and dark. Done
- A11Y-02: VoiceOver in Safari reads every page in a logical order with named landmarks, headings, links, images, and theme control state; each screenshot's alt text is read once per frame. Done
- A11Y-03: at 400% zoom every page reflows with no horizontal scrolling and no clipped or overlapping text. Done
- A11Y-04: WCAG AA contrast for all text and controls in both themes, including the privacy band; body text 17px; no text below 16px; 44px targets; no color-only meaning. Done
- A11Y-05: with Reduce Motion on, no animation or transition runs beyond an instant change. Done
- A11Y-06: the audit results and Jake's browser result are recorded in VERIFY.md. Done

## Features accessibility section (phase 06; was 04.1)

Moved from phase 04 at SHIP (2026-10-26) under phase 04 CONTEXT.md decision 21. Moved from phase 04.1 to phase 06 on 2026-12-10 (Jake), unchanged: the gate is met (the app repo's STATE.md at 116fdd4 records the VoiceOver and largest-text passes in 1.0 acceptance and in the 1.1.0 (15) device run).

- FEAT-01: the Features page gains a section on VoiceOver, larger text (Dynamic Type), and light and dark, citing the brief's Accessibility floor and Release requirements. It is drafted only after the app repo records its TestFlight VoiceOver and Dynamic Type passes as done; until then it stays out of the site. Done

## Design polish (phase 04.2)

Inserted by Jake on 2026-10-26.

- DSG-01: every finding of Jake's `npx impeccable detect` run against dist/ built from main, and of his impeccable critique of Home and Features (handoff/impeccable-critique.md), is triaged in phase 04.2 CONTEXT.md as Fix, Decline (naming the locked rule), Already covered (citing the check or decision), or Not applicable (saying why); each Fix item ships with every phase 04 check passing; no token or typeface changes; HOME-DESIGN.md changes only as Jake promoted at phase 04.2 ANSWERS (decisions 7 to 12: prose measure, dark privacy band fill, Home privacy h2, the row 4 live pair, the `fields` and `lock` crops, and the one-frame Features page top); impeccable is not added to the repo. Done

## Conversion (phase 04.3)

Inserted by Jake on 2026-10-26, before phase 05, with no gate. Design contract: .planning/phases/04.3-conversion/design/HOME-DESIGN-AMENDMENTS.md, which supersedes the parts of phase 04's HOME-DESIGN.md that phase 04.3 CONTEXT.md names. Where a requirement says "as amended", that file's section is the acceptance detail.

- CNV-01: Home's hero names the category and the edge: the new h1 and line, a "trust chips" list of four non-interactive chips, and an action slot holding "Coming soon to the App Store for iPhone." that phase 05 can swap for the App Store badge without moving anything around it (fixed minimum height), as amended. Done
- CNV-02: Home's five feature rows become live Moments-style cards as amended (record types, the Check what we read card, the suggestion banner with the app's wording and no category named, the Masked and Revealed pair, and the lock card); the only screenshots left on Home are 01-home (hero), 04-check-what-we-read (`fields` crop, from the breakpoint), and the 07-paywall perks crop. Done
- CNV-03: Home gains a "Why not just use photos or notes?" comparison, built as a list, not a table: every cell is a verdict word plus a sentence, statements about other methods are neutral and factual, name no product or company, and claim nothing beyond what is plainly true. It reads correctly at 320px and at 400% zoom with no horizontal scroll, without color, and under VoiceOver as a list of rows with each answer named by its column. Done
- CNV-04: the Features page becomes visual as amended: 02-person-top and the jump list (seven links) in the page top, one live card or small crop per section beside its h2, a new "Hidden until you need it" section holding FE24, and two fixed-theme 01-home frames for Light and dark through a PhoneFrame `theme` prop that renders one image. Done
- CNV-05: public/og-image.png is regenerated by scripts/make-og-image.mjs with the new headline and `text-wrap: balance` on its h1, and og:image:alt on every page quotes the new headline. The page title "atHand: Your Info, Ready", the meta descriptions, og:title, og:description, and the SoftwareApplication structured data are unchanged. Done
- CNV-06: every new or changed string was drafted in phase 04.3 DISCUSS, approved by Jake in ANSWERS, and cites the brief section or approved site string it comes from; each PR that places copy lists every claim with its citation. No price or currency appears anywhere; no token, site variable, or dependency is added. Done
- CNV-07: every phase 04 and 04.2 check keeps passing (check-text with the index and features fixtures rewritten from Approved copy, check:layout, check:a11y, check:external, check:links, check:content, tokens:check, and measure.mjs), plus new measurements for the comparison (320px, 400% zoom, no color, VoiceOver structure), the chip rows, and the store slot height. Screenshots no page uses stay in src/assets/shots/ and are left out of the build. Done

## Launch flip (phase 05)

- LCH-01: the official Download on the App Store badge, from Apple's marketing resources and used per Apple's guidelines (size, clear space, no alteration), self-hosted. Done
- LCH-02: every availability mention links to the App Store listing for app id 6817842698. Done
- LCH-03: every page carries `<meta name="apple-itunes-app" content="app-id=6817842698">`. Done
- LCH-04: no coming-soon wording remains anywhere on the site. Done

## 1.1 update (phase 06)
- UPD-01: Suggestion copy matches Brief v4.27: suggestions come from calendar and location matches only, behind one Use suggestions switch that is on by default. Time of day, weekday or weekend, and recent use are removed from every page and from the SuggestionBanner chips. Done
- UPD-02: Keep something replaces Scan to add everywhere. Home and Features describe adding from a scan, a photo, or a PDF, with "Not sure? We'll check," and every capture confirmed on Check what we read. Done
- UPD-03: Home and Features describe QR and barcode reading (Wi-Fi to a Home, a contact card to a Contact, a web address kept as a link that opens only after a tap and a confirmation showing the full address) and PDF reading (blood type from a Medical record; other PDFs kept unread). Every claim is literally true of 1.1.0. Done
- UPD-04: Expiration reminders are described: which documents, the lead times, that they show even with suggestions off, and that they name the document. Any "never names a category" claim is scoped to the suggestion banner. Done
- UPD-05: Every screenshot on the site comes from the 1.1 tree: 1320 by 2868, light and dark pairs, the sample household only, no price, paywall, or lock badge. Alt text describes the new screens; nothing mentions "Suggested for you." Done
- UPD-06: 07-paywall-perks is removed from Home and Pricing, per the brief's rule that no public screenshot shows the paywall, and replaced as Jake decides. Done
- UPD-07: The privacy policy and privacy overview state that PDFs and QR codes are read on the device and nothing is sent, and that a web address from a QR code opens only when the user taps it. The three kinds of connection are unchanged. The policy's Last updated date is the date this phase publishes. /privacy.html keeps its URL. Done
- UPD-08: Support answers cover Keep something, PDFs, QR codes, expiration reminders, the Use suggestions switch, backup progress, and How atHand works in Settings. Answers that name time of day or Scan to add are corrected. /support.html keeps its URL. Done
- UPD-09: Meta descriptions and the Open Graph image are reviewed and change only where a claim changes. Done
