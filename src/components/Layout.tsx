import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { site, whatsappUrl } from '../content/site';
import { Footer } from './Footer';
import { Header } from './Header';
import { WhatsAppIcon } from './Icons';
import { Seo } from './Seo';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function Layout() {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <ScrollToTop />
      <Seo />
      <Header />
      <main id="main-content" className="site-main">
        <Outlet />
      </main>
      <Footer />
      <a
        href={whatsappUrl(
          'Hello B.V. Swami & Co., I would like to know more about your services.',
        )}
        className="floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${site.name} on WhatsApp`}
      >
        <WhatsAppIcon width={26} height={26} />
      </a>
    </div>
  );
}
