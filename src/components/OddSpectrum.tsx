"use client";

import { useState } from "react";
import { cssVars } from "@/lib/style";
import { pinnedStickyClass, pinnedTrackClass, usePinnedSteps, useReveal } from "./motion";

type Odd = { n: string; title: string; short: string; text: string; color: string };

const TOTAL = 17;

/** Couleur officielle de l'ODD, assombrie vers le marine en bas pour rester dans la palette et garder le texte lisible. */
const tone = (color: string) => `linear-gradient(165deg, ${color} 0%, color-mix(in oklab, ${color} 55%, #0f172a) 100%)`;

/**
 * Les 17 Objectifs de développement durable en lames verticales.
 * Les 4 ODD prioritaires montent en colonnes ; la colonne active s'élargit et révèle son texte.
 * Grand écran : le spectre est épinglé et le défilement ouvre les colonnes une à une. Le survol reprend la main hors épinglage.
 */
export function OddSpectrum({ items }: { items: readonly Odd[] }) {
  const [active, setActive] = useState<string>(items[items.length - 1].n);
  const [ref, state] = useReveal<HTMLDivElement>();
  const byNumber = new Map(items.map((o) => [Number(o.n), o]));
  const { trackRef, pinned, scrollToStep, trackStyle } = usePinnedSteps(items.length, {
    onStep: (index) => setActive(items[index].n),
  });

  // Épinglé : un clic ou le focus clavier fait défiler jusqu'à l'objectif ; le survol ne change rien (le défilement décide)
  const choose = (n: string) => {
    if (pinned) scrollToStep(items.findIndex((o) => o.n === n));
    else setActive(n);
  };

  return (
    <div ref={trackRef} className={pinnedTrackClass} style={trackStyle}>
      <div ref={ref} data-state={state} className={`odd-spectrum lg:flex lg:flex-col lg:justify-center ${pinnedStickyClass}`}>
        {/* Grand écran : accordéon horizontal */}
        <div className="hidden h-[500px] gap-2 lg:flex">
          {Array.from({ length: TOTAL }, (_, k) => {
            const n = k + 1;
            const odd = byNumber.get(n);
            const stagger = cssVars({ "--i": k });

            if (!odd) {
              return (
                <div key={n} className="flex flex-[0.35] flex-col" aria-hidden="true">
                  <div className="flex flex-1 items-end">
                    <span className="spectrum-bar block h-[14%] w-full rounded-full bg-line" style={stagger} />
                  </div>
                  <span className="mt-3 text-center text-[11px] tabular-nums text-muted">{n}</span>
                </div>
              );
            }

            const on = odd.n === active;
            return (
              <div
                key={n}
                className={`flex flex-col transition-[flex-grow] duration-700 ease-out-expo motion-reduce:transition-none ${on ? "flex-[5]" : "flex-[1]"}`}
              >
                <button
                  type="button"
                  aria-expanded={on}
                  onPointerEnter={() => {
                    if (!pinned) setActive(odd.n);
                  }}
                  onFocus={() => choose(odd.n)}
                  onClick={() => choose(odd.n)}
                  className="relative flex-1 overflow-hidden rounded-3xl text-left text-white"
                >
                  <span className="spectrum-bar absolute inset-0 rounded-3xl" style={cssVars({ "--i": k }, { background: tone(odd.color) })} aria-hidden="true" />
                  {/* Reflet, comme sur le verre des modales */}
                  <span className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-white/15 via-transparent to-black/20" aria-hidden="true" />

                  <span
                    className={`display absolute left-5 top-5 tabular-nums transition-[font-size] duration-700 ease-out-expo ${on ? "text-8xl" : "text-5xl"}`}
                  >
                    {odd.n}
                  </span>

                  {/* Libellé vertical, visible quand la colonne est repliée */}
                  <span
                    aria-hidden={on}
                    className={`absolute bottom-6 left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.2em] text-white/85 [writing-mode:vertical-rl] transition-opacity ${
                      on ? "opacity-0 duration-150" : "opacity-100 delay-300 duration-500"
                    }`}
                  >
                    {odd.short}
                  </span>

                  {/* Contenu, largeur fixe pour ne pas se recomposer pendant l'ouverture */}
                  <span
                    className={`absolute bottom-0 left-0 block w-[380px] p-8 transition-[opacity,translate] ease-out-expo ${
                      on ? "translate-y-0 opacity-100 delay-300 duration-700" : "translate-y-3 opacity-0 duration-150"
                    }`}
                  >
                    <span className="block text-[12px] uppercase tracking-[0.2em] text-white/70">Objectif {odd.n}</span>
                    <span className="display mt-3 block text-4xl leading-[1.05]">{odd.title}</span>
                    <span className="mt-4 block text-[15px] leading-relaxed text-white/85">{odd.text}</span>
                  </span>
                </button>
                <span className="mt-3 text-center text-[11px] font-semibold tabular-nums text-ink">
                  {n}
                </span>
              </div>
            );
          })}
        </div>

        {/* Mobile : mini-spectre décoratif, puis les 4 ODD empilés */}
        <div className="lg:hidden">
          <div className="flex h-20 items-end gap-1" aria-hidden="true">
            {Array.from({ length: TOTAL }, (_, k) => {
              const odd = byNumber.get(k + 1);
              return (
                <span
                  key={k}
                  className={`spectrum-bar block flex-1 rounded-full ${odd ? "h-full" : "h-[18%] bg-line"}`}
                  style={cssVars({ "--i": k }, { background: odd ? tone(odd.color) : undefined })}
                />
              );
            })}
          </div>
          <ul className="mt-8 space-y-3">
            {items.map((odd) => (
              <li key={odd.n} className="relative overflow-hidden rounded-3xl p-7 text-white" style={{ background: tone(odd.color) }}>
                <span className="display block text-6xl tabular-nums">{odd.n}</span>
                <span className="display mt-4 block text-3xl leading-tight">{odd.title}</span>
                <span className="mt-3 block text-[15px] leading-relaxed text-white/85">{odd.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
