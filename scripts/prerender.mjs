import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const ssrEntry = path.join(rootDir, 'dist-ssr', 'entry-server.js');

const { render, routes, canonicalUrl, siteUrl: SITE_URL } = await import(
  pathToFileURL(ssrEntry).href
);

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AccountingService',
  name: 'B.V. Swami & Co., Chartered Accountants',
  alternateName: 'B.V. Swami & Co.',
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  image: `${SITE_URL}/og-image.png`,
  description:
    'Leading chartered accountancy firm in Bengaluru established in 2000, offering audit, taxation, registration, filing and project finance services.',
  foundingDate: '2000',
  telephone: '+91-98456-43599',
  email: 'bvswamicompany@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'No 3440, G-1, SR Harmony, 4th Cross, 10th Main Rd, Indiranagar',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560038',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
      opens: '10:00',
      closes: '18:00',
    },
  ],
  areaServed: 'IN',
};

const buildHead = ({ title, description, url, noindex = false, includeJsonLd = false }) => `
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${escapeHtml(url)}" />
    ${noindex ? '<meta name="robots" content="noindex" />' : '<meta name="robots" content="index, follow" />'}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="B.V. Swami &amp; Co." />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${escapeHtml(url)}" />
    <meta property="og:image" content="${SITE_URL}/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="B.V. Swami &amp; Co., Chartered Accountants, Bengaluru" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${SITE_URL}/og-image.png" />
    ${
      includeJsonLd
        ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`
        : ''
    }`;

const inject = (templateHtml, headHtml, bodyHtml) => {
  let html = templateHtml;
  if (html.includes('<!--app-head-->')) {
    html = html.replace('<!--app-head-->', headHtml);
  } else {
    html = html.replace('</head>', `${headHtml}\n  </head>`);
  }
  return html.replace(
    /<div id="root">\s*<\/div>/,
    `<div id="root">${bodyHtml}</div>`,
  );
};

const writePage = (relativePath, contents) => {
  const filePath = path.join(distDir, relativePath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, contents);
};

let count = 0;
for (const route of routes) {
  const url = canonicalUrl(route.path);
  const headHtml = buildHead({
    title: route.title,
    description: route.description,
    url,
    includeJsonLd: route.path === '/',
  });
  const appHtml = render(route.path);
  const html = inject(template, headHtml, appHtml);
  const target = route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`;
  writePage(target, html);
  count += 1;
}

// Prerender the 404 page (served with a 404 status by Vercel for unknown paths).
{
  const headHtml = buildHead({
    title: 'Page Not Found | B.V. Swami & Co.',
    description:
      'The page you are looking for does not exist or has been moved.',
    url: `${SITE_URL}/404`,
    noindex: true,
  });
  const appHtml = render('/404');
  const html = inject(template, headHtml, appHtml);
  writePage('404.html', html);
}

// Sitemap
const today = new Date().toISOString().slice(0, 10);
const sitemapEntries = routes
  .map((route) => {
    const priority =
      route.path === '/'
        ? '1.0'
        : route.path.startsWith('/services/')
          ? '0.9'
          : route.path.startsWith('/documents/')
            ? '0.6'
            : '0.8';
    const changefreq = route.path === '/' ? 'monthly' : 'yearly';
    return `  <url>\n    <loc>${canonicalUrl(route.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
writePage('sitemap.xml', sitemap);

console.log(`Prerendered ${count} routes + 404.html + sitemap.xml`);
