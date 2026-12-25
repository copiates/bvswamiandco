# B.V. Swami & Co. — Website

Static website for **B.V. Swami & Co., Chartered Accountants**, Bengaluru.
The home page follows the approved `bvswami-home-preview.html` reference for the
welcome section, service cards and tax row. The header uses the firm's earlier two-band
layout (tax-calculator banner, blue navigation bar, practice name and address band),
with the working WhatsApp link and phone number; the footer uses a static map link
instead of an embedded map. All inner pages share the same palette, type and spacing.

Production: https://bvswamiandco.vercel.app

## Stack

- **React 18 + TypeScript + Vite**
- **React Router 6**
- **Static prerendering** — every route is rendered to HTML at build time with its own
  title, description and canonical URL, plus `404.html` and `sitemap.xml`
- **Self-hosted fonts** — Source Serif 4 and Source Sans 3 via `@fontsource-variable/*`
- **anime.js v4** (npm package) — home rule draw-in and service-card entrance only;
  the header tax banner, WhatsApp link and phone number are rendered on every page
- **Vitest** — tax calculator unit tests
- **ESLint 9** with TypeScript, React Hooks and jsx-a11y rules

## Pages

- `/` — welcome (three original paragraphs; collapsed behind "More about the firm" on
  mobile), three service cards, income tax calculator row, footer with contact details
  and a static map link.
- `/services/registration` — all 13 registration services, each linking to its
  documents list.
- `/services/filing` — all 7 filing services; ITR links to its documents list, the
  others show a Contact Us icon/label linking to WhatsApp (`wa.me/919845643599`, no
  pre-filled message).
- `/services/financial-services` — Project Reports for Bank Loans and Other Financial
  Consultation (Mortgage Loans, Overdraft Loans, Cash Credit Loans, Bank Guarantee,
  Letter of Credit, Housing Loans); every row shows Contact Us with the WhatsApp icon
  linking to the plain WhatsApp number (no pre-filled message).
- `/about` — Our Team with qualification key, qualification badges, qualification year
  and each partner's full biography shown in full. Every partner, including D Manoj,
  carries the FCA badge; no specialisation lists.
- `/tax` — Income Tax Calculator for Tax Year 2026-27 (rules in
  `src/content/taxRules.ts`).
- `/documents/:slug` — 14 document checklists with original grouping, badges,
  breadcrumbs, a pill-style "← Back to Registration/Filing Services" button, print,
  prev/next and the all-checklists sidebar. No WhatsApp links or buttons appear in
  document page content.
- 404 fallback for anything else.

`/services` overview was removed in line with the approved brief; it returns the 404 page.

## Content and assets

- `src/content/services.ts` holds the service names, paths, descriptions and
  navigation labels.
- `src/content/documents.ts` holds the 14 checklist groupings.
- `src/content/team.ts` holds partner names, qualification badges, qualification
  year and full biographies supplied by the firm.
- `src/content/taxRules.ts` holds all Tax Year 2026-27 rules and section labels.
- The home icon appears only in the header brand. The favicon and app icons use a
  simple ledger-line mark, not the home icon or the old "BV" monogram.
- The footer map is a static link to Google Maps with the address written on it; there
  is no embedded map, server code, API route, analytics or third-party runtime request.
  Fonts are self-hosted and anime.js is bundled from npm.
- WhatsApp is always the plain contact link `https://wa.me/919845643599` — no
  auto-generated `?text=` messages anywhere. The Services menu opens on hover as well
  as click and keyboard.
- The About qualification key reads: "Key: FCA:- Fellow Chartered Accountant; ISA:-
  Information Systems Audit; FAFD:- Forensic Accounting and Fraud Detection."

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
