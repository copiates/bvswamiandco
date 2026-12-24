import { Link } from 'react-router-dom';
import { ArrowRightIcon, CalculatorIcon } from '../components/Icons';

export function NotFoundPage() {
  return (
    <section className="section not-found">
      <div className="container not-found__inner">
        <p className="not-found__code">404</p>
        <h1>Page not found</h1>
        <p>
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--primary">
            Go back to Home
            <ArrowRightIcon width={16} height={16} />
          </Link>
          <Link to="/tax" className="btn btn--outline">
            <CalculatorIcon width={17} height={17} />
            Tax calculator
          </Link>
        </div>
      </div>
    </section>
  );
}
