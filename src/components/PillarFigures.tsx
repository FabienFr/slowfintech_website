import { InView } from "./motion";
import { delay } from "@/lib/style";

type Pillar = { n: string; title: string; text: string };


/**
 * Les trois piliers du Lab en planches de figures, comme dans un cahier de laboratoire.
 * Chaque figure superpose les deux dimensions, climat (accent) et RSE (encre). Illustratif.
 */
export function PillarFigures({ pillars }: { pillars: Pillar[] }) {
  const figures = [<Forecast key="f" />, <Radar key="r" />, <Matrix key="m" />];
  return (
    <InView>
      {/* Légende commune */}
      <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[13px] text-muted">
        <span className="flex items-center gap-2">
          <span className="h-[3px] w-6 rounded-full bg-accent" aria-hidden="true" />
          Climat
        </span>
        <span className="flex items-center gap-2">
          <span className="h-0 w-6 border-t-2 border-dashed border-ink/60" aria-hidden="true" />
          RSE
        </span>
        <span className="ml-auto text-[11px] uppercase tracking-[0.2em]">Figures illustratives</span>
      </div>

      <div className="mt-8 grid border-y border-line lg:grid-cols-3 lg:divide-x lg:divide-line">
        {pillars.map((p, i) => (
          <figure key={p.n} className="group border-b border-line py-10 last:border-b-0 lg:border-b-0 lg:px-8 lg:first:pl-0 lg:last:pr-0">
            <figcaption className="flex items-baseline justify-between">
              <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">Fig. {p.n}</span>
              <span className="display text-2xl italic text-accent-strong">{p.n}</span>
            </figcaption>
            <div className="mt-6 transition-transform duration-700 ease-out-expo group-hover:-translate-y-1">{figures[i]}</div>
            <h3 className="mt-8 text-2xl font-medium tracking-tight text-ink">{p.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.text}</p>
          </figure>
        ))}
      </div>
    </InView>
  );
}

const AXIS = "stroke-muted";

/* Fig. I : projection 2015 → 2050, éventail d'incertitude sur l'exposition climatique.
   Un masque balaie la figure de gauche à droite à l'entrée dans l'écran (compatible avec la courbe en pointillés). */
function Forecast() {
  return (
    <svg viewBox="0 0 300 200" className="h-[210px] w-full overflow-visible" aria-hidden="true">
      <defs>
        <mask id="forecast-wipe">
          <rect x="0" y="0" width="300" height="200" fill="white" className="wipe" style={delay(0)} />
        </mask>
      </defs>
      <line x1="20" y1="170" x2="290" y2="170" className={AXIS} strokeOpacity={0.5} />
      <line x1="110" y1="20" x2="110" y2="170" className="stroke-line" strokeDasharray="3 4" />
      <text x="110" y="188" textAnchor="middle" className="fill-muted font-sans text-[10px]">
        aujourd’hui
      </text>
      <text x="20" y="188" className="fill-muted font-sans text-[10px]">
        2015
      </text>
      <text x="290" y="188" textAnchor="end" className="fill-muted font-sans text-[10px]">
        2050
      </text>
      <g mask="url(#forecast-wipe)">
        {/* Éventail d'incertitude */}
        <path d="M110 118 L290 40 L290 112 Z" className="fill-accent" fillOpacity={0.14} />
        {/* Climat : historique puis projection */}
        <path d="M20 150 C 50 146, 80 132, 110 118 S 220 66, 290 76" fill="none" className="stroke-accent" strokeWidth={2.5} />
        {/* RSE */}
        <path
          d="M20 120 C 60 122, 90 112, 110 108 S 210 92, 290 72"
          fill="none"
          className="stroke-ink"
          strokeOpacity={0.6}
          strokeWidth={2}
          strokeDasharray="5 5"
        />
      </g>
      <circle cx="110" cy="118" r="4" className="pop fill-accent" style={delay(600)} />
    </svg>
  );
}

