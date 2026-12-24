# Content audit — current site vs original

**Audit date:** 25 December 2026  
**Current site audited:** https://bvswamiandco.vercel.app (local commit `7d03537`)  
**Status of review:** audit only — no site content has been changed yet.

## Source of truth used for this audit

`http://www.bvswamiandco.in/` and `bvswamiandco.in` are **offline** — the domain returns NXDOMAIN on Google Public DNS (`8.8.8.8`) and Cloudflare DNS (`1.1.1.1`), and no separate export of that site was supplied.

However, the workspace contains the complete local pre-rebuild copy of the firm's site in `../bvswamiandco.vercel.app/` (the deployment that existed before yesterday's rebuild): `index.html`, `static/js/main.badd3b3d.js`, `static/css/main.ad433390.css`, `sitemap.xml`, `robots.txt`, `manifest.json`. Every route in that copy was read: home, `/about`, `/tax`, `/services/registration`, `/services/filing`, `/services/financial-services`, all 14 `/documents/*` pages and the 404/error pages. Its extracted content is saved in `../analysis/old-home.json`, `old-team.json`, `old-docs.json` and `original_content.md`.

This audit uses that local copy as **the original**. If the firm has a fuller export/screenshots of `bvswamiandco.in`, send it and this audit will be re-run against it.

### Status legend

| Status | Meaning |
| --- | --- |
| **in original** | Same factual content appears in the original local copy (formatting/punctuation may differ; noted where relevant). |
| **changed from original** | The original had a corresponding sentence/item, but the rebuild altered its wording, punctuation, order of facts, or tense. Original text is quoted. |
| **not in original** | New claim, description, promise, stat, label, meta text, structured data or message that the original does not support. |

Contact details are treated per the current-site exception (address, phone, WhatsApp, email and hours listed in the brief).

---

## 1. Site-wide chrome (header, navigation, footer, shared UI)

### Header

| Current text | Status | Original / notes |
| --- | --- | --- |
| "BV" monogram + "B.V. Swami & Co." / "Chartered Accountants" logo lock-up | **not in original** | Original used an image (`ca-logo3.png`, alt "CA Logo") that 404s on the pre-rebuild deployment. Brief confirms the BV monogram is not the firm's logo. |
| Logo accessible label: "B.V. Swami & Co., Chartered Accountants — home" | **changed from original** | Original header band: "B.V. Swami & Co, Chartered Accountants". Functional aria label. |
| Top-bar pill: "New" | **not in original** | — |
| Top-bar: "Updated for FY 2026-27 — try our free Income Tax Calculator (AY 2027-28)" | **changed from original** | Original: "Updated for Budget 2025, The Income Tax Calculator for FY 2025-26 is now live!" ("try", "free" and year/term changed; changes again under Tax Year 2026-27 rule). |
| "Home" | **in original** | Original nav link. |
| "Services" | **in original** | Original dropdown button label. |
| "About" | **in original** | Original nav link. |
| "Tax Calculator" (nav item) | **not in original** | Original had only the top banner linking to `/tax`; no nav item. |
| Dropdown: "Registration Services", "Filing Services", "Financial Services" | **in original** | Same three original dropdown links (original had a trailing space in "Filing Services "). |
| Registration dropdown description: "ESI, PF, professional tax, labour, shops & establishments, GST and business entity registrations." | **changed from original** | Re-phrased from the original registration service list/meta; "business entity registrations" is new wording. |
| Filing dropdown description: "Income tax returns, GST returns, professional tax, ESI, PF and ROC filings handled end to end." | **not in original** | List reflects original filings, but "handled end to end" is an unstated promise. |
| Financial dropdown description: "Project reports and documentation support for bank loans, credit facilities and guarantees." | **not in original** | "documentation support", "credit facilities" and "guarantees" are not in the original financial content. |
| Phone: "+91 98456 43599" | **in original** | Original: "+91 9845643599" (same digits; spacing per current contact details). |
| "WhatsApp" button / "Chat on WhatsApp" | **not in original** | New functional WhatsApp links (welcome per brief). |
| "Open navigation menu" / "Close navigation menu" | **not in original** | Functional accessibility labels. |
| "All services" | *absent* | Requested new header menu item (will be added to the shared service data menu). |

### Footer

| Current text | Status | Original / notes |
| --- | --- | --- |
| Brand lock-up (BV monogram + "B.V. Swami & Co." / "Chartered Accountants") | **not in original** | Same issue as header. |
| "A professionally managed chartered accountancy firm in Bengaluru, serving clients with audit, taxation, registration, finance and advisory expertise since 2000." | **changed from original** | Recombines original phrases ("professionally managed", "established in the year 2000", "audit", "tax consultancy") with new additions ("serving clients", "registration, finance and advisory expertise", "Bengaluru" from address). To be removed/replaced with original wording. |
| "Chat with us" | **not in original** | Functional WhatsApp button. |
| "Quick Links" | **not in original** | Functional heading. |
| "Home" | **in original** | Original nav link. |
| "About Our Team" | **changed from original** | Original nav: "About"; original About heading: "Our Team". |
| "Income Tax Calculator" | **changed from original** | Original banner called it "The Income Tax Calculator" and the page heading was "Income Tax Calculator FY 2024-25 (AY 2025-26)". |
| "Registration Services", "Filing Services", "Financial Services" | **in original** | Original service names. |
| "Contact Us" | **in original** | Original footer heading. |
| "No 3440, G-1, SR Harmony, 4th Cross, 10th Main Rd, Indiranagar, Bengaluru-560038" | **in original** | Same address (allowed contact detail). |
| "+91 98456 43599" | **in original** | Same number (contact detail; spacing differs from original). |
| "bvswamicompany@gmail.com" | **in original** | Same email. |
| "Monday – Saturday, 10:00 AM – 6:00 PM" | **in original** | Original: "Monday - Saturday , 10AM - 6PM" (allowed current hours formatting). |
| "© 2026 B.V. Swami & Co., Chartered Accountants. All rights reserved." | **changed from original** | Original: "© {year} B.V. Swami & Co, Chartered Accountants" (period added, "All rights reserved." added). |
| "Information on this website is for general awareness and does not constitute professional advice." | **not in original** | New disclaimer. |

### Shared interface elements

| Current text | Status | Original / notes |
| --- | --- | --- |
| "Skip to main content" | **not in original** | Functional accessibility link. |
| Floating WhatsApp button (aria-label "Chat with B.V. Swami & Co. on WhatsApp") | **not in original** | Functional WhatsApp link. |
| Shared CTA band heading: "Need help with a registration or filing?" | **not in original** | Appears on home, registration and filing pages. |
| Shared CTA band text: "Talk to our team about your requirement. We will tell you exactly what is needed and handle the paperwork end to end." | **not in original** | Unstated promise ("exactly", "handle the paperwork end to end"). |
| Shared CTA buttons: "Chat on WhatsApp", "+91 98456 43599", "Meet our team" | **not in original** | Functional links; "Meet our team" is a self-link on `/about` (to be removed there). |
| 404 text: "404" / "Page not found" | **changed from original** | Original: "404 - Page Not Found". |
| 404 text: "The page you are looking for doesn't exist or has been moved." | **in original** | Same sentence. |
| 404 buttons: "Go back to Home" / "Tax calculator" | **in original** / **not in original** | "Go back to Home" original; "Tax calculator" button new. |

---

## 2. Home page

### Hero

| Current text | Status | Original / notes |
| --- | --- | --- |
| Eyebrow: "Chartered Accountants · Est. 2000 · Bengaluru" | **changed from original** | Facts come from original header/body/address but the combined label is new. Avoid all-caps eyebrow per design direction. |
| H1: "B.V. Swami & Co." + "Chartered Accountants" | **changed from original** | Original header band: "B.V. Swami & Co, Chartered Accountants" (comma, no full stop in "Co"). |
| Lead: "Comprehensive audit, taxation, registration, filing and financial advisory services — delivered with clarity and personal attention." | **not in original** | New marketing sentence; "comprehensive" echoes original, "delivered with clarity and personal attention" not stated. |
| Button "Book a consultation" | **not in original** | New CTA; WhatsApp prefill is also new. |
| Button "Explore services" | **not in original** | Functional label; currently links to `/services/registration` only (brief asks it to scroll to the new directory). |
| Button "Tax calculator" | **not in original** | Functional label; calculator itself is in original. |
| Trust list: "Audit & assurance" | **not in original** | Original says "audit"; "& assurance" added. |
| Trust list: "Tax consultancy" | **in original** | Original welcome paragraph: "tax consultancy". |
| Trust list: "Project finance" | **in original** | Appears in partner bios ("Project Finance / Reporting"). |
| Trust list: "Corporate advisory" | **not in original** | Original says "management consultancy", not "corporate advisory". |

### Hero panel (to be deleted per brief)

| Current text | Status | Original / notes |
| --- | --- | --- |
| "B.V. Swami & Co., Chartered Accountants" / "Indiranagar, Bengaluru" | **changed from original** | Firm name (punctuation modernised) + locality from address. |
| Address, phone, email, hours repeated | **in original** | Same contact details as original footer (allowed); brief asks to keep these in header/footer only and show address once near the top under the firm name. |
| Stat "2000" / "Established" | **in original** | Original: "established in the year 2000". |
| Stat "6 Partners" / "Fellow Chartered Accountants" | **not in original** | Original lists six people under "Our Team"; it does not state "6 Partners" (one bio describes articleship at the firm). |
| Stat "Indiranagar, Bengaluru" / "Based in" | **in original** | From original address. |
| Stat "Across India" / "Serving clients" | **not in original** | No original claim of serving clients across India. |

### Welcome section

| Current text | Status | Original / notes |
| --- | --- | --- |
| Eyebrow: "Who we are" | **not in original** | — |
| H2: "Welcome to our website" | **changed from original** | Original: "WELCOME TO OUR WEBSITE" (case changed). |
| Paragraph 1: "B.V. SWAMI & CO. was established in the year 2000. It is a leading chartered accountancy firm rendering comprehensive professional services which include audit, management consultancy, tax consultancy, accounting services, manpower management, secretarial services etc." | **in original** | Exact original wording. |
| Paragraph 2: "We are a professionally managed firm. The team consists of distinguished chartered accountants, corporate financial advisors and tax consultants. The firm represents a combination of specialized skills, which are geared to offer sound financial advice and personalized proactive services." | **changed from original** | Original has "geared to offers" (changed to "offer"). Restore original. |
| Paragraph 3: "Those associated with the firm have regular interaction with industry and other professionals which enables the firm to keep pace with contemporary developments and to meet the needs of its clients." | **in original** | Exact original wording. |

