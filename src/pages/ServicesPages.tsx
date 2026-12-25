import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  getCategory,
  serviceCategories,
  splitServiceTitle,
  whatsappMessageForService,
  type DirectoryService,
  type ServiceCategory,
} from '../content/services';
import { whatsappUrl } from '../content/site';
import {
  ArrowRightIcon,
  FileTextIcon,
  WhatsAppIcon,
} from '../components/Icons';
import { PageHero } from '../components/PageHero';

function ServiceName({ title }: { title: string }) {
  const { badge, label } = splitServiceTitle(title);
  return (
    <span className="service-name">
      {badge && <span className="badge">{badge}</span>}
      <span>{label}</span>
    </span>
  );
}

function ServiceRow({ service }: { service: DirectoryService }) {
  let actionLabel: string;
  let ActionIcon: typeof FileTextIcon;
  if (service.action === 'documents' && service.docSlug) {
    actionLabel = 'Documents list';
    ActionIcon = FileTextIcon;
    return (
      <Link to={`/documents/${service.docSlug}`} className="service-row">
        <ServiceName title={service.title} />
        <span className="service-row__action">
          <ActionIcon />
          <span>{actionLabel}</span>
        </span>
      </Link>
    );
  }

  actionLabel = 'Ask on WhatsApp';
  ActionIcon = WhatsAppIcon;
  return (
    <a
      href={whatsappUrl(whatsappMessageForService(service))}
      className="service-row"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${service.title} — Ask on WhatsApp (opens WhatsApp)`}
    >
      <ServiceName title={service.title} />
      <span className="service-row__action">
        <ActionIcon />
        <span>{actionLabel}</span>
      </span>
    </a>
  );
}

function ServicePageShell({
  category,
  intro,
  children,
}: {
  category: ServiceCategory;
  intro?: string;
  children: ReactNode;
}) {
  const others = serviceCategories.filter((item) => item.id !== category.id);
  return (
    <>
      <PageHero
        title={category.title}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/#services' },
          { label: category.title },
        ]}
      />
      <section className="page-section">
        <div className="wrap service-page">
          {intro && <p className="service-intro">{intro}</p>}
          {children}
          <nav className="other-services" aria-label="Other service categories">
            {others.map((item) => (
              <Link key={item.id} to={item.path} className="other-service">
                <span>{item.title}</span>
                <ArrowRightIcon />
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}

export function RegistrationPage() {
  const category = getCategory('registration');
  return (
    <ServicePageShell
      category={category}
      intro="We provide comprehensive registration services for:"
    >
      <div className="service-list">
        {category.items.map((service) => (
          <ServiceRow key={service.id} service={service} />
        ))}
      </div>
    </ServicePageShell>
  );
}

export function FilingPage() {
  const category = getCategory('filing');
  return (
    <ServicePageShell
      category={category}
      intro="We provide comprehensive filing services for:"
    >
      <div className="service-list">
        {category.items.map((service) => (
          <ServiceRow key={service.id} service={service} />
        ))}
      </div>
    </ServicePageShell>
  );
}

export function FinancialServicesPage() {
  const category = getCategory('financial');
  const [primary, ...consultation] = category.items;
  return (
    <ServicePageShell category={category}>
      <div className="service-list">
        <ServiceRow service={primary} />
      </div>
      <h2 className="service-subhead">Other Financial Consultation for:</h2>
      <div className="service-list">
        {consultation.map((service) => (
          <ServiceRow key={service.id} service={service} />
        ))}
      </div>
    </ServicePageShell>
  );
}
