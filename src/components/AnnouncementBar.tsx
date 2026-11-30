"use client";

import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { ambassadorPrice, ambassadorSeats } from "@/lib/site";
import { Arrow } from "./Button";

export function AnnouncementBar() {
  const pathname = usePathname();
  if (pathname !== "/") return null;
  return (
    <Link
      href="/tarifs"
      className="group relative z-50 flex items-center justify-center gap-3 border-b border-accent-border bg-accent-soft px-5 py-2.5 text-[13px] text-ink"
    >
      <span className="badge-accent hidden bg-transparent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] sm:inline-flex">
        Offre ambassadeur
      </span>
      <span>
        aldatoo à <strong className="font-semibold text-accent-strong">{ambassadorPrice}&nbsp;€ HT</strong>
        <span className="hidden sm:inline"> / mois pour les {ambassadorSeats} premiers</span> · sans engagement
      </span>
      <Arrow className="text-accent-strong" />
    </Link>
  );
}
