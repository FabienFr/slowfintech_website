"use client";

import { useState } from "react";
import { delay } from "@/lib/style";
import { InView, useTween } from "./motion";

const domains = {
  credit: {
    label: "Crédit",
    unit: "dossiers",
    series: [38, 44, 41, 52, 49, 58, 63, 61, 70],
    compare: [
      ["Banque coopérative", 86],
      ["Établissement régional", 74],
      ["Banque en ligne", 61],
    ],
    score: 82,
  },
  assurance: {
    label: "Assurance",
    unit: "contrats",
    series: [52, 50, 55, 53, 60, 57, 64, 68, 66],
    compare: [
      ["Mutuelle engagée", 88],
      ["Assureur généraliste", 69],
      ["Bancassureur", 63],
    ],
    score: 76,
  },
  placement: {
    label: "Placement",
    unit: "portefeuilles",
    series: [30, 36, 34, 45, 51, 48, 59, 66, 72],
    compare: [
      ["Fonds Transition Énergie", 92],
      ["Fonds ISR actions", 78],
      ["Fonds obligataire vert", 71],
    ],
    score: 88,
  },
} as const;

type Domain = keyof typeof domains;
const order: Domain[] = ["credit", "assurance", "placement"];

export function SuiteBento() {
  const [key, setKey] = useState<Domain>("placement");
  const domain = domains[key];
  const active = order.indexOf(key);

  return (
    <InView>
      {/* Sélecteur de métier */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="glass-soft relative grid grid-cols-3 rounded-full p-1.5" role="group" aria-label="Métier affiché">
          <span
            aria-hidden="true"
            className="btn-accent absolute inset-y-1.5 left-1.5 w-[calc((100%-0.75rem)/3)] rounded-full transition-transform duration-500 ease-out-expo"
            style={{ transform: `translateX(${active * 100}%)` }}
          />
          {order.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={k === key}
              onClick={() => setKey(k)}
              className={`relative h-10 rounded-full px-5 text-[14px] font-medium transition-colors duration-300 sm:px-7 ${
                k === key ? "text-on-accent" : "text-muted hover:text-ink"
              }`}
            >
              {domains[k].label}
            </button>
          ))}
        </div>
        <p className="text-[13px] text-muted">
          Même outil, mêmes fonctionnalités : seules les données changent. <span className="text-[11px] uppercase tracking-[0.16em]">Illustrations</span>
        </p>
      </div>

      {/* Mosaïque */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <Tile className="sm:col-span-2 lg:col-span-4 lg:row-span-2" titles={["Tableau de bord temps réel", "Aide à la décision interactive"]}>
          <Dashboard key={key} series={domain.series} unit={domain.unit} />
        </Tile>

        <Tile className="lg:col-span-2" titles={["Analyses comparatives illimitées"]}>
          <Compare key={key} rows={domain.compare} />
        </Tile>

        <Tile className="lg:col-span-2" titles={["Analyse RSE sur mesure"]}>
          <Score key={key} value={domain.score} />
        </Tile>

        <Tile className="lg:col-span-2" titles={["Questionnaire de préférence de durabilité (KYC RSE)"]}>
          <Kyc />
        </Tile>

        <Tile className="lg:col-span-2" titles={["Conformité au devoir de conseil"]}>
          <Trace />
        </Tile>

        <Tile className="lg:col-span-2" titles={["Restitutions graphiques"]}>
          <Report />
        </Tile>

        <Tile className="lg:col-span-2" titles={["Marque blanche offerte sous 10 utilisateurs"]}>
          <WhiteLabel />
        </Tile>

        <Tile className="sm:col-span-2 lg:col-span-4" titles={["Hébergement en France et conformité RGPD", "Support prioritaire"]} row>
          <Sovereign />
        </Tile>
      </div>
    </InView>
  );
}

/* ------------------------------------------------------------------ */

