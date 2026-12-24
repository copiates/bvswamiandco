import { Link } from 'react-router-dom';
import { site } from '../content/site';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Brand mark + wordmark. Pure SVG/CSS so it can never 404 like the original
 * image asset did.
 */
export function Logo({ variant = 'light', className = '' }: LogoProps) {
  return (
    <Link
      to="/"
      className={`brand-logo brand-logo--${variant} ${className}`.trim()}
      aria-label={`${site.legalName} — home`}
    >
      <svg
        className="brand-logo__mark"
        viewBox="0 0 48 48"
        role="img"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="48" height="48" rx="12" fill="#ffffff" />
        <rect
          x="1"
          y="1"
          width="46"
          height="46"
          rx="11"
          fill="none"
          stroke="#bfdbfe"
          strokeWidth="1.5"
        />
        <text
          x="24"
          y="29.5"
          textAnchor="middle"
          fontFamily="'DM Sans Variable', 'DM Sans', Arial, sans-serif"
          fontSize="19"
          fontWeight="800"
          letterSpacing="-1.2"
          fill="#1e3a8a"
        >
          BV
        </text>
        <rect x="13" y="35.5" width="22" height="3" rx="1.5" fill="#f43f5e" />
      </svg>
      <span className="brand-logo__text">
        <span className="brand-logo__name">B.V. Swami &amp; Co.</span>
        <span className="brand-logo__tagline">Chartered Accountants</span>
      </span>
    </Link>
  );
}
