import { Link } from "react-router-dom";

export function LogoMark({ className = "h-8 w-8", title = "ResolveMeQ" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
    >
      <circle cx="30" cy="30" r="18" stroke="currentColor" strokeWidth="6" />
      <path
        d="M42 42 L54 54"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M22 30h16"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ to = "/", className = "" }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2.5 text-ink ${className}`}
      aria-label="ResolveMeQ home"
    >
      <LogoMark className="h-8 w-8 text-brand" />
      <span className="font-sans text-lg font-semibold tracking-tight">ResolveMeQ</span>
    </Link>
  );
}
