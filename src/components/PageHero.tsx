import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

export interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  title: string;
  description?: string;
  crumbs?: Crumb[];
  /** Optional badge/context line above the title. */
  kicker?: ReactNode;
  children?: ReactNode;
}

/** Inner-page header with breadcrumb, serif title and optional description. */
export function PageHero({
  title,
  description,
  crumbs,
  kicker,
  children,
}: PageHeroProps) {
  return (
    <section className="page-head">
      <div className="wrap">
        {crumbs && crumbs.length > 0 && (
          <nav className="crumbs" aria-label="Breadcrumb">
            {crumbs.map((crumb, index) => (
              <Fragment key={`${crumb.label}-${index}`}>
                {index > 0 && (
                  <span className="crumbs__sep" aria-hidden="true">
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
        {kicker && <div className="page-kicker">{kicker}</div>}
        <h1>{title}</h1>
        {description && <p className="page-desc">{description}</p>}
        {children}
      </div>
    </section>
  );
}
