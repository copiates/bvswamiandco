import { Link } from 'react-router-dom';
import { HomeIcon } from './Icons';

interface LogoProps {
  onClick?: () => void;
  /** True on the home page so the brand is marked as the current page. */
  current?: boolean;
}

/**
 * Header brand: home icon + firm name linking to `/`. This is the only place
 * the home icon is used.
 */
export function Logo({ onClick, current = false }: LogoProps) {
  return (
    <Link
      className="brand"
      to="/"
      onClick={onClick}
      aria-current={current ? 'page' : undefined}
    >
      <HomeIcon />
      <span className="name">
        B.V. Swami &amp; Co.
        <small>Chartered Accountants</small>
      </span>
    </Link>
  );
}