### Three pillar blocks (to be audited/removed unless supported)

| Current text | Status | Original / notes |
| --- | --- | --- |
| "Experienced leadership" | **not in original** | New heading. |
| "Fellow Chartered Accountants with decades of experience in audit, taxation, project finance and corporate advisory." | **not in original** | Combines bio facts into a new claim; "decades of experience", "corporate advisory" not stated. |
| "Compliance handled end to end" | **not in original** | New heading/claim. |
| "From registrations and returns to ROC filings, we cover 13 registration services and 7 filing services." | **not in original** | Counts derived from original lists; framing/claim new. |
| "Personal attention" | **not in original** | New heading. |
| "A professionally managed firm that combines specialised skills with proactive, personalised service for every client." | **changed from original** | Draws on original "professionally managed", "combination of specialized skills", "personalized proactive services"; adds "for every client" and changes spelling. |

### Services section (to be replaced by the service directory)

| Current text | Status | Original / notes |
| --- | --- | --- |
| Eyebrow: "What we do" | **not in original** | — |
| H2: "Services built around your business" | **not in original** | — |
| Intro: "Whether you are starting a company, filing your returns or arranging bank finance, our team handles the details so you can focus on your work." | **not in original** | — |
| Tile: "Registration Services" + "ESI, PF, professional tax, labour, shops & establishments, GST and business entity registrations." + "View services" | **changed from original** | Title original; description rephrased (see header dropdown note). |
| Tile: "Filing Services" + "Income tax returns, GST returns, professional tax, ESI, PF and ROC filings handled end to end." + "View services" | **changed from original** | Title original; "handled end to end" is not original. |
| Tile: "Financial Services" + "Project reports and documentation support for bank loans, credit facilities and guarantees." + "View services" | **not in original** | Description adds "documentation support", "credit facilities", "guarantees". |
| Tile: "Income Tax Calculator" + "Compare the old and new tax regimes for FY 2026-27 with our free estimator, updated for the latest slabs and rebate." + "Calculate now" | **not in original** | Calculator exists in original; "free estimator", regime-comparison description, updated-year claim and "Calculate now" are new. |
| WhatsApp prefill on home CTA: "Hello B.V. Swami & Co., I would like to book a consultation." | **not in original** | New prefill; "book a consultation" claim. |

---

## 3. About page

### Page hero

| Current text | Status | Original / notes |
| --- | --- | --- |
| Eyebrow: "About us" | **not in original** | — |
| H1: "A team of experienced chartered accountants" | **not in original** | New heading. |
| Description: "Founded in 2000, B.V. Swami & Co. brings together distinguished chartered accountants, corporate financial advisors and tax consultants in Bengaluru." | **changed from original** | Rephrases original ("established in the year 2000", "The team consists of distinguished chartered accountants, corporate financial advisors and tax consultants") + address locality; "Founded in", "brings together" new. |
| Fact: "Established 2000" | **in original** | Original: "established in the year 2000". |
| Fact: "6 partners & team members" | **not in original** | Original says "Our Team" with six entries; does not label all six partners. |
| Fact: "Based in Indiranagar, Bengaluru" | **in original** | From original address. |

### Firm intro

| Current text | Status | Original / notes |
| --- | --- | --- |
| Eyebrow: "Our firm" | **not in original** | — |
| H2: "Professional advice, practical solutions" | **not in original** | New tagline. |
| Paragraph 1: "B.V. Swami & Co. is a professionally managed chartered accountancy firm rendering comprehensive professional services including audit, management consultancy, tax consultancy, accounting services, manpower management and secretarial services." | **changed from original** | Recombines original paragraphs 1–2; drops "etc.", changes "which include" to "including", drops all-caps/characters. |
| Paragraph 2: "Our partners combine specialised skills with regular interaction with industry and other professionals, enabling the firm to keep pace with contemporary developments and meet the needs of its clients." | **changed from original** | Recombines original "The firm represents a combination of specialized skills…" and "Those associated with the firm have regular interaction…"; changes "Those associated with the firm" to "Our partners". |

### Four strength bullets (to be deleted per brief)

| Current text | Status | Original / notes |
| --- | --- | --- |
| "Statutory, internal, concurrent and tax audits" | **not in original** | Audit types appear inside partner bios, not as a firm-wide claim. |
| "Management consultancy and project finance" | **changed from original** | Both phrases exist in original (welcome paragraph / bios) but not as this service bullet. |
| "Tax planning, return filing and representation" | **not in original** | "Tax consultancy" and ITR filing are original; "tax planning" and "representation" are not. |
| "Registrations, filings and secretarial support" | **not in original** | "Secretarial services" and service lists are original; this combined phrasing is new. |

### Team section

| Current text | Status | Original / notes |
| --- | --- | --- |
| Eyebrow: "Our people" | **not in original** | — |
| H2: "Our Team" | **in original** | Original heading. |
| Intro: "Meet the partners who lead our practice across audit, taxation, project finance and advisory." | **not in original** | "partners who lead", "advisory" not stated; audit/tax/project finance appear in bios. |

#### Partner names and credentials

| Current text | Status | Original / notes |
| --- | --- | --- |
| "CA. Venugopal Swami B." + "FCA" | **changed from original** | Original: "CA. VENUGOPAL SWAMI. B FCA" (formatting changed). |
| "CA. Venkataramana S." + "FCA" | **changed from original** | Original: "CA. VENKATARAMANA. S FCA" (formatting changed). |
| "CA. Amaranath A." + "FCA, ISA, FAFD" | **changed from original** | Original: "CA. AMARANATH. A FCA, ISA, FAFD" (formatting changed). |
| "CA. Gireeswara Rao P." + "FCA" | **changed from original** | Original: "CA. GIREESWARA RAO. P FCA" (formatting changed). |
| "CA. Chandrasekhar V." + "FCA" | **changed from original** | Original: "CA. CHANDRASEKHAR. V FCA" (formatting changed); bio contradiction noted in §9. |
| "CA. D. Manoj" + "FCA" | **changed from original** | Original heading: "CA. D MANOJ" (no credential in heading); "FCA" badge added from bio text "Fellow Member of the ICAI". |

#### Partner biographies — every sentence

**CA. Venugopal Swami B.**

| Current sentence | Status | Original / notes |
| --- | --- | --- |
| "A Commerce Graduate from Sri Venkateswara University, Tirupati, and a Fellow Member of the Institute of Chartered Accountants of India." | **changed from original** | Original: "…Thirupati, and…" (spelling and comma). |
| "Qualified in May 1999." | **changed from original** | Original: "Qualified in the Month of May 1999," (split into new sentence, "Month of" removed). |
| "During his articleship training he conducted various Statutory Audits, Internal Audits and Concurrent Audits of public sector, government companies and nationalized banks." | **changed from original** | Original: "During his article ship training he has conducted various Statutory Audits, Internal Audits and Concurrent Audits of Public sector, Government Companies & Nationalized Banks." |
| "He has pursued a post-qualification course on "Information Systems Audit" conducted by the ICAI." | **changed from original** | Original: "Currently, he is undergoing a post-qualification course on "Information Systems Audit" conducted by the ICAI." — tense/fact changed (**revert to original**; staleness flagged in §9). |
| "He specializes in Management Consultancy, Project Finance / Reporting, and audits of large corporate entities, banks and financial institutions." | **changed from original** | Original: "…Project Finance / Reporting, Audits of Large Corporate entities Banks and Financial Institutions." |

**CA. Venkataramana S.**

| Current sentence | Status | Original / notes |
| --- | --- | --- |
| "A Commerce Graduate from Sri Venkateswara University, Tirupati, and a Fellow Member of the Institute of Chartered Accountants of India." | **changed from original** | Original "Thirupati" (no comma). |
| "Qualified in January 2003, has professional experience of 22 years and has served reputed companies." | **changed from original** | Original: "Qualified in the Month of January 2003, Has Professional Experience of 22 Years & has served reputed companies." |
| "During his articleship training he conducted various Statutory Audits, Internal Audits and Concurrent Audits of public sector, government companies and nationalized banks." | **changed from original** | Original: "During his article ship training he has conducted… Public sector, Government Companies & Nationalized Banks." |
| "He specializes in Management Consultancy, Project Finance, and audits of large corporate entities, banks and financial institutions." | **changed from original** | Original: "…Project Finance, Audits of Large Corporate entities Banks and Financial Institutions." |

**CA. Amaranath A.**

| Current sentence | Status | Original / notes |
| --- | --- | --- |
| "A Commerce Graduate from Sri Venkateswara University, Tirupati, and a Fellow Member of the Institute of Chartered Accountants of India." | **changed from original** | Original "Thirupati". |
| "Qualified in May 2003, he underwent his articleship training under M/s. Murali Jawahar & Co. Chartered Accountants, Chennai." | **changed from original** | Original: "Qualified in the Month of May 2003, he underwent his article ship training under M/s. Murali Jawahar & Co. Chartered Accountants, Chennai." |
| "Has professional experience of 21 years and has served reputed companies like Standard Chartered Bank and American Express Bank." | **changed from original** | Original: "Has Professional Experience of 21 Years & has served reputed companies like Standard Chartered Bank, American Express Bank." |
| "During his articleship training he conducted various Statutory Audits, Internal Audits and Concurrent Audits of public sector, government companies and nationalized banks." | **changed from original** | Original: "During his article ship training he has conducted…" |
| "He holds qualifications in Information Systems Audit and Forensic Accounting & Fraud Detection, awarded by the ICAI." | **changed from original** | Original ends "…awarded by the ICAI.." (double full stop removed). |
| "He specializes in Management Consultancy, Project Finance / Reporting (including facilitation of loans from financial institutions and major MNC banks), audits of State Bank of Travancore branches, and of large corporate entities, banks and financial institutions." | **changed from original** | Original: "…Financial Institutions and Major MNC Banks), Audits State Bank of Travancore branches and of Large Corporate entities Banks and Financial Institutions." ("of" added; casing/punctuation). |

**CA. Gireeswara Rao P.**

