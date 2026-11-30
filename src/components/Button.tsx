import Link from "@/components/Link";

const variants = {
  accent: "btn-accent hover:brightness-110",
  outline: "glass-soft text-ink hover:border-accent",
} as const;

type Variant = keyof typeof variants;

export function Button({
  href,
  children,
  variant = "accent",
  type = "button",
  className = "",
  disabled = false,
  arrow = false,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  type?: "button" | "submit";
  className?: string;
  disabled?: boolean;
  arrow?: boolean;
}) {
  const classes = `group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-[filter,border-color,transform] duration-300 ease-out-expo active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow ? <Arrow /> : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled}>
      {content}
    </button>
  );
}

/** Flèche qui se renouvelle au survol (sort à droite, revient par la gauche) : un seul SVG, animé en CSS (.arrow). */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={`arrow h-4 w-4 shrink-0 ${className}`}>
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 text-[15px] font-medium text-accent-strong">
      <span className="link-draw">{children}</span>
      <Arrow />
    </Link>
  );
}
