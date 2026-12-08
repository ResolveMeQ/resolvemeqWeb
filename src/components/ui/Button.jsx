import { Link } from "react-router-dom";

const variants = {
  primary: "btn-primary",
  accent: "btn-accent",
  secondary: "btn-secondary",
  onDark: "btn-on-dark",
  ink: "btn-ink",
  ghost: "btn-ghost",
};

export default function Button({
  as,
  to,
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const classes = `${variants[variant] || variants.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  const Tag = as || "button";
  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  );
}