| Current sentence | Status | Original / notes |
| --- | --- | --- |
| "A Commerce Graduate from Sri Venkateswara University, Tirupati, 8th rank holder and a Fellow Member of the Institute of Chartered Accountants of India, qualified in November 2005." | **changed from original** | Original "Thirupati". |
| "Has professional experience of 19 years and has served reputed companies." | **changed from original** | Original: "Has Professional Experience of 19 Years & has served reputed companies." |
| "During his articleship training and practice he has conducted various Statutory Audits, Internal Audits and Concurrent Audits of public sector, government companies and nationalized banks." | **changed from original** | Original: "During his article ship training and practice… Public sector, Government Companies & Nationalized Banks." |

**CA. Chandrasekhar V.**

| Current sentence | Status | Original / notes |
| --- | --- | --- |
| "A Commerce Graduate from Osmania University, Hyderabad and an Associate Member of the Institute of Chartered Accountants of India, qualified CA in May 2009." | **changed from original** | Original: "…Qualified CA in May, 2009." (comma removed). |
| "He has articleship and professional experience of 15 years and has done various Statutory Audits, Internal Audits and Tax Audits of manufacturing companies, service-oriented organisations, and Revenue and Concurrent Audits of nationalized banks." | **changed from original** | Original: "He has article ship and Professional Experience of 15 Years & has done various Statutory Audits, Internal Audits and Tax Audit of Manufacturing Companies, Service oriented organisation, Revenue and Concurrent Audits of Nationalized Banks." (wording/plurals changed). |
| "He specializes in project report preparation, Internal Audit, Tax Audit, and Bank audits." | **changed from original** | Original: "He specializes in Project reports preparation, Internal Audit, Tax Audit, and Bank audits." |

**CA. D. Manoj**

| Current sentence | Status | Original / notes |
| --- | --- | --- |
| "A Commerce Graduate from IGNOU, qualified ICWAI in 2018 and a Fellow Member of the Institute of Chartered Accountants of India." | **changed from original** | Original: "…Qualified ICWAI in 2018…" (capitalisation changed). |
| "Qualified in 2018, he underwent his articleship training under M/s. B V Swami & Co. Chartered Accountants, Bangalore." | **changed from original** | Original: "…article ship training…". |
| "Has professional experience of 7 years and has served reputed audit firm N J Suresh & Associates." | **changed from original** | Original: "Has Professional Experience of 7 Years & has served reputed Audit Firm N J Suresh & Associates." |
| "During his articleship training he conducted various Statutory Audits, Internal Audits and Concurrent Audits of public sector, government companies and nationalized banks." | **changed from original** | Original: "During his article ship training he has conducted… Public sector, Government Companies & Nationalized Banks." |
| "He has pursued a post-qualification course on "Information Systems Audit" conducted by the ICAI." | **changed from original** | Original: "Currently, he is undergoing a post-qualification course…" — tense/fact changed (**revert**; staleness flagged in §9). |
| "He specializes in Management Consultancy, Project Finance / Reporting (including facilitation of loans from financial institutions and major MNC banks), and audits of large corporate entities." | **changed from original** | Original: "…Financial Institutions and Major MNC Banks), Audits of Large Corporate entities." |

### About CTA

| Current text | Status | Original / notes |
| --- | --- | --- |
| "Looking for a chartered accountant in Bengaluru?" | **not in original** | New heading. |
| "Speak directly with our team about audits, taxation, registrations or project finance." | **not in original** | New sentence. |
| "Meet our team" button (links to `/about` itself) | **not in original** | Self-link; remove on this page per brief. |
| WhatsApp prefill: "Hello B.V. Swami & Co., I would like to speak with your team." | **not in original** | New prefill. |

---

## 4. Services pages

### 4.1 Registration Services (`/services/registration`)

| Current text | Status | Original / notes |
| --- | --- | --- |
| Eyebrow: "Services" | **not in original** | Presentation addition (breadcrumb label). |
| H1: "Registration Services" | **in original** | Original h3 and meta title. |
| Description: "Professional registration services for ESI, PF, PTR, Labour, Shops & Establishments, GST, and business entities in India." | **in original** | Exact original meta description (note: original body intro was different). |
| Intro: "We provide comprehensive registration services for businesses and establishments across India. Select a service to view the documents required." | **changed from original** | Original: "We provide comprehensive registration services for:" |
| List item 1: "ESI – Employee State Insurance" | **changed from original** | Original: "ESI - Employee State Insurance" (hyphen → en dash). |
| List item 2: "PF – Provident Fund" | **changed from original** | Original: "PF - Provident Fund". |
| List item 3: "PTR – Professional Tax Registration" | **changed from original** | Original: "PTR - Professional Tax Registration". |
| List item 4: "Labour Registration" | **in original** | Exact. |
| List item 5: "Shops and Establishments Registration" | **in original** | Exact. |
| List item 6: "GST – Goods and Services Tax Registration" | **changed from original** | Original: "GST - Goods and Services Tax Registration". |
| List item 7: "Proprietorship Firm Registration" | **in original** | Exact. |
| List item 8: "Partnership Firm Registration" | **in original** | Exact. |
| List item 9: "LLP – Limited Liability Partnership Registration" | **changed from original** | Original: "LLP - Limited Liability Partnership Registration". |
| List item 10: "One Person Company Registration" | **in original** | Exact. |
| List item 11: "Private Limited Company Registration" | **in original** | Exact. |
| List item 12: "IE Code – Import Export Code Registration" | **changed from original** | Original: "IE Code - Import Export Code Registration". |
| List item 13: "LEI – Legal Entity Identifier Registration" | **changed from original** | Original: "LEI - Legal Entity Identifier Registration". |
| Button: "Documents required" (×13) | **changed from original** | Original button label: "Documents Required" (case). Functional. |
| Note: "Not sure which registration applies to your business? Message us on WhatsApp or call +91 98456 43599 and we will guide you." | **not in original** | New note/promise. |
| WhatsApp prefill: "Hello B.V. Swami & Co., I need help choosing a business registration." | **not in original** | New prefill. |
| CTA band: "Need help with a registration or filing?" / "Talk to our team… end to end." | **not in original** | Shared new CTA (see §1). |
| WhatsApp prefill: "Hello B.V. Swami & Co., I need help with a registration." | **not in original** | New prefill. |
| Via header note: "we cover 13 registration services and 7 filing services" (home pillar) | **not in original** | Counts derived. |

### 4.2 Filing Services (`/services/filing`)

| Current text | Status | Original / notes |
| --- | --- | --- |
| Eyebrow: "Services" | **not in original** | Presentation addition. |
| H1: "Filing Services" | **in original** | Original h3/meta title. |
| Description: "Professional filing services for Income Tax Returns, GST Returns, Professional Tax, ESI, PF and ROC filings in India." | **in original** | Exact original meta description. |
| Intro: "We provide comprehensive filing services for individuals and businesses. Select a service to view the documents required or get in touch with our team." | **changed from original** | Original: "We provide comprehensive filing services for:" |
| List item 1: "ITR – Income Tax Return Filing" | **changed from original** | Original: "ITR - Income Tax Return Filing". |
| List item 2: "GST – Goods and Services Tax Return Filing" | **changed from original** | Original: "GST - Goods and Services Tax Return Filing". |
| List item 3: "PT – Professional Tax Return Filing" | **changed from original** | Original: "PT - Professional Tax Return Filing". |
| List item 4: "ESI – Employee State Insurance Return Filing" | **changed from original** | Original: "ESI - Employee State Insurance Return Filing". |
| List item 5: "PF – Provident Fund Return Filing" | **changed from original** | Original: "PF - Provident Fund Return Filing". |
| List item 6: "ROC – Registrar of Companies Filing" | **changed from original** | Original: "ROC - Registrar of Companies Filing". |
| List item 7: "Any other filing services related to the above mentioned services" | **in original** | Exact. |
| Buttons: "Documents required" / "Contact us" | **changed from original** | Original labels: "Documents Required" / "Contact Us" (case). Functional. |
| WhatsApp prefills for GST / PT / ESI / PF / ROC / other filing (6 messages) | **not in original** | Original used `https://api.whatsapp.com/send?phone=919845643599` with no prefill. Messages listed in §8. |
| Note: "Have a deadline coming up? Send us a message with your requirement and we will get back to you during office hours (Monday – Saturday, 10:00 AM – 6:00 PM)." | **not in original** | New note/response-time framing. |
| WhatsApp prefill: "Hello B.V. Swami & Co., I have a filing deadline approaching." | **not in original** | New prefill. |
| CTA band (shared) + prefill "Hello B.V. Swami & Co., I need help with a filing." | **not in original** | New. |

### 4.3 Financial Services (`/services/financial-services`)

| Current text | Status | Original / notes |
| --- | --- | --- |
| Eyebrow: "Services" | **not in original** | Presentation addition. |
| H1: "Financial Services" | **in original** | Original h2 and meta title. |
| Description: "Professional financial services including project reports for bank loans, mortgage loans, overdraft loans, cash credit loans, and other financial consultation." | **in original** | Exact original meta description. |
| Intro: "From project reports for bank loans to documentation for credit facilities, we help you present a clear, bank-ready financial case." | **not in original** | Invented intro; remove per brief. |
| "Project Reports for Bank Loans" | **in original** | Exact original list item. |
| "Well-structured project reports and financial projections that help banks and financial institutions evaluate your proposal with confidence." | **not in original** | Invented description; remove. |
| Bullet: "Detailed project report and financial projections" | **not in original** | Invented; remove. |
| Bullet: "Bank-ready documentation and follow-up support" | **not in original** | Invented; remove. |
| Button "Discuss your requirement" + WhatsApp prefill "Hello B.V. Swami & Co., I need help with a project report for a bank loan." | **not in original** | New; brief says one WhatsApp link and one phone link suffice. |
| "Other Financial Consultation for:" | **in original** | Exact original heading. |
| Subtext: "Facilities and documentation support" | **not in original** | Invented; remove. |
| Sub-items: "Mortgage Loans", "Overdraft Loans", "Cash Credit Loans", "Bank Guarantee", "Letter of Credit", "Housing Loans" | **in original** | All six exact original list items. |
| Button "About our team" | **not in original** | Extra link; remove (brief: one WhatsApp and one phone link). |
| CTA band: "Need help arranging bank finance?" / "Talk to us about project reports, working capital facilities and loan documentation." | **not in original** | New; "working capital facilities", "loan documentation" not in original. |
| WhatsApp prefill: "Hello B.V. Swami & Co., I need help with financial services." | **not in original** | New prefill. |

---

## 5. Document pages (`/documents/*`)

### 5.1 Shared chrome

