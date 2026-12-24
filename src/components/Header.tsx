import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { Link, NavLink } from 'react-router-dom';
import { serviceCategories, allServices } from '../content/services';
import { site, whatsappUrl } from '../content/site';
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
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownMenuRef = useRef<HTMLDivElement>(null);
  const focusMenuOnOpen = useRef(false);
  const mobileNavRef = useRef<HTMLElement>(null);

  const closeMenus = useCallback(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, []);

  const closeServices = useCallback((restoreFocus = false) => {
    setServicesOpen(false);
    if (restoreFocus) dropdownButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeServices(true);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [servicesOpen, closeServices]);

  useEffect(() => {
    if (!servicesOpen || !focusMenuOnOpen.current) return;
    focusMenuOnOpen.current = false;
    dropdownMenuRef.current
      ?.querySelector<HTMLAnchorElement>('a')
      ?.focus();
  }, [servicesOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        document.getElementById('nav-toggle')?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.classList.toggle('nav-open', mobileOpen || servicesOpen);
    return () => document.body.classList.remove('nav-open');
  }, [mobileOpen, servicesOpen]);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `nav-link${isActive ? ' nav-link--active' : ''}`;

  const openServicesWithKeyboard = () => {
    focusMenuOnOpen.current = true;
    setServicesOpen(true);
  };

  const onDropdownButtonKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      openServicesWithKeyboard();
    } else if (event.key === 'Escape' && servicesOpen) {
      event.preventDefault();
      closeServices(true);
    }
  };

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar__inner">
          <Link to="/tax" className="topbar__link">
            Income Tax Calculator for Tax Year 2026-27
          </Link>
        </div>
      </div>

      <div className="navbar">
        <div className="container navbar__inner">
          <Logo tone="ink" onClick={closeMenus} />

          <nav className="nav-desktop" aria-label="Primary">
            <NavLink to="/" end className={navClass} onClick={closeMenus}>
              Home
            </NavLink>

            <div
              className={`nav-dropdown${servicesOpen ? ' is-open' : ''}`}
              ref={dropdownRef}
            >
              <button
                ref={dropdownButtonRef}
                type="button"
                className="nav-link nav-dropdown__button"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onClick={() => setServicesOpen((open) => !open)}
                onKeyDown={onDropdownButtonKeyDown}
              >
                Services
                <ChevronDownIcon
                  className="nav-dropdown__chevron"
                  width={15}
                  height={15}
                />
              </button>
              <div id="services-menu" ref={dropdownMenuRef} className="nav-dropdown__menu">
                <Link to="/services" className="nav-dropdown__all" onClick={closeMenus}>
                  All services
                  <span>{allServices.length}</span>
                </Link>
                <ul className="nav-dropdown__list">
                  {serviceCategories.map((category) => (
                    <li key={category.id}>
                      <Link
                        to={category.path}
                        className="nav-dropdown__item"
                        onClick={closeMenus}
                      >
                        <span className="nav-dropdown__item-title">
                          {category.title}
                        </span>
                        <span className="nav-dropdown__item-count">
                          {category.items.length} services
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <NavLink to="/about" className={navClass} onClick={closeMenus}>
              About
            </NavLink>
          </nav>

          <div className="navbar__actions">
            <a
              href={site.phoneHref}
              className="navbar__phone"
              aria-label={`Call ${site.phoneDisplay}`}
            >
              <PhoneIcon width={16} height={16} />
              <span>{site.phoneDisplay}</span>
            </a>
            <a
              href={whatsappUrl(
                'Hello B.V. Swami & Co., I have an enquiry.',
              )}
              className="btn btn--whatsapp btn--sm navbar__whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with B.V. Swami & Co. on WhatsApp (opens WhatsApp)"
            >
              <WhatsAppIcon width={16} height={16} />
              <span>WhatsApp</span>
            </a>
            <button
              id="nav-toggle"
              type="button"
              className="nav-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? (
                <CloseIcon width={22} height={22} />
              ) : (
                <MenuIcon width={22} height={22} />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav"
            ref={mobileNavRef}
            className="mobile-nav"
            aria-label="Mobile"
          >
            <div className="container mobile-nav__inner">
              <NavLink to="/" end className={navClass} onClick={closeMenus}>
                Home
              </NavLink>
              <NavLink to="/about" className={navClass} onClick={closeMenus}>
                About
              </NavLink>
              <div className="mobile-nav__group">
                <span className="mobile-nav__label">Services</span>
                <NavLink
                  to="/services"
                  end
                  className="mobile-nav__sublink mobile-nav__sublink--all"
                  onClick={closeMenus}
                >
                  All services
                </NavLink>
                {serviceCategories.map((category) => (
                  <NavLink
                    key={category.path}
                    to={category.path}
                    className="mobile-nav__sublink"
                    onClick={closeMenus}
                  >
                    {category.title}
                  </NavLink>
                ))}
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
