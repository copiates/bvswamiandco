import { documents } from './content/documents';
import { site } from './content/site';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
}

const BRAND = 'BV Swami & Co';

const documentMeta: RouteMeta[] = documents.map((doc) => ({
  path: `/documents/${doc.slug}`,
  title: `${doc.title} | ${BRAND}`,
  description: `Document checklist: ${doc.title}.`,
}));

export const routes: RouteMeta[] = [
  {
    path: '/',
    title: 'BV Swami & Co - Professional Services',
    description:
      'BV Swami & Co provides professional accounting, tax, and business registration services in India.',
  },
  {
    path: '/about',
    title: `Our Team | ${BRAND}`,
    description: 'Our Team at BV Swami & Co, Chartered Accountants.',
  },
  {
    path: '/services',
    title: `Services | ${BRAND}`,
    description:
      'Registration Services, Filing Services and Financial Services offered by BV Swami & Co.',
  },
  {
    path: '/tax',
    title: `Income Tax Calculator – Tax Year 2026-27 | ${BRAND}`,
    description:
      'Income tax calculator for Tax Year 2026-27. Compare tax under the old and new regimes.',
  },
  {
    path: '/services/registration',
    title: `Registration Services | ${BRAND}`,
    description:
      'Professional registration services for ESI, PF, PTR, Labour, Shops & Establishments, GST, and business entities in India.',
  },
  {
    path: '/services/filing',
    title: `Filing Services | ${BRAND}`,
    description:
      'Professional filing services for Income Tax Returns, GST Returns, Professional Tax, ESI, PF and ROC filings in India.',
  },
  {
    path: '/services/financial-services',
    title: `Financial Services | ${BRAND}`,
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
