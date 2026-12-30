"use client";

import { useState } from "react";
import { useTween } from "./motion";

// Valeurs illustratives, affichées comme telles : elles montrent la logique de l'outil, pas un résultat client.
const scenarios = {
  "1.5": { label: "+1,5 °C", score: 74, margin: 4, sectors: [22, 34, 18, 29] },
  "2": { label: "+2 °C", score: 58, margin: 11, sectors: [37, 55, 29, 44] },
  "3": { label: "+3 °C", score: 36, margin: 23, sectors: [61, 79, 47, 66] },
} as const;

type Key = keyof typeof scenarios;

// Ordre explicite : JavaScript trie les clés entières ("2", "3") avant "1.5".
const order: Key[] = ["1.5", "2", "3"];

const sectorNames = ["Immobilier", "Agriculture", "Logistique", "Industrie"];

export function ClimateScenario({ kicker = "Scénario climatique" }: { kicker?: string }) {
  const [key, setKey] = useState<Key>("2");
  const scenario = scenarios[key];
  const score = useTween(scenario.score);
  const margin = useTween(scenario.margin);
  const activeIndex = order.indexOf(key);

  return (
    <figure className="glass rounded-3xl p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">{kicker}</p>
          <p className="mt-1 text-[15px] font-medium text-ink">Exposition climatique d’un portefeuille</p>
        </div>
        <span className="badge-accent gap-2 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em]">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          Illustration
        </span>
      </div>

      {/* Sélecteur : la pastille glisse d'un scénario à l'autre */}
      <div className="relative mt-6 grid grid-cols-3 rounded-full border border-line p-1" role="group" aria-label="Scénario de réchauffement">
        <span
          aria-hidden="true"
          className="btn-accent absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full transition-transform duration-500 ease-out-expo"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
        {order.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={k === key}
            onClick={() => setKey(k)}
            className={`relative h-9 rounded-full text-[13px] font-medium tabular-nums transition-colors duration-300 ${
              k === key ? "text-on-accent" : "text-muted hover:text-ink"
            }`}
          >
            {scenarios[k].label}
          </button>
        ))}
      </div>

      <div className="mt-7 grid grid-cols-2 gap-6 border-b border-line pb-6" aria-live="polite">
        <div>
          <p className="text-[12px] text-muted">Score de résilience</p>
          <p className="display mt-1 text-5xl tabular-nums text-ink">
            {Math.round(score)}
            <span className="text-2xl text-muted">/100</span>
          </p>
        </div>
        <div>
          <p className="text-[12px] text-muted">Marge à horizon 2050</p>
          <p className="display mt-1 text-5xl tabular-nums text-accent-strong">−{Math.round(margin)}&nbsp;%</p>
        </div>
      </div>

      <ul className="mt-6 space-y-4">
        {sectorNames.map((name, i) => (
          <li key={name}>
            <div className="flex justify-between text-[13px]">
              <span className="text-text">{name}</span>
              <span className="tabular-nums text-muted">{scenario.sectors[i]} %</span>
            </div>
            <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--accent-to)] to-[var(--accent-from)] transition-[width] duration-1000 ease-out-expo motion-reduce:transition-none"
                style={{ width: `${scenario.sectors[i]}%`, transitionDelay: `${i * 70}ms` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <figcaption className="mt-6 text-[11px] leading-relaxed text-muted">
        Part d’actifs exposés à un aléa physique majeur, par secteur. Données fictives à visée pédagogique.
      </figcaption>
    </figure>
  );
}
