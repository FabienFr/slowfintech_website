"use client";

import { useEffect, useState } from "react";
import { seededRandom } from "@/lib/random";

// Données d'illustration, stables entre serveur et client
const seeded = (i: number) => seededRandom(i + 7919);

const N = 44;
const points = Array.from({ length: N }, (_, i) => {
  const x = 0.06 + seeded(i) * 0.88; // valeur observée
  const start = 0.05 + seeded(i + 100) * 0.9; // prédiction d'un modèle non entraîné
  const residual = (seeded(i + 200) - 0.5) * 0.09; // erreur résiduelle après entraînement
  return { x, start, end: Math.min(0.97, Math.max(0.03, x + residual)) };
});

const W = 320;
const H = 220;
const LOSS_H = 64;
const CYCLE_MS = 7000; // entraînement + pause
const TRAIN_MS = 4200;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const loss = (t: number) => 0.88 * Math.exp(-4.2 * t) + 0.07;

/**
 * Un modèle qui apprend, en boucle : les prédictions convergent vers la diagonale,
 * la courbe d'erreur décroît, la précision monte. Illustratif.
 */
export function ModelTraining() {
  // Rendu serveur et animations réduites : état final, entraîné
  const [t, setT] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = (now - start) % CYCLE_MS;
      setT(Math.min(elapsed / TRAIN_MS, 1));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const e = easeOut(t);
  const training = t < 1;

  // Courbe d'erreur tracée jusqu'à l'avancement courant
  const samples = Math.max(2, Math.round(60 * t));
  const lossPath = Array.from({ length: samples }, (_, i) => {
    const u = (i / (samples - 1)) * t;
    return `${i === 0 ? "M" : "L"}${(u * W).toFixed(1)} ${(LOSS_H - loss(u) * LOSS_H).toFixed(1)}`;
  }).join(" ");

  return (
    <figure className="glass rounded-3xl p-6 sm:p-7" aria-label="Illustration : un modèle qui apprend, ses prédictions convergent vers les valeurs observées">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Slowfin Tech Lab · run 35</p>
          <p className="mt-1 flex items-center gap-2 text-[15px] font-medium text-ink">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {training ? <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" /> : null}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {training ? "Entraînement en cours" : "Modèle validé"}
          </p>
        </div>
        <span className="badge-accent shrink-0 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em]">Illustration</span>
      </div>

      {/* Prédit vs observé */}
      <svg viewBox={`-8 -8 ${W + 16} ${H + 24}`} className="mt-6 h-auto w-full" aria-hidden="true">
        {[0.25, 0.5, 0.75].map((g) => (
          <g key={g} className="stroke-line" strokeWidth={1}>
            <line x1={g * W} y1={0} x2={g * W} y2={H} />
            <line x1={0} y1={H - g * H} x2={W} y2={H - g * H} />
          </g>
        ))}
        <line x1={0} y1={H} x2={W} y2={H} className="stroke-muted" strokeOpacity={0.5} />
        <line x1={0} y1={0} x2={0} y2={H} className="stroke-muted" strokeOpacity={0.5} />
        <line x1={0} y1={H} x2={W} y2={0} className="stroke-accent" strokeDasharray="4 5" strokeOpacity={0.8} />
        {points.map((p, i) => {
          const y = p.start + (p.end - p.start) * e;
          const err = Math.abs(y - p.x);
          return (
            <circle
              key={i}
              cx={p.x * W}
              cy={H - y * H}
              r={3.4}
              className="fill-accent"
              fillOpacity={Math.max(0.25, 1 - err * 2.2)}
            />
          );
        })}
        <text x={W} y={H + 16} textAnchor="end" className="fill-muted font-sans text-[10px]">
          observé
        </text>
        <text x={4} y={8} className="fill-muted font-sans text-[10px]">
          prédit
        </text>
      </svg>

      {/* Courbe d'erreur */}
      <div className="mt-4 border-t border-line pt-4">
        <div className="flex items-baseline justify-between text-[12px] text-muted">
          <span>Erreur de prédiction</span>
          <span className="font-mono tabular-nums">époque {String(Math.round(t * 120)).padStart(3, "0")}/120</span>
        </div>
        <svg viewBox={`0 0 ${W} ${LOSS_H}`} className="mt-2 h-16 w-full overflow-visible" preserveAspectRatio="none" aria-hidden="true">
          <path d={lossPath} fill="none" className="stroke-accent" strokeWidth={2} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 border-t border-line pt-4">
        <div>
          <p className="text-[12px] text-muted">Précision</p>
          <p className="display text-4xl tabular-nums text-accent-strong">{Math.round(52 + 42 * e)}&nbsp;%</p>
        </div>
        <div>
          <p className="text-[12px] text-muted">Écart moyen</p>
          <p className="display text-4xl tabular-nums text-ink">{Math.round(loss(t) * 100)}&nbsp;%</p>
        </div>
      </div>
    </figure>
  );
}
