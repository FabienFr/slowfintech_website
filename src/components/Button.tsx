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

/** Flèche qui se renouvelle au survol : l'une sort à droite, l'autre entre par la gauche. */
export function Arrow({ className = "" }: { className?: string }) {
  const path = (
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  );
  return (
    <span aria-hidden="true" className={`relative inline-flex h-4 w-4 overflow-hidden ${className}`}>
      <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-full">
        {path}
      </svg>
      <svg viewBox="0 0 16 16" className="absolute inset-0 h-4 w-4 -translate-x-full transition-transform duration-500 ease-out-expo group-hover:translate-x-0">
        {path}
      </svg>
    </span>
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
