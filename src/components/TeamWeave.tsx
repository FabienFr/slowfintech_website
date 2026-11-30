"use client";

import { useState } from "react";
import { Button } from "./Button";

type Discipline = { name: string; role: string };

const ROW = 64; // px (viewBox)

export function TeamWeave({ disciplines }: { disciplines: Discipline[] }) {
  const [active, setActive] = useState<number | null>(null);
  const height = disciplines.length * ROW;
  const target = height / 2;
  const current = active === null ? null : disciplines[active];

  return (
    <div>
      {/* disciplines → fils → objectif */}
      <div className="hidden items-center lg:grid lg:grid-cols-[minmax(240px,auto)_1fr_360px]">
        <ul onPointerLeave={() => setActive(null)}>
          {disciplines.map((d, i) => (
            <li key={d.name} style={{ height: ROW }} className="flex items-center">
              <button
                type="button"
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                aria-describedby="team-role"
                className={`display whitespace-nowrap pr-6 text-left text-[2rem] leading-none transition-[color,opacity,translate] duration-500 ease-out-expo ${
                  active === null ? "text-ink" : active === i ? "translate-x-1 text-accent-strong" : "text-ink opacity-30"
                }`}
              >
                {d.name}
              </button>
            </li>
          ))}
        </ul>

        <svg viewBox={`0 0 400 ${height}`} preserveAspectRatio="none" className="w-full" style={{ height }} aria-hidden="true">
          {disciplines.map((d, i) => {
            const y = ROW / 2 + i * ROW;
            const on = active === i;
            return (
              <path
                key={d.name}
                d={`M0 ${y} C 220 ${y}, 180 ${target}, 400 ${target}`}
                fill="none"
                className={`flow-path stroke-accent transition-[stroke-opacity,stroke-width] duration-500`}
                strokeOpacity={active === null ? 0.55 : on ? 1 : 0.12}
                strokeWidth={on ? 2.5 : 1.5}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {/* Objectif commun */}
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[7px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_24px_4px_var(--accent)]"
          />
          <div className="glass ml-6 rounded-3xl p-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Un seul objectif</p>
            <p className="display mt-4 text-3xl leading-tight text-ink">Des décisions climat × RSE que l’on peut expliquer.</p>
            <div className="mt-6 min-h-[5.5rem] border-t border-line pt-5" id="team-role" aria-live="polite">
              {current ? (
                <p key={current.name} className="fade-up text-[15px] leading-relaxed text-text">
                  <span className="font-medium text-accent-strong">{current.name}</span> · {current.role}
                </p>
              ) : (
                <p className="text-[15px] leading-relaxed text-muted">Survolez une discipline pour voir sa part dans l’objectif commun.</p>
              )}
            </div>
            <div className="mt-6">
              <Button href="/contact" arrow>
                Parler au Lab
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile : liste + rôles */}
      <div className="lg:hidden">
        <ul>
          {disciplines.map((d) => (
            <li key={d.name} className="rule py-5">
              <p className="display text-3xl text-ink">{d.name}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{d.role}</p>
            </li>
          ))}
        </ul>
        <div className="glass mt-8 rounded-3xl p-7">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Un seul objectif</p>
          <p className="display mt-3 text-3xl leading-tight text-ink">Des décisions climat × RSE que l’on peut expliquer.</p>
          <div className="mt-6">
            <Button href="/contact" arrow>
              Parler au Lab
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
