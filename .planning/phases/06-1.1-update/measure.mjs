// Phase 06 acceptance measurements over a built site, in Chromium through the
// project's pinned Playwright. A planning tool for the phase's verify commands;
// it is not a site check and is not wired into package.json. Written at PLAN
// from phase 04.3's measure.mjs (same helpers; copy and structure updated to
// phase 06 CONTEXT.md, Copy drafts, all Approved).
// Usage: node .planning/phases/06-1.1-update/measure.mjs <check>
// Checks:
//   hero      phase 04.3 CNV-01 as launched: hero order and copy, the four chips,
//             the 56px store slot holding the App Store badge (phase 05), and
//             the hero frame's alt UA-1
//   rows      UPD-01 to UPD-05: Home's five rows, row 2 with the ScanCard and
//             the 1.1 04 frame (wave 2), row 3 with the suggestion banner, two
//             signal chips, and the reminder banner; only 01-home and
//             04-check-what-we-read load
//   compare   UPD-01, UPD-04: the comparison with six rows at 320, 390, 1280,
//             and 400% zoom, and its reading structure
//   pricing   UPD-06: the Free and One-time purchase card on Home and Pricing,
//             no 07-paywall-perks anywhere
//   features  UPD-01 to UPD-05, FEAT-01: the Features page top, nine-link jump
//             list, nine sections with their prose, one visual per stage (the
//             wave 2 frames in Scanning, Codes and PDFs, and Reminders), and
//             the Accessibility frames
//   label     UPD-04: Home's reminder banner is not color-only and meets AA
//             contrast in light and dark; after wave 2 no page has a live
//             Expires soon label and Features has no live reminder banner
//   shots     UPD-05: every page loads only the shots wave 2 places, and every
//             measured crop computes to its rows
//   top       UPD-05 (06-07): the Features page top frame is the 1.1
//             02-person-top pair, full crop, alt UA-4
//   keep      UPD-02, UPD-05 (06-08): the Scanning stage holds only the
//             09-keep-something frame, keep crop, alt UA-6
//   codes     UPD-03, UPD-05 (06-09): the Codes and PDFs stage holds only the
//             11-check-pdf frame, pdf crop, alt UA-8
//   reminder  UPD-04, UPD-05 (06-10): the Reminders stage holds only the
//             08-reminder frame, reminder crop, alt UA-9
//   wrap      no heading or paragraph on Home, Features, or Pricing ends on a
//             one-word line (Support and the privacy overview already end
//             paragraphs on the support address; BACKLOG.md)
// Exits 1 on any failure.
import { resolve } from "node:path";
import { chromium } from "playwright";
import { openPage, pageUrl, startServer } from "../../../scripts/check-layout.mjs";

const args = process.argv.slice(2);
const check = args[0];

const STATES = {
  light: { stored: "light", os: "light" },
  dark: { stored: "dark", os: "dark" },
};

const VIEWPORTS = {
  320: { viewport: { width: 320, height: 640 } },
  390: { viewport: { width: 390, height: 844 } },
  840: { viewport: { width: 840, height: 900 } },
  1280: { viewport: { width: 1280, height: 800 } },
  "400%": { viewport: { width: 320, height: 200 }, deviceScaleFactor: 4 },
};

