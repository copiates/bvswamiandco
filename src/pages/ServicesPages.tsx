import { Link } from 'react-router-dom';
import {
  serviceCategories,
  whatsappMessageForService,
  type DirectoryService,
} from '../content/services';
import { site, whatsappUrl } from '../content/site';
import {
  FileTextIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '../components/Icons';
import { PageHero } from '../components/PageHero';
import { ServiceDirectory } from '../components/ServiceDirectory';

const registrationCategory = serviceCategories.find((c) => c.id === 'registration')!;
const filingCategory = serviceCategories.find((c) => c.id === 'filing')!;
const financialCategory = serviceCategories.find((c) => c.id === 'financial')!;

function ServiceListAction({ service }: { service: DirectoryService }) {
  if (service.action === 'documents' && service.docSlug) {
    return (
      <Link
        to={`/documents/${service.docSlug}`}
        className="btn btn--outline btn--sm service-row__action"
      >
        <FileTextIcon width={16} height={16} />
        Documents Required
      </Link>
    );
  }
  return (
    <a
      href={whatsappUrl(whatsappMessageForService(service))}
      className="btn btn--whatsapp btn--sm service-row__action"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contact us about ${service.title} on WhatsApp (opens WhatsApp)`}
    >
      <WhatsAppIcon width={16} height={16} />
      Contact Us on WhatsApp
    </a>
  );
}

export function ServicesOverviewPage() {
  return (
    <>
      <PageHero
        title="Services"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />
      <section className="section directory-section" aria-labelledby="all-services-heading">
        <div className="container">
          <div className="section-heading">
            <h2 id="all-services-heading">Service directory</h2>
          </div>
          <ServiceDirectory />
        </div>
      </section>
    </>
  );
}

export function RegistrationPage() {
  return (
    <>
      <PageHero
        title="Registration Services"
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: 'Registration Services' },
        ]}
      />
      <section className="section">
        <div className="container service-page">
          <p className="service-intro">
            We provide comprehensive registration services for:
          </p>
          <ul className="service-index">
            {registrationCategory.items.map((service) => (
              <li key={service.id} className="service-row">
                <span className="service-row__title">{service.title}</span>
                <ServiceListAction service={service} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function FilingPage() {
  return (
    <>
      <PageHero
        title="Filing Services"
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: 'Filing Services' },
        ]}
      />
      <section className="section">
        <div className="container service-page">
          <p className="service-intro">
            We provide comprehensive filing services for:
          </p>
          <ul className="service-index">
            {filingCategory.items.map((service) => (
              <li key={service.id} className="service-row">
                <span className="service-row__title">{service.title}</span>
                <ServiceListAction service={service} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function FinancialServicesPage() {
  const [primary, ...consultation] = financialCategory.items;

  return (
    <>
      <PageHero
        title="Financial Services"
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: 'Financial Services' },
        ]}
      />
      <section className="section">
        <div className="container financial-page">
          <article className="ledger-entry ledger-entry--primary" id={primary.anchor}>
            <h2>{primary.title}</h2>
          </article>

          <section className="financial-consultation" aria-labelledby="other-financial-heading">
            <h2 id="other-financial-heading">Other Financial Consultation for:</h2>
            <ul className="finance-list">
              {consultation.map((item) => (
                <li key={item.id} id={item.anchor} className="finance-entry">
                  {item.title}
                </li>
              ))}
            </ul>
          </section>

          <div className="financial-contact">
            <a
              href={whatsappUrl(
                'Hello B.V. Swami & Co., I have an enquiry about Financial Services.',
              )}
              className="btn btn--whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp B.V. Swami & Co. about Financial Services (opens WhatsApp)"
            >
              <WhatsAppIcon width={17} height={17} />
              WhatsApp
            </a>
            <a href={site.phoneHref} className="btn btn--outline">
              <PhoneIcon width={17} height={17} />
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