| Current text | Status | Original / notes |
| --- | --- | --- |
| Eyebrow: "Registration checklist" / "Filing checklist" | **not in original** | New label. |
| Description: "Review the list below and keep these documents ready. Send us a message on WhatsApp if you would like us to verify them before you apply." | **not in original** | New instruction/promise ("verify them"). |
| Fact: "{n} checklist items" | **not in original** | Derived UI count (functional). |
| Fact: "Free document verification on WhatsApp" | **not in original** | New claim/promise ("Free … verification"). Remove. |
| Button: "Print checklist" | **not in original** | Functional new control (brief wants clean print layout). |
| "← Back to Registration Services" / "← Back to Filing Services" | **not in original** | Functional breadcrumb; brief wants breadcrumb to category. |
| Sidebar heading: "Need help?" | **not in original** | New. |
| Sidebar paragraph: "Send us your documents on WhatsApp or email and our team will review them and guide you through the {service} process." | **not in original** | New promise ("will review them and guide you"). Replace with neutral contact copy. |
| Buttons: "Chat on WhatsApp" / "+91 98456 43599" / "Email us" | **not in original** | Functional links (WhatsApp/phone welcome). |
| Email subject: "{shortTitle} – enquiry" | **not in original** | New functional prefill. |
| "All document checklists" | **not in original** | Functional sidebar heading. |
| Group labels "Registration" / "Filing" and 14 shorter doc labels (e.g. "ESI Registration", "Income Tax Return (ITR) Filing") | **not in original** | New navigation labels; full titles come from original. |
| Sidebar promo: "Income Tax Calculator" / "Compare old vs new regime for FY 2026-27" | **not in original** | New promo; year/term changes to Tax Year 2026-27. |
| Pager labels: "← Previous" / "Next →" / aria-label "Document checklists" | **not in original** | Functional new controls (brief wants previous/next service). |
| WhatsApp prefill: "Hello B.V. Swami & Co., I need help with {doc.shortTitle}." | **not in original** | New prefill. |

### 5.2 Document labels and titles

| Slug | Current sidebar/short label | Current page H1 (original h2) | Status of H1 | Status of short label |
| --- | --- | --- | --- | --- |
| `esi` | ESI Registration | Documents Required for ESIC Registration | **in original** | **not in original** |
| `pf` | PF Registration | Documents Required for PF Registration | **in original** | **not in original** |
| `ptr` | Professional Tax (PTR) Registration | Documents Required for Professional Tax Registration | **in original** | **not in original** |
| `labour` | Labour Registration | Documents Required for Labour Registration | **in original** | **not in original** |
| `shops` | Shops & Establishments Registration | Documents Required for Shops & Establishments Registration | **in original** | **not in original** |
| `gst` | GST Registration | Documents Required for GST Registration | **in original** | **not in original** |
| `proprietorship` | Proprietorship Registration | Documents Required for Proprietorship Registration | **in original** | **not in original** |
| `partnership` | Partnership Registration | Documents Required for Partnership Registration | **in original** | **not in original** |
| `llp` | LLP Registration | Documents Required for LLP Registration | **in original** | **not in original** |
| `opc` | One Person Company (OPC) Registration | Documents Required for One Person Company Registration | **in original** | **not in original** |
| `private-limited` | Private Limited Company Registration | Documents Required for Private Limited Company Registration | **in original** | **not in original** |
| `ie-code` | Import Export Code (IEC) Registration | Documents Required for Import Export Code Registration | **in original** | **not in original** |
| `lei` | Legal Entity Identifier (LEI) Registration | Documents Required for Legal Entity Identifier Registration | **in original** | **not in original** |
| `income-filing` | Income Tax Return (ITR) Filing | Documents required for Income Tax Filing | **in original** | **not in original** |

### 5.3 Document body copy — changes from original

All document headings, paragraphs and list items come from the original checklists and are **in original** except the 16 items below. The only content change approved by you is the `income-filing` Cleartax line; all other items are unapproved copy-edits and will be reverted unless you say otherwise.

| # | Doc | Current text | Status | Original text |
| --- | --- | --- | --- | --- |
| 1 | labour | "Aadhaar Card of Applicant" | **changed from original** | "Aadhar Card of Applicant" |
| 2 | gst | "Aadhaar card of the owner" | **changed from original** | "Aadhar card of the owner" |
| 3 | gst | "Partnership Firm / LLP" (subheading) | **changed from original** | "Partnership firm/ LLP" |
| 4 | gst | "Address proof of partners (Passport, driving license, Voters identity card, Aadhaar card etc.)" | **changed from original** | "…Aadhar card etc.)" |
| 5 | gst | "Aadhaar card of authorised signatory" | **changed from original** | "Aadhar card of authorised signatory" |
| 6 | gst | "PAN card and Aadhaar card of Karta" | **changed from original** | "PAN card and Aadhar card of Karta" |
| 7 | gst | "Company (Public / Private / Indian / Foreign)" (subheading) | **changed from original** | "Company (Public/ Private/ Indian/ foreign)" |
| 8 | gst | "PAN card and Aadhaar card of authorized signatory. The authorised signatory must be an Indian even in case of foreign companies/branch registration" | **changed from original** | "…Aadhar card…" (rest identical) |
| 9 | gst | "Normal Taxpayer Registration (including composition dealer, government departments and ISD registrations)" (subheading) | **changed from original** | "Normal taxpayer Registration (…)" |
| 10 | gst | "GST Practitioner" (subheading) | **changed from original** | "GST practitioner" |
| 11 | gst | "TDS Registration" (subheading) | **changed from original** | "TDS registration" |
| 12 | proprietorship | "Registration under GST, if the business turnover exceeds Rs. 20 lakhs." | **changed from original** | "…Rs.20 lakhs." |
| 13 | opc | "…along with his PAN card and Aadhaar Card." (one long item) | **changed from original** | "…Aadhar Card." |
| 14 | ie-code | "Individual's or company's or firm's cancelled cheque copies of current bank accounts." | **changed from original** | "…cancel cheque copies…" |
| 15 | lei | "UDYAM Certificate (all pages) (any one)" | **changed from original** | "UDYAM *(All Pages) (Any One)" |
| 16 | income-filing | "Savings account interest is eligible for deduction under Section 80TTA (up to ₹10,000)." | **changed from original** (approved) | "Cleartax offers tax benefits under Section 80TTA for savings account interest." |

Presentation notes (not wording changes): the first `h4` lead-in on `shops`, `gst`, `llp`, `private-limited`, `lei` and `income-filing` is rendered as a paragraph and the group `h4` headings are rendered as `h3`; all text is unchanged.

A complete item-by-item inventory of every document heading, paragraph and list item is in **Appendix A**.

---

## 6. Tax page and calculator

### Page frame

| Current text | Status | Original / notes |
| --- | --- | --- |
| Eyebrow: "Free tool" | **not in original** | "Free" is a new promotional claim (original calculator existed without it). |
| H1: "Income Tax Calculator FY 2026-27" | **changed from original** | Original: "Income Tax Calculator FY 2024-25 (AY 2025-26)". Brief requires "Tax Year 2026-27". |
| Intro: "Compare your tax liability under the old and new regimes for FY 2026-27 (AY 2027-28). Enter your salary and deductions to see which regime saves you more." | **not in original** | New descriptive copy; term/year changes to Tax Year 2026-27. |
| Slabs heading: "New regime slabs — FY 2026-27" | **not in original** | New reference table (values need Tax Year 2026-27 verification). |
| Slab table rows: "Up to ₹4,00,000 – Nil", "₹4,00,001 – ₹8,00,000 – 5%", "₹8,00,001 – ₹12,00,000 – 10%", "₹12,00,001 – ₹16,00,000 – 15%", "₹16,00,001 – ₹20,00,000 – 20%", "₹20,00,001 – ₹24,00,000 – 25%", "Above ₹24,00,000 – 30%" | **not in original** | Not on original site; must be verified against Tax Year 2026-27 law (slabs appear unchanged). |
| "Salaried individuals get a standard deduction of ₹75,000 under the new regime. Resident individuals with taxable income up to ₹12,00,000 can claim a rebate of up to ₹60,000 under Section 87A." | **not in original** | New explanatory text; section renumbering (156 [87A]) and term update required. |
| "Key points to remember" + five bullets (default new regime; old regime HRA/80C/80D/80TTA + ₹50,000 standard deduction; 4% cess; surcharge above ₹50 lakh and new-regime 25% cap; indicative estimate excludes capital gains) | **not in original** | All new explanatory content; needs section-number updates (123/126/153/156), senior limits and Tax Year 2026-27 wording. |
| "Want help choosing the right regime or filing your return?" + "Filing services" + phone | **not in original** | New CTA/links. |
| CTA: "Have questions about your tax computation?" / "Our team can review your income, deductions and exemptions and help you file accurately and on time." | **not in original** | New CTA; "on time" promise not in original. |
| WhatsApp prefill: "Hello B.V. Swami & Co., I have a question about my income tax calculation and filing." | **not in original** | New prefill. |

### Calculator form and results