function Tile({
  titles,
  children,
  className = "",
  row = false,
}: {
  titles: string[];
  children: React.ReactNode;
  className?: string;
  row?: boolean;
}) {
  return (
    <article
      className={`glass-soft group flex rounded-3xl p-6 transition-[translate,border-color] duration-500 ease-out-expo hover:-translate-y-1 hover:border-accent-border sm:p-7 ${
        row ? "flex-col gap-6 sm:flex-row sm:items-center sm:justify-between" : "flex-col"
      } ${className}`}
    >
      <ul className={row ? "shrink-0 space-y-2 sm:order-2" : "order-2 mt-6 space-y-1.5"}>
        {titles.map((t) => (
          <li key={t} className="flex items-start gap-2.5 text-[15px] font-medium leading-snug text-ink">
            <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            {t}
          </li>
        ))}
      </ul>
      <div className={row ? "sm:order-1" : "order-1 flex-1"}>{children}</div>
    </article>
  );
}

function Dashboard({ series, unit }: { series: readonly number[]; unit: string }) {
  const W = 480;
  const H = 150;
  // Échelle resserrée sur 20–80 % pour que la tendance se lise
  const [lo, hi] = [20, 80];
  const pts = series.map((v, i) => [(i / (series.length - 1)) * W, H - ((v - lo) / (hi - lo)) * H] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const last = series[series.length - 1];
  const value = useTween(last, 900);
  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[12px] text-muted">Alignement RSE des {unit}</p>
          <p className="display mt-1 text-5xl tabular-nums text-ink">
            {Math.round(value)}
            <span className="text-2xl text-muted">&nbsp;%</span>
          </p>
        </div>
        <span className="badge-accent gap-1.5 px-2.5 py-1 text-[11px]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent motion-reduce:animate-none" aria-hidden="true" />
          temps réel
        </span>
      </div>
      <svg viewBox={`0 -10 ${W} ${H + 20}`} className="mt-4 h-[150px] w-full overflow-visible" preserveAspectRatio="none" aria-hidden="true">
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1={0} x2={W} y1={H * g} y2={H * g} className="stroke-line" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={`${line} L${W} ${H} L0 ${H} Z`} className="fade-up fill-accent" fillOpacity={0.12} />
        <path d={line} fill="none" className="stroke-accent" strokeWidth={2.5} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={5} className="fill-accent" />
      </svg>
      {/* Aide à la décision : un curseur de seuil */}
      <div className="mt-4 flex items-center gap-3 text-[12px] text-muted">
        <span>Seuil d’exigence</span>
        <span className="relative h-1 flex-1 rounded-full bg-line">
          <span className="absolute inset-y-0 left-0 w-[65%] rounded-full bg-accent" />
          <span className="absolute top-1/2 left-[65%] h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent bg-[var(--glass)]" />
        </span>
        <span className="tabular-nums text-ink">65</span>
      </div>
    </div>
  );
}

