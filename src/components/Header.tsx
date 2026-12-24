import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { serviceGroups, site, whatsappUrl } from '../content/site';
import {
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './Icons';
import { Logo } from './Logo';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setServicesOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [servicesOpen]);

  useEffect(() => {
    document.body.classList.toggle('nav-open', mobileOpen);
    return () => document.body.classList.remove('nav-open');
  }, [mobileOpen]);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `nav-link${isActive ? ' nav-link--active' : ''}`;

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar__inner">
          <Link to="/tax" className="topbar__link">
            <span className="topbar__pill">New</span>
            <span>
              Updated for FY 2026-27 — try our free Income Tax Calculator (AY
              2027-28)
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <div className="navbar">
        <div className="container navbar__inner">
          <Logo variant="light" />

          <nav className="nav-desktop" aria-label="Primary">
            <NavLink to="/" end className={navClass}>
              Home
            </NavLink>

            <div
              className={`nav-dropdown${servicesOpen ? ' is-open' : ''}`}
              ref={dropdownRef}
            >
              <button
                type="button"
                className="nav-link nav-dropdown__button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((open) => !open)}
              >
                Services
                <ChevronDownIcon className="nav-dropdown__chevron" width={16} height={16} />
              </button>
              <div className="nav-dropdown__menu" role="menu">
                {serviceGroups.map((group) => (
                  <NavLink
                    key={group.path}
                    to={group.path}
                    role="menuitem"
                    className="nav-dropdown__item"
                  >
                    <span className="nav-dropdown__item-title">{group.title}</span>
                    <span className="nav-dropdown__item-desc">
                      {group.description}
                    </span>
                  </NavLink>
                ))}
              </div>
            </div>

            <NavLink to="/about" className={navClass}>
              About
            </NavLink>

            <NavLink to="/tax" className={navClass}>
              Tax Calculator
            </NavLink>
          </nav>

          <div className="navbar__actions">
            <a href={site.phoneHref} className="navbar__phone" aria-label={`Call ${site.phoneDisplay}`}>
              <PhoneIcon width={17} height={17} />
              <span>{site.phoneDisplay}</span>
            </a>
            <a
              href={whatsappUrl(
                'Hello B.V. Swami & Co., I would like to know more about your services.',
              )}
              className="btn btn--whatsapp btn--sm navbar__whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon width={17} height={17} />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <CloseIcon width={24} height={24} /> : <MenuIcon width={24} height={24} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
            <div className="container mobile-nav__inner">
              <NavLink to="/" end className={navClass}>
                Home
              </NavLink>
              <NavLink to="/about" className={navClass}>
                About
              </NavLink>
              <NavLink to="/tax" className={navClass}>
                Tax Calculator
              </NavLink>
              <div className="mobile-nav__group">
                <span className="mobile-nav__label">Services</span>
                {serviceGroups.map((group) => (
                  <NavLink
                    key={group.path}
                    to={group.path}
                    className="mobile-nav__sublink"
                  >
                    {group.title}
                  </NavLink>
                ))}
              </div>
              <div className="mobile-nav__actions">
                <a href={site.phoneHref} className="btn btn--outline btn--block">
                  <PhoneIcon width={17} height={17} />
                  {site.phoneDisplay}
                </a>
                <a
                  href={whatsappUrl(
                    'Hello B.V. Swami & Co., I would like to know more about your services.',
                  )}
                  className="btn btn--whatsapp btn--block"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon width={17} height={17} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
