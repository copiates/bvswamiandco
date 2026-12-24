# B.V. Swami & Co. — Website

Modern rebuild of the B.V. Swami & Co., Chartered Accountants website (Bengaluru),
recovered from the original production bundle at
[bvswamiandco.vercel.app](https://bvswamiandco.vercel.app) / [bvswamiandco.site](https://bvswamiandco.site).

## Stack

- **React 18 + TypeScript + Vite** — fast, typed SPA
- **React Router 6** — routes for home, about, services, tax calculator and 14 document checklists
- **Static prerendering** — every route is rendered to HTML at build time with its own title,
  description, canonical URL, Open Graph tags and JSON-LD structured data
- **Self-hosted DM Sans** via `@fontsource-variable/dm-sans` (no Google Fonts request)
- **Vitest** — unit tests for the income tax calculator
- **Custom CSS design system** — responsive, accessible, print-friendly, no UI framework

## What was improved over the original site

- Fixed broken deep links (`/about`, `/tax`, `/services/*`, `/documents/*` previously returned 404 on refresh)
- Recreated the missing header logo and WhatsApp icon (the original PNGs returned 404) as crisp inline SVG
- Prerendered HTML + per-route SEO metadata, canonical URLs, Open Graph/Twitter cards and JSON-LD
- New favicon, PWA icons, web manifest and social share image
- Refreshed responsive design with accessible mobile navigation, skip link, focus styles and aria labels
- Updated **Income Tax Calculator for FY 2026-27 (AY 2027-28)** with correct slabs, Section 87A rebate,
  standard deduction, HRA exemption (metro/non-metro), surcharge, cess and marginal relief, plus a
  detailed old vs new regime comparison
- Clickable phone, email, WhatsApp and map links, floating WhatsApp button and pre-filled enquiry messages
- All 14 document checklists preserved as typed data with sidebar navigation, prev/next links and print support
- Light copy-editing fixes (e.g. removed an unrelated third-party mention in the ITR checklist)

## Local development

```bash
npm install
npm run dev        # start dev server
npm run build      # type-check, build, prerender all routes into dist/
npm run preview    # preview the production build
npm test           # run unit tests
```

## Project structure

```
public/               icons, manifest, robots.txt, OG image
scripts/prerender.mjs generates static HTML per route, 404.html and sitemap.xml
src/
  components/         Header, Footer, Layout, Logo, Icons, PageHero, TaxCalculator, Seo
  content/            site info, home copy, services, team, document checklists (typed)
  lib/tax.ts          income tax calculation logic
  pages/              Home, About, Tax, Services, Document, NotFound
  routes.ts           route metadata (titles, descriptions, canonical paths)
  styles/global.css   design system and page styles
  test/               Vitest tests for tax calculations
```

## Deployment

`vercel.json` configures Vercel to build with `npm run build` and serve `dist/` with clean URLs.
The project is linked to the `bvswamiandco` Vercel project. The production URL is
`https://bvswamiandco.vercel.app`; `bvswamiandco.site` / `www.bvswamiandco.site` are configured in
Vercel as redirects to it (their DNS records are not currently pointed at Vercel). If you move to a
custom domain later, update `url` in `src/content/site.ts` and in `public/robots.txt`.

```bash
vercel --prod      # deploy current working tree to production
```

> **Auto-deploy note:** the project's old Git link pointed at the deleted `copiates/cope`
> repository and has been removed. To deploy automatically on every push to `main`, open
> Vercel → `bvswamiandco` → Settings → Git and connect `copiates/bvswamiandco` (grant the Vercel
> GitHub App access to the new repository if prompted).
