import { Link } from 'react-router-dom';
import { highlights, welcome } from '../content/home';
import { registrationServices, filingServices } from '../content/services';
import { serviceGroups, site, whatsappUrl } from '../content/site';
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CalculatorIcon,
  CheckIcon,
  ClockIcon,
  FileTextIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ScaleIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UsersIcon,
  WhatsAppIcon,
} from '../components/Icons';
import { ContactCta } from '../components/PageHero';

const serviceIcons = [FileTextIcon, CalculatorIcon, BriefcaseIcon] as const;

const pillars = [
  {
    icon: ScaleIcon,
    title: 'Experienced leadership',
    text: 'Fellow Chartered Accountants with decades of experience in audit, taxation, project finance and corporate advisory.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Compliance handled end to end',
    text: `From registrations and returns to ROC filings, we cover ${registrationServices.length} registration services and ${filingServices.length} filing services.`,
  },
  {
    icon: UsersIcon,
    title: 'Personal attention',
    text: 'A professionally managed firm that combines specialised skills with proactive, personalised service for every client.',
  },
] as const;

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__glow hero__glow--one" aria-hidden="true" />
        <div className="hero__glow hero__glow--two" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="eyebrow eyebrow--light">
              <SparklesIcon width={15} height={15} />
              Chartered Accountants · Est. {site.established} · Bengaluru
            </p>
            <h1>
              {site.name}
              <span className="hero__h1-sub">Chartered Accountants</span>
            </h1>
            <p className="hero__lead">
              Comprehensive audit, taxation, registration, filing and financial
              advisory services — delivered with clarity and personal attention.
            </p>
            <div className="hero__actions">
              <a
                href={whatsappUrl(
                  'Hello B.V. Swami & Co., I would like to book a consultation.',
                )}
                className="btn btn--whatsapp btn--lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon width={19} height={19} />
                Book a consultation
              </a>
              <Link to="/services/registration" className="btn btn--light-outline btn--lg">
                Explore services
                <ArrowRightIcon width={18} height={18} />
              </Link>
              <Link to="/tax" className="btn btn--ghost-light btn--lg">
                <CalculatorIcon width={18} height={18} />
                Tax calculator
              </Link>
            </div>
            <ul className="hero__trust">
              <li>
                <CheckIcon width={16} height={16} />
                Audit &amp; assurance
              </li>
              <li>
                <CheckIcon width={16} height={16} />
                Tax consultancy
              </li>
              <li>
                <CheckIcon width={16} height={16} />
                Project finance
              </li>
              <li>
                <CheckIcon width={16} height={16} />
                Corporate advisory
              </li>
            </ul>
          </div>

          <div className="hero__panel">
            <div className="hero__panel-head">
              <h2>{site.legalName}</h2>
              <p>Indiranagar, Bengaluru</p>
            </div>
            <ul className="hero__contact-list">
              <li>
                <MapPinIcon width={18} height={18} />
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {site.address}
                </a>
              </li>
              <li>
                <PhoneIcon width={18} height={18} />
                <a href={site.phoneHref}>{site.phoneDisplay}</a>
              </li>
              <li>
                <MailIcon width={18} height={18} />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <ClockIcon width={18} height={18} />
                <span>{site.hours}</span>
              </li>
            </ul>
            <div className="hero__stats">
              {highlights.map((item) => (
                <div key={item.label} className="hero__stat">
                  <span className="hero__stat-value">{item.value}</span>
                  <span className="hero__stat-label">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="welcome-grid">
            <article className="welcome-card">
              <p className="eyebrow eyebrow--blue">Who we are</p>
              <h2>{welcome.title}</h2>
              <div className="welcome-card__divider" aria-hidden="true" />
              {welcome.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </article>

            <div className="pillars">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="pillar">
                    <span className="pillar__icon">
                      <Icon width={22} height={22} />
                    </span>
                    <div>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tinted" id="services">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow eyebrow--blue">What we do</p>
              <h2>Services built around your business</h2>
            </div>
            <p className="section-head__desc">
              Whether you are starting a company, filing your returns or
              arranging bank finance, our team handles the details so you can
              focus on your work.
            </p>
          </div>

          <div className="service-grid">
            {serviceGroups.map((group, index) => {
              const Icon = serviceIcons[index] ?? FileTextIcon;
              return (
                <Link key={group.path} to={group.path} className="service-tile">
                  <span className="service-tile__icon">
                    <Icon width={24} height={24} />
                  </span>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <span className="service-tile__link">
                    View services
                    <ArrowRightIcon width={16} height={16} />
                  </span>
                </Link>
              );
            })}

            <Link to="/tax" className="service-tile service-tile--accent">
              <span className="service-tile__icon">
                <CalculatorIcon width={24} height={24} />
              </span>
              <h3>Income Tax Calculator</h3>
              <p>
                Compare the old and new tax regimes for FY 2026-27 with our free
                estimator, updated for the latest slabs and rebate.
              </p>
              <span className="service-tile__link">
                Calculate now
                <ArrowRightIcon width={16} height={16} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
