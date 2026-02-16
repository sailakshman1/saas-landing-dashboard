export default function Button({
  variant = "primary",
  type = "button",
  className = "",
  children,
  href,
  ...props
}) {
  const base =
    "inline-flex cursor-pointer items-center justify-center rounded-[5px] px-7 py-3 text-sm font-normal leading-[1.43] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-accent,#FFFFFF)]";
  const variants = {
    primary:
      "bg-[linear-gradient(132deg,rgba(255,152,152,1)_0%,rgba(128,84,255,1)_100%)] text-[#FFFFFF] hover:opacity-95 focus-visible:outline-[#FFFFFF]",
    secondary:
      "bg-[var(--panel-bg,#18181C)] text-[var(--text-muted,#9E9E9E)] hover:bg-[var(--button-secondary-hover,#222228)] hover:text-[var(--button-secondary-hover-text,#FFFFFF)]",
    dark: "bg-[var(--panel-bg-soft,#000000)] text-[var(--text-primary,#FFFFFF)] hover:bg-[var(--button-dark-hover,#1A1A1F)] hover:text-[var(--button-dark-hover-text,#FFFFFF)]",
  };
  const combined =
    `${base} ${variants[variant] || variants.primary} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={combined} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={combined} {...props}>
      {children}
    </button>
  );
}
