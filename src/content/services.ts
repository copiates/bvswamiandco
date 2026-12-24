export type ServiceCategoryId = 'registration' | 'filing' | 'financial';

export type ServiceAction = 'documents' | 'whatsapp' | 'financial';

export interface DirectoryService {
  id: string;
  /** Exact service name from the original website. */
  title: string;
  /** Extra search terms: abbreviations, expanded names and common variants. */
  aliases: string[];
  action: ServiceAction;
  /** For items with a document checklist page. */
  docSlug?: string;
  /** Anchor on /services/financial-services for financial items. */
  anchor?: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  title: string;
  path: string;
  /** Original category meta description. */
  description: string;
  items: DirectoryService[];
}

const filingWhatsApp = (title: string) =>
  `Hello B.V. Swami & Co., I need help with ${title}`;

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'registration',
    title: 'Registration Services',
    path: '/services/registration',
    description:
      'Professional registration services for ESI, PF, PTR, Labour, Shops & Establishments, GST, and business entities in India.',
    items: [
      {
        id: 'esi-registration',
        title: 'ESI - Employee State Insurance',
        aliases: [
          'ESI',
          'ESIC',
          'Employee State Insurance',
          'Employee State Insurance Corporation',
          'ESI registration',
        ],
        action: 'documents',
        docSlug: 'esi',
      },
      {
        id: 'pf-registration',
        title: 'PF - Provident Fund',
        aliases: [
          'PF',
          'EPF',
          'EPFO',
          'Provident Fund',
          'Provident Fund registration',
        ],
        action: 'documents',
        docSlug: 'pf',
      },
      {
        id: 'professional-tax-registration',
        title: 'PTR - Professional Tax Registration',
        aliases: [
          'PTR',
          'PT',
          'Professional Tax',
          'Professional Tax registration',
          'PTRC',
          'PTEC',
        ],
        action: 'documents',
        docSlug: 'ptr',
      },
      {
        id: 'labour-registration',
        title: 'Labour Registration',
        aliases: [
          'Labour',
          'Labor',
          'Labour licence',
          'Labour license',
          'Labour registration',
        ],
        action: 'documents',
        docSlug: 'labour',
      },
      {
        id: 'shops-establishments',
        title: 'Shops and Establishments Registration',
        aliases: [
          'Shops',
          'Shops and Establishments',
          'Shops & Establishments',
          'Shop Act',
          'Establishment registration',
          'S&E',
        ],
        action: 'documents',
        docSlug: 'shops',
      },
      {
        id: 'gst-registration',
        title: 'GST - Goods and Services Tax Registration',
        aliases: [
          'GST',
          'GSTIN',
          'Goods and Services Tax',
          'Goods & Services Tax',
          'GST registration',
        ],
        action: 'documents',
        docSlug: 'gst',
      },
      {
        id: 'proprietorship-registration',
        title: 'Proprietorship Firm Registration',
        aliases: [
          'Proprietorship',
          'Sole Proprietorship',
          'Proprietor',
          'Firm registration',
        ],
        action: 'documents',
        docSlug: 'proprietorship',
      },
      {
        id: 'partnership-registration',
        title: 'Partnership Firm Registration',
        aliases: [
          'Partnership',
          'Partnership firm',
          'Partnership deed',
          'Partnership registration',
        ],
        action: 'documents',
        docSlug: 'partnership',
      },
      {
        id: 'llp-registration',
        title: 'LLP - Limited Liability Partnership Registration',
        aliases: ['LLP', 'Limited Liability Partnership', 'LLP registration'],
        action: 'documents',
        docSlug: 'llp',
      },
      {
        id: 'opc-registration',
        title: 'One Person Company Registration',
        aliases: ['OPC', 'One Person Company', 'One Person Company registration'],
        action: 'documents',
        docSlug: 'opc',
      },
      {
        id: 'private-limited-registration',
        title: 'Private Limited Company Registration',
        aliases: [
          'Private Limited',
          'Pvt Ltd',
          'Pvt. Ltd.',
          'Private Limited Company',
          'Company registration',
        ],
        action: 'documents',
        docSlug: 'private-limited',
      },
      {
        id: 'ie-code-registration',
        title: 'IE Code - Import Export Code Registration',
        aliases: [
          'IE Code',
          'IEC',
          'Import Export Code',
          'Import Export',
          'Import Export Code registration',
        ],
        action: 'documents',
        docSlug: 'ie-code',
      },
      {
        id: 'lei-registration',
        title: 'LEI - Legal Entity Identifier Registration',
        aliases: [
          'LEI',
          'Legal Entity Identifier',
          'Legal Entity Identifier registration',
        ],
        action: 'documents',
        docSlug: 'lei',
      },
    ],
  },
  {
    id: 'filing',
    title: 'Filing Services',
    path: '/services/filing',
    description:
      'Professional filing services for Income Tax Returns, GST Returns, Professional Tax, ESI, PF and ROC filings in India.',
    items: [
      {
        id: 'itr-filing',
        title: 'ITR - Income Tax Return Filing',
        aliases: [
          'ITR',
          'Income Tax',
          'Income Tax Return',
          'Income Tax Return Filing',
          'ITR filing',
          'Tax return',
          'Return filing',
        ],
        action: 'documents',
        docSlug: 'income-filing',
      },
      {
        id: 'gst-return-filing',
        title: 'GST - Goods and Services Tax Return Filing',
        aliases: [
          'GST',
          'GST return',
          'GST returns',
          'GST filing',
          'GST return filing',
          'Goods and Services Tax Return',
        ],
        action: 'whatsapp',
      },
      {
        id: 'pt-return-filing',
        title: 'PT - Professional Tax Return Filing',
        aliases: [
          'PT',
          'PTR',
          'Professional Tax',
          'Professional Tax return',
          'Professional Tax filing',
          'PT return filing',
        ],
        action: 'whatsapp',
      },
      {
        id: 'esi-return-filing',
        title: 'ESI - Employee State Insurance Return Filing',
        aliases: [
          'ESI',
          'ESIC',
          'Employee State Insurance',
          'ESI return',
          'ESI return filing',
        ],
        action: 'whatsapp',
      },
      {
        id: 'pf-return-filing',
        title: 'PF - Provident Fund Return Filing',
        aliases: [
          'PF',
          'EPF',
          'EPFO',
          'Provident Fund',
          'PF return',
          'Provident Fund return',
        ],
        action: 'whatsapp',
      },
      {
        id: 'roc-filing',
        title: 'ROC - Registrar of Companies Filing',
        aliases: [
          'ROC',
          'Registrar of Companies',
          'MCA',
          'ROC filing',
          'Company filing',
        ],
        action: 'whatsapp',
      },
      {
        id: 'other-filing-services',
        title: 'Any other filing services related to the above mentioned services',
        aliases: [
          'Other filing',
          'Any other filing',
          'Other filing services',
          'Other services',
        ],
        action: 'whatsapp',
      },
    ],
  },
  {
    id: 'financial',
    title: 'Financial Services',
    path: '/services/financial-services',
    description:
      'Professional financial services including project reports for bank loans, mortgage loans, overdraft loans, cash credit loans, and other financial consultation.',
    items: [
      {
        id: 'project-reports',
        title: 'Project Reports for Bank Loans',
        aliases: ['Project report', 'Project reports', 'Bank loan', 'Bank loans'],
        action: 'financial',
        anchor: 'project-reports',
      },
      {
        id: 'mortgage-loans',
        title: 'Mortgage Loans',
        aliases: ['Mortgage', 'Mortgage loan', 'Loan against property'],
        action: 'financial',
        anchor: 'mortgage-loans',
      },
      {
        id: 'overdraft-loans',
        title: 'Overdraft Loans',
        aliases: ['Overdraft', 'OD', 'Overdraft loan'],
        action: 'financial',
        anchor: 'overdraft-loans',
      },
      {
        id: 'cash-credit-loans',
        title: 'Cash Credit Loans',
        aliases: ['Cash credit', 'CC', 'CC loan', 'Cash credit loan'],
        action: 'financial',
        anchor: 'cash-credit-loans',
      },
      {
        id: 'bank-guarantee',
        title: 'Bank Guarantee',
        aliases: ['Bank guarantee', 'BG'],
        action: 'financial',
        anchor: 'bank-guarantee',
      },
      {
        id: 'letter-of-credit',
        title: 'Letter of Credit',
        aliases: ['Letter of credit', 'LC', 'LOC'],
        action: 'financial',
        anchor: 'letter-of-credit',
      },
      {
        id: 'housing-loans',
        title: 'Housing Loans',
        aliases: ['Housing loan', 'Home loan', 'Housing'],
        action: 'financial',
        anchor: 'housing-loans',
      },
    ],
  },
];

export const allServices: Array<DirectoryService & { categoryId: ServiceCategoryId }> =
  serviceCategories.flatMap((category) =>
    category.items.map((item) => ({ ...item, categoryId: category.id })),
  );

export const whatsappMessageForService = (service: DirectoryService) =>
  filingWhatsApp(service.title);

const normalise = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/**
 * Filters directory services as you type. Every whitespace-separated token in
 * the query must match the service title, an alias, or the category name, so
 * "PF", "provident fund", "prof tax" and "gst reg" all work.
 */
export const filterServices = (
  query: string,
): Array<DirectoryService & { categoryId: ServiceCategoryId }> => {
  const normalisedQuery = normalise(query);
  if (!normalisedQuery) return [];

  const tokens = normalisedQuery.split(/\s+/);

  return allServices.filter((service) => {
    const category = serviceCategories.find((c) => c.id === service.categoryId);
    const haystack = normalise(
      [service.title, ...service.aliases, category?.title ?? ''].join(' '),
    );
    return tokens.every((token) => haystack.includes(token));
  });
};
