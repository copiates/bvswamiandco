export interface ServiceItem {
  title: string;
  docSlug?: string;
}

export const registrationServices: ServiceItem[] = [
  { title: 'ESI – Employee State Insurance', docSlug: 'esi' },
  { title: 'PF – Provident Fund', docSlug: 'pf' },
  { title: 'PTR – Professional Tax Registration', docSlug: 'ptr' },
  { title: 'Labour Registration', docSlug: 'labour' },
  { title: 'Shops and Establishments Registration', docSlug: 'shops' },
  { title: 'GST – Goods and Services Tax Registration', docSlug: 'gst' },
  { title: 'Proprietorship Firm Registration', docSlug: 'proprietorship' },
  { title: 'Partnership Firm Registration', docSlug: 'partnership' },
  { title: 'LLP – Limited Liability Partnership Registration', docSlug: 'llp' },
  { title: 'One Person Company Registration', docSlug: 'opc' },
  { title: 'Private Limited Company Registration', docSlug: 'private-limited' },
  { title: 'IE Code – Import Export Code Registration', docSlug: 'ie-code' },
  { title: 'LEI – Legal Entity Identifier Registration', docSlug: 'lei' },
];

export const filingServices: ServiceItem[] = [
  { title: 'ITR – Income Tax Return Filing', docSlug: 'income-filing' },
  { title: 'GST – Goods and Services Tax Return Filing' },
  { title: 'PT – Professional Tax Return Filing' },
  { title: 'ESI – Employee State Insurance Return Filing' },
  { title: 'PF – Provident Fund Return Filing' },
  { title: 'ROC – Registrar of Companies Filing' },
  { title: 'Any other filing services related to the above mentioned services' },
];

export const financialServices = {
  primary: 'Project Reports for Bank Loans',
  consultationHeading: 'Other Financial Consultation for:',
  consultationItems: [
    'Mortgage Loans',
    'Overdraft Loans',
    'Cash Credit Loans',
    'Bank Guarantee',
    'Letter of Credit',
    'Housing Loans',
  ],
} as const;

export const servicePageMeta = {
  registration: {
    title: 'Registration Services | B.V. Swami & Co.',
    description:
      'Professional registration services for ESI, PF, PTR, Labour, Shops & Establishments, GST, and business entities in India.',
    heading: 'Registration Services',
    intro:
      'We provide comprehensive registration services for businesses and establishments across India. Select a service to view the documents required.',
  },
  filing: {
    title: 'Filing Services | B.V. Swami & Co.',
    description:
      'Professional filing services for Income Tax Returns, GST Returns, Professional Tax, ESI, PF and ROC filings in India.',
    heading: 'Filing Services',
    intro:
      'We provide comprehensive filing services for individuals and businesses. Select a service to view the documents required or get in touch with our team.',
  },
  financial: {
    title: 'Financial Services | B.V. Swami & Co.',
    description:
      'Professional financial services including project reports for bank loans, mortgage loans, overdraft loans, cash credit loans, and other financial consultation.',
    heading: 'Financial Services',
    intro:
      'From project reports for bank loans to documentation for credit facilities, we help you present a clear, bank-ready financial case.',
  },
} as const;
