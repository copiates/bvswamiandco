import { Link } from 'react-router-dom';
import { HomeIcon } from './Icons';

interface LogoProps {
  /** `ink` on light surfaces, `paper` on dark surfaces. */
  tone?: 'ink' | 'paper';
  className?: string;
  onClick?: () => void;
}

/**
 * Simple home icon beside the firm name — the single link back to `/`.
 * Deliberately no monogram or external image so it cannot be mistaken for a
 * firm logo or fail to load.
 */
export function Logo({ tone = 'ink', className = '', onClick }: LogoProps) {
  return (
    <Link
      to="/"
      className={`brand-logo brand-logo--${tone} ${className}`.trim()}
      aria-label="B.V. Swami & Co., Chartered Accountants — home"
      onClick={onClick}
    >
      <HomeIcon className="brand-logo__icon" width={28} height={28} />
      <span className="brand-logo__text">
        <span className="brand-logo__name">B.V. Swami &amp; Co.</span>
        <span className="brand-logo__tagline">Chartered Accountants</span>
      </span>
    </Link>
  );
}
