import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { canonicalUrl, getRouteMeta } from '../routes';
import { site } from '../content/site';

const upsertMeta = (
  attribute: 'name' | 'property',
  key: string,
  content: string,
) => {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

/**
 * Keeps document metadata in sync during client-side navigation. The initial
 * HTML for every route is already prerendered with these tags at build time.
 */
export function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    const title = meta?.title ?? `Page Not Found | ${site.name}`;
    const description =
      meta?.description ??
      'The page you are looking for does not exist or has been moved.';
    const url = canonicalUrl(pathname);

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);
  }, [pathname]);

  return null;
}
