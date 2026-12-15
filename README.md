# Ajani Creatives

Website for **Ajani Creatives**, a creative agency led by founder Fridah Muthoni Kamwara, who is based in Nairobi, Kenya. The agency currently operates remotely. The site presents the agency, its services, its work and its founder, and lets prospective clients get in touch.

## Tech stack

| Concern   | Choice                                            |
| --------- | ------------------------------------------------- |
| Framework | Next.js (App Router)                              |
| Language  | TypeScript                                        |
| Styling   | CSS Modules + global design tokens                |
| Content   | Typed static data in `src/data` (no database yet) |
| Email     | Resend (contact form, added in a later step)      |
| Hosting   | Vercel                                            |

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open http://localhost:3000.

| Script          | Purpose                    |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Create a production build  |
| `npm run start` | Serve the production build |
| `npm run lint`  | Run ESLint                 |

## Project structure

```
src/
  app/          routes, layouts, global styles (design tokens in globals.css)
  components/   layout/, ui/, icons/ and sections/ (page-level sections)
  data/         typed static content (site config now; services, work, founder later)
  lib/          small pure helpers (cx, contact links, social links)
  types/        shared TypeScript types; imports nothing, so it is the base layer
```

Dependencies point one way: `types` ← `data` ← `components` / `app`.

Placeholder content is marked `TODO(content)` and must be resolved before launch.

## Brand colors

Defined once as CSS custom properties in `src/app/globals.css`. Components use the semantic tokens (for example `--color-primary`), never raw hex values.

| Token                | Hex       |
| -------------------- | --------- |
| `--princeton-orange` | `#F08A3C` |
| `--stormy-teal`      | `#0A5C57` |
| `--graphite`         | `#2B2B2B` |

Shades are made with alpha (`color-mix`), not by introducing new colors.

## Adding the founder portrait

1. Save the photo in `public/images/` (portrait orientation, at least 1200×1500px).
2. In `src/data/founder.ts`, uncomment the `portrait` block and set `src` and `alt`.

Until then, a monogram of the founder's initials is shown.

## Contact and social data

Contact details and social profiles live in `src/data/site.ts`. Social links are built from one shared handle plus a URL template per platform (`src/lib/social.ts`). Change the handle once, or override it for a single platform with `handle`.

## Engineering conventions

- **Principles:** KISS, DRY, YAGNI, SOLID, separation of concerns, low coupling, high cohesion.
- **Components:** each component sits next to its own stylesheet (`Button.tsx` + `Button.module.css`). Related components with identical styling may share one CSS Module.
- **Content vs. presentation:** copy and structured content live in `src/data`; components only render it.
- **Server Components by default.** Use `"use client"` only where interactivity requires it.
- **Responsive design:** mobile-first (`min-width` media queries) inside each CSS Module.
- **Icons:** hand-written inline SVG components in `src/components/icons/`, all built on `IconBase` (24×24 grid, 2px stroke, inherits text color). No icon library.
- **Components never rely on inherited text color** from the page behind them; they set `color` explicitly.
- **Functions:** `function` declarations for components and named utilities; arrow functions for inline callbacks and small handlers.
- **Motion:** content is visible without JavaScript; animations are progressive enhancements and respect `prefers-reduced-motion`.
- **Sections:** pages are composed from `Section` + `SectionHeading`; tones (`plain`, `tint`, `dark`) re-map semantic tokens, so components inside never need to know which tone they sit in.
- **Pinned sections:** panels inside `HorizontalScroll` must never contain focusable elements. The effect only runs on 768px+ screens without reduced motion; otherwise panels stack.

## Roadmap

- [x] Step 1: Scaffold project, connect GitHub
- [x] Step 2: Design tokens, fonts, base styles
- [x] Step 3: Types, folder structure, site config
- [x] Step 4: Header, footer, mobile navigation (plus Container, Wordmark and ButtonLink)
- [x] Step 5: Layout primitives (Section, SectionHeading, Reveal)
- [x] Step 6a: Home hero, marquee and services (flip cards)
- [x] Step 6b: Process (pinned horizontal scroll), founder spotlight, closing call to action
- [ ] Step 7: About, Founder, Services and Work pages (and the Home work teaser)
- [ ] Step 8: Contact form with Resend
- [ ] Step 9: SEO (metadata, sitemap, robots, structured data)
- [ ] Step 10: Accessibility and performance pass
- [ ] Step 11: Deploy to Vercel, connect domain
