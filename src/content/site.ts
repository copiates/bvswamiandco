export const site = {
  name: 'B.V. Swami & Co.',
  legalName: 'B.V. Swami & Co., Chartered Accountants',
  shortName: 'B.V. Swami & Co.',
  tagline: 'Chartered Accountants',
  established: 2000,
  address:
    'No 3440, G-1, SR Harmony, 4th Cross, 10th Main Rd, Indiranagar, Bengaluru-560038',
  addressLines: [
    'No 3440, G-1, SR Harmony,',
    '4th Cross, 10th Main Rd, Indiranagar,',
    'Bengaluru – 560038',
  ],
  phoneDisplay: '+91 98456 43599',
  phoneHref: 'tel:+919845643599',
  whatsappNumber: '919845643599',
  email: 'bvswamicompany@gmail.com',
  hours: 'Monday – Saturday, 10:00 AM – 6:00 PM',
  // Primary production URL. Change this single value (and redeploy) if the
  // custom domain is pointed at Vercel later.
  url: 'https://bvswamiandco.vercel.app',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=B.V.+Swami+%26+Co,+No+3440,+G-1,+SR+Harmony,+4th+Cross,+10th+Main+Rd,+Indiranagar,+Bengaluru-560038',
  description:
    'B.V. Swami & Co. is a leading chartered accountancy firm in Bengaluru, established in 2000, offering audit, taxation, registration, filing, project finance and business advisory services.',
} as const;

/** Builds a wa.me link with a pre-filled message. */
export const whatsappUrl = (message?: string) => {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const mailtoUrl = (subject?: string) =>
  subject
    ? `mailto:${site.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${site.email}`;

export const telUrl = site.phoneHref;

export const serviceGroups = [
  {
    title: 'Registration Services',
    shortTitle: 'Registrations',
    path: '/services/registration',
    description:
      'ESI, PF, professional tax, labour, shops & establishments, GST and business entity registrations.',
  },
  {
    title: 'Filing Services',
    shortTitle: 'Filings',
    path: '/services/filing',
    description:
      'Income tax returns, GST returns, professional tax, ESI, PF and ROC filings handled end to end.',
  },
  {
    title: 'Financial Services',
    shortTitle: 'Financial Services',
    path: '/services/financial-services',
    description:
      'Project reports and documentation support for bank loans, credit facilities and guarantees.',
  },
] as const;
