export type ServiceCategoryId = 'registration' | 'filing' | 'financial';

export type ServiceAction = 'documents' | 'whatsapp';

export interface DirectoryService {
  id: string;
  /** Exact service name from the original website. */
  title: string;
  action: ServiceAction;
  /** For items with a document checklist page. */
  docSlug?: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  title: string;
  path: string;
  /** Short label used in the footer. */
  shortLabel: string;
  /** One-line summary shown under the service name in the header menu. */
  navDescription: string;
  /** Sentence naming what is inside, shown on the home page card. */
  cardDescription: string;
  /** Original category meta description. */
  metaDescription: string;
  items: DirectoryService[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'registration',
    title: 'Registration Services',
    path: '/services/registration',
    shortLabel: 'Registration',
    navDescription: 'Business, tax and labour registrations',
    cardDescription:
      'ESI, PF, PTR, Labour, Shops and Establishments and GST registration, and registration of Proprietorship Firms, Partnership Firms, LLPs, One Person Companies, Private Limited Companies, IE Code and LEI.',
    metaDescription:
      'Professional registration services for ESI, PF, PTR, Labour, Shops & Establishments, GST, and business entities in India.',
    items: [
      {
        id: 'esi-registration',
        title: 'ESI - Employee State Insurance',
        action: 'documents',
        docSlug: 'esi',
      },
      {
        id: 'pf-registration',
        title: 'PF - Provident Fund',
        action: 'documents',
        docSlug: 'pf',
      },
      {
        id: 'ptr-registration',
        title: 'PTR - Professional Tax Registration',
        action: 'documents',
        docSlug: 'ptr',
      },
      {
        id: 'labour-registration',
        title: 'Labour Registration',
        action: 'documents',
        docSlug: 'labour',
      },
      {
        id: 'shops-establishments',
        title: 'Shops and Establishments Registration',
        action: 'documents',
        docSlug: 'shops',
      },
      {
        id: 'gst-registration',
        title: 'GST - Goods and Services Tax Registration',
        action: 'documents',
        docSlug: 'gst',
      },
      {
        id: 'proprietorship-registration',
        title: 'Proprietorship Firm Registration',
        action: 'documents',
        docSlug: 'proprietorship',
      },
      {
        id: 'partnership-registration',
        title: 'Partnership Firm Registration',
        action: 'documents',
        docSlug: 'partnership',
      },
      {
        id: 'llp-registration',
        title: 'LLP - Limited Liability Partnership Registration',
        action: 'documents',
        docSlug: 'llp',
      },
      {
        id: 'opc-registration',
        title: 'One Person Company Registration',
        action: 'documents',
        docSlug: 'opc',
      },
      {
        id: 'private-limited-registration',
        title: 'Private Limited Company Registration',
        action: 'documents',
        docSlug: 'private-limited',
      },
      {
        id: 'ie-code-registration',
        title: 'IE Code - Import Export Code Registration',
        action: 'documents',
        docSlug: 'ie-code',
      },
      {
        id: 'lei-registration',
        title: 'LEI - Legal Entity Identifier Registration',
        action: 'documents',
        docSlug: 'lei',
      },
    ],
  },
  {
    id: 'filing',
    title: 'Filing Services',
    path: '/services/filing',
    shortLabel: 'Filing',
    navDescription: 'Returns and ROC filings',
    cardDescription:
      'Income Tax Returns, GST Returns, Professional Tax, ESI, PF and ROC filings, along with other related filings.',
    metaDescription:
      'Professional filing services for Income Tax Returns, GST Returns, Professional Tax, ESI, PF and ROC filings in India.',
    items: [
      {
        id: 'itr-filing',
        title: 'ITR - Income Tax Return Filing',
        action: 'documents',
        docSlug: 'income-filing',
      },
      {
        id: 'gst-return-filing',
        title: 'GST - Goods and Services Tax Return Filing',
        action: 'whatsapp',
      },
      {
        id: 'pt-return-filing',
        title: 'PT - Professional Tax Return Filing',
        action: 'whatsapp',
      },
      {
        id: 'esi-return-filing',
        title: 'ESI - Employee State Insurance Return Filing',
        action: 'whatsapp',
      },
      {
        id: 'pf-return-filing',
        title: 'PF - Provident Fund Return Filing',
        action: 'whatsapp',
      },
      {
        id: 'roc-filing',
        title: 'ROC - Registrar of Companies Filing',
        action: 'whatsapp',
      },
      {
        id: 'other-filing-services',
        title: 'Any other filing services related to the above mentioned services',
        action: 'whatsapp',
      },
    ],
  },
  {
    id: 'financial',
    title: 'Financial Services',
    path: '/services/financial-services',
    shortLabel: 'Financial',
    navDescription: 'Bank loans and credit facilities',
    cardDescription:
      'Project reports for bank loans, and consultation for mortgage, overdraft and cash credit loans, bank guarantees, letters of credit and housing loans.',
    metaDescription:
      'Professional financial services including project reports for bank loans, mortgage loans, overdraft loans, cash credit loans, and other financial consultation.',
    items: [
      {
        id: 'project-reports',
        title: 'Project Reports for Bank Loans',
        action: 'whatsapp',
      },
      {
        id: 'mortgage-loans',
        title: 'Mortgage Loans',
        action: 'whatsapp',
      },
      {
        id: 'overdraft-loans',
        title: 'Overdraft Loans',
        action: 'whatsapp',
      },
      {
        id: 'cash-credit-loans',
        title: 'Cash Credit Loans',
        action: 'whatsapp',
      },
      {
        id: 'bank-guarantee',
        title: 'Bank Guarantee',
        action: 'whatsapp',
      },
      {
        id: 'letter-of-credit',
        title: 'Letter of Credit',
        action: 'whatsapp',
      },
      {
        id: 'housing-loans',
        title: 'Housing Loans',
        action: 'whatsapp',
      },
    ],
  },
];

export const getCategory = (id: ServiceCategoryId) =>
  serviceCategories.find((category) => category.id === id)!;

export const getServiceByDocSlug = (docSlug: string) =>
  serviceCategories
    .flatMap((category) => category.items)
    .find((service) => service.docSlug === docSlug);

/**
 * Splits names such as "ESI - Employee State Insurance" into an abbreviation
 * badge and the full name shown beside it. Names without an abbreviation are
 * returned unchanged.
 */
export const splitServiceTitle = (
  title: string,
): { badge?: string; label: string } => {
  const match = title.match(/^([A-Z]{2,}(?: [A-Za-z]+)?) - (.+)$/);
  if (!match) return { label: title };
  return { badge: match[1], label: match[2] };
};

export const whatsappMessageForService = (service: DirectoryService) =>
  `Hello B.V. Swami & Co., I need help with ${service.title}.`;
