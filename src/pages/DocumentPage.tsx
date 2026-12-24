import { Link, useParams } from 'react-router-dom';
import { documents, getDocument, type DocBlock } from '../content/documents';
import { site, whatsappUrl } from '../content/site';
import {
  ArrowRightIcon,
  FileTextIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '../components/Icons';
import { PageHero } from '../components/PageHero';
import { NotFoundPage } from './NotFoundPage';

const renderBlock = (block: DocBlock, index: number) => {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={index} className="doc-lead">
          {block.text}
        </p>
      );
    case 'heading':
      return (
        <h2 key={index} className="doc-heading">
          {block.text}
        </h2>
      );
    case 'subheading':
      return (
        <h3 key={index} className="doc-subheading">
          {block.text}
        </h3>
      );
    case 'list':
      return (
        <ul key={index} className="doc-list">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    default:
      return null;
  }
};

export function DocumentPage() {
  const { slug = '' } = useParams();
  const doc = getDocument(slug);

  if (!doc) return <NotFoundPage />;

  const sectionPath =
    doc.category === 'Registration'
      ? '/services/registration'
      : '/services/filing';
  const sectionLabel =
    doc.category === 'Registration' ? 'Registration Services' : 'Filing Services';
  const currentIndex = documents.findIndex((item) => item.slug === doc.slug);
  const previous = documents[currentIndex - 1];
  const next = documents[currentIndex + 1];

  return (
    <>
      <PageHero
        eyebrow={`${doc.category} checklist`}
        title={doc.title}
        description="Review the list below and keep these documents ready. Send us a message on WhatsApp if you would like us to verify them before you apply."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
          { label: sectionLabel, to: sectionPath },
          { label: doc.shortTitle },
        ]}
      >
        <div className="page-hero__facts">
          <span>
            <FileTextIcon width={16} height={16} />
            {doc.blocks.filter((block) => block.type === 'list').reduce(
              (total, block) => total + (block.type === 'list' ? block.items.length : 0),
              0,
            )}{' '}
            checklist items
          </span>
          <span>
            <WhatsAppIcon width={16} height={16} />
            Free document verification on WhatsApp
          </span>
        </div>
      </PageHero>

      <section className="section">
        <div className="container doc-layout">
          <article className="doc-article">
            <div className="doc-article__toolbar">
              <Link to={sectionPath} className="back-link">
                ← Back to {sectionLabel}
              </Link>
              <button
                type="button"
                className="btn btn--outline btn--sm no-print"
                onClick={() => window.print()}
              >
                Print checklist
              </button>
            </div>

            <div className="doc-article__body">
              {doc.blocks.map(renderBlock)}
            </div>

            {(previous || next) && (
              <nav className="doc-pager no-print" aria-label="Document checklists">
                {previous ? (
                  <Link to={`/documents/${previous.slug}`} className="doc-pager__link">
                    <span className="doc-pager__label">← Previous</span>
                    <span className="doc-pager__title">{previous.shortTitle}</span>
                  </Link>
                ) : (
                  <span />
                )}
                {next ? (
                  <Link
                    to={`/documents/${next.slug}`}
                    className="doc-pager__link doc-pager__link--next"
                  >
                    <span className="doc-pager__label">Next →</span>
                    <span className="doc-pager__title">{next.shortTitle}</span>
                  </Link>
                ) : (
                  <span />
                )}
              </nav>
            )}
          </article>

          <aside className="doc-sidebar no-print">
            <div className="side-card">
              <h2>Need help?</h2>
              <p>
                Send us your documents on WhatsApp or email and our team will
                review them and guide you through the{' '}
                {doc.shortTitle.replace(/ Registration$| Filing$/, '').toLowerCase()}{' '}
                process.
              </p>
              <a
                href={whatsappUrl(
                  `Hello B.V. Swami & Co., I need help with ${doc.shortTitle}.`,
                )}
                className="btn btn--whatsapp btn--block"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon width={17} height={17} />
                Chat on WhatsApp
              </a>
              <a href={site.phoneHref} className="btn btn--outline btn--block">
                <PhoneIcon width={16} height={16} />
                {site.phoneDisplay}
              </a>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(
                  `${doc.shortTitle} – enquiry`,
                )}`}
                className="btn btn--outline btn--block"
              >
                <MailIcon width={16} height={16} />
                Email us
              </a>
            </div>

            <div className="side-card side-card--links">
              <h2>All document checklists</h2>
              {(['Registration', 'Filing'] as const).map((category) => (
                <div key={category} className="side-card__group">
                  <p className="side-card__label">{category}</p>
                  <ul>
                    {documents
                      .filter((item) => item.category === category)
                      .map((item) => (
                        <li key={item.slug}>
                          <Link
                            to={`/documents/${item.slug}`}
                            className={
                              item.slug === doc.slug ? 'is-current' : undefined
                            }
                            aria-current={item.slug === doc.slug ? 'page' : undefined}
                          >
                            {item.shortTitle}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
              <Link to="/tax" className="side-card__promo">
                <span>
                  <strong>Income Tax Calculator</strong>
                  <small>Compare old vs new regime for FY 2026-27</small>
                </span>
                <ArrowRightIcon width={16} height={16} />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
