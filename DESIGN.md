---
name: Raunak Shukla
description: A flip-dot sign that draws the work. Black board, yellow discs, very few words.
colors:
  field: "#0b0f0e"
  board: "#0f1413"
  field-raise: "#1b2321"
  stock: "#eef1ec"
  ink: "#111816"
  mist: "#9fada8"
  lanyard: "#f2d43d"
typography:
  display: { fontFamily: "Overpass", fontWeight: 600, letterSpacing: "-0.03em" }
  body: { fontFamily: "Hanken Grotesk", fontWeight: 400 }
  data: { fontFamily: "Spline Sans Mono" }
rounded: { card: "14px", image: "10px", pill: "999px" }
---

# Design System: Raunak Shukla

## Idea

The site is a flip-dot display, the mechanical sign on the front of a bus. It belongs to SYINQ's world of shared travel, and a grid of dots is also the canvas every interface designer works on. One set of discs turns over to show a sketch, a wireframe, a screen, motion and a shipped app. The boards show the skill; the text only names it.

## Boards

`src/dots` holds the engine. A scene draws on a tiny canvas where one pixel is one disc: red for the first colour, green for the second. The board turns over only the discs that changed.

- **Themes:** `dark` (yellow and white discs on the board colour) and `yellow` (black and white discs on yellow). Never add a third.
- **Every scene explains something.** It shows a real design action or product idea. No ambient noise fields.
- **Pointer:** discs turn under the cursor, a click sends a ring.
- **Boards run only on screen**, at 30 scene updates a second. Reduced motion draws one finished frame.
- **New scene:** add it to `src/dots/scenes.ts`, centre it, keep it under about 46 by 28 discs for a tile.

## Set pieces

Each one explains a piece of work, and appears once unless noted.

- **StoryPhone** (home and `/syinq`): a phone that turns with the pointer and plays app screens as stories.
- **SiteBrowser** (`/work`): visits the live sites, types the address and scrolls the page.
- **AgentHub** (`/work`, sales automation): messages meet one agent and leave as actions.
- **`copies` scene** (`/work`, CopyCheck): paper goes in, checked results come out.
- **PinBoard** (`/about`): DESIGN, BUILD and SHIP pushed out in metal pins.
- **CodeMorph** (`/about`): one design decision moves through tokens, CSS and the live button.

New screens fade in over the last one (`.swap-in`).

- **LogoLoop** (`/about`, React Bits): the tools I use, on a loop you can drag.
- **Aim** (home "What I make", `/syinq` sketches): the React Bits Crosshair locks on to an item and measures it. Mouse only.
- **LiquidDrag** (`/work`, Freekey characters), **SlingButton** (contact email) and **SpecularButton** (agents tabs), all React Bits, in board colours.

## Surfaces

No pale cards, anywhere. Case studies sit straight on the board, separated by a hairline and generous space (`.case`). Phones stand on a `Stage`, a quiet rolling floor of dots, dark or yellow. Images are never covered with dots. They sharpen into view on scroll (`Fade`, the React Bits FadeContent), with the heavier `mist` effect kept for Selected work and the portrait; `Shot` adds a caption.

## Colour

Yellow marks lit discs, the main action and the contact section. White discs mark what is moving or selected: cursors, handles, riders. Body text on yellow is always `ink`. Product screenshots keep their own colours; they are the only other hues.

## Type

Overpass, drawn from road signs, sets names and headings in semibold at normal width. Hanken Grotesk sets reading text. Mono is for dates, labels and figures only. The home headline uses the React Bits TechText component, so letters turn into editable outlines.

- Hero up to 132px, page titles clamp(2.6rem, 5.6vw, 4.75rem), section titles clamp(2.1rem, 4.4vw, 3.75rem).
- On the home page, a section gets a title and one line. Longer copy belongs on `/syinq`, `/work` or `/about`.
- Never use em dashes or en dashes.

## Motion

Timings live in `src/timing.ts` with CSS twins in `globals.css`: quick 0.2s, base 0.3s, enter 0.5s. The boards carry the motion, so headings and cards are simply there. Do not add entrance animations to text. Hover effects apply only where a pointer can hover.

## Don't

- Don't put white or pale panels on the board.
- Don't use dots as wallpaper behind text.
- Don't put a photo in the hero. The portrait lives on `/about`.
- Don't stack identical icon cards; vary tile width and theme.
- Don't use gradients, glows or glass.
