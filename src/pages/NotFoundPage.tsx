import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';

export function NotFoundPage() {
  return (
    <>
      <PageHero
        title="404 - Page Not Found"
        description="The page you are looking for doesn't exist or has been moved."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Page not found' }]}
      />
      <section className="page-section">
        <div className="wrap">
          <Link to="/" className="btn">
            Go back to Home
          </Link>
        </div>
      </section>
    </>
  );
}
