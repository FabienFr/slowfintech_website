"use client";

import { useScrollSpy, useTween } from "./motion";
import { delay } from "@/lib/style";

type Step = { n: string; title: string; text: string };

// Minute du rendez-vous à laquelle chaque étape se termine (illustratif)
const minutes = [8, 20, 34, 45];

/**
 * « Quatre étapes, un seul rendez-vous » racontées au défilement :
 * un écran aldatoo stylisé reste à l'écran et change à chaque étape, l'horloge du rendez-vous avance.
 */
export function MeetingFlow({ steps }: { steps: Step[] }) {
  // Grand écran : l'étape au milieu de l'écran devient active ; sur mobile, on la choisit au toucher
  const { active, setActive, register } = useScrollSpy("(min-width: 1024px)");
  const minute = useTween(minutes[active] ?? 45, 900);

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      {/* Écran : collé pendant que les étapes défilent */}
      <div className="lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
        <figure className="glass rounded-3xl p-5 sm:p-6" aria-label="Illustration de l’écran aldatoo pendant un rendez-vous">
          {/* Barre de fenêtre + horloge */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-2.5 w-2.5 rounded-full bg-line" />
              ))}
              <span className="ml-3 text-[13px] font-medium text-ink">aldatoo</span>
              <span className="text-[13px] text-muted">· Dossier client 128</span>
            </div>
            <span className="badge-accent px-2.5 py-1 text-[10px] uppercase tracking-[0.16em]">Illustration</span>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <span className="font-mono text-[13px] tabular-nums text-ink">{String(Math.round(minute)).padStart(2, "0")}:00</span>
            <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-line">
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[var(--accent-to)] to-[var(--accent-from)]"
                style={{ width: `${(minute / 45) * 100}%` }}
              />
            </div>
            <span className="font-mono text-[13px] tabular-nums text-muted">45:00</span>
          </div>

          {/* Contenu de l'écran : remonté à chaque étape pour rejouer l'entrée */}
          <div className="mt-5 flex min-h-[340px] flex-col justify-center rounded-2xl border border-line bg-[var(--glass-soft)] p-5 sm:p-6" aria-live="polite">
            <div key={active} className="fade-up">
              {active === 0 ? <Questionnaire /> : null}
              {active === 1 ? <Matching /> : null}
              {active === 2 ? <Argument /> : null}
              {active === 3 ? <Report /> : null}
            </div>
          </div>
        </figure>
      </div>

      {/* Étapes */}
      <ol className="lg:col-span-5 lg:col-start-8">
        {steps.map((s, i) => {
          const on = i === active;
          return (
            <li
              key={s.n}
              ref={register(i)}
              className="rule lg:flex lg:min-h-[52vh] lg:items-center"
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={on}
                className={`block w-full py-8 text-left transition-opacity duration-500 ease-out-expo lg:cursor-default ${on ? "opacity-100" : "opacity-60"}`}
              >
                <span className="flex items-baseline gap-4">
                  <span className="text-[13px] tabular-nums text-accent-strong">{s.n}</span>
                  <span className="font-mono text-[12px] tabular-nums text-muted">→ {String(minutes[i]).padStart(2, "0")}:00</span>
                </span>
                <span className="display mt-4 block text-4xl text-ink sm:text-5xl">{s.title}</span>
                <span className="mt-4 block max-w-md text-[16px] leading-relaxed text-text">{s.text}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ------- Écrans illustratifs ------- */

function ScreenTitle({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] uppercase tracking-[0.2em] text-muted">{children}</p>;
}

function Questionnaire() {
  const prefs = [
    ["Climat", 82],
    ["Social", 64],
    ["Gouvernance", 71],
    ["Exclusions sectorielles", 90],
  ] as const;
  return (
    <div>
      <ScreenTitle>Questionnaire de préférences · KYC RSE</ScreenTitle>
      <ul className="mt-6 space-y-5">
        {prefs.map(([label, value], i) => (
          <li key={label}>
            <div className="flex justify-between text-[14px]">
              <span className="text-ink">{label}</span>
              <span className="tabular-nums text-muted">{value}</span>
            </div>
            <div className="relative mt-2 h-1.5 rounded-full bg-line">
              <span className="grow-bar absolute inset-y-0 left-0 rounded-full bg-accent" style={delay(i * 90, { width: `${value}%` })} />
              <span
                className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent bg-[var(--glass)]"
                style={{ left: `${value}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Matching() {
  const rows = [
    ["Fonds Transition Énergie", 92, true],
    ["Assureur engagé · contrat vie", 81, false],
    ["Banque coopérative · crédit", 74, false],
  ] as const;
  return (
    <div>
      <ScreenTitle>Acteurs alignés sur le profil</ScreenTitle>
      <ul className="mt-6 space-y-3">
        {rows.map(([label, score, best], i) => (
          <li
            key={label}
            className={`flex items-center gap-4 rounded-xl border p-3.5 ${best ? "border-accent-border bg-accent-soft" : "border-line"}`}
          >
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12px] font-medium ${best ? "btn-accent" : "bg-line text-ink"}`}>
              {i + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[14px] text-ink">{label}</span>
              <span className="mt-1.5 block h-1 rounded-full bg-line">
                <span className="grow-bar block h-full rounded-full bg-accent" style={delay(i * 120, { width: `${score}%` })} />
              </span>
            </span>
            <span className={`display text-2xl tabular-nums ${best ? "text-accent-strong" : "text-ink"}`}>{score}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Argument() {
  return (
    <div>
      <ScreenTitle>Argumentaire personnalisé</ScreenTitle>
      <p className="mt-6 text-[15px] leading-[1.9] text-text">
        Ce fonds finance des projets de production d’énergie renouvelable, en cohérence avec votre priorité{" "}
        <mark className="rounded bg-accent-soft px-1 text-accent-strong">climat (82/100)</mark>. Il exclut les secteurs que vous avez écartés et
        publie un{" "}
        <mark className="rounded bg-accent-soft px-1 text-accent-strong">reporting d’impact annuel</mark>, ce qui vous permet de suivre l’effet réel
        de votre placement.
      </p>
      <p className="mt-5 flex items-center gap-2 text-[12px] text-muted">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent motion-reduce:animate-none" aria-hidden="true" />
        Sources et critères consignés au dossier
      </p>
    </div>
  );
}

function Report() {
  return (
    <div className="flex gap-5">
      {/* Page de rapport, à la couleur du cabinet */}
      <div className="w-[46%] shrink-0 overflow-hidden rounded-lg border border-line bg-[var(--glass)] shadow-[var(--glass-shadow-soft)]">
        <div className="h-3 bg-gradient-to-r from-[var(--accent-to)] to-[var(--accent-from)]" />
        <div className="space-y-2 p-3" aria-hidden="true">
          <div className="h-2 w-2/3 rounded bg-ink/70" />
          <div className="h-1.5 w-full rounded bg-line" />
          <div className="h-1.5 w-5/6 rounded bg-line" />
          <svg viewBox="0 0 40 40" className="mx-auto my-3 h-14 w-14 -rotate-90">
            <circle cx="20" cy="20" r="15" fill="none" className="stroke-line" strokeWidth="5" />
            <circle cx="20" cy="20" r="15" fill="none" className="stroke-accent" strokeWidth="5" strokeDasharray="94.2" strokeDashoffset="17" strokeLinecap="round" />
          </svg>
          <div className="h-1.5 w-full rounded bg-line" />
          <div className="h-1.5 w-3/4 rounded bg-line" />
        </div>
      </div>
      <div className="flex flex-col justify-between">
        <div>
          <ScreenTitle>Restitution client</ScreenTitle>
          <p className="display mt-4 text-5xl text-ink">82</p>
          <p className="text-[13px] text-muted">score d’alignement</p>
        </div>
        <ul className="space-y-2 text-[13px] text-text">
          <li>✓ À vos couleurs</li>
          <li>✓ Raisonnement détaillé</li>
          <li className="text-accent-strong">✓ Remis au client · 45:00</li>
        </ul>
      </div>
    </div>
  );
}
