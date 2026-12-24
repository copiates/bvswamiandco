import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { animate, stagger } from 'animejs';
import {
  filterServices,
  serviceCategories,
  whatsappMessageForService,
  type DirectoryService,
  type ServiceCategoryId,
} from '../content/services';
import { whatsappUrl } from '../content/site';
import { CloseIcon, FileTextIcon, SearchIcon, WhatsAppIcon } from './Icons';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function ServiceActionLink({ service }: { service: DirectoryService }) {
  if (service.action === 'documents' && service.docSlug) {
    return (
      <Link
        to={`/documents/${service.docSlug}`}
        className="ledger-row__action ledger-row__action--docs"
      >
        <FileTextIcon width={16} height={16} />
        <span>Documents Required</span>
      </Link>
    );
  }

  if (service.action === 'financial' && service.anchor) {
    return (
      <Link
        to={`/services/financial-services#${service.anchor}`}
        className="ledger-row__action ledger-row__action--financial"
        aria-label={`View ${service.title} on the Financial Services page`}
      >
        View details
      </Link>
    );
  }

  return (
    <a
      href={whatsappUrl(whatsappMessageForService(service))}
      className="ledger-row__action ledger-row__action--whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ask about ${service.title} on WhatsApp (opens WhatsApp)`}
    >
      <WhatsAppIcon width={16} height={16} />
      <span>Ask on WhatsApp</span>
    </a>
  );
}

function ServiceRows({ items }: { items: DirectoryService[] }) {
  return (
    <ul className="ledger-list">
      {items.map((item) => (
        <li key={item.id} className="ledger-row">
          <span className="ledger-row__title">{item.title}</span>
          <ServiceActionLink service={item} />
        </li>
      ))}
    </ul>
  );
}

const TAB_ORDER: ServiceCategoryId[] = ['registration', 'filing', 'financial'];
const TAB_SHORT_LABEL: Record<ServiceCategoryId, [string, string]> = {
  registration: ['Registration', 'Services'],
  filing: ['Filing', 'Services'],
  financial: ['Financial', 'Services'],
};