// Approved copy. Unchanged strings: phase 04.3 CONTEXT.md, Copy drafts.
// Changed and new strings: phase 06 CONTEXT.md, Copy drafts (IDs in comments).
const H1 = "Your important information, in one place, always at hand";
const H2 = "Stop scrolling through photos, notes, and other apps for IDs, insurance cards, and the details your household needs.";
const CHIPS = ["No account", "Stored on your iPhone", "Face ID or passcode lock", "One-time purchase, no subscription"];
// UA-1
const HERO_ALT = "The atHand home screen. A banner reads “Flight to Denver, your recommended info is ready.” Below it are a search field, Your People with Sam Rivera and Jordan Rivera, Your Vehicles with a 2020 Honda Civic, Your Pets with Biscuit, and a Keep something button at the bottom.";
const ROWS = ["Everything you look after", "Scan instead of typing", "The right record at the right time", "Hidden until you need it", "Locked to you"];
const ROW_CLASSES = ["f-span", "f-split", "f-center", "f-split flip", "f-lock"];
// Row lines: row 1, UH-2, UH-4, rows 4 and 5 unchanged.
const ROW_LINES = [
  "A record for each person, vehicle, pet, home, financial account, and contact, plus custom records with your own labels.",
  "Tap Keep something to scan a license, passport, or insurance card, choose a photo, or choose a PDF. atHand reads QR codes too, and you check what it read before anything is saved.",
  "Suggestions from your calendar and location, if you allow them, and a reminder before a license, passport, or insurance card expires.",
  "Sensitive numbers stay masked until you tap Reveal.",
  "Face ID, Touch ID, or your passcode. No password to remember.",
];
const TYPES = ["People", "Vehicles", "Pets", "Homes", "Financial accounts", "Contacts", "Custom records"];
// UC-1
const SIGNALS = ["Your calendar, if you allow it", "Your location, if you allow it"];
const UNLOCK = ["Face ID", "Touch ID", "Your passcode"];
const BANNER = "Example suggestion banner: Flight to Denver, your recommended info is ready";
// UH-5, UF-28
const REMINDER = "Example reminder banner: Your passport expires in 45 days";
const COLUMNS = ["Photos of cards", "A notes app", "atHand"];
const COMPARE = [
  ["Finding the right detail fast", [
    ["Partly", "Find the photo, then zoom in to read the number."],
    ["Partly", "Search finds it if you typed it in."],
    ["Yes", "Each detail has its own labeled field."]]],
  ["Records for the whole household in one place", [
    ["No", "Photos can share an album, but they are not organized by record."],
    ["Partly", "Up to you to set up, and not organized by record."],
    ["Yes", "A record for each person, vehicle, pet, and home."]]],
  ["Locked behind Face ID", [
    ["Partly", "Only if you move them to a locked album."],
    ["Varies", "Some apps can lock individual notes."],
    ["Yes", "Face ID, Touch ID, or your passcode."]]],
  ["No account to create", [
    ["Yes", "Taking a photo needs no account."],
    ["Varies", "Depends on the app."],
    ["Yes", "No account and no sign-in."]]],
  // UH-6
  ["Suggests a record when it can help", [
    ["No", "You look it up yourself."],
    ["No", "You look it up yourself."],
    ["Yes", "From your calendar and location, if you allow them."]]],
  // UH-7
  ["Reminds you before a document expires", [
    ["No", "You check the dates yourself."],
    ["No", "You check the dates yourself."],
    ["Yes", "Before a license, passport, insurance card, registration, or vaccine expires."]]],
];
// UP-1 to UP-3
const PLAN_NAME = "What’s free and what the unlock adds";
const PLANS = [
  ["Free", ["Your own record", "Scanning and photos for your record", "App lock and backups"]],
  ["One-time purchase", ["Records for your household, vehicles, pets, homes, and more", "No subscription, no ads, no account"]],
];
// UF-1
const JUMP = [
  ["Records", "records"],
  ["Scanning", "scanning"],
  ["Codes and PDFs", "codes-and-pdfs"],
  ["Suggestions", "suggestions"],
  ["Reminders", "reminders"],
  ["Hidden until you need it", "hidden"],
  ["App lock", "app-lock"],
  ["Backups", "backups"],
  ["Accessibility", "accessibility"],
];
// UF-2, UF-9, UF-16, UF-22, UF-29; the rest unchanged.
const H2S = ["Records for everything you look after", "Scan instead of typing", "QR codes, barcodes, and PDFs", "The right record at the right time", "Reminders before things expire", "Hidden until you need it", "Locked to you", "Backups you control", "Accessibility"];
// UF-3, UF-10, UF-23, UF-30; the rest unchanged.
const INTROS = [
  "Everything you look after, each in its own record.",
  "Tap Keep something, and check what atHand read before it’s saved.",
  "atHand reads codes and PDFs on your iPhone, and you check what it found.",
  "atHand can suggest a record before you go looking for it.",
  "Home tells you before a license, passport, or insurance card expires.",
  "Sensitive numbers stay masked until you tap Reveal.",
  "Face ID, Touch ID, or your passcode. No password to remember.",
  "An encrypted copy of your records, saved where you choose.",
  "Works with VoiceOver and larger text, in light or dark.",
];
// The full prose of the sections this phase rewrites, in order.
const PROSE = {
  // UF-4 to UF-8
  scanning: [
    "Keep something, at the bottom of Home, adds any document. Pick what you want to keep, scan it, choose a photo, or choose a PDF, then pick who or what it is for. Not sure what it is? Choose “Not sure? We’ll check,” and atHand works it out when it can, or asks you.",
    "Scan a driver’s license, passport, insurance card, VIN, vaccine record, utility bill, payment card, or business card.",
    "atHand reads the barcode on the back of a driver’s license and fills in your name, birth date, address, license number, dates, and more when the card carries them, and keeps photos of the front and back. It reads the machine-readable lines in a passport and suggests matches from the text on other documents. Recognition runs on your iPhone.",
    "Nothing is saved until you check it. On “Check what we read,” atHand marks any field it is unsure of with “Check this,” and you can correct any field or retake the photo before saving.",
    "Anything atHand can’t read can still be kept as a photo or PDF, on a record you pick or in a new custom record.",
  ],
  // UF-11 to UF-14
  "codes-and-pdfs": [
    "When a document carries a QR code or barcode, atHand uses it only when it can tell what it holds. A Wi-Fi code fills in a home’s network name and password, and a contact code fills in a contact. Plain text or a number is kept as a field, and anything else is kept as a photo, with no guess.",
    "A web address from a code is kept as a link. It opens only when you tap it and confirm the full address. atHand never opens a link on its own.",
    "You can choose a PDF from Files for any document. atHand reads blood type from a medical record PDF, from its text or a scanned page, and shows the line it found so you can check it before saving. Other PDFs are kept on the record without being read.",
    "Codes and PDFs are read on your iPhone, and nothing is sent.",
  ],
  // UF-17 to UF-21
  suggestions: [
    "atHand can suggest a record when it is likely to help, such as before an appointment on your calendar.",
    "Suggestions come from your calendar and your location, if you allow them. atHand compares upcoming event titles with a keyword list and works out what kind of place you are near, on your iPhone.",
    "If you allow location, Apple’s geocoding service receives your location to return the name of a nearby place. Read how atHand handles your information.",
    "A suggestion banner says only that your information is ready. It never names a category, such as medical. When nothing matches with confidence, atHand shows no banner.",
    "Use suggestions, in Settings, is on by default, and you can turn it off at any time. While it is off, atHand doesn’t read your calendar or location. Expiration reminders still show.",
  ],
  // UF-24 to UF-27
  reminders: [
    "atHand keeps expiration dates for driver’s licenses, passports, TSA PreCheck and Global Entry, insurance cards, vehicle registrations, and pet vaccines, read from a scan or entered by hand.",
    "A reminder shows on Home 6 months before a passport expires and 60 days before anything else does, and stays after the date has passed until you change it. The record shows an “Expires soon” or “Expired” label beside the date.",
    "Reminders name the document and whose it is, such as “Your passport expires in 45 days.” Unlike a suggestion banner, they say what they are about.",
    "Reminders show whether suggestions are on or off, and need no permission. Dismiss one and it comes back at the next step: 30 days before the date, then on the date. atHand doesn’t send notifications, so you see reminders when you open the app.",
  ],
  // UF-31 to UF-34
  accessibility: [
    "Every button and field in atHand has a VoiceOver label, and screens read in a logical order. Hidden numbers are read as hidden until you reveal them.",
    "On Home, a two-finger double-tap opens Keep something, and VoiceOver reaches the Keep something button last, where it sits on the screen.",
    "Text grows with your iPhone’s text size, up to a limit that keeps every screen usable. Tap targets are at least 44 points, and color never carries meaning on its own.",
    "atHand follows your iPhone’s appearance, or you can choose Light or Dark in Settings. Both meet WCAG AA contrast.",
  ],
};
// UF-15
const CODE_FACTS = ["Wi-Fi codes fill in a home", "Contact codes fill in a contact", "Links open only after you confirm"];
const FE24 = "Sensitive numbers, such as passport numbers, account numbers, alarm codes, and Wi-Fi passwords, stay hidden until you tap Reveal, and hide again when you leave the app.";
const BACKUP_FACTS = ["Your records and photos", "Saved wherever you like", "A one-time copy, not sync"];
// UA-2, UA-3
const PAIR_ALTS = ["Close view of the atHand home screen in Light appearance, with the Flight to Denver banner and Your People.", "The same view in Dark appearance."];
// Wave 2 alt text, Draft at REVISE (CONTEXT.md, Copy drafts, wave 2); if Jake
// edits one at approval, the ANSWERS or REVISE that records it updates it here.
// UA-4
const TOP_ALT = "Sam Rivera’s record in atHand. A Personal section lists full name, relationship, date of birth, and blood type. Below it, a Medical section has Scan and Upload buttons above the blood type and insurance details.";
// UA-5
const FIELDS_ALT = "The “Check what we read” screen for a health insurance card. It shows the card photo with a Retake photo link, “Health insurance card for Sam Rivera” with a Change link, and three fields read from the card: Member ID, Group number, and Insurance phone, each marked “Check this.”";
// UA-6
const KEEP_ALT = "The “What do you want to keep?” sheet. Below the title are a “Not sure? We’ll check” option and a People group listing Driver’s license, Passport, Health insurance card, and Medical record, each with what atHand reads from it.";
// UA-8
const PDF_ALT = "The “Check what we read” screen for a one-page medical record PDF for Sam Rivera. The Blood type field shows O+ selected and marked “Check this,” above the line it was read from, “Blood type: O+” on page 1.";
// UA-9
const REMINDER_ALT = "Close view of the atHand home screen. A banner reads “Your passport expires in 45 days.” Below the search field, Sam Rivera’s row under Your People shows Self and an Expires soon label.";
// Measured crops (REVISE, 2026-12-11, on the wave 2 captures in
// handoff/screenshots-1.1/; light and dark rows identical): [aspect-ratio,
// object-position]. Each keeps rows top to bottom of 2868, so the position is
// top / (2868 - height).
const CROPS = {
  suggest: ["1320 / 1424", "50% 11.911%"], // rows 172 to 1595 of 01-home
  fields: ["1320 / 2128", "50% 23.243%"], // rows 172 to 2299 of 04-check-what-we-read
  keep: ["1320 / 1886", "50% 24.44%"], // rows 240 to 2125 of 09-keep-something
  pdf: ["1320 / 1969", "50% 19.132%"], // rows 172 to 2140 of 11-check-pdf
  reminder: ["1320 / 861", "50% 19.631%"], // rows 394 to 1254 of 08-reminder
};
// Shots on the site after wave 2 (decision 15; the 10-check-wifi pair is
// dropped, CONTEXT.md decision 20).
const SHOTS = ["01-home", "02-person-top", "04-check-what-we-read", "08-reminder", "09-keep-something", "11-check-pdf"];
const PAGES = ["index.html", "features.html", "pricing.html", "privacy-overview.html", "privacy.html", "support.html", "404.html"];