| Current text | Status | Original / notes |
| --- | --- | --- |
| "Your details" / "All amounts in Indian rupees (₹)." | **not in original** | New form heading/helper. Original had "Income Details". |
| "Personal details" / "Age group" | **changed from original** | Original: "Age Group:" with no group legend. |
| Options: "Below 60 years" / "60 to 80 years (Senior citizen)" / "Above 80 years (Super senior)" | **changed from original** | Original: "Below 60 years" / "60 to 80 years" / "Above 80 years" (labels extended). |
| "Rent location" + "Metro" / "Non-metro" + note "Metro: Delhi, Mumbai, Kolkata or Chennai (for HRA exemption)." | **not in original** | New input; note is legally wrong for Tax Year 2026-27 (Bengaluru, Hyderabad, Pune, Ahmedabad now 50% cities under Rule 279, Income-tax Rules, 2026). |
| "Salary & income" | **not in original** | New group legend. |
| "Basic salary" / "HRA received" / "Special allowance" / "LTA" / "Other income" (hint "Interest, etc.") | **changed from original** | Original: "Basic Salary (Monthly):", "HRA Received (Monthly):", "Special Allowance (Monthly):", "LTA (Annually):", "Other Income (Annually):" (no "Interest, etc." description). |
| "Rent paid" (hint "Old regime only") | **changed from original** | Original: "Rent Paid (Monthly):" (hint new). |
| "Deductions & exemptions (old regime only)" | **changed from original** | Original: "Deductions (Old Regime)". |
| "Section 80C" (hint "Max ₹1,50,000") | **changed from original** | Original: "Section 80C (Max 1.5L):"; Tax Year 2026-27 label should be "Section 123 (80C)". |
| "Section 80D" (hint "Max ₹25,000") | **changed from original** | Original: "Section 80D (Max 25K):"; limit must change to ₹50,000 for senior citizens (Section 126 (80D)). |
| "Section 80TTA" (hint "Max ₹10,000") | **changed from original** | Original: "Section 80TTA (Max 10K):"; senior citizens get ₹50,000 deposit-interest deduction (Section 153 (80TTA/80TTB)). |
| "Other deductions" | **changed from original** | Original: "Other Deductions:". |
| Note: "HRA exemption and Chapter VI-A deductions are not available under the new tax regime." | **not in original** | New explanatory note (legally correct; needs new-Act wording check). |
| "Reset values" / "Results update automatically as you type." | **not in original** | New controls (original had "Calculate Tax" button). |
| "Your estimate" / "FY 2026-27 (AY 2027-28)" / "Live" | **not in original** | New result framing; term must be "Tax Year 2026-27". |
| "Enter your salary or income to see your tax estimate." | **not in original** | New empty-state message. |
| "Both regimes result in the same tax of ₹{n}." | **not in original** | New dynamic message. |
| "The {old/new} regime saves you ₹{n} in tax this year." | **not in original** | New dynamic message. |
| "Old regime" / "New regime" / "Recommended" | **in original** / **in original** / **not in original** | Original had "Old Regime" / "New Regime" headings; "Recommended" tag new. |
| "Estimated tax payable" | **changed from original** | Original: "Tax Payable:". |
| "Taxable income" | **in original** | Original: "Taxable Income:". |
| "Effective rate" | **not in original** | New stat. |
| "Detailed comparison" + table rows: "Particulars", "Gross income", "Standard deduction", "HRA exemption", "Chapter VI-A deductions", "Tax before rebate", "Rebate u/s 87A", "Surcharge", "Health & education cess (4%)", "Total tax payable" | **not in original** | New breakdown table; "Rebate u/s 87A" must become section 156 (87A). |
| Disclaimer: "Indicative estimate for resident individuals only. It does not include special-rate income such as capital gains, employer NPS contributions, professional tax or other cess. Please consult us before filing." | **not in original** | New disclaimer. |

---

## 7. Metadata, Open Graph, structured data, manifest and sitemap

### 7.1 Route titles and descriptions

| Route | Current title | Status vs original | Current meta description | Status vs original |
| --- | --- | --- | --- | --- |
| `/` | "B.V. Swami & Co., Chartered Accountants \| Bengaluru" | **changed from original** — original: "BV Swami & Co - Professional Services" | "B.V. Swami & Co. is a leading chartered accountancy firm in Bengaluru, established in 2000, offering audit, taxation, registration, filing, project finance and business advisory services." | **changed from original** — original: "BV Swami & Co provides professional accounting, tax, and business registration services in India." (adds "leading", "Bengaluru", "established in 2000", "audit", "filing", "project finance", "business advisory"). |
| `/about` | "About Our Team \| B.V. Swami & Co." | **not in original** — original inherited root title "BV Swami & Co - Professional Services" | "Meet the partners of B.V. Swami & Co., Chartered Accountants — experienced chartered accountants, auditors and financial advisors in Bengaluru." | **not in original** — original inherited root description; adds "partners", "auditors", "financial advisors". |
| `/tax` | "Income Tax Calculator FY 2026-27 (AY 2027-28) \| B.V. Swami & Co." | **not in original** — original inherited root title | "Free income tax calculator for FY 2026-27 (AY 2027-28). Compare old and new tax regimes with deductions, rebate, surcharge and cess estimates." | **not in original** — original inherited root description; "Free" claim; term/year wrong. |
| `/services/registration` | "Registration Services \| B.V. Swami & Co." | **changed from original** — original: "Registration Services \| BV Swami & Co" | "Professional registration services for ESI, PF, PTR, Labour, Shops & Establishments, GST, and business entities in India." | **in original** — exact original meta description. |
| `/services/filing` | "Filing Services \| B.V. Swami & Co." | **changed from original** — original: "Filing Services \| BV Swami & Co" | "Professional filing services for Income Tax Returns, GST Returns, Professional Tax, ESI, PF and ROC filings in India." | **in original** — exact original meta description. |
| `/services/financial-services` | "Financial Services \| B.V. Swami & Co." | **changed from original** — original: "Financial Services \| BV Swami & Co" | "Professional financial services including project reports for bank loans, mortgage loans, overdraft loans, cash credit loans, and other financial consultation." | **in original** — exact original meta description. |
| `/documents/{slug}` (14 routes) | "{shortTitle} – Documents Required \| B.V. Swami & Co." | **not in original** — original inherited root title | "Checklist of documents required for {shortTitle} with B.V. Swami & Co., Chartered Accountants, Bengaluru. Call +91 98456 43599 or message us on WhatsApp for assistance." | **not in original** — original inherited root description; "Bengaluru", phone/WhatsApp CTA added. |
| 404 | "Page Not Found \| B.V. Swami & Co." | **not in original** — original inherited root title | "The page you are looking for does not exist or has been moved." | **changed from original** — original body text reused as meta; original meta was root description. |

### 7.2 Open Graph / Twitter / robots

| Current tag/content | Status | Original / notes |
| --- | --- | --- |
| `og:type=website`, `og:title`, `og:description` | **changed from original** | Original `$t` component emitted these using each page's title/description (root values on home/about/tax/docs; page values on the three services pages); values now differ where titles/descriptions changed. |
| `og:url` + `link rel=canonical` = `https://bvswamiandco.vercel.app{path}` | **changed from original** | Original `$t` used `baseUrl = "https://bvswamiandco.site"` (canonical and og:url). Original sitemap/robots used `vercel.app` — original was inconsistent. Current uses working `vercel.app` consistently. |
| `og:site_name="B.V. Swami & Co."` | **not in original** | New. |
| `og:locale="en_IN"` | **not in original** | New. |
| `og:image`, `og:image:width`, `og:image:height`, `og:image:alt`, `twitter:image` | **not in original** | New OG image asset. |
| `meta name="robots"` (`index, follow` / `noindex` on 404) | **not in original** | New. |
| `twitter:card=summary_large_image`, `twitter:title`, `twitter:description` | **changed from original** | Original emitted card/title/description; values follow changed page titles/descriptions. |
| Google site verification meta `O0FS3UE3n80n8sjRBnYTYdRrkk0q9ZdwOZqeJ0-Alh8` | **in original** | Kept from original `index.html`. |

### 7.3 OG image copy (`public/og-image.png`, generated by `../analysis/gen-assets.mjs`)

| Text in image | Status | Original / notes |
| --- | --- | --- |
| "BV" monogram | **not in original** | Not the firm's logo (brief: remove from OG image too). |
| "Chartered Accountants · Est. 2000" | **changed from original** | Facts from original header/body; combined label new. |
| "B.V. Swami & Co." | **changed from original** | Original "B.V. Swami & Co" (period added). |
| "Audit · Taxation · Advisory · Bengaluru" | **not in original** | "Taxation"/"Advisory" reframing; "Advisory" not original. |
| "Trusted tax, audit & business advisory since 2000." | **not in original** | "Trusted", "business advisory" not original. |
| Chips: "Registrations", "Filings", "Project Finance", "Income Tax Calculator" | **not in original** | New labels ("Project Finance" only in bios). |
| "bvswamiandco.vercel.app · Indiranagar, Bengaluru" | **changed from original** | Domain from current deployment; locality from address. |
| "+91 98456 43599" | **in original** | Contact detail (formatting). |

### 7.4 Structured data (JSON-LD on `/` only)

| Field | Current value | Status | Notes |
| --- | --- | --- | --- |
| `@type` | `AccountingService` | **not in original** | New schema classification (consistent with chartered accountancy firm, but not an original claim). |
| `name` | "B.V. Swami & Co., Chartered Accountants" | **changed from original** | Original header: "B.V. Swami & Co, Chartered Accountants". |
| `alternateName` | "B.V. Swami & Co." | **changed from original** | Original used "BV Swami & Co" / "B.V. SWAMI & CO." / "B.V. Swami & Co". |
| `url` | "https://bvswamiandco.vercel.app" | **changed from original** | Original canonical base was `https://bvswamiandco.site`; original sitemap used `vercel.app`. |
| `logo`, `image` | `/icon-512.png`, `/og-image.png` | **not in original** | New assets (currently BV monogram/OG to be replaced). |
| `description` | "Leading chartered accountancy firm in Bengaluru established in 2000, offering audit, taxation, registration, filing and project finance services." | **not in original** | "Leading"/"established in 2000"/"audit"/"tax" trace to original; "Bengaluru", "registration, filing, project finance" as a list are recombined/added; "leading" original welcome says "leading chartered accountancy firm". |
| `foundingDate` | "2000" | **in original** | Original: "established in the year 2000". |
| `telephone` | "+91-98456-43599" | **in original** | Contact detail. |
| `email` | "bvswamicompany@gmail.com" | **in original** | Contact detail. |
| `address` (streetAddress, locality, region, postalCode, country) | "No 3440, G-1, SR Harmony, 4th Cross, 10th Main Rd, Indiranagar", Bengaluru, Karnataka, 560038, IN | **in original** | From original address "…Indiranagar, Bengaluru-560038". |
| `openingHoursSpecification` | Mon–Sat 10:00–18:00 | **in original** | From original "Monday - Saturday , 10AM - 6PM". |
| `areaServed` | "IN" | **changed from original** | Structured field new; "in India" appears in original meta descriptions. |

### 7.5 Manifest, sitemap, robots, icons

