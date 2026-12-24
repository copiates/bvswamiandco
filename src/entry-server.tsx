import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { App } from './App';
import { site } from './content/site';

export { routes, canonicalUrl, getRouteMeta } from './routes';
export const siteUrl = site.url;

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
}
