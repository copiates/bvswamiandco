import { documents } from './content/documents';
import { site } from './content/site';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
}

const documentMeta: RouteMeta[] = documents.map((doc) => ({
  path: `/documents/${doc.slug}`,
  title: `${doc.shortTitle} – Documents Required | ${site.name}`,
  description: `Checklist of documents required for ${doc.shortTitle} with ${site.legalName}, Bengaluru. Call ${site.phoneDisplay} or message us on WhatsApp for assistance.`,
}));

export const routes: RouteMeta[] = [
  {
    path: '/',
    title: `${site.legalName} | Bengaluru`,
    description: site.description,
  },
  {
    path: '/about',
    title: `About Our Team | ${site.name}`,
    description: `Meet the partners of ${site.legalName} — experienced chartered accountants, auditors and financial advisors in Bengaluru.`,
  },
  {
    path: '/tax',
    title: `Income Tax Calculator FY 2026-27 (AY 2027-28) | ${site.name}`,
    description:
      'Free income tax calculator for FY 2026-27 (AY 2027-28). Compare old and new tax regimes with deductions, rebate, surcharge and cess estimates.',
  },
  {
    path: '/services/registration',
    title: `Registration Services | ${site.name}`,
    description:
      'Professional registration services for ESI, PF, PTR, Labour, Shops & Establishments, GST, and business entities in India.',
  },
  {
    path: '/services/filing',
    title: `Filing Services | ${site.name}`,
    description:
      'Professional filing services for Income Tax Returns, GST Returns, Professional Tax, ESI, PF and ROC filings in India.',
  },
  {
    path: '/services/financial-services',
    title: `Financial Services | ${site.name}`,
    description:
      'Professional financial services including project reports for bank loans, mortgage loans, overdraft loans, cash credit loans, and other financial consultation.',
  },
  ...documentMeta,
];

const normalise = (pathname: string) => {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
};

export const getRouteMeta = (pathname: string): RouteMeta | undefined => {
  const path = normalise(pathname);
  return routes.find((route) => route.path === path);
};

export const canonicalUrl = (pathname: string) => {
  const path = normalise(pathname);
  return path === '/' ? site.url : `${site.url}${path}`;
};
