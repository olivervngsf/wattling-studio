# Wattling Studio

Portrait-photography site for Wattling Studio. Built with Next.js 15 (App Router),
TypeScript, and Tailwind.

## Run it

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Replace the placeholder portraits

The grid is driven by a single manifest: `src/lib/portfolio.ts`.

1. Drop your final exports into `public/portfolio/` (e.g. `public/portfolio/crown.jpg`).
2. In `src/lib/portfolio.ts`, change each entry's `src` to `/portfolio/<filename>`.
3. Tweak `aspect` (`portrait` / `tall` / `square` / `wide`) if a shot wants a
   different shape; the layout is a 12-column masonry and will reflow.

Unsplash URLs are wired in by default so the layout looks alive before the real
edits land — keep them, replace them piece-by-piece, or wipe the array.

## Project layout

```
src/
  app/           # App Router entrypoints + global CSS
  components/    # Hero, Portfolio, Contact, Logo
  lib/
    portfolio.ts # The manifest you edit when adding photos
public/
  portfolio/     # Put your image files here
```

## Stack

- Next.js 15 + React 19 (App Router)
- TypeScript (strict)
- Tailwind CSS 3
- `next/image` for responsive, optimized photo delivery