export function ServiceDirectory() {
  const baseId = useId().replace(/:/g, '');
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<ServiceCategoryId>('registration');
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<ServiceCategoryId, HTMLButtonElement | null>>({
    registration: null,
    filing: null,
    financial: null,
  });
  const mounted = useRef(false);

  const trimmedQuery = query.trim();
  const isSearching = trimmedQuery.length > 0;
  const results = useMemo(() => filterServices(trimmedQuery), [trimmedQuery]);

  const groupedResults = useMemo(
    () =>
      serviceCategories
        .map((category) => ({
          ...category,
          items: results.filter((item) => item.categoryId === category.id),
        }))
        .filter((group) => group.items.length > 0),
    [results],
  );

  const activeCategory =
    serviceCategories.find((category) => category.id === activeTab) ??
    serviceCategories[0];

  // Smooth filtering: fade/slide rows in whenever the query changes.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (prefersReducedMotion() || !rootRef.current) return;
    const rows = rootRef.current.querySelectorAll<HTMLElement>('.ledger-row');
    if (!rows.length) return;
    const animation = animate(rows, {
      opacity: [0, 1],
      translateY: [6, 0],
      duration: 230,
      delay: stagger(14),
      ease: 'outQuad',
    });
    return () => {
      animation.revert();
    };
  }, [trimmedQuery]);

  // Smooth tab panel transition on mobile.
  useEffect(() => {
    if (!mounted.current || isSearching || prefersReducedMotion()) return;
    const panel = rootRef.current?.querySelector<HTMLElement>('.directory-tab-panel');
    if (!panel) return;
    const animation = animate(panel, {
      opacity: [0, 1],
      translateY: [8, 0],
      duration: 240,
      ease: 'outQuad',
    });
    return () => {
      animation.revert();
    };
  }, [activeTab, isSearching]);

  const onTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % TAB_ORDER.length;
    else if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = TAB_ORDER.length - 1;
    else return;
    event.preventDefault();
    const nextTab = TAB_ORDER[nextIndex];
    setActiveTab(nextTab);
    tabRefs.current[nextTab]?.focus();
  };

  const searchId = `${baseId}-search`;
  const statusId = `${baseId}-status`;

  return (
    <div className="service-directory" ref={rootRef}>
      <div className="directory-search">
        <label htmlFor={searchId} className="directory-search__label">
          Search services
        </label>
        <div className="directory-search__field">
          <SearchIcon width={18} height={18} className="directory-search__icon" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="PF, Provident Fund, GST, ITR, LLP…"
            autoComplete="off"
            aria-describedby={statusId}
          />
          {query && (
            <button
              type="button"
              className="directory-search__clear"
              aria-label="Clear search"
              onClick={() => setQuery('')}
            >
              <CloseIcon width={16} height={16} />
            </button>
          )}
        </div>
        <p id={statusId} className="directory-search__status" role="status" aria-live="polite">
          {isSearching
            ? `${results.length} of ${serviceCategories.reduce((total, category) => total + category.items.length, 0)} services match “${trimmedQuery}”`
            : `${serviceCategories.reduce((total, category) => total + category.items.length, 0)} services in three categories`}
        </p>
      </div>

      {isSearching ? (
        results.length > 0 ? (
          <div className="directory-results">
            {groupedResults.map((group) => (
              <section
                key={group.id}
                className="ledger-column"
                aria-labelledby={`${baseId}-result-${group.id}`}
              >
                <header className="ledger-column__head">
                  <h3 id={`${baseId}-result-${group.id}`}>{group.title}</h3>
                </header>
                <ServiceRows items={group.items} />
              </section>
            ))}
          </div>
        ) : (
          <div className="directory-empty" role="status">
            <p>
              No services match “{trimmedQuery}”. Send us a message and we will
              point you to the right service.
            </p>
            <a
              href={whatsappUrl(
                `Hello B.V. Swami & Co., I am looking for "${trimmedQuery}". Could you help me?`,
              )}
              className="btn btn--whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ask about this service on WhatsApp (opens WhatsApp)"
            >
              <WhatsAppIcon width={17} height={17} />
              Ask on WhatsApp
            </a>
          </div>
        )
      ) : (
        <>
          {/* Desktop: three ledger columns */}
          <div className="directory-columns">
            {serviceCategories.map((category) => (
              <section
                key={category.id}
                className="ledger-column"
                aria-labelledby={`${baseId}-col-${category.id}`}
              >
                <header className="ledger-column__head">
                  <h3 id={`${baseId}-col-${category.id}`}>{category.title}</h3>
                  <p>{category.description}</p>
                </header>
                <ServiceRows items={category.items} />
              </section>
            ))}
          </div>

          {/* Mobile: tabs with all three category names visible */}
          <div className="directory-tabs-wrap">
            <div
              className="directory-tabs"
              role="tablist"
              aria-label="Service categories"
            >
              {serviceCategories.map((category, index) => {
                const selected = category.id === activeTab;
                const [first, second] = TAB_SHORT_LABEL[category.id];
                return (
                  <button
                    key={category.id}
                    ref={(element) => {
                      tabRefs.current[category.id] = element;
                    }}
                    type="button"
                    role="tab"
                    id={`${baseId}-tab-${category.id}`}
                    aria-selected={selected}
                    aria-controls={`${baseId}-panel-${category.id}`}
                    tabIndex={selected ? 0 : -1}
                    className={`directory-tab${selected ? ' is-active' : ''}`}
                    onClick={() => setActiveTab(category.id)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                    aria-label={category.title}
                  >
                    <span>{first}</span>
                    <span>{second}</span>
                  </button>
                );
              })}
            </div>
            <div
              className="directory-tab-panel"
              role="tabpanel"
              id={`${baseId}-panel-${activeCategory.id}`}
              aria-labelledby={`${baseId}-tab-${activeCategory.id}`}
            >
              <header className="ledger-column__head">
                <h3>{activeCategory.title}</h3>
                <p>{activeCategory.description}</p>
              </header>
              <ServiceRows items={activeCategory.items} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
