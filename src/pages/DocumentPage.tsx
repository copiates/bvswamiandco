import { Link, useParams } from 'react-router-dom';
import { documents, getDocument, type DocBlock } from '../content/documents';
import {
  getServiceByDocSlug,
  splitServiceTitle,
} from '../content/services';
import { whatsappUrl } from '../content/site';
import { WhatsAppIcon } from '../components/Icons';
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
        <h2 key={index} className="doc-subheading">
          {block.text}
        </h2>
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

  const isRegistration = doc.category === 'Registration';
  const categoryPath = isRegistration
    ? '/services/registration'
    : '/services/filing';
  const categoryLabel = isRegistration
    ? 'Registration Services'
    : 'Filing Services';

  const currentIndex = documents.findIndex((item) => item.slug === doc.slug);
  const total = documents.length;
  const previous = documents[(currentIndex - 1 + total) % total];
  const next = documents[(currentIndex + 1) % total];

  const service = getServiceByDocSlug(doc.slug);
  const parsed = service ? splitServiceTitle(service.title) : null;
  const kicker =
    parsed?.badge ? (
      <>
        <span className="badge">{parsed.badge}</span>
        <span>{parsed.label}</span>
      </>
    ) : undefined;

  const docUrl = `https://bvswamiandco.vercel.app/documents/${doc.slug}`;
  const shareMessage = `${doc.title}\n${docUrl}`;
  const helpMessage = `Hello B.V. Swami & Co., I need help with ${doc.title}.`;

  return (
    <>
      <PageHero
        title={doc.title}
        kicker={kicker}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/#services' },
          { label: categoryLabel, to: categoryPath },
          { label: doc.shortTitle },
        ]}
      />

      <section className="page-section">
        <div className="wrap doc-layout">
          <article className="doc-article">
            <div className="doc-toolbar">
              <Link to={categoryPath} className="back-link">
                ← Back to {categoryLabel}
              </Link>
              <div className="doc-toolbar__actions no-print">
                <a
                  href={whatsappUrl(shareMessage)}
                  className="text-action"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Share this list on WhatsApp (opens WhatsApp): ${doc.title}`}
                >
                  <WhatsAppIcon />
                  Share this list on WhatsApp
                </a>
                <button
                  type="button"
                  className="text-action"
                  onClick={() => window.print()}
                >
                  Print
                </button>
              </div>
            </div>

            <div className="doc-article__body">
              {doc.blocks.map(renderBlock)}
            </div>

            <div className="doc-cta">
              <a
                href={whatsappUrl(helpMessage)}
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Send us a WhatsApp about ${doc.title} (opens WhatsApp)`}
              >
                <WhatsAppIcon />
                Send us a WhatsApp
              </a>
            </div>

            <nav className="doc-pager no-print" aria-label="Previous and next service">
              <Link
                to={`/documents/${previous.slug}`}
                className="doc-pager__link"
                aria-label={`Previous service: ${previous.shortTitle}`}
              >
                <span className="doc-pager__label">Previous service</span>
                <span className="doc-pager__title">{previous.shortTitle}</span>
              </Link>
              <Link
                to={`/documents/${next.slug}`}
                className="doc-pager__link doc-pager__link--next"
                aria-label={`Next service: ${next.shortTitle}`}
              >
                <span className="doc-pager__label">Next service</span>
                <span className="doc-pager__title">{next.shortTitle}</span>
              </Link>
            </nav>
          </article>

          <aside className="doc-sidebar no-print">
            <div className="side-card">
              <h2>Need help?</h2>
              <p>Ask about this checklist on WhatsApp.</p>
              <a
                href={whatsappUrl(helpMessage)}
                className="side-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ask about ${doc.title} on WhatsApp (opens WhatsApp)`}
              >
                <WhatsAppIcon />
                Ask on WhatsApp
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
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