const HEADINGS = "main :is(.hero h1, .section-title, .f-copy h3, .moment h3, .band h2, .fsec h2, .cmp-q, .prose h2, .prose h3, .page-top h1)";
const PARAGRAPHS = "main :is(.lede, .section-line, .f-copy p, .fsec-intro, .prose p, .prose li, .facts li)";

const norm = (s) => (s || "").replace(/\s+/g, " ").trim();
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// Lines of an element's rendered text: words grouped by the top of their box.
// A token of punctuation alone joins the word before it. Visually hidden text
// (1px boxes) is left out. Same as phase 04.2's measure.mjs.
function linesOf(el) {
  const words = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const box = node.parentElement.getBoundingClientRect();
    if (box.width <= 1 || box.height <= 1) continue;
    for (const m of node.data.matchAll(/\S+/g)) {
      const range = document.createRange();
      range.setStart(node, m.index);
      range.setEnd(node, m.index + m[0].length);
      const rect = range.getClientRects()[0];
      if (!rect) continue;
      if (/^[.,;:!?”’)]+$/.test(m[0]) && words.length) {
        words[words.length - 1].text += m[0];
        continue;
      }
      words.push({ text: m[0], top: rect.top });
    }
  }
  const lines = [];
  for (const w of words) {
    const line = lines.find((l) => Math.abs(l.top - w.top) < 4);
    if (line) line.words.push(w.text);
    else lines.push({ top: w.top, words: [w.text] });
  }
  return lines.sort((a, b) => a.top - b.top).map((l) => l.words);
}

async function contextFor(browser, origin, state, options, requests) {
  const context = await browser.newContext({ ...options, colorScheme: state.os, reducedMotion: "reduce" });
  await context.addInitScript((t) => {
    try {
      localStorage.setItem("athand-theme", t);
    } catch (e) {}
  }, state.stored);
  await context.route("**/*", (route) => {
    const url = route.request().url();
    if (requests) requests.push(url);
    if (url.startsWith(origin + "/")) return route.continue();
    return route.abort();
  });
  return context;
}

function urlFor(origin, page) {
  return pageUrl(origin, page);
}

// Scrolls to the end in steps so lazy images load, then waits for the network.
async function scrollThrough(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 30));
    }
  });
  await page.waitForLoadState("networkidle");
}

const shotsOf = (requests) => [...new Set(requests.map((u) => u.match(/\/(\d\d-[a-z-]+?)-(?:light|dark)[^/]*\.(?:png|webp)/)?.[1]).filter(Boolean))];

// One frame alone on a stage: its crop, computed aspect-ratio and
// object-position, one displayed image of the theme's file, its alt, and no
// sideways overflow. The stage is found by selector on the page.
async function frameOn(p, at, fail, stageSel, shot, crop, alt, state) {
  const r = await p.evaluate((sel) => {
    const st = document.querySelector(sel);
    if (!st) return null;
    const vw = document.documentElement.clientWidth;
    const frames = [...st.querySelectorAll(".frame")];
    return {
      kids: [...st.children].map((c) => c.tagName + "." + [...c.classList].join(".")),
      frames: frames.map((f) => {
        const shown = [...f.querySelectorAll(".screen img")].filter((i) => getComputedStyle(i).display !== "none" && i.getBoundingClientRect().width > 0);
        const box = f.getBoundingClientRect();
        return {
          crop: f.dataset.crop,
          ratio: getComputedStyle(f.querySelector(".screen")).aspectRatio,
          pos: shown[0] && getComputedStyle(shown[0]).objectPosition,
          srcs: shown.map((i) => i.currentSrc || i.src),
          alt: shown[0]?.alt,
          imgs: f.querySelectorAll(".screen img").length,
          left: box.left,
          right: box.right,
          width: Math.round(box.width),
        };
      }),
      vw,
      scroll: document.documentElement.scrollWidth > vw,
      text: st.textContent.replace(/\s+/g, " ").trim(),
    };
  }, stageSel);
  if (!r) return fail(`${at}: no ${stageSel}`);
  if (r.kids.length !== 1 || !r.kids[0].startsWith("FIGURE.frame") || r.frames.length !== 1) return fail(`${at}: ${stageSel} holds ${r.kids.join(", ")}`);
  const f = r.frames[0];
  const want = CROPS[crop] || ["1320 / 2696", "50% 100%"];
  if (f.crop !== crop) fail(`${at}: ${stageSel} crop ${f.crop}, want ${crop}`);
  if (f.ratio !== want[0] || f.pos !== want[1]) fail(`${at}: ${stageSel} ${f.ratio} at ${f.pos}, want ${want.join(" at ")}`);
  if (f.imgs !== 2 || f.srcs.length !== 1 || !new RegExp(`/${shot}-${state}[^/]*\\.webp`).test(f.srcs[0])) fail(`${at}: ${stageSel} shows ${JSON.stringify(f.srcs)} of ${f.imgs} images, want ${shot}-${state}`);
  if (f.alt !== alt) fail(`${at}: ${stageSel} alt "${f.alt}"`);
  if (r.text) fail(`${at}: ${stageSel} has text "${r.text}"`);
  if (f.left < 16 - 0.5 || f.right > r.vw - 16 + 0.5 || r.scroll) fail(`${at}: ${stageSel} frame ${f.left} to ${f.right} of ${r.vw}`);
  return f;
}

async function frameCheck(run, page, stageSel, shot, crop, alt) {
  for (const width of [390, 1280]) {
    for (const state of ["light", "dark"]) {
      await run(page, state, width, async (p, at, fail, note, requests) => {
        const f = await frameOn(p, at, fail, stageSel, shot, crop, alt, state);
        if (f) note(`${at}: ${stageSel} frame ${f.width}px`);
        await scrollThrough(p);
        const shots = shotsOf(requests);
        if (!shots.includes(shot)) fail(`${at}: ${shot} not requested`);
        for (const s of shots) if (!SHOTS.includes(s)) fail(`${at}: requested ${s}`);
      });
    }
  }
}

