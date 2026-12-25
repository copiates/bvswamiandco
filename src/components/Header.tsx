import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { serviceCategories } from '../content/services';
import { site, whatsappLink } from '../content/site';
import { PhoneIcon, WhatsAppIcon } from './Icons';
import { Logo } from './Logo';

export function Header() {
  const { pathname } = useLocation();
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownMenuRef = useRef<HTMLUListElement>(null);
  const focusMenuOnOpen = useRef(false);
  const hoverOpened = useRef(false);

  const closeServices = useCallback(() => {
    hoverOpened.current = false;
    setServicesOpen(false);
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest('.dd')) closeServices();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      closeServices();
      dropdownButtonRef.current?.focus();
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
    dropdownMenuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
  }, [servicesOpen]);

  const onDropdownKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      hoverOpened.current = false;
      focusMenuOnOpen.current = true;
      setServicesOpen(true);
    } else if (event.key === 'Escape' && servicesOpen) {
      event.preventDefault();
      closeServices();
    }
  };

  const onServicesClick = (event: ReactMouseEvent<HTMLButtonElement>) => {
    // Keyboard activation always toggles. A mouse click made while the menu
    // was opened by hovering pins it open; the next click closes it.
    if (event.detail === 0) {
      hoverOpened.current = false;
      setServicesOpen((open) => !open);
      return;
    }
    if (hoverOpened.current) {
      hoverOpened.current = false;
      return;
    }
    setServicesOpen((open) => !open);
  };

  const onServicesPointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || servicesOpen) return;
    hoverOpened.current = true;
    setServicesOpen(true);
  };

  const onServicesPointerLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (hoverOpened.current) {
      hoverOpened.current = false;
      setServicesOpen(false);
    }
  };

  const isServicePage = pathname.startsWith('/services/');
  const navClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'is-active' : undefined;

  return (
    <header className="site-header">
      <div className="tax-banner">
        <div className="wrap">
          <Link to="/tax" onClick={closeServices}>
            Updated for Tax Year 2026-27, The Income Tax Calculator is now live!
          </Link>
        </div>
      </div>

      <div className="main-header">
        <div className="wrap main-header__inner">
          <Logo onClick={closeServices} current={pathname === '/'} />

          <nav className="main-nav" aria-label="Main">
            <NavLink to="/" end className={navClass} onClick={closeServices}>
              Home
            </NavLink>

            <div
              className={`dd${servicesOpen ? ' is-open' : ''}`}
              ref={dropdownRef}
              onPointerEnter={onServicesPointerEnter}
              onPointerLeave={onServicesPointerLeave}
            >
              <button
                ref={dropdownButtonRef}
                type="button"
                className={isServicePage ? 'is-active' : undefined}
                aria-expanded={servicesOpen}
                aria-controls="sub"
                onClick={onServicesClick}
                onKeyDown={onDropdownKeyDown}
              >
                Services <span aria-hidden="true">▾</span>
              </button>
              <ul id="sub" ref={dropdownMenuRef}>
                {serviceCategories.map((category) => {
                  const active = pathname === category.path;
                  return (
                    <li key={category.id}>
                      <Link
                        to={category.path}
                        onClick={closeServices}
                        className={active ? 'is-active' : undefined}
                        aria-current={active ? 'page' : undefined}
                      >
                        {category.title}
                        <small>{category.navDescription}</small>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <NavLink to="/about" className={navClass} onClick={closeServices}>
              About
            </NavLink>
          </nav>

          <div className="header-actions">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with B.V. Swami & Co. on WhatsApp (opens WhatsApp)"
            >
              <WhatsAppIcon />
              <span>WhatsApp</span>
            </a>
            <a href={site.phoneHref} aria-label={`Call ${site.phoneDisplay}`}>
              <PhoneIcon />
              <span>{site.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="practice-band">
        <div className="wrap practice-band__inner">
          <p className="practice-name">B.V. Swami &amp; Co, Chartered Accountants</p>
          <a
            className="practice-address"
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.address} — open in Google Maps`}
          >
            {site.address}
          </a>
        </div>
      </div>
    </header>
  );
}
