# B.V. Swami & Co. — Website

Website for **B.V. Swami & Co., Chartered Accountants**, Bengaluru, built from the firm's
original content (see `CONTENT_AUDIT.md` for the full content audit against the pre-rebuild
local copy of the original site).

Production: https://bvswamiandco.vercel.app

## Stack

- **React 18 + TypeScript + Vite**
- **React Router 6** — Home, Our Team, Services overview, three service pages, Tax Calculator,
  14 document checklists and a 404 page that shows the service directory
- **Static prerendering** — every route is rendered to HTML at build time with its own title,
  description, canonical URL, Open Graph tags, sitemap entry and (on home) minimal JSON-LD
- **Self-hosted Source Serif 4 and Source Sans 3** via `@fontsource-variable/*`
- **anime.js v4** — hero ledger-rule draw-in (under 1.2s), directory filtering and mobile tab
  transitions; respects `prefers-reduced-motion` and leaves content readable without JS
- **Vitest** — unit tests for the tax calculator
- **ESLint 9** with TypeScript, React Hooks and jsx-a11y rules

## Content accuracy

- All service names, lists and partner biographies use the firm's original text. The only
  approved content edits are:
  - Team text supplied by the firm, with years of experience recalculated from qualification
    years (Venkataramana 23, Amaranath 23, Gireeswara Rao 21, Chandrasekhar 17, D Manoj 8).
  - 16 checklist copy-edits (Aadhaar spelling, heading casing, "cancelled cheque", UDYAM
    wording, and the ITR Section 80TTA sentence).
- `CONTENT_AUDIT.md` lists every prior claim that was not in the original and records what was
  removed or restored.
- Contact details use the current site's details: address is shown once under the firm name in
  the home hero (links to Google Maps); phone and email appear in the header, footer and
  financial services page; hours appear in the footer.

## Service directory

`src/content/services.ts` is the single source for the header Services menu, home directory,
`/services` overview, footer service links and search. It holds all 27 services with search
aliases (PF/Provident Fund, PT/PTR/Professional Tax, ITR, LLP, OPC, IEC, LEI, etc.).

- Services with a document checklist link to `/documents/<slug>`.
- Filing services without a checklist open WhatsApp with the service named in the message
  and are labelled "Ask on WhatsApp".
- Financial services link to anchors on `/services/financial-services`, which has one WhatsApp
  link and one phone link.
- Desktop shows three ledger columns; mobile shows three category tabs. No-match searches offer
  WhatsApp.

## Tax calculator (Tax Year 2026-27)

All rules live in `src/content/taxRules.ts`:

- Income-tax Act, 2025 / Income-tax Rules, 2026 labelling ("Tax Year 2026-27"), with section
  numbers shown alongside old references: Section 123 (80C), Section 126 (80D),
  Section 153 (80TTA/80TTB), Section 156 (87A).
- Rule 279 HRA limit of 50% for Mumbai, Kolkata, Delhi, Chennai, Hyderabad, Pune, Ahmedabad
  and Bengaluru; 40% elsewhere.
- Senior-citizen limits for Section 126 (₹50,000) and Section 153 (₹50,000 deposits; ₹10,000
  savings interest below 60).
- New-regime slabs, standard deduction (₹75,000 new / ₹50,000 old), rebate with marginal
  relief above ₹12,00,000, surcharge with marginal relief above ₹50,00,000 and 4% cess.

Sources checked: Income-tax Act, 2025 (as amended by Finance Act, 2026) on incometaxindia.gov.in;
[s.153 notified text](https://indiankanoon.org/doc/104532829/); Rule 279 of the Income-tax
Rules, 2026; incometax.gov.in Income and Tax Calculator.

## Local development

```bash
npm install
npm run dev        # start dev server
npm run build      # type-check, build, prerender all routes into dist/
npm run preview    # preview the production build
npm run lint       # ESLint
npm test           # Vitest unit tests
npm run typecheck  # tsc --noEmit
```

## Project structure

```
public/               home-icon favicon/app icons, manifest, robots.txt, OG image
scripts/prerender.mjs generates static HTML per route, 404.html and sitemap.xml
src/
  components/         Header, Footer, Layout, Logo (home icon), ServiceDirectory,
                      PageHero, TaxCalculator, Seo, Icons
  content/            site, home, services (single directory source), team,
                      documents (14 checklists), taxRules (single rules config)
  lib/tax.ts          income tax calculation logic driven by taxRules
  pages/              Home, About (Our Team), Services pages, Tax, Document, NotFound
  routes.ts           route metadata (titles, descriptions, canonical paths)
  styles/global.css   navy/paper/ruled-line/brass ledger design system
  test/               Vitest tests for tax calculations
CONTENT_AUDIT.md      content audit against the original site
```

## Deployment

`vercel.json` builds with `npm run build`, serves `dist/` with clean URLs and adds security
headers plus immutable asset caching. Pushing to `main` on
https://github.com/copiates/bvswamiandco auto-deploys to the existing Vercel project
(`bvswamiandco`). Production URL is `https://bvswamiandco.vercel.app`; `bvswamiandco.site` and
`www.bvswamiandco.site` are configured in Vercel as redirects to it and currently have no DNS
records. If you move to a custom domain later, update `url` in `src/content/site.ts` and
`public/robots.txt`.
