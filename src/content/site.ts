export const site = {
  name: 'B.V. Swami & Co.',
  legalName: 'B.V. Swami & Co., Chartered Accountants',
  address:
    'No 3440, G-1, SR Harmony, 4th Cross, 10th Main Rd, Indiranagar, Bengaluru-560038',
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
} as const;

/** Plain WhatsApp contact link — deliberately no pre-filled message. */
export const whatsappLink = `https://wa.me/${site.whatsappNumber}`;
