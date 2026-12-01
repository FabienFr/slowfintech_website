import Image from "next/image";

/**
 * masque CSS (bg-current),
 * bicolores = version par thème.
 */

/** Slowfintech :  « Yes future, oui au futur » */
export function Logo({ variant = "wordmark", className = "" }: { variant?: "wordmark" | "full"; className?: string }) {
  const full = variant === "full";
  return (
    <span className={`block ${className}`}>
      <span
        aria-hidden="true"
        className={`block bg-current ${
          full
            ? "aspect-[900/228] h-14 [mask:url(/brand/slowfintech.webp)_center/contain_no-repeat]"
            : "aspect-[640/89] h-[26px] [mask:url(/brand/slowfintech-wordmark.webp)_center/contain_no-repeat]"
        }`}
      />
      <span className="sr-only">Slowfintech</span>
    </span>
  );
}

/** aldatoo */
export function AldatooLogo({ className = "h-10" }: { className?: string }) {
  return (
    <span className={`relative block aspect-[700/224] ${className}`}>
      <Image src="/brand/aldatoo-light.png" alt="aldatoo" fill sizes="240px" className="object-contain dark:hidden" />
      <Image src="/brand/aldatoo-dark.png" alt="aldatoo" fill sizes="240px" className="hidden object-contain dark:block" />
    </span>
  );
}

/** Deep4Climate */
export function Deep4ClimateLogo({ className = "h-16" }: { className?: string }) {
  return (
    <span className={`relative block aspect-[420/395] ${className}`}>
      <Image src="/brand/deep4climate.png" alt="Deep4Climate" fill sizes="160px" className="object-contain" />
    </span>
  );
}

/** Distinctions */
export function Awards({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-6 ${className}`}>
      <li className="relative aspect-[260/299] h-16" title="Lauréat du Grand Prix Impact">
        <Image src="/brand/gpi-light.png" alt="Lauréat du Grand Prix Impact" fill sizes="64px" className="object-contain dark:hidden" />
        <Image src="/brand/gpi-dark.png" alt="Lauréat du Grand Prix Impact" fill sizes="64px" className="hidden object-contain dark:block" />
      </li>
      <li title="Projet labellisé Finance Innovation, 2023">
        <span
          aria-hidden="true"
          className="block aspect-[300/242] h-16 bg-ink [mask:url(/brand/projet-labellise.webp)_center/contain_no-repeat]"
        />
        <span className="sr-only">Projet labellisé Finance Innovation, 2023</span>
      </li>
    </ul>
  );
}

export function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