function Compare({ rows }: { rows: readonly (readonly [string, number])[] }) {
  return (
    <ul className="space-y-3">
      {rows.map(([label, v], i) => (
        <li key={label} className="text-[12px]">
          <div className="flex justify-between">
            <span className={i === 0 ? "text-ink" : "text-muted"}>{label}</span>
            <span className="tabular-nums text-muted">{v}</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
            <span className={`grow-bar block h-full rounded-full ${i === 0 ? "bg-accent" : "bg-ink/30"}`} style={delay(i * 90, { width: `${v}%` })} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Score({ value }: { value: number }) {
  const v = useTween(value, 900);
  const c = 2 * Math.PI * 34;
  return (
    <div className="flex items-center gap-5">
      <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="none" className="stroke-line" strokeWidth="7" />
        <circle
          cx="40"
          cy="40"
          r="34"
          fill="none"
          className="stroke-accent"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v / 100)}
        />
      </svg>
      <div>
        <p className="display text-4xl tabular-nums text-ink">{Math.round(v)}</p>
        <p className="text-[12px] text-muted">score d’alignement</p>
      </div>
    </div>
  );
}

function Kyc() {
  const prefs = [
    ["Climat", 82],
    ["Social", 64],
    ["Gouvernance", 71],
  ] as const;
  return (
    <ul className="space-y-3.5">
      {prefs.map(([label, v], i) => (
        <li key={label} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 text-[12px]">
          <span className="text-muted">{label}</span>
          <span className="relative h-1 rounded-full bg-line">
            <span className="grow-x absolute inset-y-0 left-0 origin-left rounded-full bg-accent" style={delay(i * 120, { width: `${v}%` })} />
            <span
              className="pop absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent bg-[var(--glass)]"
              style={delay(300 + i * 120, { left: `${v}%` })}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}

function Trace() {
  const steps = ["Profil recueilli", "Recommandation justifiée", "Dossier archivé"];
  return (
    <ol className="relative space-y-3 pl-6">
      <span aria-hidden="true" className="absolute top-1.5 bottom-1.5 left-[7px] w-px bg-line" />
      {steps.map((s, i) => (
        <li key={s} className="pop relative text-[12px] text-text" style={delay(i * 150)}>
          <span aria-hidden="true" className="absolute top-0.5 -left-6 flex h-[15px] w-[15px] items-center justify-center rounded-full bg-accent text-on-accent">
            <svg viewBox="0 0 12 12" className="h-2 w-2">
              <path d="M2.5 6.5l2 2 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {s}
        </li>
      ))}
    </ol>
  );
}

function Report() {
  return (
    <div className="flex items-end gap-2" aria-hidden="true">
      {/* Trois pages de rapport en éventail */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={`w-1/3 rounded-lg border border-line bg-[var(--glass)] p-2 shadow-[var(--glass-shadow-soft)] transition-transform duration-700 ease-out-expo ${
            i === 0 ? "group-hover:-rotate-6" : i === 2 ? "group-hover:rotate-6" : "group-hover:-translate-y-1"
          }`}
        >
          <div className="h-1 rounded bg-accent" />
          <div className="mt-2 h-1 w-2/3 rounded bg-ink/40" />
          {i === 1 ? (
            <svg viewBox="0 0 40 40" className="mx-auto my-2 h-9 w-9 -rotate-90">
              <circle cx="20" cy="20" r="14" fill="none" className="stroke-line" strokeWidth="6" />
              <circle cx="20" cy="20" r="14" fill="none" className="stroke-accent" strokeWidth="6" strokeDasharray="88" strokeDashoffset="24" />
            </svg>
          ) : (
            <div className="my-2 flex h-9 items-end gap-0.5">
              {[40, 70, 55, 85].map((h, k) => (
                <span key={k} className="flex-1 rounded-sm bg-accent/60" style={{ height: `${h}%` }} />
              ))}
            </div>
          )}
          <div className="h-1 rounded bg-line" />
          <div className="mt-1 h-1 w-3/4 rounded bg-line" />
        </div>
      ))}
    </div>
  );
}

function WhiteLabel() {
  // Survoler la tuile fait défiler les couleurs du cabinet sur la restitution
  const swatches = ["bg-accent", "bg-[#3b82f6]", "bg-[#a855f7]", "bg-[#f59e0b]"];
  return (
    <div className="flex items-center gap-4">
      <div className="w-24 overflow-hidden rounded-lg border border-line bg-[var(--glass)]" aria-hidden="true">
        <div className="h-3 bg-accent transition-colors duration-500 group-hover:bg-[#3b82f6]" />
        <div className="space-y-1 p-2">
          <div className="h-1.5 w-2/3 rounded bg-ink/40" />
          <div className="h-1 rounded bg-line" />
          <div className="h-1 w-4/5 rounded bg-line" />
        </div>
      </div>
      <ul className="flex gap-1.5" aria-hidden="true">
        {swatches.map((c) => (
          <li key={c} className={`h-5 w-5 rounded-full ring-2 ring-[var(--glass)] ${c}`} />
        ))}
      </ul>
    </div>
  );
}

function Sovereign() {
  return (
    <div className="flex flex-wrap items-center gap-3 text-[12px]">
      {["Données hébergées en France", "RGPD · accord de traitement", "Security by Design"].map((t) => (
        <span key={t} className="badge-accent gap-2 px-3 py-1.5">
          <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
            <path d="M2.5 6.5l2 2 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t}
        </span>
      ))}
      <span className="glass-soft flex items-center gap-2 rounded-full px-3 py-1.5 text-text">
        <span className="flex -space-x-1.5" aria-hidden="true">
          <span className="h-4 w-4 rounded-full border border-[var(--glass)] bg-accent" />
          <span className="h-4 w-4 rounded-full border border-[var(--glass)] bg-ink/40" />
        </span>
        Une équipe dédiée, en direct
      </span>
    </div>
  );
}
