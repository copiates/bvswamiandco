import { Link } from 'react-router-dom';
import { serviceCategories } from '../content/services';
import { site } from '../content/site';
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from './Icons';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <h2>Contact us</h2>
          <p className="info">
            <MapPinIcon />
            <span>
              No 3440, G-1, SR Harmony, 4th Cross, 10th Main Rd,
              <br />
              Indiranagar, Bengaluru-560038
            </span>
          </p>
          <p className="info">
            <PhoneIcon />
            <a href={site.phoneHref}>
              <u>{site.phoneDisplay}</u>
            </a>
          </p>
          <p className="info">
            <MailIcon />
            <a href={`mailto:${site.email}`}>
              <u>{site.email}</u>
            </a>
          </p>
          <p className="info">
            <ClockIcon />
            <span>{site.hours}</span>
          </p>
          <p className="links">
            {serviceCategories.map((category) => (
              <Link key={category.id} to={category.path}>
                {category.shortLabel}
              </Link>
            ))}
            <Link to="/about">About</Link>
            <Link to="/tax">Tax calculator</Link>
          </p>
        </div>

        <div id="map">
          <iframe
            title="Map to B.V. Swami & Co."
            loading="lazy"
            src="https://www.google.com/maps?q=SR+Harmony,+4th+Cross,+10th+Main+Rd,+Indiranagar,+Bengaluru+560038&output=embed"
          />
          <p>
            <a href={site.mapsUrl}>
              <u>Get directions</u>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
