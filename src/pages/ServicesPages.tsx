import { Link } from 'react-router-dom';
import {
  filingServices,
  financialServices,
  registrationServices,
  servicePageMeta,
  type ServiceItem,
} from '../content/services';
import { site, whatsappUrl } from '../content/site';
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CheckIcon,
  FileTextIcon,
  LandmarkIcon,
  WhatsAppIcon,
} from '../components/Icons';
import { ContactCta, PageHero } from '../components/PageHero';

export function RegistrationPage() {
  const meta = servicePageMeta.registration;
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={meta.heading}
        description={meta.intro}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
          { label: 'Registration Services' },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="service-list">
            {registrationServices.map((service, index) => (
              <article key={service.title} className="service-row">
                <span className="service-row__num">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="service-row__body">
                  <h2>{service.title}</h2>
                </div>
                {service.docSlug && (
                  <Link
                    to={`/documents/${service.docSlug}`}
                    className="btn btn--primary btn--sm"
                  >
                    <FileTextIcon width={16} height={16} />
                    Documents required
                  </Link>
                )}
              </article>
            ))}
          </div>

          <p className="service-note">
            Not sure which registration applies to your business?{' '}
            <a
              href={whatsappUrl(
                'Hello B.V. Swami & Co., I need help choosing a business registration.',
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message us on WhatsApp
            </a>{' '}
            or call <a href={site.phoneHref}>{site.phoneDisplay}</a> and we will
            guide you.
          </p>
        </div>
      </section>

      <ContactCta message="Hello B.V. Swami & Co., I need help with a registration." />
    </>
  );
}

const filingMessages: Record<string, string> = {
  'GST – Goods and Services Tax Return Filing':
    'Hello B.V. Swami & Co., I need help with GST return filing.',
  'PT – Professional Tax Return Filing':
    'Hello B.V. Swami & Co., I need help with professional tax return filing.',
  'ESI – Employee State Insurance Return Filing':
    'Hello B.V. Swami & Co., I need help with ESI return filing.',
  'PF – Provident Fund Return Filing':
    'Hello B.V. Swami & Co., I need help with PF return filing.',
  'ROC – Registrar of Companies Filing':
    'Hello B.V. Swami & Co., I need help with ROC filing.',
  'Any other filing services related to the above mentioned services':
    'Hello B.V. Swami & Co., I need help with a filing service.',
};

const FilingAction = ({ service }: { service: ServiceItem }) => {
  if (service.docSlug) {
    return (
      <Link
        to={`/documents/${service.docSlug}`}
        className="btn btn--primary btn--sm"
      >
        <FileTextIcon width={16} height={16} />
        Documents required
      </Link>
    );
  }
  const message = filingMessages[service.title];
  if (!message) return null;
  return (
    <a
      href={whatsappUrl(message)}
      className="btn btn--outline btn--sm"
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon width={16} height={16} />
      Contact us
    </a>
  );
};

export function FilingPage() {
  const meta = servicePageMeta.filing;
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={meta.heading}
        description={meta.intro}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
          { label: 'Filing Services' },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="service-list">
            {filingServices.map((service, index) => (
              <article key={service.title} className="service-row">
                <span className="service-row__num">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="service-row__body">
                  <h2>{service.title}</h2>
                </div>
                <FilingAction service={service} />
              </article>
            ))}
          </div>

          <p className="service-note">
            Have a deadline coming up?{' '}
            <a
              href={whatsappUrl(
                'Hello B.V. Swami & Co., I have a filing deadline approaching.',
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Send us a message
            </a>{' '}
            with your requirement and we will get back to you during office
            hours ({site.hours}).
          </p>
        </div>
      </section>

      <ContactCta message="Hello B.V. Swami & Co., I need help with a filing." />
    </>
  );
}

export function FinancialServicesPage() {
  const meta = servicePageMeta.financial;
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={meta.heading}
        description={meta.intro}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
          { label: 'Financial Services' },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="finance-grid">
            <article className="finance-card finance-card--primary">
              <span className="finance-card__icon">
                <LandmarkIcon width={26} height={26} />
              </span>
              <h2>{financialServices.primary}</h2>
              <p>
                Well-structured project reports and financial projections that
                help banks and financial institutions evaluate your proposal
                with confidence.
              </p>
              <ul className="check-list check-list--compact">
                <li>
                  <span className="check-list__icon">
                    <CheckIcon width={15} height={15} />
                  </span>
                  Detailed project report and financial projections
                </li>
                <li>
                  <span className="check-list__icon">
                    <CheckIcon width={15} height={15} />
                  </span>
                  Bank-ready documentation and follow-up support
                </li>
              </ul>
              <a
                href={whatsappUrl(
                  'Hello B.V. Swami & Co., I need help with a project report for a bank loan.',
                )}
                className="btn btn--whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon width={17} height={17} />
                Discuss your requirement
              </a>
            </article>

            <article className="finance-card">
              <div className="card__head">
                <span className="card__icon">
                  <BriefcaseIcon />
                </span>
                <div>
                  <h2>{financialServices.consultationHeading}</h2>
                  <p>Facilities and documentation support</p>
                </div>
              </div>
              <ul className="finance-items">
                {financialServices.consultationItems.map((item) => (
                  <li key={item}>
                    <span className="finance-items__icon">
                      <ArrowRightIcon width={15} height={15} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn btn--outline">
                About our team
                <ArrowRightIcon width={16} height={16} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <ContactCta
        title="Need help arranging bank finance?"
        text="Talk to us about project reports, working capital facilities and loan documentation."
        message="Hello B.V. Swami & Co., I need help with financial services."
      />
    </>
  );
}
