---
name: Raunak Shukla
description: A verified credential file on a portrait-teal field; every claim is issued, dated and scoped.
colors:
  field: "#1e2b29"
  field-deep: "#151f1d"
  field-raise: "#263634"
  stock: "#e4e9e3"
  ink: "#111816"
  ink-soft: "#3d4a47"
  mist: "#a7b8b3"
  lanyard: "#f2c53d"
  lanyard-bright: "#f7d35f"
  line: "rgba(228, 233, 227, 0.14)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(3.6rem, 10.5vw, 8.4rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 75, 'opsz' 96"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(3rem, 8vw, 6.5rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 75, 'opsz' 96"
  headline-file:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 75, 'opsz' 96"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 100, 'opsz' 96"
  body-lead:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "'ss01', 'cv11'"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "'ss01', 'cv11'"
  label:
    fontFamily: "Spline Sans Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum'"
  data:
    fontFamily: "Spline Sans Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum'"
rounded:
  inset: "10px"
  frame: "12px"
  card: "14px"
  device: "26px"
  pill: "999px"
spacing:
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "40px"
  card-sm: "20px"
  card-md: "32px"
  card-lg: "40px"
  section: "96px"
  section-lg: "128px"
components:
  button-primary:
    backgroundColor: "{colors.lanyard}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.35rem"
  button-primary-hover:
    backgroundColor: "{colors.lanyard-bright}"
    textColor: "{colors.ink}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.stock}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.35rem"
  button-live-site:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stock}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  chip-tool:
    backgroundColor: "transparent"
    textColor: "{colors.stock}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  card-stock:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "32px"
  card-outline:
    backgroundColor: "transparent"
    textColor: "{colors.stock}"
    rounded: "{rounded.card}"
    padding: "32px"
  nav-bar:
    backgroundColor: "{colors.field}"
    textColor: "{colors.mist}"
    height: "64px"
  contact-sheet:
    backgroundColor: "{colors.lanyard}"
    textColor: "{colors.ink}"
---

# Design System: Raunak Shukla

## Overview

**Creative North Star: "The Issued Credential"**

The site is a credential file laid on the teal of the portrait backdrop. Every claim reads as something issued: a holder, a role, a status, a scope, a date. The field is a dark, cool teal; work is printed on pale card stock and set down on it; one lanyard yellow marks what is verified and what to do next. The ID card in the hero is the literal object, and the rest of the page reuses its grammar at page scale: case files are stock cards with mono field labels, the record is a dated ledger, the contact section is the yellow strap itself.

Density is generous between sections (96 to 128px of field) and tight inside a file, where labels, values and evidence sit close like printed fields on a card. Type does the heavy lifting: very large condensed display headlines at tight leading, a calm grotesk for reading, and monospace only where the content really is data.

The world refuses the founder-portfolio default of icon cards and claim paragraphs. Evidence (screenshots, phones, packaging, marks) carries the argument; prose is short and plain.

**Key Characteristics:**
- Dark teal field with pale card-stock surfaces laid on it; one committed dark scheme.
- Lanyard yellow is the single accent, rare on the field and flooded only for the closing contact sheet.
- Condensed variable display face at extreme scale and tight leading; mono reserved for real data.
- Barcodes, MRZ lines and the punched lanyard slot appear as structure, never as scatter decoration.
- Soft, deep drop shadows under objects that sit on the field; hairline inset rings for everything that does not.

## Colors

A cool, near-monochrome teal-and-paper palette with one warm signal color.

### Primary
- **Lanyard Yellow** (`lanyard`): the strap color. Primary action fill, verified seals, sequence numerals (01, 02 on rails and pipeline steps), milestone years and dots, text selection and the focus ring. Flooded as the full background of the final contact section, where the whole sheet is the primary action.
- **Lanyard Bright** (`lanyard-bright`): hover state of the primary button only.

### Neutral
- **Portrait Teal** (`field`): the page field. Body background, nav bar (at 90% with blur), pipeline step cells, the punched slot cut into cards.
- **Deep Teal** (`field-deep`): alternating section bands (SYINQ, Agents), the html background behind overscroll, mobile menu sheet, scrollbar track.
- **Raised Teal** (`field-raise`): scrollbar thumb; reserved for small raised fills on the field.
- **Card Stock** (`stock`): every case file and the ID card; also the primary text color on the field.
- **Ink** (`ink`): text on stock and on yellow; device bezels and browser frames; the live-site pill.
- **Ink Soft** (`ink-soft`): secondary text and mono field labels on stock.
- **Mist** (`mist`): secondary text, captions and nav links on the field (7:1 on `field`).
- **Hairline** (`line`): every rule and outline on the field: section top borders, ledger rows, inset rings on ghost buttons, chips and outline cards, the 1px grid between pipeline cells.

