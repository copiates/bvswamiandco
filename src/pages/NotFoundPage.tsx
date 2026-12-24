import { Link } from 'react-router-dom';
import { ServiceDirectory } from '../components/ServiceDirectory';

export function NotFoundPage() {
  return (
    <>
      <section className="page-head not-found-head">
        <div className="container page-head__inner">
          <h1>404 - Page Not Found</h1>
          <p className="page-head__desc">
            The page you are looking for doesn&apos;t exist or has been moved.
          </p>
          <Link to="/" className="btn btn--primary not-found-head__button">
            Go back to Home
          </Link>
        </div>
      </section>

      <section
        className="section directory-section"
        aria-labelledby="not-found-services"
      >
        <div className="container">
          <div className="section-heading">
            <h2 id="not-found-services">Services</h2>
          </div>
          <ServiceDirectory />
        </div>
      </section>
    </>
  );
}
