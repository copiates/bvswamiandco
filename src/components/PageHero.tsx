import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { site, whatsappUrl } from '../content/site';
import { ArrowRightIcon, PhoneIcon, WhatsAppIcon } from './Icons';

export interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container page-hero__inner">
        {crumbs && crumbs.length > 0 && (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            {crumbs.map((crumb, index) => (
              <Fragment key={`${crumb.label}-${index}`}>
                {index > 0 && (
                  <span className="breadcrumbs__sep" aria-hidden="true">
                    /
                  </span>
                )}
                {crumb.to ? (
                  <Link to={crumb.to}>{crumb.label}</Link>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </Fragment>
            ))}
          </nav>
        )}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="page-hero__desc">{description}</p>}
        {children}
      </div>
    </section>
  );
}

interface ContactCtaProps {
  title?: string;
  text?: string;
  message?: string;
}

export function ContactCta({
  title = 'Need help with a registration or filing?',
  text = 'Talk to our team about your requirement. We will tell you exactly what is needed and handle the paperwork end to end.',
  message = 'Hello B.V. Swami & Co., I need help with a registration or filing.',
}: ContactCtaProps) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-band__actions">
          <a
            href={whatsappUrl(message)}
            className="btn btn--whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon width={18} height={18} />
            Chat on WhatsApp
          </a>
          <a href={site.phoneHref} className="btn btn--light-outline">
            <PhoneIcon width={17} height={17} />
            {site.phoneDisplay}
          </a>
          <Link to="/about" className="btn btn--ghost-light">
            Meet our team
            <ArrowRightIcon width={16} height={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
