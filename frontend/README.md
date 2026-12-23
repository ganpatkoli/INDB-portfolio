# Portnew: Creative Agency & Personal Portfolio (React)

Portnew is a fast, accessible React template for creative agencies and personal portfolios. It ships with three home pages (Digital Agency, Creative Agency, Personal Portfolio), inner pages for About, Services, Portfolio, Team, Blog, Pricing, FAQ, Contact, Book a Call and Coming Soon, detail pages for services, projects, team members and articles, working forms, per-page SEO and a prerendered build.

Full installation and customisation guides are in the separate documentation folder that comes with this item.

## Requirements

- Node.js 22.22 or newer (see `.nvmrc`), which includes npm

## Quick start

```bash
npm install
copy .env.example .env
npm run db:setup   # migrate PostgreSQL tables and seed all website content
npm run dev:all    # run React frontend + Node.js Express API together
```

Open `http://localhost:5173` for the website and `http://localhost:5173/admin` for the Admin CMS (credentials come from `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`).

```bash
npm run dev        # frontend development server only
npm run server     # Node.js Express + PostgreSQL API server only
npm run build      # type check, production build, and per-page HTML
npm run preview    # serve the production build locally
```

Copy `.env.example` to `.env` and set `VITE_SITE_URL` to your real address before building for production. It is used for canonical links, social previews and the sitemap.

## Scripts

| Command             | What it does                                      |
| ------------------- | ------------------------------------------------- |
| `npm run dev`       | Starts the development server                     |
| `npm run build`     | Type checks, builds, then prerenders every page   |
| `npm run preview`   | Serves the built site                             |
| `npm run typecheck` | Runs TypeScript without emitting files            |
| `npm run lint`      | Runs ESLint                                       |
| `npm run format`    | Formats the project with Prettier                 |
| `npm test`          | Runs the unit tests                               |
| `npm run check`     | Typecheck, lint, format check and tests in one go |

## Project structure

```text
src/
  components/   layout, sections, cards, forms, SEO and UI pieces
  data/         all demo content (text, images, links), one file per topic
  lib/          helpers: content loaders, SEO, forms, carousel presets
  pages/        one file per route
  styles/       SCSS: default tokens, common rules, shortcodes
  router.tsx    all routes
public/         static files, images, icons, headers and redirects
api/            separate Node.js Express + PostgreSQL API (config, db, middleware, controllers, routes, validators)
scripts/        build-time page generation (prerender)
```

## Editing content

All text, links and image paths live in `src/data/`. Change a file and the site updates; no component edits are needed.

Four content types have their own detail page, created automatically from their slug:

| Type     | List data          | Detail data               | URL                |
| -------- | ------------------ | ------------------------- | ------------------ |
| Services | `data/services.ts` | `data/service-details.ts` | `/services/:slug`  |
| Projects | `data/projects.ts` | `data/project-details.ts` | `/portfolio/:slug` |
| Team     | `data/team.ts`     | `data/team-profile.ts`    | `/team/:slug`      |
| Articles | `data/posts.ts`    | `data/article.ts`         | `/blog/:slug`      |

To add an entry, add it to the list file and its content to the detail file. It receives its own URL, page title, description, social preview and sitemap entry on the next build.

## Styling

Styles are written in SCSS under `src/styles/`. Colours, fonts and spacing are defined once in `styles/default/_color-variable.scss` and reused across the template. Page-specific rules sit in `styles/common/` and `styles/shortcode/`.

## Images

Images are served from `public/images/`. In a production build, larger images also get lighter WebP copies and a `srcset`, so each screen downloads a suitable size. Every image is rendered through the `Img` component, which sets width, height, lazy loading and async decoding, so the page does not jump while loading.

## Forms

The contact, booking and launch-list forms are validated in the browser and sent to the endpoint set in `VITE_FORM_ENDPOINT`. Use the included serverless function (`/api/forms`), Formspree or Web3Forms. Until an endpoint is set, the forms show a "not connected" message. Setup details are in the documentation.

## SEO

The build writes one HTML file per page with its own title, description, canonical link, Open Graph and Twitter tags and structured data, plus `sitemap.xml`, `robots.txt` and a `404.html`.

## Deployment

The `dist/` folder is a static site and works on any static host. Ready-made settings are included for Netlify (`netlify.toml`), Vercel (`vercel.json`) and hosts that read `public/_headers` and `public/_redirects`.
