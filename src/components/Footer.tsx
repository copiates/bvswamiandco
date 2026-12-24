import { Link } from 'react-router-dom';
import { serviceCategories } from '../content/services';
import { site } from '../content/site';
import { ClockIcon, MailIcon, PhoneIcon } from './Icons';
import { Logo } from './Logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo tone="paper" />
          </div>

          <div className="footer-col">
            <h2 className="footer-col__title">Services</h2>
            <ul className="footer-links">
              <li>
                <Link to="/services">All services</Link>
              </li>
              {serviceCategories.map((category) => (
                <li key={category.id}>
                  <Link to={category.path}>{category.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-col__title">Quick Links</h2>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/tax">Income Tax Calculator</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-col--contact">
            <h2 className="footer-col__title">Contact Us</h2>
            <ul className="footer-contact">
              <li>
                <PhoneIcon width={17} height={17} />
                <a href={site.phoneHref}>{site.phoneDisplay}</a>
              </li>
              <li>
                <MailIcon width={17} height={17} />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <ClockIcon width={17} height={17} />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} B.V. Swami &amp; Co, Chartered Accountants</p>
        </div>
      </div>
    </footer>
  );
}
