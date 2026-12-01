import Image from "next/image";
import Link from "@/components/Link";
import { pressReview } from "@/lib/site";
import { Arrow } from "./Button";

export function Recognitions() {
  return (
    <div>
      {/* distinctions */}
      <ul className="glass grid rounded-3xl md:grid-cols-3 md:divide-x md:divide-line">
        <Award title="Grand Prix Impact" detail="Lauréat">
          <Image src="/brand/gpi-light.png" alt="" width={104} height={120} className="h-28 w-auto object-contain dark:hidden" />
          <Image src="/brand/gpi-dark.png" alt="" width={104} height={120} className="hidden h-28 w-auto object-contain dark:block" />
        </Award>
        <Award title="Projet labellisé" detail="Finance Innovation, 2023">
          <span
            aria-hidden="true"
            className="block aspect-[300/242] h-28 bg-ink [mask:url(/brand/projet-labellise.webp)_center/contain_no-repeat]"
          />
        </Award>
        <Award title="101 Femmes Entrepreneures" detail="Nahima Selouane, reçue à Matignon">
          <Laurel />
        </Award>
      </ul>

      {/* Bandeau presse */}
      <div className="mt-16 grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-3">
          <p className="text-[12px] uppercase tracking-[0.2em] text-muted">Ils en parlent</p>
          <Link href="/articles" className="group mt-3 inline-flex items-center gap-2 text-[14px] font-medium text-accent-strong">
            <span className="link-draw">Revue de presse</span>
            <Arrow />
          </Link>
        </div>
        <div className="press-marquee relative overflow-hidden lg:col-span-9 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="press-track flex w-max gap-12 py-2">
            {/* Liste doublée pour une boucle continue ; la copie est ignorée des lecteurs d'écran */}
            {[...pressReview, ...pressReview].map((p, i) => (
              <li
                key={`${p.outlet}-${i}`}
                aria-hidden={i >= pressReview.length || undefined}
                className="flex shrink-0 items-baseline gap-3"
              >
                <span className="display whitespace-nowrap text-3xl text-ink">{p.outlet}</span>
                <span className="whitespace-nowrap text-[11px] uppercase tracking-[0.16em] text-accent-strong">{p.kind}</span>
                <span aria-hidden="true" className="ml-9 h-1.5 w-1.5 self-center rounded-full bg-line" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Award({ title, detail, children }: { title: string; detail: string; children: React.ReactNode }) {
  return (
    <li className="group flex flex-col items-center border-b border-line px-8 py-12 text-center last:border-b-0 md:border-b-0">
      <div className="flex h-32 items-center justify-center transition-transform duration-700 ease-out-expo group-hover:-translate-y-1 group-hover:scale-[1.04]">
        {children}
      </div>
      <p className="display mt-8 text-3xl leading-tight text-ink">{title}</p>
      <p className="mt-2 text-[14px] text-muted">{detail}</p>
    </li>
  );
}

function Laurel() {
  return (
    <svg viewBox="0 0 140 140" className="h-32 w-32 text-ink" aria-hidden="true">
      <circle cx="70" cy="70" r="62" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="70" cy="70" r="55" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1.5 3.5" />
      {/* Étoile */}
      <path d="M70 26l2.6 5.4 5.9.8-4.3 4.1 1 5.8L70 39.3l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z" className="fill-accent" />
      <text x="70" y="80" textAnchor="middle" className="fill-ink font-display text-[40px]">
        101
      </text>
      <line x1="48" x2="92" y1="90" y2="90" stroke="currentColor" strokeWidth="0.8" />
      <text x="70" y="101" textAnchor="middle" fill="currentColor" className="font-sans text-[7.5px] font-semibold uppercase" letterSpacing="2.4">
        Femmes
      </text>
      <text x="70" y="109" textAnchor="middle" fill="currentColor" className="font-sans text-[5.6px] font-semibold uppercase" letterSpacing="0.9">
        Entrepreneures
      </text>
    </svg>
  );
}
