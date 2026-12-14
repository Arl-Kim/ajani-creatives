# Ajani Creatives

Website for **Ajani Creatives**, a creative agency led by founder Fridah Muthoni Kamwara, based in Nairobi, Kenya. The site presents the agency, its services, its work and its founder, and lets prospective clients get in touch.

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
  components/   layout/, ui/ and sections/ (added from Step 4)
  data/         typed static content (site config now; services, work, founder later)
  lib/          small helpers (added when first needed)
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

## Engineering conventions

- **Principles:** KISS, DRY, YAGNI, SOLID, separation of concerns, low coupling, high cohesion.
- **Components:** each component sits next to its own stylesheet (`Button.tsx` + `Button.module.css`). Related components with identical styling may share one CSS Module.
- **Content vs. presentation:** copy and structured content live in `src/data`; components only render it.
- **Server Components by default.** Use `"use client"` only where interactivity requires it.
- **Responsive design:** mobile-first (`min-width` media queries) inside each CSS Module.

## Roadmap

- [x] Step 1: Scaffold project, connect GitHub
- [x] Step 2: Design tokens, fonts, base styles
- [ ] Step 3: Types, folder structure, site config
- [ ] Step 4: Header, footer, mobile navigation
- [ ] Step 5: UI primitives
- [ ] Step 6: Home page sections
- [ ] Step 7: About, Founder, Services and Work pages
- [ ] Step 8: Contact form with Resend
- [ ] Step 9: SEO (metadata, sitemap, robots, structured data)
- [ ] Step 10: Accessibility and performance pass
- [ ] Step 11: Deploy to Vercel, connect domain