/* Fig. II : radar à six axes, deux profils superposés */
function Radar() {
  const cx = 150;
  const cy = 95;
  const r = 78;
  const axes = ["Aléas physiques", "Transition", "Environnement", "Social", "Gouvernance", "ODD"];
  const pt = (i: number, k: number) => {
    const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    return [Math.round((cx + Math.cos(a) * r * k) * 100) / 100, Math.round((cy + Math.sin(a) * r * k) * 100) / 100] as const;
  };
  const poly = (values: number[]) => values.map((v, i) => pt(i, v).join(",")).join(" ");
  const climate = [0.82, 0.7, 0.62, 0.38, 0.45, 0.58];
  const esg = [0.4, 0.5, 0.66, 0.78, 0.72, 0.8];

  return (
    <svg viewBox="0 0 300 200" className="h-[210px] w-full overflow-visible" aria-hidden="true">
      {[0.33, 0.66, 1].map((k) => (
        <polygon key={k} points={poly(axes.map(() => k))} fill="none" className="stroke-line" />
      ))}
      {axes.map((label, i) => {
        const [x, y] = pt(i, 1);
        const [lx, ly] = pt(i, 1.2);
        return (
          <g key={label}>
            <line x1={cx} y1={cy} x2={x} y2={y} className="stroke-line" />
            <text x={lx} y={ly} textAnchor={lx < cx - 5 ? "end" : lx > cx + 5 ? "start" : "middle"} dominantBaseline="middle" className="fill-muted font-sans text-[9px]">
              {label}
            </text>
          </g>
        );
      })}
      <g className="bloom" style={{ ...delay(200), transformOrigin: `${cx}px ${cy}px` }}>
        <polygon points={poly(esg)} className="fill-ink stroke-ink" fillOpacity={0.06} strokeOpacity={0.6} strokeWidth={1.5} strokeDasharray="4 4" />
      </g>
      <g className="bloom" style={{ ...delay(0), transformOrigin: `${cx}px ${cy}px` }}>
        <polygon points={poly(climate)} className="fill-accent stroke-accent" fillOpacity={0.18} strokeWidth={2} />
      </g>
    </svg>
  );
}

/* Fig. III : matrice risque climat × score RSE, l'actif retenu dans le bon quadrant */
function Matrix() {
  const dots = [
    [70, 50],
    [95, 70],
    [130, 40],
    [180, 62],
    [215, 48],
    [80, 120],
    [150, 105],
    [240, 98],
  ];
  return (
    <svg viewBox="0 0 300 200" className="h-[210px] w-full overflow-visible" aria-hidden="true">
      <rect x="40" y="15" width="250" height="155" fill="none" className="stroke-line" />
      <line x1="165" y1="15" x2="165" y2="170" className="stroke-line" />
      <line x1="40" y1="92" x2="290" y2="92" className="stroke-line" />
      {/* Quadrant à privilégier : risque faible, score RSE élevé */}
      <rect x="165" y="92" width="125" height="78" className="fill-accent" fillOpacity={0.1} />
      <text x="48" y="30" className="fill-muted font-sans text-[9px] uppercase" letterSpacing="1">
        À éviter
      </text>
      <text x="282" y="30" textAnchor="end" className="fill-muted font-sans text-[9px] uppercase" letterSpacing="1">
        À surveiller
      </text>
      <text x="282" y="162" textAnchor="end" className="fill-accent-strong font-sans text-[9px] font-semibold uppercase" letterSpacing="1">
        À privilégier
      </text>
      <text x="165" y="188" textAnchor="middle" className="fill-muted font-sans text-[10px]">
        score RSE →
      </text>
      <text x="28" y="92" textAnchor="middle" transform="rotate(-90 28 92)" className="fill-muted font-sans text-[10px]">
        risque climat →
      </text>
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" className="pop fill-ink" fillOpacity={0.35} style={delay(i * 70)} />
      ))}
      {/* Actif retenu */}
      <circle cx="238" cy="138" r="12" className="fill-accent opacity-30 motion-safe:animate-ping [transform-box:fill-box] [transform-origin:center]" />
      <circle cx="238" cy="138" r="6" className="pop fill-accent" style={delay(700)} />
      <text x="226" y="142" textAnchor="end" className="pop fill-ink font-sans text-[10px] font-medium" style={delay(800)}>
        actif retenu
      </text>
    </svg>
  );
}
