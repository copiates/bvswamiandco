import { Link } from 'react-router-dom';
import { site, whatsappUrl } from '../content/site';
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './Icons';
import { Logo } from './Logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo variant="light" />
            <p className="footer-brand__text">
              A professionally managed chartered accountancy firm in Bengaluru,
              serving clients with audit, taxation, registration, finance and
              advisory expertise since {site.established}.
            </p>
            <a
              href={whatsappUrl(
                'Hello B.V. Swami & Co., I would like to discuss a requirement.',
              )}
              className="btn btn--whatsapp btn--sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon width={17} height={17} />
              Chat with us
            </a>
          </div>

          <div className="footer-col">
            <h3 className="footer-col__title">Quick Links</h3>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Our Team</Link>
              </li>
              <li>
                <Link to="/tax">Income Tax Calculator</Link>
              </li>
              <li>
                <Link to="/services/registration">Registration Services</Link>
              </li>
              <li>
                <Link to="/services/filing">Filing Services</Link>
              </li>
              <li>
                <Link to="/services/financial-services">Financial Services</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-col--contact">
            <h3 className="footer-col__title">Contact Us</h3>
            <ul className="footer-contact">
              <li>
                <MapPinIcon width={18} height={18} />
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {site.address}
                </a>
              </li>
              <li>
                <PhoneIcon width={18} height={18} />
                <a href={site.phoneHref}>{site.phoneDisplay}</a>
              </li>
              <li>
                <MailIcon width={18} height={18} />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <ClockIcon width={18} height={18} />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p className="footer-bottom__note">
            Information on this website is for general awareness and does not
            constitute professional advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
