# B.V. Swami & Co. — Website

Static website for **B.V. Swami & Co., Chartered Accountants**, Bengaluru.
The home page, header and footer follow the approved `bvswami-home-preview.html`
reference, rebuilt as React components; all inner pages use the same colours,
type and spacing.

Production: https://bvswamiandco.vercel.app

## Stack

- **React 18 + TypeScript + Vite**
- **React Router 6**
- **Static prerendering** — every route is rendered to HTML at build time with its own
  title, description and canonical URL, plus `404.html` and `sitemap.xml`
- **Self-hosted fonts** — Source Serif 4 and Source Sans 3 via `@fontsource-variable/*`
- **anime.js v4** (npm package) — home rule draw-in and service-card entrance only
- **Vitest** — tax calculator unit tests
- **ESLint 9** with TypeScript, React Hooks and jsx-a11y rules

## Pages

- `/` — approved preview home: header, welcome (three original paragraphs; collapsed
  behind "More about the firm" on mobile), three service cards, income tax calculator
  row, footer with contact details and map.
- `/services/registration` — all 13 registration services, each linking to its
  documents list.
- `/services/filing` — all 7 filing services; ITR links to its documents list, the
  others open WhatsApp with the service named.
- `/services/financial-services` — Project Reports for Bank Loans and Other Financial
  Consultation (Mortgage Loans, Overdraft Loans, Cash Credit Loans, Bank Guarantee,
  Letter of Credit, Housing Loans); every row opens WhatsApp with that item named.
- `/about` — Our Team with qualification key, badges, qualification year,
  specialisations and full profiles behind "Read full profile".
- `/tax` — Income Tax Calculator for Tax Year 2026-27 (rules in
  `src/content/taxRules.ts`).
- `/documents/:slug` — 14 document checklists with original grouping, badges,
  breadcrumbs, share/print, prev/next and "Send us a WhatsApp".
- 404 fallback for anything else.

`/services` overview was removed in line with the approved brief; it returns the 404 page.

## Content and assets

- `src/content/services.ts` holds the service names, paths, descriptions and
  navigation labels.
- `src/content/documents.ts` holds the 14 checklist groupings.
- `src/content/team.ts` holds partner names, qualification badges, qualification
  year, specialisations and full biographies supplied by the firm.
- `src/content/taxRules.ts` holds all Tax Year 2026-27 rules and section labels.
- The home icon appears only in the header brand. The favicon and app icons use a
  simple ledger-line mark, not the home icon or the old "BV" monogram.
- The footer map is the only third-party runtime embed (Google Maps iframe from the
  preview). There is no server code, API route or analytics.

## Commands

```bash
npm install
npm run dev        # dev server
npm run build      # type-check, build, prerender routes
npm run preview    # preview production build
npm run lint       # ESLint
npm test           # Vitest
npm run typecheck  # tsc --noEmit
```

## Deployment

`vercel.json` builds with `npm run build`, serves `dist/` with clean URLs and adds
security/cache headers. Pushing to `main` on
https://github.com/copiates/bvswamiandco auto-deploys to the existing Vercel project
(`bvswamiandco`). Production URL is `https://bvswamiandco.vercel.app`;
`bvswamiandco.site` and `www.bvswamiandco.site` are configured as redirects but have
no DNS records. If the custom domain is enabled later, update `url` in
`src/content/site.ts` and `public/robots.txt`.
