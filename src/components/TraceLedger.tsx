"use client";

import { useEffect, useState } from "react";
import { pinnedStickyClass, pinnedTrackClass, usePinnedSteps, useReveal } from "./motion";

export type Guarantee = {
  title: string;
  text: string;
  /** Libellé et valeur de la ligne correspondante dans le registre */
  log: [label: string, value: string];
};

const STEP_MS = 520;
/** Défilement consacré à chaque étape du registre sur grand écran, en % de hauteur d'écran. */
const SCROLL_PER_STEP = 30;
const times = ["09:41:02", "09:41:03", "09:41:05", "09:41:06"];

/**
 * Les garanties à gauche, un registre de décision à droite qui s'inscrit ligne par ligne.
 * Survoler une garantie surligne sa ligne dans le registre, et inversement.
 * Grand écran : la section est épinglée et chaque cran de défilement inscrit une ligne (puis l'empreinte et le tampon),
 * en surlignant la garantie correspondante. Ailleurs, le registre s'inscrit seul à l'entrée dans l'écran.
 */
export function TraceLedger({ items }: { items: Guarantee[] }) {
  const count = items.length;
  const [hover, setHover] = useState<number | null>(null);
  const [ref, state] = useReveal<HTMLDivElement>({ threshold: 0.4 });
  // Étapes : 1 à count = lignes, count + 1 = empreinte, count + 2 = tampon
  const [step, setStep] = useState(0);
  const { trackRef, pinned, trackStyle } = usePinnedSteps(count + 2, {
    perStep: SCROLL_PER_STEP,
    onStep: (index) => setStep(index + 1),
  });

  useEffect(() => {
    if (pinned || state !== "shown") return;
    let n = 0;
    let timer = 0;
    const tick = () => {
      n += 1;
      setStep(n);
      if (n < count + 2) timer = window.setTimeout(tick, STEP_MS);
    };
    timer = window.setTimeout(tick, 250);
    return () => window.clearTimeout(timer);
  }, [pinned, state, count]);

  // Rendu serveur, ou déjà visible au chargement (hors épinglage) : registre complet
  const revealed = !pinned && state === "idle" ? count + 2 : step;
  // Garantie mise en avant : celle survolée, sinon (épinglé) la dernière ligne inscrite
  const lit = hover ?? (pinned && step >= 1 && step <= count ? step - 1 : null);
  const done = revealed >= count + 1;
  const stamped = revealed >= count + 2;

  return (
    <div ref={trackRef} className={pinnedTrackClass} style={trackStyle}>
      <div className={`grid grid-cols-1 gap-16 overflow-x-clip lg:grid-cols-12 lg:overflow-x-visible lg:items-center ${pinnedStickyClass}`}>
        {/* Garanties */}
        <ol className="min-w-0 lg:col-span-6">
          {items.map((item, i) => (
            <li
              key={item.title}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
              className="rule group grid grid-cols-[2.5rem_1fr] gap-4 py-7"
            >
              <span className={`pt-2 text-[13px] tabular-nums transition-colors ${lit === i ? "text-accent-strong" : "text-muted"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3
                  className={`display text-3xl sm:text-4xl transition-[color,translate] duration-500 ease-out-expo ${
                    lit === i ? "translate-x-1 text-accent-strong" : "text-ink"
                  }`}
                >
                  {item.title}
                </h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* Registre */}
        <div ref={ref} className="relative min-w-0 lg:col-span-6">
          <figure className="glass glass-flip rounded-3xl p-7 font-mono text-[13px] sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Registre de décision</p>
                <p className="mt-2 font-sans text-[17px] font-medium text-ink">Dossier A-2047 · Crédit professionnel</p>
              </div>
              <span className="badge-accent shrink-0 px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.16em]">Illustration</span>
            </div>

            <ul className="mt-7 border-t border-dashed border-line">
              {items.map((item, i) => {
                const shown = i < revealed;
                const on = lit === i;
                return (
                  <li
                    key={item.title}
                    onPointerEnter={() => setHover(i)}
                    onPointerLeave={() => setHover(null)}
                    className={`-mx-3 grid grid-cols-[1.25rem_1fr_auto] items-center gap-x-3 rounded-lg border-b border-dashed border-line px-3 py-4 transition-[opacity,translate,background-color] duration-500 ease-out-expo ${
                      shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                    } ${on ? "bg-accent-soft" : ""}`}
                  >
                    <CheckMark drawn={shown} />
                    <span className="min-w-0">
                      <span className="block text-ink">{item.log[0]}</span>
                      <span className="block truncate text-muted">{item.log[1]}</span>
                    </span>
                    <span className="tabular-nums text-muted">{times[i % times.length]}</span>
                  </li>
                );
              })}
            </ul>

            <div
              className={`mt-6 flex items-center gap-4 pr-24 transition-opacity duration-700 sm:pr-28 ${done ? "opacity-100" : "opacity-0"}`}
            >
              <span className="text-muted">Empreinte</span>
              <span className="truncate tabular-nums text-ink">sha256 · 7f3a 9e1b … c91e</span>
            </div>
          </figure>

          {/* Tampon */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-12 right-2 transition-[opacity,scale,rotate] duration-500 ease-out-expo min-[1360px]:-right-10 ${
              stamped ? "rotate-[-12deg] scale-100 opacity-100" : "rotate-[-30deg] scale-150 opacity-0"
            }`}
          >
            <Stamp />
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckMark({ drawn }: { drawn: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
      <circle cx="10" cy="10" r="9" className="fill-accent-soft stroke-accent-border" strokeWidth="1" />
      <path
        d="M6 10.5l2.6 2.6L14 7.5"
        fill="none"
        className="stroke-accent-strong transition-[stroke-dashoffset] delay-150 duration-500 ease-out-expo"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="14"
        strokeDashoffset={drawn ? 0 : 14}
      />
    </svg>
  );
}

/** Tampon circulaire, texte sur un cercle. */
function Stamp() {
  return (
    <svg viewBox="0 0 140 140" className="h-32 w-32 sm:h-36 sm:w-36">
      <defs>
        <path id="stamp-circle" d="M70 70 m-50 0 a50 50 0 1 1 100 0 a50 50 0 1 1 -100 0" />
      </defs>
      <circle cx="70" cy="70" r="66" fill="none" className="stroke-accent" strokeWidth="2" />
      <circle cx="70" cy="70" r="60" fill="none" className="stroke-accent" strokeWidth="0.8" strokeDasharray="2 3" />
      <text className="fill-accent font-sans text-[11px] font-semibold uppercase" letterSpacing="3.2">
        <textPath href="#stamp-circle">Conforme · Tracé · Souverain ·</textPath>
      </text>
      <text x="70" y="66" textAnchor="middle" className="fill-accent font-display text-[26px] font-semibold">
        Slow
      </text>
      <text x="70" y="88" textAnchor="middle" className="fill-accent font-sans text-[10px] font-semibold uppercase" letterSpacing="2">
        by design
      </text>
    </svg>
  );
}
