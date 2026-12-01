"use client";

import { useEffect, useRef, useState } from "react";
import { seededRandom } from "@/lib/random";
import { cssVars } from "@/lib/style";

type Item = { title: string; text: string };

// Géométrie du cadran (unités du viewBox, centre en 280/280)
const C = 280;
const R_IN = 170;
const R_OUT = 206;
const R_TICK = 222;
const R_LABEL = 256;
const GAP = 2.2; // écart entre secteurs, en degrés
const CYCLE_MS = 4800;
/** Défilement consacré à chaque capacité sur grand écran, en % de hauteur d’écran. */
const SCROLL_PER_ITEM = 45;
const DESKTOP = "(min-width: 1024px)";

const polar = (r: number, deg: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  // Arrondi : Node et le navigateur peuvent différer au dernier chiffre, ce qui casse l'hydratation
  return [Math.round((C + r * Math.cos(rad)) * 100) / 100, Math.round((C + r * Math.sin(rad)) * 100) / 100] as const;
};

/** Secteur d'anneau entre deux angles (0° = midi, sens horaire). */
const ringPath = (a0: number, a1: number, r0: number, r1: number) => {
  const [x0, y0] = polar(r1, a0);
  const [x1, y1] = polar(r1, a1);
  const [x2, y2] = polar(r0, a1);
  const [x3, y3] = polar(r0, a0);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${x0} ${y0} A${r1} ${r1} 0 ${large} 1 ${x1} ${y1} L${x2} ${y2} A${r0} ${r0} 0 ${large} 0 ${x3} ${y3} Z`;
};

/** Points de données pseudo-aléatoires mais stables (même rendu serveur et client). */
const seeded = (i: number) => seededRandom(i);

export function CapabilityDial({ items }: { items: Item[] }) {
  const count = items.length;
  const step = 360 / count;
  const [active, setActive] = useState(0);
  const [angle, setAngle] = useState(step / 2);
  const [autoplay, setAutoplay] = useState(true);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  // Grand écran : le cadran est épinglé et le défilement fait tourner l'aiguille. Mobile : cycle automatique.
  const [scrollDriven, setScrollDriven] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const activeRef = useRef(0);

  // L'aiguille tourne toujours par le chemin le plus court
  const select = (index: number) => {
    const target = index * step + step / 2;
    setAngle((current) => {
      const delta = ((((target - current) % 360) + 540) % 360) - 180;
      return current + delta;
    });
    setActive(index);
    activeRef.current = index;
  };

  // Démarre le cycle quand le cadran est visible
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP);
    const update = () => setScrollDriven(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // Position dans la piste → capacité active + avancement de la barre
  useEffect(() => {
    if (!scrollDriven) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const track = trackRef.current;
      if (!track) return;
      const { top, height } = track.getBoundingClientRect();
      const progress = Math.min(Math.max(-top / (height - window.innerHeight), 0), 0.9999);
      const position = progress * count;
      const index = Math.floor(position);
      if (index !== activeRef.current) select(index);
      barRef.current?.style.setProperty("scale", `${position - index} 1`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    // Première mesure à la prochaine image plutôt que tout de suite (évite un reflow forcé à l'hydratation)
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollDriven, count]);

  const running = !scrollDriven && autoplay && inView && !paused;

  useEffect(() => {
    if (!running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => select((active + 1) % count), CYCLE_MS);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, active, count]);

  // Un choix de l'utilisateur arrête le cycle automatique
  // En mode défilement, un clic fait défiler jusqu'à la capacité choisie
  const choose = (index: number) => {
    const track = trackRef.current;
    if (scrollDriven && track) {
      const span = track.offsetHeight - window.innerHeight;
      const top = track.getBoundingClientRect().top + window.scrollY + ((index + 0.5) / count) * span;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
      return;
    }
    setAutoplay(false);
    select(index);
  };

  const dots = items.flatMap((_, s) =>
    Array.from({ length: 5 }, (_, k) => {
      const seed = s * 10 + k + 1;
      const deg = s * step + GAP + seeded(seed) * (step - GAP * 2);
      const r = 62 + seeded(seed + 100) * 92;
      const [x, y] = polar(r, deg);
      return { s, x, y, key: `${s}-${k}` };
    }),
  );

  const [nx, ny] = polar(R_IN - 14, 0);

  return (
    <div ref={trackRef} className="lg:h-[calc(100svh+var(--steps)*1svh)]" style={cssVars({ "--steps": count * SCROLL_PER_ITEM })}>
      <div
        ref={rootRef}
        className="grid items-center gap-14 lg:sticky lg:top-0 lg:h-svh lg:grid-cols-12 lg:pt-[72px]"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {/* Cadran */}
        <div className="reveal relative mx-auto w-full max-w-[520px] lg:col-span-6">
          <svg viewBox="0 0 560 560" className="h-auto w-full overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="dial-active" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" style={{ stopColor: "var(--accent-from)" }} />
                <stop offset="100%" style={{ stopColor: "var(--accent-to)" }} />
              </linearGradient>
              <radialGradient id="dial-sweep" cx="280" cy="280" r={R_IN} gradientUnits="userSpaceOnUse">
                <stop offset="0%" style={{ stopColor: "var(--accent)", stopOpacity: 0 }} />
                <stop offset="100%" style={{ stopColor: "var(--accent)", stopOpacity: 0.22 }} />
              </radialGradient>
            </defs>

            {/* Graduation : un trait tous les 6°, plus long tous les 30° */}
            {Array.from({ length: 60 }, (_, i) => {
              const deg = i * 6;
              const major = deg % 30 === 0;
              const [x0, y0] = polar(R_TICK, deg);
              const [x1, y1] = polar(R_TICK + (major ? 12 : 6), deg);
              return (
                <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} className="stroke-muted" strokeOpacity={major ? 0.7 : 0.3} strokeWidth={1} />
              );
            })}

            {/* Cercles de radar */}
            {[150, 108, 66].map((r, i) => (
              <circle
                key={r}
                cx={C}
                cy={C}
                r={r}
                fill="none"
                className="stroke-line"
                strokeWidth={1}
                strokeDasharray={i === 0 ? "2 6" : undefined}
              />
            ))}

            {/* Balayage + aiguille, qui tournent ensemble */}
            <g
              style={{
                transform: `rotate(${angle}deg)`,
                transformOrigin: `${C}px ${C}px`,
              }}
              className="transition-transform duration-[900ms] ease-out-expo motion-reduce:transition-none"
            >
              <path d={ringPath(-step / 2, step / 2, 0, R_IN - 6)} fill="url(#dial-sweep)" />
              <line x1={C} y1={C} x2={nx} y2={ny} className="stroke-accent" strokeWidth={1.5} strokeLinecap="round" />
              <circle cx={nx} cy={ny} r={4} className="fill-accent" />
            </g>

            {/* Points de données : ceux du secteur actif s'allument */}
            {dots.map((d) => {
              const on = d.s === active;
              return (
                <circle
                  key={d.key}
                  cx={d.x}
                  cy={d.y}
                  r={on ? 4 : 2.2}
                  className={`transition-[r,fill,opacity] duration-700 ease-out-expo ${on ? "fill-accent" : "fill-muted"}`}
                  opacity={on ? 1 : 0.35}
                />
              );
            })}

            {/* Secteurs de l'anneau */}
            {items.map((item, i) => {
              const a0 = i * step + GAP;
              const a1 = (i + 1) * step - GAP;
              const on = i === active;
              const [lx, ly] = polar(R_LABEL, i * step + step / 2);
              return (
                <g key={item.title} className="cursor-pointer" onClick={() => choose(i)}>
                  <path
                    // Attribut d pour tous les navigateurs, propriété CSS d pour animer le gonflement là où c'est supporté
                    d={ringPath(a0, a1, R_IN, on ? R_OUT + 6 : R_OUT)}
                    style={
                      {
                        d: `path("${ringPath(a0, a1, R_IN, on ? R_OUT + 6 : R_OUT)}")`,
                      } as React.CSSProperties
                    }
                    fill={on ? "url(#dial-active)" : undefined}
                    className={`transition-[d,fill-opacity] duration-700 ease-out-expo ${on ? "" : "fill-line hover:fill-accent"}`}
                    fillOpacity={on ? 1 : 0.6}
                  />
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className={`font-sans text-[13px] tabular-nums transition-colors duration-500 ${on ? "fill-accent-strong" : "fill-muted"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </text>
                </g>
              );
            })}

            {/* Centre */}
            <circle cx={C} cy={C} r={44} className="fill-[var(--glass)] stroke-line" strokeWidth={1} />
            <text x={C} y={C + 2} textAnchor="middle" dominantBaseline="middle" className="fill-ink font-display text-[30px]">
              360°
            </text>
          </svg>
        </div>

        {/* Liste des capacités : l'active se déplie */}
        <div className="lg:col-span-6">
          <div className="border-t border-line">
            {items.map((item, i) => {
              const on = i === active;
              return (
                <div key={item.title} className="border-b border-line">
                  <button
                    type="button"
                    id={`cap-tab-${i}`}
                    aria-expanded={on}
                    aria-controls={`cap-panel-${i}`}
                    onClick={() => choose(i)}
                    className="group flex w-full items-baseline gap-5 py-5 text-left"
                  >
                    <span className={`text-[13px] tabular-nums transition-colors ${on ? "text-accent-strong" : "text-muted"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`display text-3xl transition-[color,translate] duration-500 ease-out-expo sm:text-4xl ${
                        on ? "translate-x-1 text-ink" : "text-muted group-hover:text-ink"
                      }`}
                    >
                      {item.title}
                    </span>
                  </button>
                  <div
                    id={`cap-panel-${i}`}
                    role="region"
                    aria-labelledby={`cap-tab-${i}`}
                    className={`grid transition-[grid-template-rows] duration-700 ease-out-expo ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-md pb-6 pl-[3.25rem] text-[16px] leading-relaxed text-text">{item.text}</p>
                      {/* Progression du cycle automatique */}
                      <div className="mb-[-1px] h-px bg-transparent">
                        {on && scrollDriven ? (
                          <span ref={barRef} className="block h-px origin-left bg-accent [scale:0_1]" />
                        ) : on && autoplay ? (
                          <span
                            key={`${active}-${inView}`}
                            className="dial-progress block h-px origin-left bg-accent"
                            style={{
                              animationDuration: `${CYCLE_MS}ms`,
                              animationPlayState: running ? "running" : "paused",
                            }}
                          />
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
