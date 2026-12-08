import { Link } from "react-router-dom";

const TICKET =
  "M11 9H53A8 8 0 0 1 61 17V25.5A6.5 6.5 0 0 0 61 38.5V47A8 8 0 0 1 53 55H11A8 8 0 0 1 3 47V38.5A6.5 6.5 0 0 0 3 25.5V17A8 8 0 0 1 11 9ZM22.51 29.99L28 35.49L41.49 21.99A4.25 4.25 0 0 1 47.51 28.01L31.01 44.51A4.25 4.25 0 0 1 24.99 44.51L16.49 36.01A4.25 4.25 0 0 1 22.51 29.99Z";

export function LogoMark({ className = "h-7 w-7", title }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path fillRule="evenodd" d={TICKET} fill="currentColor" />
    </svg>
  );
}

export function Logo({ to = "/", className = "", markClassName = "h-7 w-7" }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2.5 text-ink ${className}`}
      aria-label="ResolveMeQ home"
    >
      <LogoMark className={markClassName} />
      <span className="font-display text-[19px] font-semibold tracking-[-0.02em]">ResolveMeQ</span>
    </Link>
  );
}
