import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { site, whatsappUrl } from '../content/site';
import { Footer } from './Footer';
import { Header } from './Header';
import { PhoneIcon, WhatsAppIcon } from './Icons';
import { Seo } from './Seo';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const element = document.getElementById(id);
      if (element) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        requestAnimationFrame(() => {
          element.scrollIntoView({
            behavior: reduce ? 'auto' : 'smooth',
            block: 'start',
          });
        });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export function Layout() {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <ScrollManager />
      <Seo />
      <Header />
      <main id="main-content" className="site-main">
        <Outlet />
      </main>
      <Footer />
      <nav className="mobile-contact-bar" aria-label="Quick contact">
        <a href={site.phoneHref} className="mobile-contact-bar__link">
          <PhoneIcon width={18} height={18} />
          <span>Call</span>
        </a>
        <a
          href={whatsappUrl('Hello B.V. Swami & Co., I have an enquiry.')}
          className="mobile-contact-bar__link mobile-contact-bar__link--whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp (opens WhatsApp)"
        >
          <WhatsAppIcon width={18} height={18} />
          <span>WhatsApp</span>
        </a>
      </nav>
    </div>
  );
}