| Current item | Status | Original / notes |
| --- | --- | --- |
| `manifest.json` `short_name`: "B.V. Swami & Co." | **changed from original** | Original: "BV Swami & Co". |
| `manifest.json` `name`: "B.V. Swami & Co. - Chartered Accountants" | **changed from original** | Original: "BV Swami & Co - Professional Services". |
| `manifest.json` `description`: "Chartered accountancy firm in Bengaluru offering audit, taxation, registration, filing and financial advisory services since 2000." | **not in original** | Original manifest had no description. |
| `manifest.json` icons `/icon-192.png`, `/icon-512.png` (BV monogram) | **not in original** | Original manifest referenced `favicon.ico` only. Brief: remove BV monogram from icons. |
| `theme_color: #0b1629`, `background_color: #ffffff` | **changed from original** / **in original** | Original theme `#000000`, background `#ffffff`. |
| `start_url`, `scope`, `display` | **in original** | Same values. |
| `favicon.ico`, `favicon.svg`, `apple-touch-icon.png` (BV monogram) | **not in original** | Original `favicon.ico` was the default Create React App atom icon; brief: replace BV monogram with simple home icon. |
| `sitemap.xml` 20 URLs (same paths as original) | **in original** | Paths match original sitemap (original had no `/services` overview — planned addition). |
| `sitemap.xml` domain `https://bvswamiandco.vercel.app` | **in original** | Original sitemap also used `https://bvswamiandco.vercel.app`. |
| `sitemap.xml` `lastmod`, `changefreq`, `priority` | **not in original** | New SEO fields. |
| `robots.txt`: `User-agent: *`, `Allow: /`, `Sitemap: https://bvswamiandco.vercel.app/sitemap.xml` | **in original** | Same content as original (original lacked trailing newline). |

---

## 8. WhatsApp prefill messages and email subjects

Original links used `https://api.whatsapp.com/send?phone=919845643599` with **no pre-filled message**; original had no email links. Every current prefill below is therefore **not in original**.

| Where used | Current prefill / subject | Status |
| --- | --- | --- |
| Header (desktop + mobile), floating WhatsApp button | "Hello B.V. Swami & Co., I would like to know more about your services." | **not in original** |
| Footer "Chat with us" | "Hello B.V. Swami & Co., I would like to discuss a requirement." | **not in original** |
| Home hero "Book a consultation" | "Hello B.V. Swami & Co., I would like to book a consultation." | **not in original** |
| Registration page note | "Hello B.V. Swami & Co., I need help choosing a business registration." | **not in original** |
| Registration page CTA | "Hello B.V. Swami & Co., I need help with a registration." | **not in original** |
| Filing page item: GST return filing | "Hello B.V. Swami & Co., I need help with GST return filing." | **not in original** |
| Filing page item: Professional Tax return filing | "Hello B.V. Swami & Co., I need help with professional tax return filing." | **not in original** |
| Filing page item: ESI return filing | "Hello B.V. Swami & Co., I need help with ESI return filing." | **not in original** |
| Filing page item: PF return filing | "Hello B.V. Swami & Co., I need help with PF return filing." | **not in original** |
| Filing page item: ROC filing | "Hello B.V. Swami & Co., I need help with ROC filing." | **not in original** |
| Filing page item: other filing services | "Hello B.V. Swami & Co., I need help with a filing service." | **not in original** |
| Filing page note | "Hello B.V. Swami & Co., I have a filing deadline approaching." | **not in original** |
| Filing page CTA | "Hello B.V. Swami & Co., I need help with a filing." | **not in original** |
| Financial Services primary card | "Hello B.V. Swami & Co., I need help with a project report for a bank loan." | **not in original** |
| Financial Services CTA | "Hello B.V. Swami & Co., I need help with financial services." | **not in original** |
| Tax page CTA | "Hello B.V. Swami & Co., I have a question about my income tax calculation and filing." | **not in original** |
| Document page sidebar (per doc) | "Hello B.V. Swami & Co., I need help with {doc.shortTitle}." | **not in original** |
| About page CTA | "Hello B.V. Swami & Co., I would like to speak with your team." | **not in original** |
| Shared CTA default | "Hello B.V. Swami & Co., I need help with a registration or filing." | **not in original** |
| Document page "Email us" link | `mailto:bvswamicompany@gmail.com?subject={shortTitle} – enquiry` | **not in original** |

---

## 9. Things in the original that look wrong or contradictory (reported, not fixed)

1. **CA. Chandrasekhar V.** — Original heading says "FCA" but the biography says "Associate Member of the Institute of Chartered Accountants of India" (qualified May 2009). Current site shows "FCA" badge. Needs your decision; audit leaves original text as is.
2. **CA. D Manoj** — Original heading is "CA. D MANOJ" with no FCA credential, but biography says "Fellow Member of the Institute of Chartered Accountants of India" and "qualified ICWAI in 2018… Qualified in 2018". Current site added an "FCA" badge. Needs your decision.
3. **Years of experience are stale** — Original states 22 years (qualified Jan 2003), 21 years (qualified May 2003), 19 years (qualified Nov 2005), 15 years (qualified May 2009) and 7 years (qualified 2018). By 2026 these figures appear out of date. Left as original unless you approve updated figures.
4. **"Currently… undergoing a post-qualification course"** — Original present-tense claim for CA. Venugopal Swami B. and CA. D Manoj is probably stale. Our rebuild changed it to "has pursued" — that was an unapproved factual change and will be reverted to the original wording unless you approve the update.
5. **Tax banner vs calculator heading** — Original banner says "FY 2025-26 is now live", but the calculator heading says "Income Tax Calculator FY 2024-25 (AY 2025-26)". Rebuild changed both to FY 2026-27 (now to become Tax Year 2026-27).
6. **Three different domains in original** — believed original `bvswamiandco.in`, original canonical base `https://bvswamiandco.site`, original sitemap/robots `https://bvswamiandco.vercel.app`. Only `vercel.app` currently works; current rebuild standardised on it.
7. **Typos / grammar in original** — "Aadhar"/"Aadhaar" inconsistency, "article ship", "Thirupati", "geared to offers", "Audits State Bank of Travancore branches", "ICAI..", "cancel cheque", "Rs.20 lakhs", lowercase/odd casing in service lists and checklist headings. Our rebuild silently copy-edited 15 checklist items and all partner bios; per your note only the Cleartax line change is approved, so these will be reverted to exact original wording and left as is.
8. **ITR checklist contains non-checklist items** — `income-filing` includes guidance sentences ("Disclose all taxable allowances and exemptions (e.g., HRA, LTA).", "Cleartax offers tax benefits under Section 80TTA…", "Form 26AS provides tax deducted and paid details.", "AIS provides a detailed summary…", "Cleartax offers…" has the only approved replacement). Left as original per instruction.
9. **Missing original brand assets** — pre-rebuild deployment's logo (`ca-logo3.png`) and WhatsApp PNG returned 404, and its favicon was the default React atom; the original logo image is not recoverable from the local copy. Brief instructs a simple home icon beside the firm name.
10. **No page-specific meta in original** — About, Tax and all document pages inherited the root title/description "BV Swami & Co - Professional Services". Current rebuild gave them their own metadata; audit marks these as new.

---

## Appendix A — every document checklist item, block by block

Generated comparison of the current `src/content/documents.ts` text against the original `old-docs.json`. Headings/paragraphs/list items are shown in document order.

### `/documents/esi` — Documents Required for ESIC Registration

| # | Kind | Current text | Status | Original text (where changed) |
| --- | --- | --- | --- | --- |
| 0 | title (h2) | Documents Required for ESIC Registration | **in original** | — |
| 1 | paragraph | The documents required while filling the ESIC online registration form are: | **in original** | — |
| 2 | list item | Registration Certificate obtained either under the Factories Act or Shops and Establishment Act | **in original** | — |
| 3 | list item | Certificate of incorporation of the establishment - Certificate of Company Registration in case of a company or Partnership deed in case of a partnership firm | **in original** | — |
| 4 | list item | GST certificate of the establishment | **in original** | — |
| 5 | list item | Memorandum of Association and Articles of Association of the company | **in original** | — |
| 6 | list item | Address proof of the establishment - Utility bills (Electricity bill, gas connection bill or telephone bill not exceeding three months), Rental agreement or Property tax receipts of the land on which the establishment is situated | **in original** | — |
| 7 | list item | A list of all the employees working in the establishment | **in original** | — |
| 8 | list item | PAN Card of the business establishment and all employees | **in original** | — |
| 9 | list item | The compensation details of all the employees | **in original** | — |
| 10 | list item | A cancelled cheque of the bank account of the company | **in original** | — |
| 11 | list item | List of directors of the company | **in original** | — |
| 12 | list item | List of the shareholders of the company | **in original** | — |
| 13 | list item | A register containing the attendance of the employees | **in original** | — |

### `/documents/pf` — Documents Required for PF Registration

| # | Kind | Current text | Status | Original text (where changed) |
| --- | --- | --- | --- | --- |
| 0 | title (h2) | Documents Required for PF Registration | **in original** | — |
| 1 | list item | PAN Card of the Proprietor/Partner/Director | **in original** | — |
| 2 | list item | Proof of address such as the Electricity Bill or Water Bill or Telephone Bill of the Registered Office (not older than 2 months) | **in original** | — |
| 3 | list item | Aadhaar Card of Proprietor/Partner/Director | **in original** | — |
| 4 | list item | Shop and Establishment Certificate/GST Certificate/ any License issued by the government for the establishment | **in original** | — |
| 5 | list item | Digital Signature of the Proprietor/Partner/Director | **in original** | — |
| 6 | list item | Cancelled Cheque or Bank Statement of Entity | **in original** | — |
| 7 | list item | Hired/Rented/Leased Agreement, if any | **in original** | — |
| 8 | list item | License Proof issued by the Identifier/Licensing Authority | **in original** | — |

### `/documents/ptr` — Documents Required for Professional Tax Registration

| # | Kind | Current text | Status | Original text (where changed) |
| --- | --- | --- | --- | --- |
| 0 | title (h2) | Documents Required for Professional Tax Registration | **in original** | — |
| 1 | paragraph | The following information and documents are required for professional tax registration in Karnataka is: | **in original** | — |
| 2 | list item | Legal Name of Employer | **in original** | — |
| 3 | list item | Permanent Account Number or Tax Deduction Account Number or Tax Collection Account Number of the Employer | **in original** | — |
| 4 | list item | Trade Name, if any | **in original** | — |
| 5 | list item | Constitution of Profession, Trade, etc | **in original** | — |
| 6 | list item | Nature of the Profession, Trade, etc | **in original** | — |
| 7 | list item | Full postal address and telephone Nos. of the main place of work | **in original** | — |
| 8 | list item | Full postal address and telephone Nos. of the additional place/s of work | **in original** | — |
| 9 | list item | Aadhaar No. of Authorised Signatory (Optional) | **in original** | — |
| 10 | list item | Name of the Authorised Signatory | **in original** | — |
| 11 | list item | Mobile No. of Authorised Signatory | **in original** | — |
| 12 | list item | Status of person signing this form – Proprietor-1, Partner-2, Principal Officer-3, Agent-4, Manager-5, Director-6, Secretary-7, Others (specify)-8 | **in original** | — |
| 13 | list item | Photograph of Authorised Signatory | **in original** | — |
| 14 | list item | Enrolment No. under Profession Tax Act | **in original** | — |
| 15 | list item | Goods and Services Tax No. (GSTIN) | **in original** | — |
| 16 | list item | KST/CST/Any other Registration or License Number | **in original** | — |
| 17 | list item | Date of Commencement of Trade, Profession | **in original** | — |
| 18 | list item | Number of Employees | **in original** | — |
| 19 | list item | Scanned Documents : (1) - Photograph of Proprietor, Partner, Director, Authorised Person; (2) - Constitutions of Business: Registration of Incorporation, Deed of Partnership firm, Registration Certificate etc. as applicable; (3) - Proof of Principal Place of Business | **in original** | — |
| 20 | list item | Consent (if option of verification by Aadhaar is exercised) | **in original** | — |