### Named Rules
**The One Signal Rule.** Lanyard yellow means "verified" or "act here." It never colors body text, headings, borders or decoration on the field. The only place it covers area is the closing contact sheet.

**The Paper On Teal Rule.** Light surfaces are always card stock with ink text; the field never gets a light gray or white panel of any other value.

## Typography

**Display Font:** Bricolage Grotesque (variable, `wdth` and `opsz` axes), fallback system-ui
**Body Font:** Hanken Grotesk, with stylistic sets `ss01` and `cv11`, fallback system-ui
**Label/Mono Font:** Spline Sans Mono, tabular numerals

**Character:** a condensed, heavy display cut set like printed ID text against a quiet, open grotesk; the mono is the machine-readable layer of the card.

### Hierarchy
- **Display** (800, `wdth` 75, clamp(3.6rem, 10.5vw, 8.4rem), 0.86): the hero line only.
- **Headline** (800, `wdth` 75, clamp(3rem, 8vw, 6.5rem), 0.88): one per section, written as a full sentence claim; the contact headline runs slightly larger (clamp(3.2rem, 9vw, 7.5rem)). Constrain with 12 to 16ch where the line should stack.
- **Headline File** (800, `wdth` 75, clamp(2rem, 3.6vw, 3rem), 0.92): case-file titles on stock; lead files step up to clamp(2.4rem, 5vw, 4.2rem). Pipeline step names use the same cut at 34px, leading 1.
- **Title** (700, `wdth` 100, 24px): subsection heads (Experience, The trust layer, Recognition). The wide cut distinguishes structure from claims; the client name above a case title uses it at 17px.
- **Body Lead** (400, 18px, 1.625): section intros in mist, 52 to 58ch.
- **Body** (400 to 600, 15 to 16px, 1.625): list items, case summaries, ledger notes; capped near 52 to 56ch.
- **Label** (mono 400, 11px): field labels on stock (Role, Status, Scope), always sentence case, in `ink-soft`.
- **Data** (mono 400, 12 to 13px, tabular): dates, years, step indices, URLs in frames, the email on the card back.

### Named Rules
**The Real Data Rule.** Monospace is only for content that is genuinely data: dates, indices, identifiers, addresses, MRZ lines. Never for headings, buttons or prose.

**The Two Widths Rule.** Condensed (`wdth` 75) for claims and names; normal width (`wdth` 100) for structural titles. Do not mix widths within one heading.

## Layout

A single centered column capped at 1280px with side gutters of 16, 24 and 40px (base, sm, lg). Sections are full-bleed bands separated by a hairline top border and 96px of vertical padding (128px from md up), alternating `field` and `field-deep`. Horizontal rails (onboarding screens, booking flow) break out to 1600px and scroll with x-axis snap, overscroll contained.

Inside sections, grids are asymmetric fractions rather than equal columns: hero 1.15fr / 0.85fr, record 1.1fr / 0.9fr, Tattva 0.9fr / 1.1fr, news and Village Angel 1.2fr / 0.8fr. Case files stack with 24px gaps; card padding steps 20 / 32 / 40px. Pipeline steps collapse 1 / 2 / 7 columns at base / md / lg with 1px hairline gaps.

The hero fills the first viewport on large screens (100dvh minus the 64px nav). Breakpoints are Tailwind defaults (640, 768, 1024px); the nav collapses to a full-sheet menu below 768px.

## Elevation & Depth

A hybrid. The field is flat; objects that are "set down" on it (card stock, device bezels, browser frames, product renders) cast a long, soft, negative-spread drop shadow that reads as a physical card resting on a desk. Everything that is not an object (ghost buttons, chips, outline cards) gets a 1px inset hairline instead of a shadow. The nav uses translucency and a 12px backdrop blur, not a shadow.

### Shadow Vocabulary
- **Card stock** (`box-shadow: 0 1px 0 rgba(255,255,255,0.5) inset, 0 24px 48px -28px rgba(5,12,11,0.7)`): every stock card; the inset top highlight is the paper edge.
- **Device** (`box-shadow: 0 30px 60px -30px rgba(0,0,0,0.8)`): phone bezels and browser frames.
- **Showcase** (`box-shadow: 0 40px 80px -40px rgba(0,0,0,0.9)`): the one large web screenshot on the field.
- **Hairline ring** (`box-shadow: inset 0 0 0 1px var(--line)`): ghost buttons, chips, outline cards.
- **Punch** (`box-shadow: inset 0 2px 3px rgba(0,0,0,0.35)`): the lanyard slot cut into a card.

