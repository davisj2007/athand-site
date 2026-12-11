# Phase 06: 1.1-update - Context

Status: Needs answers
Date: 2026-12-10

## Goal

The site describes atHand 1.1 as Brief v4.27 and the released 1.1.0 define it: Keep something, PDF and QR reading, expiration reminders, and suggestions from calendar and location only. Screenshots come from the 1.1 tree. The privacy policy, privacy overview, and support answers are updated. FEAT-01 (the Features accessibility section, folded in from phase 04.1) ships in this phase.

atHand 1.1.0 was released on the App Store on 2026-12-10 (https://apps.apple.com/app/id6817842698), so every stale line below is wrong for every user today. That is why this CONTEXT proposes two waves (decision 3, question 1).

## Requirements in scope

UPD-01 to UPD-09 and FEAT-01 (REQUIREMENTS.md, 1.1 update and Features accessibility section).

## What the site does today

Main at 9242118 (PR #57 merged). App repo read at 116fdd4 (Brief v4.27; app code equals the released build 1.1.0 (15), per the prompt). Read in the app repo: athand-project-brief.md; docs/store/metadata.md (Description, What's New in 1.1, Screenshots (1.1)); docs/store/screenshots.md (Sample household, Capture steps, the phase 17 capture record); .planning/STATE.md; and for exact app wording, lib/addFlow.ts:183-201, lib/linkOpen.ts:17-25, lib/expiry.ts:232 and :292-295, lib/contextRules.ts:28-40, components/NudgeBanner.tsx, and app/settings.tsx:231-276.

Stale or now-false copy, from a full grep of src/ (the prompt's list, confirmed, plus the items marked "new"):

Home, src/pages/index.astro:

- :29, comparison row 5, atHand cell: "From the time of day and, if you allow them, your calendar and location." Time of day no longer feeds suggestions (brief, Contextual suggestions).
- :60, hero alt text: "three suggested records" and the 1.0 home screen. The 01-home pair itself shows "Scan to add" and the "Suggested for you" list, both gone in 1.1 (checked against the app's 1.1 store shot 01-home-suggestion.png).
- :106-107, row 2 "Scan instead of typing": not false, but silent on Keep something, photos, PDFs, and QR codes (UPD-02, UPD-03).
- :111, row 2's 04-check-what-we-read `fields` frame: the 1.0 screen. The 1.1 screen adds a destination row ("Health insurance card for Sam Rivera", Change) and "Check this" marks, and its button reads "Update your record" (the app's 03-check-what-we-read.png at 116fdd4). New.
- :117, row 3: "Suggestions from the time of day and, if you allow them, your calendar and location."
- :185, the 07-paywall-perks image (see Brief conflict).
- :40 and :44, JSON-LD description and meta description: "suggests the right record when it can help." Still true. No change (decision 9).

Features, src/pages/features.astro:

- :24, meta description: still true. No change (decision 9).
- :29, page top 02-person-top and its alt text: the capture module ("Add a document", Scan, Upload) matches the 1.1 store shot 02-person-masked.png; the Personal section was not checked against 1.1 (question 3).
- :63, "Start with Scan to add on the home screen and atHand works out what kind of record the document belongs to. It recognizes licenses, passports, VINs, and contact QR codes, and asks you to choose for anything else."
- :79, "Suggestions use the time of day, whether it is a weekday or the weekend, the records you opened recently, and, if you allow them, your calendar and location."
- :81, "It never names a category, such as medical." Needs scoping to the suggestion banner, since reminders name the document. Also "you can turn suggestions off at any time" does not name the switch.
- :165-166, the 01-home `suggest` crop pair and its alt text "with the Flight to Denver banner and the Suggested for you list."
- No section on Keep something, PDFs, QR codes, reminders, license depth, or accessibility.

Pricing, src/pages/pricing.astro:12, the 07-paywall-perks image. The rest of Pricing stays true.

Privacy policy, src/pages/privacy.astro:

- :7, "Last updated: October 23, 2026".
- :15, "The information you enter or scan is stored only on your iPhone." No PDFs.
- :32, Document scanning: no PDFs, no QR codes, no link behavior.

Privacy overview, src/pages/privacy-overview.astro:15, :17, :20: scans and photos only; no PDF or QR statement; no link behavior; nothing on the Use suggestions switch or reminders.

Support, src/pages/support.astro:

- :93, "Which documents can I scan?": no PDFs or codes.
- :102, "Are my scans sent anywhere?": no PDFs or codes.
- :107, "compares signals such as the time of day".
- :110, "In atHand’s Settings, under Contextual Surfacing, set Context mode to Off." Both names are gone: the section label is Contextual Suggestions and the control is the Use suggestions switch (brief, Contextual suggestions; app/settings.tsx:231-245). New.
- No answers for Keep something, PDFs, QR codes, reminders, backup progress, How atHand works, or Contact support.

Components:

- src/components/SuggestionBanner.astro:8, the "Time of day" chip (clock icon).
- src/components/PhoneFrame.astro:29-34 leaves 03-person-documents, the 05 pair, and 06-lock out of the build; 07-paywall-perks ships through the `perks` crop (src/styles/site.css:402-403).
- src/components/ScanCard.astro: "Check what we read", "Change anything that’s wrong before you save.", Member ID, Group number. Still true of 1.1. No change.
- src/components/PrivacyBand.astro:14, "Scanning runs on your iPhone." Still true. No change.

Unchanged and still true (checked line by line): Home hero h1, line, and chips; moments; rows 1, 4, and 5; the privacy band; Home pricing copy and closing; Features records, hidden, app lock, and backups prose; Pricing text; the policy's purchases, diagnostics, place lookup, permissions, backups, services, retention, children, changes, and contact sections; the overview's three connections; Support's backups, purchases, app lock, permissions, and devices answers.

Screenshots in src/assets/shots/ (all 1320 by 2868, captured from the 1.0 tree): 01-home, 02-person-top, 03-person-documents, 04-check-what-we-read, 05-masked, 05-revealed, 06-lock, 07-paywall-perks, each light and dark. On the site today: 01-home (Home hero full; Features `suggest` pair), 02-person-top (Features page top), 04-check-what-we-read (Home row 2 `fields`), 07-paywall-perks (Home pricing and Pricing page top). The rest are left out of the build.

The app repo already holds a 1.1 public screenshot set, captured on 2026-12-09 from the 1.1 tree (main 6442da9, version 1.1.0) with the sample household, 1320 by 2868 (docs/store/screenshots.md, phase 17 capture): 01-home-suggestion (light), 08-home-dark (the same Home in dark), 02-person-masked, 03-check-what-we-read, 04-which-document, 05-record-photos, 09-vehicle, 10-home-reminder, and 11-how-it-works (all light). Only 01-home-suggestion and 08-home-dark form a light and dark pair. Viewed this session: the pair shows Home with the Flight to Denver banner, search, Your People (Sam Rivera, Jordan Rivera), Your Vehicles (2020 Honda Civic), Your Pets (Biscuit), and the Keep something bar; no price, paywall, lock badge, or Suggested for you.

## Brief conflict

The site shows 07-paywall-perks on Home (src/pages/index.astro:185) and on Pricing (src/pages/pricing.astro:12). Brief v4.27, Release requirements, Store listing: "No public screenshot shows a price, the paywall, or a lock badge." The image is the paywall, cropped above its price card (phase 04 decision 9). The site is public, so the site conflicts with the brief. Per .planning/README.md rule 9 this is recorded under Blockers in STATE.md for Jake. UPD-06 removes the image; question 2 proposes the replacement. Nothing is changed in this session.

Also noted, not conflicts for the site:

- athand-project-brief.md:3 still says the app version is 1.0.0 with 1.0.1 in progress. The app repo's own BACKLOG.md already records this for Jake. The site cites no version line.
- The app repo's STATE.md at 116fdd4 says 1.1.0 (15) was not yet submitted; the prompt records its release on 2026-12-10. This CONTEXT follows the prompt.

## Locked by the brief and CLAUDE.md

- Claims must be literally true (brief, Copy rules; CLAUDE.md). Never "nothing leaves your phone"; "Your information stays on this device" is allowed (brief, Privacy).
- Suggestions: one "Use suggestions" switch under "Contextual Suggestions", on by default. "Suggestions from your calendar and location, matched on your phone. Expiration reminders always show." Off: no context logic runs. Time of day, day of week, and recent use are recorded on the device but not used for matching in v1.1; the banner comes only from calendar and location matches. The banner never names a category (brief, Contextual suggestions).
- Reminders: dates for licenses, passports, PreCheck / Global Entry, insurance cards, vehicle registrations, and pet vaccines; from 6 months before a passport's expiration and 60 days before any other, and while expired until the date changes; shown on Home and on the record; not context, shown with suggestions on or off, no permission; they name the document and whose it is (brief, Expiration reminders). No notifications in v1.1 (brief, Next milestone: v1.1, Out of scope). The app has no notification library (no expo-notifications in package.json, lib, app, or components at 116fdd4).
- Keep something, "What do you want to keep?", "Not sure? We’ll check", Choose a PDF for every type, "Check what we read" before saving (brief, Home; Global Add; Document capture).
- QR and barcodes, PDF import (brief, Document capture, QR codes and barcodes, PDF import). "PDFs and QR codes are read on the device; nothing is sent. A web address read from a QR code opens only when the user taps it." (brief, Privacy). The three kinds of connection are unchanged (brief, Privacy).
- No public screenshot shows a price, the paywall, or a lock badge (brief, Release requirements, Store listing). No price amount anywhere on the site (brief, Business model and entitlement; phase 04.3 decision 15).
- CLAUDE.md: zero third-party requests; tokens unchanged; WCAG AA, 17px body, 16px minimum, 44px targets, no color-only meaning, 400% zoom, reduced motion; sentence case, Title Case group labels, Oxford comma, no em dashes, no emoji, curly apostrophes; atHand in prose, @Hand only in the logo; /privacy.html and /support.html never move.
- Phase 04.3's design contract (HOME-DESIGN-AMENDMENTS.md) holds except where this phase's approved answers change it: Home's five rows, live cards in place of most screenshots, one live card or small crop per Features section.

## Implementation decisions

1. Product authority is Brief v4.27 at app repo 116fdd4. Exact on-screen wording that the brief does not quote (button and sheet titles) is taken from the app code at 116fdd4 and cited by file.
2. No site code changes in DISCUSS. Copy fixtures (.planning/phases/04-visuals-and-polish/copy/*.txt) and measure.mjs checks are rewritten by PLAN's tasks, not here.
3. Proposed waves (Jake confirms at question 1). Wave 1, copy and privacy: every Copy draft below; the live cards (decision 6); the 07-paywall-perks replacement; the 01-home pair replaced by the app repo's 1.1 store pair (question 3); the 04 frame removed from Home row 2; 02-person-top kept on Features until wave 2 if Jake confirms. Wave 2, screenshots: Jake's 1.1 captures placed per question 4, with their alt text drafted after the files exist and approved before EXECUTE (a REVISE or second ANSWERS round). Each wave leaves the live site whole.
4. Section ids stay where a section continues (Features #scanning, #suggestions; Support #scanning, #suggestions), so existing anchors keep working. New ids: Features #codes-and-pdfs, #reminders, #accessibility; Support #reminders. Features #light-and-dark is replaced by #accessibility (an anchor, not a permanent URL).
5. Text reads "Use suggestions", "Keep something", "Check what we read", "Not sure? We’ll check", "Expires soon", and "Expired" exactly as the app does, in curly quotes where quoted.
6. New visuals in wave 1 are live HTML, like phase 04.3's cards, built from existing components and tokens: the suggestion banner with only the calendar and location chips; a reminder banner and an "Expires soon" label (the `--warning` token as an outline and text, with a clock icon and the words, so meaning never rests on color); a fact-list card for codes and PDFs on the Backups card pattern; and the Free and One-time purchase card (question 2). Sample values follow the sample household (Sam Rivera, passport 45 days out, as in the app's 10-home-reminder.png).
7. When Home shows both banners, the suggestion comes first, then the reminder (brief, Expiration reminders). Home row 3's stage follows that order.
8. The policy's Last updated date is set to the day the wave that changes the policy merges (question 7).
9. UPD-09: no meta description, og:title, og:description, og:image, og:image:alt, or JSON-LD claim changes. Each was checked: "suggests the right record when it can help" and the Features description ("records for your household, document scanning, suggestions, app lock, and encrypted backups") stay true. The Open Graph image shows the logo and the hero headline only. So nothing in metadata changes.
10. 07-paywall-perks PNGs and the `perks` crop rule are deleted when the image leaves the site (git history keeps them), as phase 04 deleted the 07-paywall originals (phase 04 decision 9).
11. Screenshots no page uses stay in src/assets/shots/ and out of the build (phase 04.3 decision 14), except 07-paywall-perks (decision 10).

## Copy drafts

Every string below is Draft and awaits Jake's approval. Brief sections are Brief v4.27. Strings marked "unchanged" are listed only where they sit next to changed text.

### Home (src/pages/index.astro)

1. UH-1, row 2 h3: "Scan instead of typing" (unchanged). Brief: Document capture.
2. UH-2, row 2 line: "Tap Keep something to scan a license, passport, or insurance card, choose a photo, or choose a PDF. atHand reads QR codes too, and you check every field before it is saved." Brief: Home; Global Add; Document capture, QR codes and barcodes. Status: Draft.
3. UH-3, row 3 h3: "The right record at the right time" (unchanged). Brief: Concept.
4. UH-4, row 3 line: "Suggestions from your calendar and location, if you allow them, and a reminder before a license, passport, or insurance card expires." Brief: Contextual suggestions; Expiration reminders. Status: Draft.
5. UH-5, row 3 stage, reminder banner (live, after the suggestion banner): visible "Your passport expires in 45 days", with a hidden prefix "Example reminder banner: ". Brief: Expiration reminders (the brief's own example). Status: Draft.
6. UH-6, comparison row 5, atHand cell: "Yes" / "From your calendar and location, if you allow them." Brief: Contextual suggestions. Status: Draft.
7. UH-7, comparison row 6 (new, question 6): question "Reminds you before a document expires"; Photos of cards "No" / "You check the dates yourself."; A notes app "No" / "You check the dates yourself."; atHand "Yes" / "Before a license, passport, insurance card, registration, or vaccine expires." Brief: Expiration reminders. Status: Draft.

### Suggestion banner chips (src/components/SuggestionBanner.astro)

8. UC-1, chip list "What suggestions use": "Your calendar, if you allow it" and "Your location, if you allow it" (both unchanged); the "Time of day" chip is removed. Brief: Contextual suggestions. Status: Draft.

### Home pricing and Pricing page top (replacement for 07-paywall-perks, question 2)

9. UP-1, card, first list heading: "Free". Items: "Your own record"; "Scanning and photos for your record"; "App lock and backups". Brief: Business model and entitlement, Free vs paid. Status: Draft.
10. UP-2, card, second list heading: "One-time purchase". Items: "Records for your household, vehicles, pets, homes, and more"; "No subscription, no ads, no account". Brief: Business model and entitlement; Paywall copy. Status: Draft.
11. UP-3, card accessible name (aria-label on the card): "What’s free and what the unlock adds". Brief: Free vs paid. Status: Draft.

### Features (src/pages/features.astro)

Jump list (nine links, in page order):

12. UF-1: "Records", "Scanning", "Codes and PDFs", "Suggestions", "Reminders", "Hidden until you need it", "App lock", "Backups", "Accessibility". Status: Draft.

Scanning (#scanning):

13. UF-2, h2: "Scan instead of typing" (unchanged). Brief: Document capture.
14. UF-3, intro: "Tap Keep something, and check what atHand read before it’s saved." Brief: Home; Global Add; Document capture. Status: Draft.
15. UF-4: "Keep something, at the bottom of Home, adds any document. Pick what you want to keep, scan it, choose a photo, or choose a PDF, then pick who or what it is for. Not sure what it is? Choose “Not sure? We’ll check,” and atHand works it out when it can, or asks you." Brief: Home; Global Add. Status: Draft.
16. UF-5: "Scan a driver’s license, passport, insurance card, VIN, vaccine record, utility bill, payment card, or business card." (unchanged). Brief: Document capture.
17. UF-6: "atHand reads the barcode on the back of a driver’s license and fills in your name, birth date, address, license number, dates, and more when the card carries them, and keeps photos of the front and back. It reads the machine-readable lines in a passport and suggests matches from the text on other documents. Recognition runs on your iPhone." Brief: Document capture (Tier A, driver’s license; Tier A, passport; Tier B). Status: Draft.
18. UF-7: "Nothing is saved until you check it on “Check what we read.” atHand marks any field it is unsure of with “Check this,” and you can correct any field or retake the photo before saving." Brief: Document capture. Status: Draft.
19. UF-8: "Anything atHand can’t read can still be kept as a photo or PDF, on a record you pick or in a new custom record." Brief: Global Add ("Something else"); Scan-first creation. Status: Draft.

Codes and PDFs (#codes-and-pdfs, new):

20. UF-9, h2: "QR codes, barcodes, and PDFs". Status: Draft.
21. UF-10, intro: "atHand reads codes and PDFs on your iPhone, and you check what it found." Brief: Privacy; Document capture. Status: Draft.
22. UF-11: "When a document carries a QR code or barcode, atHand uses it only when it can tell what it holds. A Wi-Fi code fills in a home’s network name and password, and a contact code fills in a contact. Plain text or a number is kept as a field, and anything else is kept as a photo, with no guess." Brief: Document capture, QR codes and barcodes. Status: Draft.
23. UF-12: "A web address from a code is kept as a link. It opens only when you tap it and confirm the full address. atHand never opens a link on its own." Brief: QR codes and barcodes; Privacy. Status: Draft.
24. UF-13: "You can choose a PDF from Files for any document. atHand reads blood type from a medical record PDF, from its text or a scanned page, and shows the line it found so you can check it before saving. Other PDFs are kept on the record without being read." Brief: PDF import; Global Add. Status: Draft.
25. UF-14: "Codes and PDFs are read on your iPhone, and nothing is sent." Brief: Privacy. Status: Draft.
26. UF-15, stage card (live, decision 6), record row "Read on your iPhone" with the scan icon, then three checked items: "Wi-Fi codes fill in a home"; "Contact codes fill in a contact"; "Links open only after you confirm". Brief: QR codes and barcodes; Privacy. Status: Draft.

Suggestions (#suggestions):

27. UF-16, h2 and intro: "The right record at the right time" and "atHand can suggest a record before you go looking for it." (both unchanged). Brief: Concept.
28. UF-17: "atHand can suggest a record when it is likely to help, such as before an appointment on your calendar." (unchanged). Brief: Contextual suggestions.
29. UF-18: "Suggestions come from your calendar and your location, if you allow them. atHand compares upcoming event titles with a keyword list and works out what kind of place you are near, on your iPhone." Brief: Contextual suggestions; Privacy. Status: Draft.
30. UF-19: "If you allow location, Apple’s geocoding service receives your location to return the name of a nearby place. Read how atHand handles your information." (unchanged, with its link). Brief: Privacy.
31. UF-20: "A suggestion banner says only that your information is ready. It never names a category, such as medical. When nothing matches with confidence, atHand shows no banner." Brief: Contextual suggestions. Status: Draft.
32. UF-21: "Use suggestions, in Settings, is on by default, and you can turn it off at any time. While it is off, atHand doesn’t read your calendar or location. Expiration reminders still show." Brief: Contextual suggestions. Status: Draft.

Reminders (#reminders, new):

33. UF-22, h2: "Reminders before things expire". Status: Draft.
34. UF-23, intro: "Home tells you before a license, passport, or insurance card expires." Brief: Expiration reminders. Status: Draft.
35. UF-24: "atHand keeps expiration dates for driver’s licenses, passports, TSA PreCheck and Global Entry, insurance cards, vehicle registrations, and pet vaccines, read from a scan or entered by hand." Brief: Expiration reminders. Status: Draft.
36. UF-25: "A reminder shows on Home 6 months before a passport expires and 60 days before anything else does, and stays after the date has passed until you change it. The record shows an “Expires soon” or “Expired” label beside the date." Brief: Expiration reminders. Status: Draft.
37. UF-26: "Reminders name the document and whose it is, such as “Your passport expires in 45 days.” Unlike a suggestion banner, they say what they are about." Brief: Expiration reminders. Status: Draft.
38. UF-27: "Reminders show whether suggestions are on or off, and need no permission. Dismiss one and it comes back at the next step: 30 days before the date, then on the date. atHand doesn’t send notifications, so you see reminders when you open the app." Brief: Expiration reminders; Next milestone: v1.1, Out of scope (Notifications). Status: Draft.
39. UF-28, stage (live): the reminder banner "Your passport expires in 45 days", then a record row "Sam Rivera" / "Self" with the label "Expires soon". Brief: Expiration reminders. Status: Draft.

Accessibility (#accessibility, FEAT-01, replaces Light and dark):

40. UF-29, h2: "Accessibility". Status: Draft.
41. UF-30, intro: "Works with VoiceOver and larger text, in light or dark." Brief: Accessibility floor; Brand. Status: Draft.
42. UF-31: "Every button and field in atHand has a VoiceOver label, and screens read in a logical order. Hidden numbers are read as hidden until you reveal them." Brief: Accessibility floor. Status: Draft.
43. UF-32: "On Home, a two-finger double-tap opens Keep something, and VoiceOver reaches the Keep something button last, where it sits on the screen." Brief: Home. Status: Draft.
44. UF-33: "Text grows with your iPhone’s text size, up to a limit that keeps every screen usable. Tap targets are at least 44 points, and color never carries meaning on its own." Brief: Accessibility floor. Status: Draft.
45. UF-34: "atHand follows your iPhone’s appearance, or you can choose Light or Dark in Settings. Both meet WCAG AA contrast." Brief: Brand; Accessibility floor. Status: Draft.
46. UF-35, the theme pair captions: "Light" and "Dark" (unchanged).

FEAT-01's gate: the app repo's STATE.md at 116fdd4 records Jake's 1.1.0 (15) device run passing "light, dark, VoiceOver, and the largest text size", and the 1.0 acceptance passes (brief, Release requirements, Quality gates).

### Alt text (wave 1)

47. UA-1, Home hero, 01-home (the app repo's 01-home-suggestion and 08-home-dark, question 3): "The atHand home screen. A banner reads “Flight to Denver, your recommended info is ready.” Below it are a search field, Your People with Sam Rivera and Jordan Rivera, Your Vehicles with a 2020 Honda Civic, Your Pets with Biscuit, and a Keep something button at the bottom." Status: Draft.
48. UA-2, Features Accessibility pair, light: "Close view of the atHand home screen in Light appearance, with the Flight to Denver banner and Your People." Status: Draft.
49. UA-3, Features Accessibility pair, dark: "The same view in Dark appearance." (unchanged). Status: Draft.

Wave 2 alt text is drafted once Jake's captures exist (decision 3).

### Privacy policy (src/pages/privacy.astro, /privacy.html)

50. UPP-1, Last updated: "Last updated: <Month D, YYYY>", the date the policy change publishes (decision 8, question 7). Status: Draft.
51. UPP-2, In short, first bullet: "The information you enter, scan, or import is stored only on your iPhone. The app never sends it to the developer or anyone else." Brief: Privacy. Status: Draft.
52. UPP-3, What stays on your iPhone: "The information you add to atHand, such as people, vehicles, pets, homes, financial accounts, contacts, photos, and PDFs, is stored only on your iPhone, in app-private storage that other apps cannot read. The only way it leaves your iPhone is inside an encrypted backup file that you choose to export and share." Brief: Privacy; Tech stack. Status: Draft.
53. UPP-4, h2 "Document scanning" becomes "Documents, PDFs, and codes". Status: Draft.
54. UPP-5: "You can scan documents such as driver’s licenses, passports, insurance cards, VINs, vaccine records, utility bills, payment cards, and business cards, choose a photo, or choose a PDF. Text, barcode, and QR code recognition runs entirely on your iPhone using Google ML Kit, and atHand reads the text in a PDF on your iPhone with Apple’s PDFKit. Your images, PDFs, and the text and codes read from them are never sent anywhere." Brief: Privacy; Tech stack; PDF import (QR codes are read with ML Kit barcode scanning: lib/addRead.ts:18, :68 at 116fdd4). Status: Draft.
55. UPP-6: "If a QR code holds a web address, atHand keeps it as a link. The link opens only when you tap it and confirm the full address, and atHand never opens it on its own." Brief: Privacy; QR codes and barcodes. Status: Draft.
56. UPP-7, Calendar (add a second sentence after the existing one): "You can turn suggestions off in atHand’s Settings with Use suggestions. While it is off, atHand doesn’t read your calendar or location." Brief: Contextual suggestions. Status: Draft.
57. UPP-8, new paragraph under What stays on your iPhone: "Expiration reminders are worked out on your iPhone from the dates in your records, and need no permission." Brief: Expiration reminders; Privacy. Status: Draft.
58. UPP-9, What the developer receives, first item: "Email you send to support, including from Contact support in atHand’s Settings, which adds nothing to your message. I use your address and message only to reply to you." Brief: Settings (Contact support). Status: Draft.

Unchanged: the In short connections bullet (three kinds), Connections to outside services, Optional permissions other than Calendar, Backups, Outside services, Retention, Children, Changes, Contact.

### Privacy overview (src/pages/privacy-overview.astro)

59. UPO-1, What stays on your iPhone, first paragraph: "Everything you add to atHand, including your records, scans, photos, and PDFs, is stored on your iPhone. It leaves your iPhone only inside an encrypted backup file that you choose to export and share." Brief: Privacy. Status: Draft.
60. UPO-2, third paragraph: "Scanning runs on your iPhone, and so does reading PDFs and QR codes. atHand never sends your scans, photos, PDFs, recognized text, or anything you enter to any service." Brief: Privacy. Status: Draft.
61. UPO-3, new fourth paragraph: "A web address read from a QR code is kept as a link. It opens only when you tap it and confirm the full address." Brief: Privacy; QR codes and barcodes. Status: Draft.
62. UPO-4, When atHand connects to the internet, intro: "atHand makes three kinds of connection. None of them carries your records, scans, photos, PDFs, or anything you type." Brief: Privacy. Status: Draft.
63. UPO-5, Optional permissions, new third paragraph: "Suggestions use your calendar and location only while Use suggestions is on in atHand’s Settings. Expiration reminders need no permission." Brief: Contextual suggestions; Expiration reminders. Status: Draft.

### Support (src/pages/support.astro, /support.html)

Jump list:

64. US-1: "Backups", "Purchases", "App lock", "Adding documents", "Suggestions", "Reminders", "Permissions and your data", "About atHand". Status: Draft.

Backups:

65. US-2, new question: "Can I leave while a backup or restore is running?" Answer: "No. atHand shows the progress until it finishes, and you stay on that screen until it does." Brief: Backup and restore. Status: Draft.

Adding documents (#scanning; h2 "Scanning" becomes "Adding documents"):

66. US-3, h2: "Adding documents". Status: Draft.
67. US-4, new first question: "How do I add a document?" Answer: "Tap Keep something at the bottom of Home and pick what you want to keep, or choose “Not sure? We’ll check” and atHand works out what it is when it can. Scan it, choose a photo, or choose a PDF, then pick who or what it is for. You check what atHand read before anything is saved." Brief: Home; Global Add. Status: Draft.
68. US-5, "Which documents can I scan?" Answer: "Driver’s licenses, passports, insurance cards, VINs, vaccine records, utility bills, payment cards, and business cards. atHand also reads QR codes and barcodes, and blood type from a medical record PDF." Brief: Document capture; PDF import. Status: Draft.
69. US-6, new question: "Can I add a PDF?" Answer: "Yes. Choose a PDF from Files for any document. atHand reads blood type from a medical record PDF and shows the line it found, so you can check it before saving. Other PDFs are kept on the record without being read." Brief: PDF import; Global Add. Status: Draft.
70. US-7, new question: "What does atHand do with a QR code?" Answer: "atHand uses a QR code or barcode only when it can tell what it holds. A Wi-Fi code fills in a home’s network name and password, and a contact code fills in a contact. A web address is kept as a link that opens only after you tap it and confirm the full address. Plain text or a number is kept as a field, and anything else is kept as a photo, with no guess." Brief: QR codes and barcodes. Status: Draft.
71. "What if a scan reads something wrong?" and "Can I add a record without scanning?" (unchanged). Brief: Document capture; Scan-first creation.
72. US-8, "Are my scans sent anywhere?" Answer: "No. Recognition runs on your iPhone, including for PDFs and QR codes, and atHand never sends your scans, photos, PDFs, or the text read from them. The scanning library does send Google anonymous diagnostics, described in the privacy policy." (link unchanged). Brief: Privacy. Status: Draft.

Suggestions:

73. US-9, "How do suggestions work?" Answer: "If you allow them, atHand compares upcoming calendar events with a keyword list and works out what kind of place you are near, on your iPhone. If you allow location, Apple’s geocoding service returns the name of a nearby place. When something matches, a banner on Home says your information is ready. When nothing matches with confidence, atHand shows no banner." Brief: Contextual suggestions; Privacy. Status: Draft.
74. US-10, "How do I turn suggestions off?" Answer: "In atHand’s Settings, under Contextual Suggestions, turn off Use suggestions. While it is off, atHand doesn’t read your calendar or location. Expiration reminders still show." Brief: Contextual suggestions. Status: Draft.

Reminders (#reminders, new h2 "Expiration reminders"):

75. US-11, h2: "Expiration reminders". Status: Draft.
76. US-12, question: "Which dates does atHand remind me about?" Answer: "Expiration dates for driver’s licenses, passports, TSA PreCheck and Global Entry, insurance cards, vehicle registrations, and pet vaccines. A reminder shows on Home and on the record 6 months before a passport expires, 60 days before anything else expires, and after the date has passed until you change it." Brief: Expiration reminders. Status: Draft.
77. US-13, question: "Do reminders need suggestions turned on?" Answer: "No. Reminders show whether Use suggestions is on or off, and need no permission. atHand doesn’t send notifications; you see reminders when you open the app." Brief: Expiration reminders; Next milestone: v1.1, Out of scope. Status: Draft.
78. US-14, question: "How do I dismiss a reminder?" Answer: "Tap Dismiss reminder on the banner, or dismiss it in the Expiring soon list. It comes back at the next step: 30 days before the date, then on the date. The label on the record stays while the date is near or past." Brief: Expiration reminders; the button label from components/NudgeBanner.tsx:19. Status: Draft.

About atHand:

79. US-15, new question: "Where can I see how atHand works again?" Answer: "In atHand’s Settings, under About, tap How atHand works to see the cards from setup again." Brief: Settings; Onboarding. Status: Draft.
80. US-16, new question: "Can I contact support from the app?" Answer: "Yes. In atHand’s Settings, under About, tap Contact support. It opens Mail addressed to support@athandapp.com, and nothing is added to your message." Brief: Settings. Status: Draft.

## Screenshots: proposed placement (question 4)

From the capture list in the prompt. "Live" means the place keeps or gains a live HTML card in wave 1.

- 01-home retake: Home hero (`full`) and the Features Accessibility pair (`suggest`). Proposed source: the app repo's 1.1 store pair, 01-home-suggestion.png (light) and 08-home-dark.png (dark), copied into src/assets/shots/ as 01-home-light.png and 01-home-dark.png in wave 1, with the source commit recorded in SUMMARY.md. The `suggest` crop is re-measured for the new layout. No capture needed.
- 02-person-top retake: Features page top. Wave 2.
- 03-person-documents retake: no page uses it. Skip.
- 04-check-what-we-read retake: Home row 2 (`fields`, from the breakpoint), beside the live ScanCard. Removed in wave 1, back in wave 2.
- 05-masked and 05-revealed: no page uses them (Home row 4 and Features are the live SecretPair). Skip.
- 06-lock: no page uses it (the lock rows are live). Skip.
- Reminder banner pair (new): Features Reminders section, a crop of the banner and Sam Rivera's row with the label, beside or in place of the live card UF-28. Wave 2. The app's 10-home-reminder.png is light only, so a matching dark capture is needed; capturing both in one session is simpler.
- Keep something sheet pair, "What do you want to keep?" (new): Features Scanning section, in place of the live ScanCard there (Home keeps ScanCard). Wave 2.
- Wi-Fi QR "Check what we read" pair and Medical record PDF "Check what we read" pair (new): Features Codes and PDFs section, side by side like the theme pair, in place of the live card UF-15. Wave 2.
- Expires soon pill pair (new): skip. The reminder banner pair already shows the label on Sam Rivera's Home row.
- How atHand works card 1 pair (new): skip. No page has a place for it without a new section.

Every capture follows the app repo's docs/store/screenshots.md (sample household, 9:41 status bar, 1320 by 2868, light and dark), shows no price, paywall, lock badge, or "Locked" row, and is checked at wave 2.

## Open questions for Jake

1. Should the plan split into two waves: wave 1 for copy, privacy text, live cards, and removing or replacing screenshots that are no longer accurate, and wave 2 for your 1.1 captures? Recommended default: yes. Reason: 1.1.0 is live, so the suggestion, Scan to add, and support lines are wrong for every user today, and wave 1 needs no captures.
2. What replaces 07-paywall-perks on Home and Pricing? Recommended default: a live card listing what is free and what the one-time purchase adds (UP-1 to UP-3), on both pages, and the 07-paywall-perks files deleted. Reason: it shows no price and no paywall, needs no capture, and says the same thing as the copy beside it. Alternatives: text only, with no visual; or a 1.1 screenshot such as Sam Rivera's record.
3. For wave 1, may the site use the app repo's 1.1 store pair (01-home-suggestion and 08-home-dark) as the new 01-home pair, drop the 1.0 04-check-what-we-read frame from Home until wave 2, and keep the 1.0 02-person-top on the Features page top until wave 2? Recommended default: yes to all three. Reason: the store pair is a light and dark pair from the 1.1 tree with the sample household; the 1.0 Check what we read screen lacks the 1.1 destination row; and 02-person-top's capture module matches the 1.1 record screen, but please glance at its Personal section in 1.1 to confirm.
4. Which captures should wave 2 place, and where? Recommended default: as listed under Screenshots: proposed placement: capture 02-person-top, 04-check-what-we-read, the reminder banner, the Keep something sheet, the Wi-Fi QR Check what we read, and the Medical record PDF Check what we read, each as a light and dark pair; skip 01-home (imported), 03-person-documents, 05, 06-lock, the Expires soon pill, and How atHand works card 1. Reason: each kept capture fills one place on Home or Features, and none ships unused.
5. Should Home keep its five rows, rewritten (UH-2, UH-4), and Features gain two sections (Codes and PDFs, Reminders) with Light and dark becoming the Accessibility section for FEAT-01? Recommended default: yes. Reason: Home's five rows are phase 04.3's design contract and already cover adding documents and the right record at the right time; Features is where each feature gets its own section, and FEAT-01 already includes light and dark.
6. Should Home's comparison gain a sixth row on expiration reminders (UH-7)? Recommended default: yes. Reason: it is a real difference, every cell is literally true, and it names no product.
7. Which date goes on the privacy policy's Last updated line? Recommended default: the day the wave 1 PR merges, set during EXECUTE, with the PR merged the same day. Reason: UPD-07 says the date this phase publishes, and the policy text changes in wave 1, not wave 2.

Copy awaits approval: every entry under Copy drafts is Draft.

## Out of scope

- Any change to the app repo, the brief, or the store listing.
- The App Store description, screenshots, and What's New text (the app repo's docs/store/), except reading them.
- "Save or share again" for a backup whose share sheet closed: the brief does not name it (the app's BKP-06 and the What's New line do), so no support answer claims it.
- The Share atHand row and the rating request (brief, Settings; Rating request): not on the site today and not in UPD-01 to UPD-09. Recorded in BACKLOG.md.
- New tokens, site variables, or dependencies. Price amounts. Android, iPad, or future platforms.
