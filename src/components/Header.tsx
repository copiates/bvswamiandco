import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { serviceCategories } from '../content/services';
import { site } from '../content/site';
import {
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from './Icons';
import { Logo } from './Logo';

export function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownMenuRef = useRef<HTMLUListElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const focusMenuOnOpen = useRef(false);

  const closeMenus = useCallback(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, []);

  useEffect(() => {
    if (!servicesOpen && !mobileOpen) return;

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Element | null;
      if (servicesOpen && !target?.closest('.dd')) {
        setServicesOpen(false);
      }
      if (mobileOpen && !target?.closest('#nav') && !target?.closest('.menu')) {
        setMobileOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (servicesOpen) {
        setServicesOpen(false);
        dropdownButtonRef.current?.focus();
      }
      if (mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [servicesOpen, mobileOpen]);

  useEffect(() => {
    if (!servicesOpen || !focusMenuOnOpen.current) return;
    focusMenuOnOpen.current = false;
    dropdownMenuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
  }, [servicesOpen]);

  const onDropdownKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusMenuOnOpen.current = true;
      setServicesOpen(true);
    } else if (event.key === 'Escape' && servicesOpen) {
      event.preventDefault();
      setServicesOpen(false);
    }
  };

  const isServicePage = pathname.startsWith('/services/');

  return (
    <header className="site-header">
      <div className="wrap">
        <Logo onClick={closeMenus} current={pathname === '/'} />

        <button
          ref={menuButtonRef}
          type="button"
          className="menu"
          aria-expanded={mobileOpen}
          aria-controls="nav"
          onClick={() => setMobileOpen((open) => !open)}
        >
          Menu
        </button>

        <nav id="nav" className={mobileOpen ? 'open' : undefined} aria-label="Main">
          <div className={`dd${servicesOpen ? ' is-open' : ''}`} ref={dropdownRef}>
            <button
              ref={dropdownButtonRef}
              type="button"
              className={isServicePage ? 'is-active' : undefined}
              aria-expanded={servicesOpen}
              aria-controls="sub"
              onClick={() => setServicesOpen((open) => !open)}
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
                      onClick={closeMenus}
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

          <NavLink to="/about" onClick={closeMenus}>
            About
          </NavLink>
          <NavLink to="/tax" onClick={closeMenus}>
            Tax calculator
          </NavLink>
        </nav>

        <div className="act">
          <a
            href="#map"
            title="See us on the map below"
            aria-label="Find us on the map below"
            onClick={closeMenus}
          >
            <PinIcon />
            <span>Find us</span>
          </a>
          <a
            href={`https://wa.me/${site.whatsappNumber}`}
            aria-label="WhatsApp"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenus}
          >
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </a>
          <a href={site.phoneHref} aria-label="Call" onClick={closeMenus}>
            <PhoneIcon />
            <span>Call</span>
          </a>
        </div>
      </div>
    </header>
  );
}
