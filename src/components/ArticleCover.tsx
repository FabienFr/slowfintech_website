import type { Article } from "@/lib/articles";
import { seededRandom } from "@/lib/random";

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};
const rng = (seed: number) => (i: number) => seededRandom((seed ^ Math.imul(i, 2654435761)) | 0);

const W = 400;
const H = 250;

export function ArticleCover({
  slug,
  category,
  className = "",
  showLabel = true,
}: {
  slug: string;
  category: Article["category"];
  className?: string;
  showLabel?: boolean;
}) {
  const r = rng(hash(slug));
  const art =
    category === "Réglementation" ? <Ledger r={r} /> : category === "aldatoo" ? <Alignment r={r} /> : category === "Équipe" ? <Threads r={r} /> : category === "RSE" ? <Spectrum /> : <Isotherms r={r} />;

  return (
    <div
      className={`relative isolate overflow-hidden rounded-2xl border border-line ${className}`}
      style={{ background: "linear-gradient(135deg, var(--field-a), var(--field-c))" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "radial-gradient(circle at 20% 15%, var(--halo-green), transparent 55%), radial-gradient(circle at 90% 0%, var(--halo-blue), transparent 45%)" }}
      />
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.06]"
        aria-hidden="true"
      >
        {art}
      </svg>
      {showLabel ? (
        <span className="glass-soft absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-ink">
          {category}
        </span>
      ) : null}
    </div>
  );
}

type R = (i: number) => number;

function Isotherms({ r }: { r: R }) {
  const cx = 150 + r(1) * 140;
  const cy = 70 + r(2) * 110;
  const p1 = r(3) * Math.PI * 2;
  const p2 = r(4) * Math.PI * 2;
  return (
    <g>
      {Array.from({ length: 11 }, (_, k) => {
        const base = 16 + k * 19;
        const pts = Array.from({ length: 73 }, (_, j) => {
          const t = (j / 72) * Math.PI * 2;
          const rad = base * (1 + 0.13 * Math.sin(3 * t + p1 + k * 0.25) + 0.07 * Math.sin(5 * t + p2));
          return `${j === 0 ? "M" : "L"}${(cx + Math.cos(t) * rad * 1.25).toFixed(1)} ${(cy + Math.sin(t) * rad).toFixed(1)}`;
        }).join(" ");
        return (
          <path
            key={k}
            d={`${pts} Z`}
            fill="none"
            className="stroke-accent"
            strokeWidth={k === 2 ? 2.2 : 1.1}
            strokeOpacity={k === 2 ? 0.95 : Math.max(0.12, 0.6 - k * 0.05)}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={4} className="fill-accent" />
    </g>
  );
}

function Alignment({ r }: { r: R }) {
  const slope = -0.45 - r(1) * 0.3;
  const offset = 190 + r(2) * 40;
  const dots = [];
  for (let x = 14; x < W; x += 22) {
    for (let y = 14; y < H; y += 22) {
      const dist = Math.abs(y - (slope * x + offset));
      const on = dist < 15;
      dots.push(
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={on ? 3.6 : 1.7}
          className={on ? "fill-accent" : "fill-ink"}
          fillOpacity={on ? 1 - dist / 30 : 0.16}
        />,
      );
    }
  }
  return (
    <g>
      {dots}
      <line x1={0} y1={offset} x2={W} y2={slope * W + offset} className="stroke-accent" strokeWidth={1} strokeDasharray="3 6" strokeOpacity={0.6} />
    </g>
  );
}

function Threads({ r }: { r: R }) {
  const count = 8 + Math.floor(r(3) * 6);
  const tx = 220 + r(1) * 120;
  const ty = 70 + r(2) * 110;
  const lead = Math.floor(r(5) * count);
  const flip = r(4) > 0.5; // certains articles convergent de droite à gauche
  return (
    <g transform={flip ? `translate(${W} 0) scale(-1 1)` : undefined}>
      {Array.from({ length: count }, (_, i) => {
        const y = 8 + (i * (H - 16)) / (count - 1);
        const on = i === lead;
        return (
          <path
            key={i}
            d={`M0 ${y} C ${tx * 0.55} ${y}, ${tx * 0.45} ${ty}, ${tx} ${ty} L ${W} ${ty + (i - count / 2) * 10}`}
            fill="none"
            className="stroke-accent"
            strokeWidth={on ? 2.2 : 1.1}
            strokeOpacity={on ? 0.95 : 0.35}
          />
        );
      })}
      <circle cx={tx} cy={ty} r={6} className="fill-accent" />
      <circle cx={tx} cy={ty} r={14} className="fill-accent" fillOpacity={0.18} />
    </g>
  );
}

function Spectrum() {
  const chosen = new Set([8, 10, 12, 13]);
  const bw = 15;
  const gap = 7;
  const x0 = (W - (17 * bw + 16 * gap)) / 2;
  return (
    <g>
      <line x1={x0 - 10} y1={212} x2={W - x0 + 10} y2={212} className="stroke-ink" strokeOpacity={0.2} />
      {Array.from({ length: 17 }, (_, i) => {
        const n = i + 1;
        const on = chosen.has(n);
        const h = on ? 150 : 26;
        return (
          <rect
            key={n}
            x={x0 + i * (bw + gap)}
            y={212 - h}
            width={bw}
            height={h}
            rx={bw / 2}
            className={on ? "fill-accent" : "fill-ink"}
            fillOpacity={on ? 0.9 : 0.14}
          />
        );
      })}
    </g>
  );
}

function Ledger({ r }: { r: R }) {
  const hi = 3 + Math.floor(r(1) * 4);
  return (
    <g>
      {Array.from({ length: 10 }, (_, i) => {
        const y = 28 + i * 21;
        const w = 220 + r(i + 10) * 120;
        const on = i === hi;
        return (
          <g key={i}>
            <text x={30} y={y + 4} className="fill-muted font-sans text-[10px]">
              §{i + 1}
            </text>
            <rect x={58} y={y - 3} width={w} height={6} rx={3} className={on ? "fill-accent" : "fill-ink"} fillOpacity={on ? 0.9 : 0.14} />
          </g>
        );
      })}
      <circle cx={58 + 300} cy={28 + hi * 21} r={12} className="fill-accent" fillOpacity={0.2} />
    </g>
  );
}