const checks = {
  async hero(run) {
    for (const width of [320, 390, 840, 1280]) {
      for (const state of ["light", "dark"]) {
        await run("index.html", state, width, async (p, at, fail, note) => {
          const r = await p.evaluate((fn) => {
            const linesOf = new Function(`return (${fn})`)();
            const copy = document.querySelector("main .hero-copy");
            if (!copy) return null;
            const chips = copy.querySelector("ul.chips");
            const slot = copy.querySelector(".store-slot");
            const vw = document.documentElement.clientWidth;
            const lines = (el) => {
              // Text lines only: the icon's rect is not a line of text (its top
              // differs from the text's by a fraction of a pixel, or sits
              // between two lines when the chip wraps).
              const rects = [...el.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE).flatMap((n) => {
                const range = document.createRange();
                range.selectNodeContents(n);
                return [...range.getClientRects()];
              });
              return new Set(rects.filter((r) => r.width > 1).map((r) => Math.round(r.top))).size;
            };
            const items = chips ? [...chips.children] : [];
            return {
              order: [...copy.children].map((c) => c.tagName + (c.classList.length ? "." + [...c.classList].join(".") : "")),
              h1: copy.querySelector("h1")?.textContent,
              lede: copy.querySelector("p.lede")?.textContent,
              wrap: [copy.querySelector("h1"), copy.querySelector("p.lede")].filter(Boolean).map((el) => linesOf(el).map((l) => l.join(" "))),
              label: chips?.getAttribute("aria-label"),
              chips: items.map((li) => ({
                tag: li.tagName,
                cls: li.className,
                text: li.textContent,
                lines: lines(li),
                controls: li.querySelectorAll("a, button, [tabindex]").length,
                cursor: getComputedStyle(li).cursor,
                svgHidden: [...li.querySelectorAll("svg")].every((s) => s.getAttribute("aria-hidden") === "true"),
                right: li.getBoundingClientRect().right,
                top: Math.round(li.getBoundingClientRect().top),
              })),
              vw,
              slot: slot && {
                minHeight: getComputedStyle(slot).minHeight,
                height: slot.getBoundingClientRect().height,
                kids: [...slot.children].map((c) => c.tagName + "." + c.className + ":" + c.textContent.trim()),
                badge: slot.querySelector("a.store-badge")?.getAttribute("aria-label"),
              },
              heroAlts: [...document.querySelectorAll("main .hero-shot .frame img")].map((i) => i.alt),
            };
          }, linesOf.toString());
          if (!r) return fail(`${at}: no .hero-copy`);
          if (!same(r.order.map((o) => o.split(".")[0] + (o.includes("lede") ? ".lede" : o.includes("chips") ? ".chips" : o.includes("store-slot") ? ".store-slot" : "")), ["H1", "P.lede", "UL.chips", "DIV.store-slot"])) fail(`${at}: hero copy order ${r.order.join(", ")}`);
          if (norm(r.h1) !== H1) fail(`${at}: h1 "${norm(r.h1)}"`);
          if (norm(r.lede) !== H2) fail(`${at}: hero line "${norm(r.lede)}"`);
          for (const lines of r.wrap) {
            if (lines.length > 1 && lines.at(-1).split(" ").length === 1) fail(`${at}: ends on one word: ${lines.join(" / ")}`);
          }
          if (state === "light") note(`${at}: h1 ${r.wrap[0]?.join(" / ")}; line ${r.wrap[1]?.length} lines`);
          if (r.label !== "At a glance") fail(`${at}: chip list name "${r.label}"`);
          if (!same(r.chips.map((c) => norm(c.text)), CHIPS)) fail(`${at}: chips ${r.chips.map((c) => norm(c.text)).join(" | ")}`);
          r.chips.forEach((c, i) => {
            if (c.tag !== "LI" || !/\bchip\b/.test(c.cls)) fail(`${at}: chip ${i + 1} is ${c.tag}.${c.cls}`);
            if (c.controls) fail(`${at}: chip ${i + 1} holds a control`);
            if (c.cursor === "pointer") fail(`${at}: chip ${i + 1} has a pointer cursor`);
            if (!c.svgHidden) fail(`${at}: chip ${i + 1} icon is not aria-hidden`);
            if (c.right > r.vw - 16 + 0.5) fail(`${at}: chip ${i + 1} ends at ${c.right}, past the gutter`);
            const allowed = i === 3 && width === 320 ? 2 : 1;
            if (c.lines > allowed) fail(`${at}: chip ${i + 1} sets on ${c.lines} lines`);
          });
          note(`${at}: chip rows ${new Set(r.chips.map((c) => c.top)).size}`);
          if (!r.slot) return fail(`${at}: no .store-slot`);
          if (r.slot.minHeight !== "56px") fail(`${at}: store slot min-height ${r.slot.minHeight}`);
          if (r.slot.height < 56 - 0.5) fail(`${at}: store slot ${r.slot.height}px tall`);
          // Phase 05 put the App Store badge in the slot; the link carries the name.
          if (r.slot.kids.length !== 1 || !r.slot.kids[0].startsWith("A.store-badge:") || r.slot.badge !== "Download atHand on the App Store") fail(`${at}: store slot holds ${r.slot.kids.join(" | ")} (${r.slot.badge})`);
          if (r.heroAlts.length !== 2 || r.heroAlts.some((a) => a !== HERO_ALT)) fail(`${at}: hero frame alts ${JSON.stringify(r.heroAlts)}`);
        });
      }
    }
  },

  async rows(run) {
    for (const width of [390, 1280]) {
      for (const state of ["light", "dark"]) {
        await run("index.html", state, width, async (p, at, fail, note, requests) => {
          const r = await p.evaluate(() => {
            const list = document.querySelector("main ul.f-list");
            if (!list) return null;
            const rows = [...list.children];
            const texts = (sel, root) => [...root.querySelectorAll(sel)].map((e) => e.textContent.replace(/\s+/g, " ").trim());
            const color = (v, prop) => {
              const t = document.createElement("div");
              t.style[prop] = `var(${v})`;
              list.append(t);
              const c = getComputedStyle(t)[prop];
              t.remove();
              return c;
            };
            const stage3 = rows[2]?.querySelector(".stage");
            const banners = stage3 ? [...stage3.querySelectorAll(".banner")] : [];
            return {
              rows: rows.map((li) => ({ cls: li.className, h3: li.querySelector("h3")?.textContent.trim(), line: li.querySelector(".f-copy p")?.textContent.replace(/\s+/g, " ").trim(), imgs: li.querySelectorAll("img").length, frames: li.querySelectorAll(".frame").length })),
              // Row 2's stage (06-07): the ScanCard, then the 04 frame.
              stage2: rows[1]?.querySelector(".stage") ? [...rows[1].querySelector(".stage").children].map((c) => c.tagName + "." + [...c.classList].join(".") + (c.dataset.crop ? ":" + c.dataset.crop : "")) : [],
              frame2: (() => {
                const f = rows[1]?.querySelector(".frame");
                if (!f) return null;
                const shown = [...f.querySelectorAll(".screen img")].filter((i) => getComputedStyle(i).display !== "none" && i.getBoundingClientRect().width > 0);
                return { imgs: f.querySelectorAll(".screen img").length, alts: [...f.querySelectorAll("img")].map((i) => i.alt), ratio: getComputedStyle(f.querySelector(".screen")).aspectRatio, pos: getComputedStyle(f.querySelector(".screen img")).objectPosition, shown: shown.map((i) => i.currentSrc || i.src) };
              })(),
              controls: list.querySelectorAll("a, button, [tabindex], input").length,
              types: list.querySelector("ul.entities")?.getAttribute("aria-label"),
              typeLabels: texts("ul.entities > li", list),
              typeBadges: [...list.querySelectorAll("ul.entities > li")].every((li) => li.querySelector(".badge[aria-hidden=true] svg")),
              mock: rows[1] && [texts(".mock-title", rows[1]), texts(".mock-sub", rows[1]), texts(".mock-label", rows[1]), texts(".field-list dt", rows[1]), texts(".field-list dd", rows[1])],
              // Row 3's stage, in source order: the suggestion banner, its chips, then the reminder banner (decision 7).
              stage3: stage3 ? [...stage3.children].map((c) => c.tagName + "." + [...c.classList].join(".")) : [],
              banners: banners.map((b) => ({ text: b.textContent.replace(/\s+/g, " ").trim(), strong: b.querySelector("strong")?.textContent, bg: getComputedStyle(b).backgroundColor, fg: getComputedStyle(b).color })),
              accent: color("--accent", "backgroundColor"),
              onCobalt: color("--text-on-cobalt", "color"),
              signals: stage3 ? [stage3.querySelector("ul.chips")?.getAttribute("aria-label"), texts("ul.chips > li", stage3)] : [],
              unlock: [rows[4]?.querySelector("ul.chips")?.getAttribute("aria-label"), rows[4] ? texts("ul.chips > li", rows[4]) : []],
              lockGlyph: !!rows[4]?.querySelector(".lock-glyph[aria-hidden=true] svg"),
              pair: rows[3] && [texts("figure.pair figcaption", rows[3]), !!rows[3].querySelector(".stage figure.pair")],
              svgs: [...list.querySelectorAll("svg")].every((s) => s.getAttribute("aria-hidden") === "true" || s.closest("[aria-hidden=true]")),
            };
          });
          if (!r) return fail(`${at}: no ul.f-list`);
          if (!same(r.rows.map((x) => x.h3), ROWS)) fail(`${at}: row h3s ${r.rows.map((x) => x.h3).join(" | ")}`);
          r.rows.forEach((x, i) => {
            if (!ROW_CLASSES[i].split(" ").every((c) => x.cls.split(/\s+/).includes(c))) fail(`${at}: row ${i + 1} class "${x.cls}"`);
            if (x.line !== ROW_LINES[i]) fail(`${at}: row ${i + 1} line "${x.line}"`);
            const wantImgs = i === 1 ? [2, 1] : [0, 0];
            if (x.imgs !== wantImgs[0] || x.frames !== wantImgs[1]) fail(`${at}: row ${i + 1} has ${x.imgs} images in ${x.frames} frames`);
          });
          if (r.controls) fail(`${at}: ${r.controls} controls inside the rows`);
          if (r.types !== "Record types" || !same(r.typeLabels, TYPES) || !r.typeBadges) fail(`${at}: record types ${r.types}: ${r.typeLabels.join(" | ")}`);
          if (!same(r.mock, [["Check what we read"], ["Change anything that’s wrong before you save."], ["What we read"], ["Member ID", "Group number"], ["XYZ000000000", "00000"]])) fail(`${at}: row 2 card ${JSON.stringify(r.mock)}`);
          if (!same(r.stage2, ["DIV.mock", "FIGURE.frame.frame-sm:fields"])) fail(`${at}: row 2 stage ${r.stage2.join(", ")}`);
          if (!r.frame2 || r.frame2.imgs !== 2 || r.frame2.alts.some((a) => a !== FIELDS_ALT) || r.frame2.ratio !== CROPS.fields[0] || r.frame2.pos !== CROPS.fields[1]) fail(`${at}: row 2 frame ${JSON.stringify(r.frame2)}`);
          else if (width === 1280 && (r.frame2.shown.length !== 1 || !r.frame2.shown[0].includes(`04-check-what-we-read-${state}`))) fail(`${at}: row 2 frame shows ${r.frame2.shown.join(", ")}`);
          else if (width === 390 && r.frame2.shown.length) fail(`${at}: row 2 frame shows below the breakpoint`);
          if (r.stage3.length !== 3 || !r.stage3[0].startsWith("DIV.banner") || !r.stage3[1].startsWith("UL.chips") || !/^DIV\.banner.*\breminder\b/.test(r.stage3[2])) fail(`${at}: row 3 stage order ${r.stage3.join(", ")}`);
          if (r.banners.length !== 2) fail(`${at}: row 3 has ${r.banners.length} banners`);
          else {
            if (r.banners[0].text !== BANNER || r.banners[0].strong !== "recommended") fail(`${at}: suggestion banner "${r.banners[0].text}"`);
            if (r.banners[1].text !== REMINDER) fail(`${at}: reminder banner "${r.banners[1].text}"`);
            for (const b of r.banners) if (b.bg !== r.accent || b.fg !== r.onCobalt) fail(`${at}: banner ${b.fg} on ${b.bg}, want ${r.onCobalt} on ${r.accent}`);
          }
          if (r.signals[0] !== "What suggestions use" || !same(r.signals[1], SIGNALS)) fail(`${at}: signals ${r.signals[0]}: ${r.signals[1]?.join(" | ")}`);
          if (r.unlock[0] !== "Ways to unlock" || !same(r.unlock[1], UNLOCK)) fail(`${at}: unlock ${r.unlock[0]}: ${r.unlock[1].join(" | ")}`);
          if (!r.lockGlyph) fail(`${at}: no aria-hidden lock circle in row 5`);
          if (!r.pair || !same(r.pair[0], ["Masked", "Revealed"]) || !r.pair[1]) fail(`${at}: row 4 pair ${JSON.stringify(r.pair)}`);
          if (!r.svgs) fail(`${at}: an icon in the rows is not aria-hidden`);
          await scrollThrough(p);
          const shots = shotsOf(requests);
          const wantShots = width === 1280 ? ["01-home", "04-check-what-we-read"] : ["01-home"];
          if (!same(shots.sort(), wantShots)) fail(`${at}: Home requested shots ${shots.join(", ")}`);
          note(`${at}: shots ${shots.join(", ")}`);
        });
      }
    }
  },

  async compare(run) {
    for (const width of [320, 390, 1280, "400%"]) {
      for (const state of ["light", "dark"]) {
        await run("index.html", state, width, async (p, at, fail, note) => {
          const r = await p.evaluate(() => {
            const sec = document.querySelector('main section[aria-labelledby="compare-title"]');
            if (!sec) return null;
            const main = sec.parentElement;
            const kids = [...main.children];
            const vw = document.documentElement.clientWidth;
            const hidden = (el) => {
              const b = el.getBoundingClientRect();
              return b.width <= 1 && b.height <= 1;
            };
            const head = sec.querySelector(".cmp-head");
            const out = {
              h2: sec.querySelector("h2#compare-title")?.textContent.trim(),
              line: sec.querySelector(".section-line")?.textContent.trim(),
              afterFeatures: kids[kids.indexOf(sec) - 1]?.querySelector("#features-title") != null,
              beforeBand: kids[kids.indexOf(sec) + 1]?.classList.contains("band"),
              head: head && { hidden: head.getAttribute("aria-hidden"), display: getComputedStyle(head).display, names: [...head.querySelectorAll("span")].map((s) => s.textContent.trim()).filter(Boolean) },
              list: sec.querySelector(".cmp ul.cmp-rows")?.children.length,
              rows: [...sec.querySelectorAll("ul.cmp-rows > li")].map((li) => ({
                h3: [...li.children].filter((c) => c.tagName === "H3").map((h) => h.textContent.trim()),
                cells: [...li.querySelectorAll(":scope > dl > div")].map((d) => ({
                  dt: d.querySelector("dt")?.textContent.trim(),
                  dtHidden: hidden(d.querySelector("dt")),
                  verdict: d.querySelector("dd .verdict")?.textContent.trim(),
                  note: d.querySelector("dd .note")?.textContent.trim(),
                  us: d.classList.contains("us"),
                })),
              })),
              svgs: [...sec.querySelectorAll("svg")].every((s) => s.closest("[aria-hidden=true]")),
              scroll: document.documentElement.scrollWidth - vw,
              outside: [],
              small: [],
              height: Math.round(sec.querySelector(".cmp")?.getBoundingClientRect().height || 0),
            };
            for (const el of sec.querySelectorAll(".section-head, .section-head *, .cmp, .cmp *")) {
              if (el.getClientRects().length === 0 || hidden(el)) continue;
              const b = el.getBoundingClientRect();
              if (b.left < 16 - 0.5 || b.right > vw - 16 + 0.5) out.outside.push(`${el.tagName.toLowerCase()}.${el.className} ${Math.round(b.left)} to ${Math.round(b.right)}`);
              if ([...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(el).fontSize) < 16) out.small.push(el.tagName);
            }
            return out;
          });
          if (!r) return fail(`${at}: no comparison section`);
          const wide = width === 1280;
          if (r.h2 !== "Why not just use photos or notes?") fail(`${at}: h2 "${r.h2}"`);
          if (r.line !== "Many people keep these details as photos of cards or in a notes app. Here’s how the three compare.") fail(`${at}: line "${r.line}"`);
          if (!r.afterFeatures || !r.beforeBand) fail(`${at}: not between Features and the privacy band`);
          if (!r.head || r.head.hidden !== "true") fail(`${at}: column head not aria-hidden`);
          else {
            if (wide ? r.head.display !== "grid" : r.head.display !== "none") fail(`${at}: column head display ${r.head.display}`);
            if (!same(r.head.names, COLUMNS)) fail(`${at}: column head names ${r.head.names.join(" | ")}`);
          }
          if (r.list !== 6) fail(`${at}: ${r.list} rows in ul.cmp-rows`);
          r.rows.forEach((row, i) => {
            const [q, cells] = COMPARE[i] || [];
            if (!same(row.h3, [q])) fail(`${at}: row ${i + 1} h3 ${row.h3.join(" | ")}`);
            if (row.cells.length !== 3) return fail(`${at}: row ${i + 1} has ${row.cells.length} cells`);
            row.cells.forEach((c, j) => {
              if (c.dt !== COLUMNS[j]) fail(`${at}: row ${i + 1} cell ${j + 1} dt "${c.dt}"`);
              if (c.dtHidden !== wide) fail(`${at}: row ${i + 1} cell ${j + 1} dt ${c.dtHidden ? "hidden" : "shown"}`);
              if (c.verdict !== cells[j][0] || c.note !== cells[j][1]) fail(`${at}: row ${i + 1} cell ${j + 1} "${c.verdict}" / "${c.note}"`);
              if (c.us !== (j === 2)) fail(`${at}: row ${i + 1} cell ${j + 1} us ${c.us}`);
            });
          });
          if (!r.svgs) fail(`${at}: an icon is not aria-hidden`);
          if (r.scroll > 0) fail(`${at}: page scrolls sideways by ${r.scroll}px`);
          for (const o of r.outside) fail(`${at}: outside the 16px gutters: ${o}`);
          if (r.small.length) fail(`${at}: text below 16px in ${r.small.join(", ")}`);
          note(`${at}: comparison ${r.height}px tall`);
          // Reading structure, as assistive tech gets it.
          const tree = await p.locator("main ul.cmp-rows").ariaSnapshot();
          const count = (re) => (tree.match(re) || []).length;
          if (count(/^\s*- heading "[^"]+" \[level=3\]/gm) !== 6) fail(`${at}: ${count(/\[level=3\]/g)} h3s in the tree`);
          for (const c of COLUMNS) if (count(new RegExp(`^\\s*- term: ${c}$`, "gm")) !== 6) fail(`${at}: term "${c}" read ${count(new RegExp(`- term: ${c}$`, "gm"))} times`);
          if (count(/^\s*- definition:/gm) !== 18) fail(`${at}: ${count(/- definition:/g)} definitions in the tree`);
          if (!/^- list:?$/m.test(tree.split("\n")[0])) fail(`${at}: the rows are not read as a list: ${tree.split("\n")[0]}`);
          if (state === "light" && width === 390) note(`tree:\n${tree}`);
        });
      }
    }
  },

  async pricing(run) {
    for (const width of [320, 390, 1280]) {
      for (const state of ["light", "dark"]) {
        for (const [page, where] of [["index.html", 'main section[aria-labelledby="pricing-title"]'], ["pricing.html", "main .page-top .page-top-visual"]]) {
          await run(page, state, width, async (p, at, fail, note, requests) => {
            const r = await p.evaluate((sel) => {
              const box = document.querySelector(sel);
              if (!box) return null;
              const vw = document.documentElement.clientWidth;
              const cards = [...box.querySelectorAll('[role="group"]')];
              const card = cards[0];
              const out = {
                cards: cards.length,
                stage: !!card?.closest(".stage"),
                name: card?.getAttribute("aria-label"),
                plans: card ? [...card.querySelectorAll(".plan")].map((pl) => [pl.querySelector(".mock-title")?.textContent.trim(), [...pl.querySelectorAll(".fact-list > li")].map((li) => li.textContent.replace(/\s+/g, " ").trim())]) : [],
                icons: card ? [...card.querySelectorAll(".fact-list > li")].every((li) => li.querySelector("svg[aria-hidden=true]")) : false,
                imgs: box.querySelectorAll("img").length,
                perks: document.querySelectorAll('.frame[data-crop="perks"], .shot-panel').length,
                scroll: document.documentElement.scrollWidth - vw,
                outside: [],
                small: [],
              };
              for (const el of card ? [card, ...card.querySelectorAll("*")] : []) {
                if (el.getClientRects().length === 0) continue;
                const b = el.getBoundingClientRect();
                if (b.left < 16 - 0.5 || b.right > vw - 16 + 0.5) out.outside.push(`${el.tagName.toLowerCase()}.${el.className} ${Math.round(b.left)} to ${Math.round(b.right)}`);
                if ([...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(el).fontSize) < 16) out.small.push(el.tagName);
              }
              return out;
            }, where);
            if (!r) return fail(`${at}: no ${where}`);
            if (r.cards !== 1) return fail(`${at}: ${r.cards} role=group cards`);
            if (!r.stage) fail(`${at}: the card is not on a stage`);
            if (r.name !== PLAN_NAME) fail(`${at}: card name "${r.name}"`);
            if (!same(r.plans, PLANS)) fail(`${at}: card lists ${JSON.stringify(r.plans)}`);
            if (!r.icons) fail(`${at}: a list item icon is missing or not aria-hidden`);
            if (r.imgs) fail(`${at}: ${r.imgs} images where the paywall image was`);
            if (r.perks) fail(`${at}: a perks frame or shot panel remains`);
            if (r.scroll > 0) fail(`${at}: page scrolls sideways by ${r.scroll}px`);
            for (const o of r.outside) fail(`${at}: outside the 16px gutters: ${o}`);
            if (r.small.length) fail(`${at}: text below 16px in ${r.small.join(", ")}`);
            await scrollThrough(p);
            if (requests.some((u) => /07-paywall/.test(u))) fail(`${at}: requested 07-paywall-perks`);
            const tree = await p.locator(`${where} [role="group"]`).ariaSnapshot();
            if (!tree.startsWith(`- group "${PLAN_NAME}"`)) fail(`${at}: card read as ${tree.split("\n")[0]}`);
            if ((tree.match(/^\s*- list:?$/gm) || []).length !== 2) fail(`${at}: card lists in the tree:\n${tree}`);
            if (state === "light" && width === 390 && page === "pricing.html") note(`tree:\n${tree}`);
          });
        }
      }
    }
  },

  async features(run) {
    for (const width of [390, 1280]) {
      for (const state of ["light", "dark"]) {
        await run("features.html", state, width, async (p, at, fail, note, requests) => {
          const r = await p.evaluate(() => {
            const texts = (sel, root) => [...root.querySelectorAll(sel)].map((e) => e.textContent.replace(/\s+/g, " ").trim());
            const top = document.querySelector("main .page-top");
            const visual = top?.querySelector(".page-top-visual");
            const frames = visual ? [...visual.querySelectorAll(".frame")] : [];
            const nav = top?.querySelector(".page-top-copy nav.jump");
            const secs = [...document.querySelectorAll("main section.fsec")];
            const shownImgs = (f) => [...f.querySelectorAll(".screen img")].filter((i) => getComputedStyle(i).display !== "none" && i.getBoundingClientRect().width > 0);
            return {
              topFrames: frames.map((f) => ({ crop: f.dataset.crop, stage: !!f.closest(".stage"), srcs: shownImgs(f).map((i) => i.currentSrc || i.src), alt: shownImgs(f)[0]?.alt })),
              nav: nav && { label: nav.getAttribute("aria-label"), links: [...nav.querySelectorAll("a")].map((a) => [a.textContent.trim(), a.getAttribute("href")]) },
              secs: secs.map((s) => {
                const h2 = s.querySelector("h2");
                const stages = s.querySelectorAll(".fsec-top .stage");
                const st = stages[0];
                return {
                  labelledby: s.getAttribute("aria-labelledby"),
                  id: h2?.id,
                  h2: h2?.textContent.trim(),
                  intro: texts(".fsec-top .fsec-intro", s),
                  stages: stages.length,
                  prose: texts(".prose p", s),
                  kids: st ? [...st.children].map((c) => c.tagName + "." + [...c.classList].join(".")) : [],
                  types: st ? [st.querySelector("ul.entities")?.getAttribute("aria-label"), texts("ul.entities > li", st)] : null,
                  mock: st ? texts(".mock .mock-title, .mock .mock-sub, .mock .mock-label, .mock dt, .mock dd, .mock .record-name, .mock .record-sub, .mock .expires", st) : [],
                  facts: st ? texts(".fact-list > li", st) : [],
                  factIcons: st ? [...st.querySelectorAll(".fact-list > li")].every((li) => li.querySelector("svg[aria-hidden=true]")) : false,
                  banners: st ? texts(".banner", st) : [],
                  chips: st ? [...st.querySelectorAll("ul.chips")].map((u) => [u.getAttribute("aria-label"), texts(":scope > li", u)]) : [],
                  lockGlyph: !!st?.querySelector(".lock-glyph[aria-hidden=true] svg"),
                  pairs: st ? texts("figure.pair figcaption", st) : [],
                  frames: st
                    ? [...st.querySelectorAll(".frame")].map((f) => ({
                        crop: f.dataset.crop,
                        imgs: f.querySelectorAll(".screen img").length,
                        shown: shownImgs(f).map((i) => (i.currentSrc || i.src).match(/\d\d-[a-z-]+?-(light|dark)/)?.[1]),
                        alt: f.querySelector("img")?.alt,
                        caption: f.querySelector("figcaption")?.textContent.trim(),
                        width: Math.round(f.getBoundingClientRect().width),
                      }))
                    : [],
                  imgs: s.querySelectorAll("img").length,
                };
              }),
            };
          });
          if (r.topFrames.length !== 1) fail(`${at}: ${r.topFrames.length} page-top frames`);
          else {
            const f = r.topFrames[0];
            if (f.crop !== "full" || !f.stage || f.srcs.length !== 1 || !/02-person-top-(light|dark)/.test(f.srcs[0]) || f.alt !== TOP_ALT) fail(`${at}: page-top frame ${JSON.stringify(f)}`);
          }
          if (!r.nav || r.nav.label !== "On this page" || !same(r.nav.links, JUMP.map(([t, id]) => [t, "#" + id]))) fail(`${at}: jump list ${JSON.stringify(r.nav)}`);
          if (r.secs.length !== 9) return fail(`${at}: ${r.secs.length} section.fsec`);
          r.secs.forEach((s, i) => {
            const id = JUMP[i][1];
            if (s.id !== id || s.labelledby !== id) fail(`${at}: section ${i + 1} id ${s.id}, labelledby ${s.labelledby}`);
            if (s.h2 !== H2S[i]) fail(`${at}: section ${i + 1} h2 "${s.h2}"`);
            if (!same(s.intro, [INTROS[i]])) fail(`${at}: section ${i + 1} intro ${s.intro.join(" | ")}`);
            if (s.stages !== 1) fail(`${at}: section ${i + 1} has ${s.stages} stages`);
            if (PROSE[id] && !same(s.prose, PROSE[id])) fail(`${at}: ${id} prose:\n  ${s.prose.join("\n  ")}`);
            const fe24 = s.prose.includes(FE24);
            if (fe24 !== (id === "hidden")) fail(`${at}: FE24 ${fe24 ? "in" : "not in"} ${id}`);
            // Wave 2: one frame (a light and a dark image) on the Scanning,
            // Codes and PDFs, and Reminders stages; the fixed pair in Accessibility.
            if (s.imgs !== (["scanning", "codes-and-pdfs", "reminders", "accessibility"].includes(id) ? 2 : 0)) fail(`${at}: section ${id} has ${s.imgs} images`);
          });
          const [rec, scan, codes, sug, rem, hid, lock, back, acc] = r.secs;
          if (!rec.types || rec.types[0] !== "Record types" || !same(rec.types[1], TYPES)) fail(`${at}: records stage ${JSON.stringify(rec.types)}`);
          // Wave 2 frames (06-08 to 06-10); each stage holds that frame alone.
          const wave2 = [[scan, "keep", KEEP_ALT], [codes, "pdf", PDF_ALT], [rem, "reminder", REMINDER_ALT]];
          for (const [sec, crop, alt] of wave2) {
            if (sec.kids.length !== 1 || !sec.kids[0].startsWith("FIGURE.frame") || sec.frames.length !== 1 || sec.frames[0].crop !== crop || sec.frames[0].alt !== alt || sec.mock.length || sec.facts.length || sec.banners.length) fail(`${at}: ${sec.id} stage ${sec.kids.join(", ")} ${JSON.stringify(sec.frames)}`);
          }
          if (!same(sug.banners, [BANNER]) || !same(sug.chips, [["What suggestions use", SIGNALS]])) fail(`${at}: suggestions stage ${sug.banners.join(" | ")} ${JSON.stringify(sug.chips)}`);
          if (!same(hid.pairs, ["Masked", "Revealed"])) fail(`${at}: hidden stage ${hid.pairs.join(" | ")}`);
          if (!lock.lockGlyph || !same(lock.chips, [["Ways to unlock", UNLOCK]])) fail(`${at}: app lock stage ${JSON.stringify(lock.chips)}`);
          if (!same(back.mock, ["Encrypted backup", "Protected by a passphrase you choose"]) || !same(back.facts, BACKUP_FACTS) || !back.factIcons) fail(`${at}: backups card ${back.mock.join(" | ")}; ${back.facts.join(" | ")}`);
          const want = [
            { crop: "suggest", imgs: 1, shown: ["light"], alt: PAIR_ALTS[0], caption: "Light" },
            { crop: "suggest", imgs: 1, shown: ["dark"], alt: PAIR_ALTS[1], caption: "Dark" },
          ];
          if (!same(acc.frames.map(({ width: _, ...f }) => f), want.map((w) => ({ ...w, crop: "suggest" })))) fail(`${at}: accessibility frames ${JSON.stringify(acc.frames)}`);
          else if (acc.frames.some((f) => f.width > 220 || f.width < 120)) fail(`${at}: accessibility frame widths ${acc.frames.map((f) => f.width).join(", ")}`);
          await scrollThrough(p);
          const shots = shotsOf(requests);
          for (const s of shots) if (!SHOTS.includes(s)) fail(`${at}: requested ${s}`);
          note(`${at}: shots ${shots.join(", ")}; frames ${acc.frames.map((f) => f.width).join(", ")}px`);
        });
      }
    }
  },

  async label(run) {
    for (const width of [390, 1280]) {
      for (const state of ["light", "dark"]) {
        for (const page of ["index.html", "features.html"]) {
          await run(page, state, width, async (p, at, fail, note) => {
            const r = await p.evaluate(() => {
              const parse = (c) => (c.match(/[\d.]+/g) || []).map(Number);
              const lum = ([r, g, b]) => {
                const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
                return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
              };
              const ratio = (a, b) => {
                const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
                return (x + 0.05) / (y + 0.05);
              };
              // The first ancestor (or self) with an opaque background.
              const ground = (el) => {
                for (let e = el; e; e = e.parentElement) {
                  const c = parse(getComputedStyle(e).backgroundColor);
                  if (c.length === 3 || (c.length === 4 && c[3] === 1)) return c.slice(0, 3);
                }
                return [255, 255, 255];
              };
              const probe = (v) => {
                const t = document.createElement("div");
                t.style.color = `var(${v})`;
                document.body.append(t);
                const c = getComputedStyle(t).color;
                t.remove();
                return c;
              };
              const warning = probe("--warning");
              const labels = [...document.querySelectorAll("main .expires")].map((el) => {
                const cs = getComputedStyle(el);
                return {
                  text: el.textContent.replace(/\s+/g, " ").trim(),
                  icon: !!el.querySelector("svg[aria-hidden=true]"),
                  color: cs.color,
                  border: cs.borderTopColor,
                  borderWidth: parseFloat(cs.borderTopWidth),
                  size: parseFloat(cs.fontSize),
                  ratio: Math.round(ratio(parse(cs.color), ground(el)) * 100) / 100,
                };
              });
              const banners = [...document.querySelectorAll("main .banner")].map((el) => Math.round(ratio(parse(getComputedStyle(el).color), ground(el)) * 100) / 100);
              const reminders = [...document.querySelectorAll("main .banner.reminder")].map((el) => ({ icon: !!el.querySelector("svg[aria-hidden=true]"), controls: el.querySelectorAll("a, button, [tabindex]").length }));
              return { warning, labels, banners, reminders };
            });
            // After 06-10 the label shows only inside the 08-reminder frame, so
            // no page has a live label; Home keeps the one live reminder banner.
            if (r.labels.length !== 0) fail(`${at}: ${r.labels.length} Expires soon labels`);
            for (const l of r.labels) {
              if (l.text !== "Expires soon" || !l.icon) fail(`${at}: label "${l.text}", icon ${l.icon}`);
              if (l.color !== r.warning || l.border !== r.warning || l.borderWidth < 1) fail(`${at}: label ${l.color} with ${l.borderWidth}px ${l.border} border, want ${r.warning}`);
              if (l.size < 16) fail(`${at}: label text ${l.size}px`);
              if (l.ratio < 4.5) fail(`${at}: label contrast ${l.ratio}`);
              note(`${at}: Expires soon contrast ${l.ratio}`);
            }
            const wantReminders = page === "index.html" ? 1 : 0;
            if (r.reminders.length !== wantReminders) fail(`${at}: ${r.reminders.length} reminder banners`);
            for (const b of r.reminders) if (!b.icon || b.controls) fail(`${at}: reminder banner icon ${b.icon}, ${b.controls} controls`);
            for (const c of r.banners) if (c < 4.5) fail(`${at}: banner contrast ${c}`);
          });
        }
      }
    }
  },

  async shots(run) {
    for (const page of PAGES) {
      await run(page, "light", 1280, async (p, at, fail, note, requests) => {
        const r = await p.evaluate(() =>
          [...document.querySelectorAll("main .frame")].map((f) => {
            const img = f.querySelector(".screen img");
            return { crop: f.dataset.crop, ratio: getComputedStyle(f.querySelector(".screen")).aspectRatio, pos: img && getComputedStyle(img).objectPosition };
          }),
        );
        for (const f of r) {
          if (f.crop === "perks") fail(`${at}: perks frame`);
          if (CROPS[f.crop] && (f.ratio !== CROPS[f.crop][0] || f.pos !== CROPS[f.crop][1])) fail(`${at}: ${f.crop} crop ${f.ratio} at ${f.pos}`);
        }
        await scrollThrough(p);
        const shots = shotsOf(requests);
        for (const s of shots) if (!SHOTS.includes(s)) fail(`${at}: requested ${s}`);
        note(`${at}: shots ${shots.join(", ") || "none"}`);
      });
    }
  },

  async top(run) {
    await frameCheck(run, "features.html", "main .page-top-visual .stage", "02-person-top", "full", TOP_ALT);
  },

  async keep(run) {
    await frameCheck(run, "features.html", "main section.fsec[aria-labelledby=scanning] .fsec-top .stage", "09-keep-something", "keep", KEEP_ALT);
  },

  async codes(run) {
    await frameCheck(run, "features.html", "main section.fsec[aria-labelledby=codes-and-pdfs] .fsec-top .stage", "11-check-pdf", "pdf", PDF_ALT);
  },

  async reminder(run) {
    await frameCheck(run, "features.html", "main section.fsec[aria-labelledby=reminders] .fsec-top .stage", "08-reminder", "reminder", REMINDER_ALT);
  },

  async wrap(run) {
    for (const width of [320, 390, 1280]) {
      for (const page of ["index.html", "features.html", "pricing.html"]) {
        await run(page, "light", width, async (p, at, fail) => {
          const found = await p.evaluate(
            ([hs, ps, fn, para]) => {
              const linesOf = new Function(`return (${fn})`)();
              const out = [];
              for (const el of document.querySelectorAll(hs)) {
                const lines = linesOf(el);
                if (lines.length > 1 && lines.flat().length > 2 && lines.at(-1).length === 1) out.push("heading: " + lines.map((l) => l.join(" ")).join(" / "));
              }
              if (para) {
                for (const el of document.querySelectorAll(ps)) {
                  const lines = linesOf(el);
                  if (lines.length > 1 && lines.at(-1).length === 1) out.push(`paragraph: …${lines.at(-2).slice(-3).join(" ")} / ${lines.at(-1)[0]}`);
                }
              }
              return out;
            },
            [HEADINGS, PARAGRAPHS, linesOf.toString(), width !== 320],
          );
          for (const f of found) fail(`${at}: ends on one word: ${f}`);
        });
      }
    }
  },
};

if (!checks[check]) {
  console.error(`measure: unknown check "${check}"; one of ${Object.keys(checks).join(", ")}`);
  process.exit(1);
}

const dir = resolve("dist");
const { server, origin } = await startServer(dir);
const browser = await chromium.launch();
const failures = [];
const notes = [];
try {
  await checks[check](async (page, state, width, body) => {
    const requests = [];
    const context = await contextFor(browser, origin, STATES[state], VIEWPORTS[width], requests);
    const p = await openPage(context, urlFor(origin, page));
    const at = `${page} ${state} ${width}`;
    await body(p, at, (m) => failures.push(m), (m) => notes.push(m), requests);
    await context.close();
  });
} finally {
  await browser.close();
  server.close();
}
for (const n of notes) console.log(`measure ${check}: ${n}`);
if (failures.length) {
  for (const f of failures) console.error(`measure ${check}: ${f}`);
  process.exit(1);
}
console.log(`measure ${check}: pass`);
