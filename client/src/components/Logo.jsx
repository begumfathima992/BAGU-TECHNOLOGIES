import { Link } from "react-router-dom";

// Codexa mark: an orange tile with a white "C" and cursor dot.
export function LogoMark({ className = "brand-mark" }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="10" fill="var(--color-orange)" />
      <path d="M25.5 13.6A9 9 0 1 0 25.5 26.4" fill="none" stroke="#fff" strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="28.4" cy="20" r="2.6" fill="#fff" />
    </svg>
  );
}

export default function Logo({ onClick }) {
  return (
    <Link className="brand" to="/" aria-label="Codexa home" onClick={onClick}>
      <LogoMark />
      <span className="brand-name">Codexa</span>
    </Link>
  );
}
