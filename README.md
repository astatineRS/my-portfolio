# Raunak Shukla, portfolio

Founder of SYINQ, product and web designer, works through AI agents.
Live: https://raunakshukla.netlify.app

## Structure

- `src/content.ts` holds every fact on the page. Edit copy there.
- `src/components/` one file per section: Hero (with the flippable ID card), Syinq, CaseFiles, Agents, Record, Contact.
- `public/work/` case-study images, exported from the Figma files and live sites.
- `PRODUCT.md` product truth for design work; `.impeccable/` design direction notes.

## Stack

Next.js 14, Tailwind CSS 3, Framer Motion, Phosphor icons. Fonts: Bricolage Grotesque, Hanken Grotesk, Spline Sans Mono via `next/font`.

## Develop

```bash
npm install
npm run dev
npm run lint && npm run build
```

Deployed on Netlify from `main`.