### Named Rules
**The Resting Object Rule.** Shadows are long, soft and offset downward with negative spread. No hard offset shadows, no glows, no colored shadows on the field.

## Shapes

Gently rounded rectangles with a strict radius ladder: 14px for cards and outline panels, 12px for browser frames, 10px for images and frames inside a card, 26 to 30px for phone bezels, full pills for every button, chip and nav link. The punched slot is a 56 by 12px pill cut into the top of ID-style cards. Barcodes are generated, deterministic bar patterns from a real string, always hidden from assistive tech with the value printed beside or above them.

## Components

### Buttons
Confident, pill-shaped, tactile on press.
- **Shape:** full pill (999px), icon-and-label with a 0.6rem gap; Phosphor icons at 17 to 19px.
- **Primary:** lanyard fill, ink text, weight 650, padding 0.8rem by 1.35rem. One per region: "Email me".
- **Hover / Focus:** primary brightens to lanyard-bright; ghost raises its hairline to 32% stock and adds a 6% stock wash. Both press to scale(0.98) on a 0.4s `cubic-bezier(0.16, 1, 0.3, 1)`. Focus is a 2px lanyard outline offset 3px, site-wide.
- **Ghost:** transparent with the hairline ring, stock text, weight 600. Secondary actions (See the work, store links).
- **Live-site pill:** small ink pill on stock (13px semibold), lifts 1px on hover. Lives in a case-file header.

### Chips
- **Style:** pill, hairline inset ring, stock text 15px medium, 8 by 16px padding. Used for the tools list; non-interactive.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** card stock with ink text (case files, Recognition, the ID card) or transparent with the hairline ring (Certifications, Education).
- **Shadow Strategy:** stock cards take the Card stock shadow; outline cards take the hairline ring only.
- **Internal Padding:** 20px base, 32px from sm, 40px for lead files at lg.

### Navigation
Sticky 64px bar, field at 90% opacity with backdrop blur and a hairline bottom border. Wordmark "RAUNAK" in condensed display 22px extra-bold with a lanyard period. Links are 15px medium mist pills that turn stock on hover; the primary button closes the row at reduced vertical padding. Below 768px a toggle opens a full-width field-deep sheet with 40px display links and the primary button; Escape closes it and body scroll locks.

### Case File (signature)
The page-scale version of the ID card. Header: client name in wide title cut, optional live-site pill, condensed file title, ink-soft summary, then a mono-labelled definition grid (Role, Status, Scope). Evidence follows inside the same stock card: a browser frame (ink, three neutral dots, mono URL, long screenshot that scrolls over 9s on hover or keyboard focus), ink phone bezels, or images at 10px radius with an ink/10 ring.

### ID Card (signature)
A 5:7.6 stock card hanging from a lanyard strap, with a punched slot, holder name, portrait, a mono-labelled field grid and two MRZ lines. It drops in on a spring, tilts up to 7 to 9 degrees toward the pointer (mouse only), and flips on a 0.8s ease-out to a back with contact links and a barcode of the email. All of this is disabled under reduced motion.

### Ledger
Experience rows separated by hairlines, a 150px mono date column beside role, org and note. Milestones hang from a 1px left rule with a 9px lanyard dot and a lanyard mono year.

## Do's and Don'ts

### Do:
- **Do** set new surfaces as card stock (14px, Card stock shadow) on the teal field, with ink text.
- **Do** label facts with mono field labels (11px, `ink-soft` on stock) above semibold values, the way the ID card prints Role and Status.
- **Do** write section headlines as one full-sentence claim in the condensed display cut at 0.86 to 0.92 leading.
- **Do** keep lanyard yellow to the primary action, verified seals, sequence numerals and the closing contact sheet.
- **Do** use barcodes, MRZ lines and the punched slot only as structure on a credential object, generated from real values.
- **Do** honor `prefers-reduced-motion`: drop springs, tilts, flips and the screenshot scroll.

### Don't:
- **Don't** use lanyard yellow for headings, body text, borders or decorative fills on the field.
- **Don't** use monospace for headings, buttons or prose.
- **Don't** introduce a second accent hue or a light page background; the scheme is one committed dark teal.
- **Don't** use hard offset shadows, glows or colored shadows; depth is long, soft and downward.
- **Don't** add issuer stamps, barcodes or MRZ strips as scattered ornament; the world reads as costume once they stop being structural.
- **Don't** replace evidence with icon cards or claim paragraphs.
