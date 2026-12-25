export interface TeamMember {
  id: string;
  /** Name without qualifications, shown on one line. */
  name: string;
  /** Each qualification shown as its own badge. */
  qualifications: string[];
  /** Shown as "Qualified: <qualified>". */
  qualified: string;
  /** Short list taken from the biography only. */
  specialisations: string[];
  /** Full biography, unchanged from the firm's text. */
  description: string;
}

export const qualificationKey =
  'FCA, Fellow Chartered Accountant; ISA, Information Systems Audit; FAFD, Forensic Accounting and Fraud Detection.';

/**
 * Team text supplied by the firm. Years of experience are calculated from the
 * year each partner qualified (2026 − qualification year):
 * Venkataramana 2026−2003=23, Amaranath 2026−2003=23,
 * Gireeswara Rao 2026−2005=21, Chandrasekhar 2026−2009=17, D Manoj 2026−2018=8.
 */
export const team: TeamMember[] = [
  {
    id: 'venugopal-swami',
    name: 'CA. VENUGOPAL SWAMI. B',
    qualifications: ['FCA'],
    qualified: 'May 1999',
    specialisations: [
      'Management Consultancy',
      'Project Finance / Reporting',
      'Audits of Large Corporate entities Banks and Financial Institutions',
    ],
    description:
      'A Commerce Graduate from Sri Venkateswara University Thirupati, and a Fellow Member of the Institute of Chartered Accountants of India. Qualified in the Month of May 1999, During his article ship training he has conducted various Statutory Audits, Internal Audits and Concurrent Audits of Public sector, Government Companies & Nationalized Banks. Currently, he is undergoing a post-qualification course on "Information Systems Audit" conducted by the ICAI. He specializes in Management Consultancy, Project Finance / Reporting, Audits of Large Corporate entities Banks and Financial Institutions.',
  },
  {
    id: 'venkataramana',
    name: 'CA. VENKATARAMANA. S',
    qualifications: ['FCA'],
    qualified: 'January 2003',
    specialisations: [
      'Management Consultancy',
      'Project Finance',
      'Audits of Large Corporate entities Banks and Financial Institutions',
    ],
    description:
      'A Commerce Graduate from Sri Venkateswara University Thirupati, and a Fellow Member of the Institute of Chartered Accountants of India. Qualified in the Month of January 2003, Has Professional Experience of 23 Years & has served reputed companies. During his article ship training he has conducted various Statutory Audits, Internal Audits and Concurrent Audits of Public sector, Government Companies & Nationalized Banks. He specializes in Management Consultancy, Project Finance, Audits of Large Corporate entities Banks and Financial Institutions.',
  },
  {
    id: 'amaranath',
    name: 'CA. AMARANATH. A',
    qualifications: ['FCA', 'ISA', 'FAFD'],
    qualified: 'May 2003',
    specialisations: [
      'Management Consultancy',
      'Project Finance / Reporting (including facilitation of loans from Financial Institutions and Major MNC Banks)',
      'Audits State Bank of Travancore branches and of Large Corporate entities Banks and Financial Institutions',
    ],
    description:
      'A Commerce Graduate from Sri Venkateswara University Thirupati, and a Fellow Member of the Institute of Chartered Accountants of India. Qualified in the Month of May 2003, he underwent his article ship training under M/s. Murali Jawahar & Co. Chartered Accountants, Chennai. Has Professional Experience of 23 Years & has served reputed companies like Standard Chartered Bank, American Express Bank. During his article ship training he has conducted various Statutory Audits, Internal Audits and Concurrent Audits of Public sector, Government Companies & Nationalized Banks. He holds qualifications in Information Systems Audit and Forensic Accounting & Fraud Detection, awarded by the ICAI.. He specializes in Management Consultancy, Project Finance / Reporting (including facilitation of loans from Financial Institutions and Major MNC Banks), Audits State Bank of Travancore branches and of Large Corporate entities Banks and Financial Institutions.',
  },
  {
    id: 'gireeswara-rao',
    name: 'CA. GIREESWARA RAO. P',
    qualifications: ['FCA'],
    qualified: 'November 2005',
    // The biography does not state a specialisation.
    specialisations: [],
    description:
      'A Commerce Graduate from Sri Venkateswara University Thirupati, 8th rank holder and a Fellow Member of the Institute of Chartered Accountants of India, qualified in November, 2005. Has Professional Experience of 21 Years & has served reputed companies. During his article ship training and practice he has conducted various Statutory Audits, Internal Audits and Concurrent Audits of Public sector, Government Companies & Nationalized Banks.',
  },
  {
    id: 'chandrasekhar',
    name: 'CA. CHANDRASEKHAR. V',
    qualifications: ['FCA'],
    qualified: 'May 2009',
    specialisations: [
      'Project reports preparation',
      'Internal Audit',
      'Tax Audit',
      'Bank audits',
    ],
    description:
      'A Commerce Graduate from Osmania University, Hyderabad and a Fellow Member of the Institute of Chartered Accountants of India, Qualified CA in May, 2009. He has article ship and Professional Experience of 17 Years & has done various Statutory Audits, Internal Audits and Tax Audit of Manufacturing Companies, Service oriented organisation, Revenue and Concurrent Audits of Nationalized Banks. He specializes in Project reports preparation, Internal Audit, Tax Audit, and Bank audits.',
  },
  {
    id: 'd-manoj',
    name: 'CA. D MANOJ',
    qualifications: [],
    qualified: '2018',
    specialisations: [
      'Management Consultancy',
      'Project Finance / Reporting (including facilitation of loans from Financial Institutions and Major MNC Banks)',
      'Audits of Large Corporate entities',
    ],
    description:
      'A Commerce Graduate from IGNOU, Qualified ICWAI in 2018 and a Fellow Member of the Institute of Chartered Accountants of India. Qualified in 2018, he underwent his article ship training under M/s. B V Swami & Co. Chartered Accountants, Bangalore. Has Professional Experience of 8 Years & has served reputed Audit Firm N J Suresh & Associates. During his article ship training he has conducted various Statutory Audits, Internal Audits and Concurrent Audits of Public sector, Government Companies & Nationalized Banks. Currently, he is undergoing a post-qualification course on "Information Systems Audit" conducted by the ICAI. He specializes in Management Consultancy, Project Finance / Reporting (including facilitation of loans from Financial Institutions and Major MNC Banks), Audits of Large Corporate entities.',
  },
];
