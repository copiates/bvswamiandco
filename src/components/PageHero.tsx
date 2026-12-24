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
  children?: ReactNode;
}

/** Inner-page header: breadcrumb, serif title and optional factual description. */
export function PageHero({ title, description, crumbs, children }: PageHeroProps) {
  return (
    <section className="page-head">
      <div className="container page-head__inner">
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
        <h1>{title}</h1>
        {description && <p className="page-head__desc">{description}</p>}
        {children}
      </div>
    </section>
  );
}