### `/documents/labour` — Documents Required for Labour Registration

| # | Kind | Current text | Status | Original text (where changed) |
| --- | --- | --- | --- | --- |
| 0 | title (h2) | Documents Required for Labour Registration | **in original** | — |
| 1 | paragraph | The following documents required for labour license Registration application are: | **in original** | — |
| 2 | list item | PAN Card of Applicant | **in original** | — |
| 3 | list item | Aadhaar Card of Applicant | **changed from original** | Aadhar Card of Applicant |
| 4 | list item | GST Registration Certificate | **in original** | — |
| 5 | list item | PF Certificate | **in original** | — |
| 6 | list item | ESIC Certificate or WC Policy | **in original** | — |
| 7 | list item | Mobile and Email id | **in original** | — |
| 8 | list item | Labour Contract Copy / LOI / Agreement | **in original** | — |
| 9 | list item | Form 3 (Central License) or Form 5 (State License) | **in original** | — |

### `/documents/shops` — Documents Required for Shops & Establishments Registration

| # | Kind | Current text | Status | Original text (where changed) |
| --- | --- | --- | --- | --- |
| 0 | title (h2) | Documents Required for Shops & Establishments Registration | **in original** | — |
| 1 | paragraph | The following documents required for shops & establishments registration are: | **in original** | — |
| 2 | subheading (h3) | For Sole Proprietorship | **in original** | — |
| 3 | list item | PAN card | **in original** | — |
| 4 | list item | Address proof (utility bill, rental agreement, etc.) | **in original** | — |
| 5 | list item | Rental agreement (if applicable) | **in original** | — |
| 6 | list item | Passport-sized photographs of the owner | **in original** | — |
| 7 | subheading (h3) | For Partnership Firms | **in original** | — |
| 8 | list item | PAN card of the firm | **in original** | — |
| 9 | list item | Partnership deed | **in original** | — |
| 10 | list item | Address proof of all partners | **in original** | — |
| 11 | list item | Rental agreement | **in original** | — |
| 12 | list item | Passport-sized photographs of all partners | **in original** | — |
| 13 | subheading (h3) | For Private Limited Companies | **in original** | — |
| 14 | list item | PAN card of the company | **in original** | — |
| 15 | list item | Certificate of Incorporation | **in original** | — |
| 16 | list item | MOA (Memorandum of Association) and AOA (Articles of Association) | **in original** | — |
| 17 | list item | Address proof of directors | **in original** | — |
| 18 | list item | Rental agreement | **in original** | — |
| 19 | list item | Passport-sized photographs of all directors | **in original** | — |

### `/documents/gst` — Documents Required for GST Registration

| # | Kind | Current text | Status | Original text (where changed) |
| --- | --- | --- | --- | --- |
| 0 | title (h2) | Documents Required for GST Registration | **in original** | — |
| 1 | paragraph | Documents required for GST registration based on the business structure: | **in original** | — |
| 2 | subheading (h3) | Proprietorship | **in original** | — |
| 3 | list item | Aadhaar card of the owner | **changed from original** | Aadhar card of the owner |
| 4 | list item | Photograph of the owner (in JPEG format, maximum size – 100 KB) | **in original** | — |
| 5 | list item | Bank account details | **in original** | — |
| 6 | list item | Address proof | **in original** | — |
| 7 | subheading (h3) | Partnership Firm / LLP | **changed from original** | Partnership firm/ LLP |
| 8 | list item | PAN card of all partners (including managing partner and authorized signatory) | **in original** | — |
| 9 | list item | Copy of partnership deed | **in original** | — |
| 10 | list item | Photograph of all partners and authorised signatories (in JPEG format, maximum size – 100 KB) | **in original** | — |
| 11 | list item | Address proof of partners (Passport, driving license, Voters identity card, Aadhaar card etc.) | **changed from original** | Address proof of partners (Passport, driving license, Voters identity card, Aadhar card etc.) |
| 12 | list item | Aadhaar card of authorised signatory | **changed from original** | Aadhar card of authorised signatory |
| 13 | list item | Proof of appointment of authorized signatory | **in original** | — |
| 14 | list item | In the case of LLP, registration certificate / Board resolution of LLP | **in original** | — |
| 15 | list item | Bank account details | **in original** | — |
| 16 | list item | Address proof of principal place of business | **in original** | — |
| 17 | subheading (h3) | HUF | **in original** | — |
| 18 | list item | PAN card of HUF | **in original** | — |
| 19 | list item | PAN card and Aadhaar card of Karta | **changed from original** | PAN card and Aadhar card of Karta |
| 20 | list item | Photograph of the owner (in JPEG format, maximum size – 100 KB) | **in original** | — |
| 21 | list item | Bank account details | **in original** | — |
| 22 | list item | Address proof of principal place of business | **in original** | — |
| 23 | subheading (h3) | Company (Public / Private / Indian / Foreign) | **changed from original** | Company (Public/ Private/ Indian/ foreign) |
| 24 | list item | PAN card of Company | **in original** | — |
| 25 | list item | Certificate of incorporation given by Ministry of Corporate Affairs | **in original** | — |
| 26 | list item | Memorandum of Association / Articles of Association | **in original** | — |
| 27 | list item | PAN card and Aadhaar card of authorized signatory. The authorised signatory must be an Indian even in case of foreign companies/branch registration | **changed from original** | PAN card and Aadhar card of authorized signatory. The authorised signatory must be an Indian even in case of foreign companies/branch registration |
| 28 | heading (h3) | Documents required for GST registration based on the nature of business activity: | **in original** | — |
| 29 | subheading (h3) | Normal Taxpayer Registration (including composition dealer, government departments and ISD registrations) | **changed from original** | Normal taxpayer Registration (including composition dealer, government departments and ISD registrations) |
| 30 | list item | PAN card of Company (only in case of Company) | **in original** | — |
| 31 | list item | Certificate of incorporation given by Ministry of Corporate Affairs / Proof of constitution of business | **in original** | — |
| 32 | list item | Memorandum of Association (MOA) / Articles of Association (AOA) (only in case of Company) | **in original** | — |
| 33 | list item | PAN card and Aadhaar card of authorized signatory. The authorized signatory must be an Indian, even for foreign companies/branch registration. | **in original** | — |
| 34 | list item | PAN card and address proof of all directors of the Company (partners in case of firm) | **in original** | — |
| 35 | list item | Photograph of all directors and authorized signatory (in JPG format, maximum size – 100 KB) | **in original** | — |
| 36 | list item | Board resolution appointing authorized signatory / Any other proof of appointment of authorized signatory (in JPEG format / PDF format, maximum size – 100 KB) | **in original** | — |
| 37 | list item | Bank account details | **in original** | — |
| 38 | list item | Address proof of principal place of business | **in original** | — |
| 39 | subheading (h3) | GST Practitioner | **changed from original** | GST practitioner |
| 40 | list item | Photo of the applicant (in JPG format, maximum size – 100 KB) | **in original** | — |
| 41 | list item | Address proof of place where professional practice takes place | **in original** | — |
| 42 | list item | Proof of qualifying degree (Degree certificate) | **in original** | — |
| 43 | list item | Pension certificate (only in case of retired Government officials) | **in original** | — |
| 44 | subheading (h3) | TDS Registration | **changed from original** | TDS registration |
| 45 | list item | Photo of drawing and disbursing officer (in JPG format, maximum size – 100 KB) | **in original** | — |
| 46 | list item | PAN and TAN number of the person being registered | **in original** | — |
| 47 | list item | Photo of authorized signatory (in JPG format, maximum size – 100 KB) | **in original** | — |

### `/documents/proprietorship` — Documents Required for Proprietorship Registration

| # | Kind | Current text | Status | Original text (where changed) |
| --- | --- | --- | --- | --- |
| 0 | title (h2) | Documents Required for Proprietorship Registration | **in original** | — |
| 1 | paragraph | The following documents required for proprietorship registration are: | **in original** | — |
| 2 | list item | Aadhaar Card of the proprietor. | **in original** | — |
| 3 | list item | PAN card of the proprietor. | **in original** | — |
| 4 | list item | Name and address of the business. | **in original** | — |
| 5 | list item | Bank account in the name of the business. | **in original** | — |
| 6 | list item | Registration under the Shop and Establishment Act of the respective state. | **in original** | — |
| 7 | list item | Registration under GST, if the business turnover exceeds Rs. 20 lakhs. | **changed from original** | Registration under GST, if the business turnover exceeds Rs.20 lakhs. |

### `/documents/partnership` — Documents Required for Partnership Registration

| # | Kind | Current text | Status | Original text (where changed) |
| --- | --- | --- | --- | --- |
| 0 | title (h2) | Documents Required for Partnership Registration | **in original** | — |
| 1 | paragraph | The documents required to be submitted to Registrar for registration of a partnership firm are: | **in original** | — |
| 2 | list item | Application for registration of partnership (Form 1) | **in original** | — |
| 3 | list item | Certified original copy of Partnership Deed | **in original** | — |
| 4 | list item | Specimen of an affidavit certifying all the details mentioned in the partnership deed and documents are correct | **in original** | — |
| 5 | list item | PAN card and address proof of the partners | **in original** | — |
| 6 | list item | PAN card and address of the firm | **in original** | — |
| 7 | list item | Proof of principal place of business of the firm (ownership documents or rental/lease agreement) | **in original** | — |
| 8 | list item | NOC from the landlord | **in original** | — |

### `/documents/llp` — Documents Required for LLP Registration

| # | Kind | Current text | Status | Original text (where changed) |
| --- | --- | --- | --- | --- |
| 0 | title (h2) | Documents Required for LLP Registration | **in original** | — |
| 1 | paragraph | The following documents required for LLP registration are: | **in original** | — |
| 2 | subheading (h3) | For Partners / Promoters | **in original** | — |
| 3 | list item | Copy of PAN | **in original** | — |
| 4 | list item | Copy of Address proof – Aadhaar Card / Driving License / Passport / Voter ID | **in original** | — |
| 5 | list item | One Photograph | **in original** | — |
| 6 | list item | Copy of Bank Statement / Electricity Bill / Mobile Bill / Landline Telephone Bill | **in original** | — |
| 7 | subheading (h3) | For LLP Address | **in original** | — |
| 8 | list item | Proof of Registered Address – Sale Deed / Rental Agreement | **in original** | — |
| 9 | list item | Copy of Utility bill – (EB, Telephone Bill, Property Tax Receipt, Water Tax Bill) for proposed company address not older than 2 months | **in original** | — |
| 10 | list item | NOC from owner / occupier of the property to use the premises as registered office | **in original** | — |

### `/documents/opc` — Documents Required for One Person Company Registration

| # | Kind | Current text | Status | Original text (where changed) |
| --- | --- | --- | --- | --- |
| 0 | title (h2) | Documents Required for One Person Company Registration | **in original** | — |
| 1 | paragraph | We have to prepare the following documents which are required to be submitted to the ROC: | **in original** | — |
| 2 | list item | The Memorandum of Association (MoA) which are the objects to be followed by the Company or stating the business for which the company is going to be incorporated. | **in original** | — |
| 3 | list item | The Articles of the Association (AoA) lays down the by-laws on which the company will operate. | **in original** | — |
| 4 | list item | Since there are only 1 Director and a member, a nominee on behalf of such a person has to be appointed because in case he becomes incapacitated or dies and cannot perform his duties the nominee will perform on behalf of the director and take his place. His consent in Form INC – 3 will be taken along with his PAN card and Aadhaar Card. | **changed from original** | Since there are only 1 Director and a member, a nominee on behalf of such a person has to be appointed because in case he becomes incapacitated or dies and cannot perform his duties the nominee will perform on behalf of the director and take his place. His consent in Form INC – 3 will be taken along with his PAN card and Aadhar Card. |
| 5 | list item | Proof of the Registered office of the proposed Company along with the proof of ownership and a NOC from the owner. | **in original** | — |
| 6 | list item | Declaration and Consent of the proposed Director of Form INC -9 and DIR – 2 respectively. | **in original** | — |
| 7 | list item | A declaration by the professional certifying that all compliances have been made. | **in original** | — |

### `/documents/private-limited` — Documents Required for Private Limited Company Registration

| # | Kind | Current text | Status | Original text (where changed) |
| --- | --- | --- | --- | --- |
| 0 | title (h2) | Documents Required for Private Limited Company Registration | **in original** | — |
| 1 | paragraph | The following documents required for private limited company registration are: | **in original** | — |
| 2 | subheading (h3) | For Indian Nationals | **in original** | — |
| 3 | list item | Self-attested PAN card copy | **in original** | — |
| 4 | list item | Passport-sized photo | **in original** | — |
| 5 | list item | Aadhaar Card | **in original** | — |
| 6 | list item | Proof of identity | **in original** | — |
| 7 | list item | Address proof | **in original** | — |
| 8 | subheading (h3) | For Foreign Nationals | **in original** | — |
| 9 | list item | Notarized documents | **in original** | — |
| 10 | list item | Passport-sized photo | **in original** | — |
| 11 | list item | Passport | **in original** | — |
| 12 | list item | Address proof | **in original** | — |
| 13 | subheading (h3) | Registered Office Documents | **in original** | — |
| 14 | list item | Proof of business address | **in original** | — |
| 15 | list item | Copy of the rent agreement (if applicable) | **in original** | — |
| 16 | list item | Owner's no objection certificate | **in original** | — |

### `/documents/ie-code` — Documents Required for Import Export Code Registration

| # | Kind | Current text | Status | Original text (where changed) |
| --- | --- | --- | --- | --- |
| 0 | title (h2) | Documents Required for Import Export Code Registration | **in original** | — |
| 1 | paragraph | For IE code registration, the following documents are required: | **in original** | — |
| 2 | list item | Individual’s, firm’s or company’s copy of PAN Card. | **in original** | — |
| 3 | list item | Proprietor’s voter ID, Aadhaar card or passport copy. | **in original** | — |
| 4 | list item | Proof of establishment, incorporation or registration of the partnership, society, proprietorship firm, company, HUF, etc. | **in original** | — |
| 5 | list item | Proof of address of business premise, such as sale deed, lease deed, rent agreement or utility bills (electricity bill, telephone bill or mobile bill). | **in original** | — |
| 6 | list item | Individual’s or company’s or firm’s cancelled cheque copies of current bank accounts. | **changed from original** | Individual’s or company’s or firm’s cancel cheque copies of current bank accounts. |
| 7 | list item | A self-addressed envelope for delivery of IEC certificate by registered post. | **in original** | — |

### `/documents/lei` — Documents Required for Legal Entity Identifier Registration

| # | Kind | Current text | Status | Original text (where changed) |
| --- | --- | --- | --- | --- |
| 0 | title (h2) | Documents Required for Legal Entity Identifier Registration | **in original** | — |
| 1 | paragraph | The following documents required for legal entity identifier registration are: | **in original** | — |
| 2 | subheading (h3) | Partnership | **in original** | — |
| 3 | list item | GST Certificate | **in original** | — |
| 4 | list item | Partnership Deed AND PAN | **in original** | — |
| 5 | list item | IEC | **in original** | — |
| 6 | list item | UDYAM (Mandatory if Partnership Deed is provided) | **in original** | — |
| 7 | subheading (h3) | Private Limited / Limited / LLP | **in original** | — |
| 8 | list item | Certificate of Incorporation | **in original** | — |
| 9 | list item | GST Certificate | **in original** | — |
| 10 | list item | IEC Certificate (Any One) | **in original** | — |
| 11 | subheading (h3) | Trust | **in original** | — |
| 12 | list item | GST Certificate & PAN | **in original** | — |
| 13 | list item | Trust Deed & PAN | **in original** | — |
| 14 | list item | NGO Darpan (Any One) | **in original** | — |
| 15 | subheading (h3) | Society / NGO / Foundation / AOP / Academic Institution | **in original** | — |
| 16 | list item | GST Certificate & PAN | **in original** | — |
| 17 | list item | NGO Darpan Certificate | **in original** | — |
| 18 | list item | UDYAM Certificate & Bye Laws | **in original** | — |
| 19 | subheading (h3) | Bank | **in original** | — |
| 20 | list item | GST Certificate & PAN | **in original** | — |
| 21 | list item | RBI License with Board Resolution & PAN | **in original** | — |
| 22 | subheading (h3) | Sole Proprietorship | **in original** | — |
| 23 | list item | GST Certificate | **in original** | — |
| 24 | list item | IEC | **in original** | — |
| 25 | list item | UDYAM Certificate (all pages) (any one) | **changed from original** | UDYAM *(All Pages) (Any One) |
| 26 | subheading (h3) | HUF (Hindu Undivided Family) | **in original** | — |
| 27 | list item | GST Certificate & PAN | **in original** | — |
| 28 | list item | UDYAM Certificate & Member List | **in original** | — |
| 29 | subheading (h3) | Fund / Scheme | **in original** | — |
| 30 | list item | Deed & Board Resolution & PAN | **in original** | — |
| 31 | subheading (h3) | Others | **in original** | — |
| 32 | list item | GST Certificate | **in original** | — |
| 33 | list item | Partnership Deed AND PAN | **in original** | — |
| 34 | list item | IEC | **in original** | — |
| 35 | list item | UDYAM (Mandatory if Partnership Deed is provided) | **in original** | — |

### `/documents/income-filing` — Documents required for Income Tax Filing

| # | Kind | Current text | Status | Original text (where changed) |
| --- | --- | --- | --- | --- |
| 0 | title (h2) | Documents required for Income Tax Filing | **in original** | — |
| 1 | paragraph | The documents required while filing income taxes are: | **in original** | — |
| 2 | subheading (h3) | For Salaried Employees | **in original** | — |
| 3 | list item | PAN, Aadhaar card, Form-16 (Part A and B), and month-wise salary slips. | **in original** | — |
| 4 | list item | Disclose all taxable allowances and exemptions (e.g., HRA, LTA). | **in original** | — |
| 5 | subheading (h3) | For Income from House Property | **in original** | — |
| 6 | list item | Rental income details, tenant info (PAN/Aadhaar), property address, co-owner details. | **in original** | — |
| 7 | list item | Interest certificate for loans, including pre-construction interest and municipal tax receipts. | **in original** | — |
| 8 | subheading (h3) | For Capital Gains | **in original** | — |
| 9 | list item | Documents for sale/purchase of immovable property (deeds, cost details, buyer details). | **in original** | — |
| 10 | list item | For mutual funds/equity shares: capital gain statements from CAMs/Kfintech or your broker. | **in original** | — |
| 11 | list item | Supporting documents for any exemptions under Section 54 or 54EC. | **in original** | — |
| 12 | subheading (h3) | For Interest Income | **in original** | — |
| 13 | list item | Bank statements for savings account interest, FD interest statements, TDS certificates. | **in original** | — |
| 14 | list item | Savings account interest is eligible for deduction under Section 80TTA (up to ₹10,000). | **changed from original** | Cleartax offers tax benefits under Section 80TTA for savings account interest. |
| 15 | subheading (h3) | Form 26AS and AIS/TIS | **in original** | — |
| 16 | list item | Form 26AS provides tax deducted and paid details. | **in original** | — |
| 17 | list item | AIS provides a detailed summary of your financial transactions like interest, dividends, and stock market transactions. | **in original** | — |
| 18 | subheading (h3) | Section 80 Investments | **in original** | — |
| 19 | list item | Documents for investments in PPF, NSC, ULIPs, ELSS, LIC for tax-saving deductions under Section 80C. | **in original** | — |
| 20 | subheading (h3) | Documents for Claiming Deductions | **in original** | — |
| 21 | list item | Documents for provident fund contributions, tuition fees, life insurance premiums, home loan principal repayment, and investments in ELSS/mutual funds. | **in original** | — |
