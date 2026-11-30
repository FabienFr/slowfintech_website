import { InView } from "./motion";
import { delay } from "@/lib/style";

type Track = { name: string; who: string; text: string };


// La question de chaque décideur, et sa figure (illustrative)
const questions = [
  "Quel est le risque climatique de mon portefeuille ?",
  "Mes sites resteront-ils assurables ?",
  "Quels projets adapter en priorité ?",
];

/**
 * Trois déclinaisons de Deep4Climate : un même moteur, trois lectures.
 * Colonnes séparées par des filets, comme les planches du Lab.
 */
export function DeepTracks({ tracks }: { tracks: Track[] }) {
  const figures = [<Portfolio key="p" />, <Sites key="s" />, <Roadmap key="r" />];
  return (
    <InView className="group/tracks">
      {/* Le moteur commun et ses trois conduits */}
      <div className="flex justify-center">
        <span className="badge-accent gap-2 px-4 py-2 text-[13px] font-medium">
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" aria-hidden="true" />
          Moteur Deep4Climate · données climatiques
        </span>
      </div>
      <svg viewBox="0 0 1200 70" preserveAspectRatio="none" className="hidden h-[70px] w-full lg:block" aria-hidden="true">
        {[200, 600, 1000].map((x) => (
          <path
            key={x}
            d={`M600 0 C 600 40, ${x} 30, ${x} 70`}
            fill="none"
            className="flow-path stroke-accent"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <div className="mt-8 grid border-y border-line lg:mt-0 lg:grid-cols-3 lg:divide-x lg:divide-line">
        {tracks.map((t, i) => (
          <article key={t.name} className="track group flex flex-col transition-opacity duration-[400ms] ease-out-expo group-has-[.track:hover]/tracks:not-hover:opacity-45 border-b border-line py-10 last:border-b-0 lg:border-b-0 lg:px-10 lg:first:pl-0 lg:last:pr-0">
            <p className="text-[11px] uppercase leading-relaxed tracking-[0.18em] text-muted lg:min-h-[2.6rem]">{t.who}</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight text-ink">
              Deep<span className="text-accent-strong">4</span>
              {t.name.replace("Deep4", "")}
            </h3>
            <p className="display mt-5 text-2xl font-normal leading-snug tracking-tight text-ink/80">« {questions[i]} »</p>

            <figure className="mt-8 rounded-2xl border border-line bg-[var(--glass-soft)] p-5 transition-transform duration-700 ease-out-expo group-hover:-translate-y-1">
              {figures[i]}
            </figure>

            <p className="mt-6 text-[15px] leading-relaxed text-muted">{t.text}</p>
          </article>
        ))}
      </div>
      <p className="mt-4 text-right text-[11px] uppercase tracking-[0.2em] text-muted">Figures illustratives</p>
    </InView>
  );
}

/* Finance : exposition d'un portefeuille, ligne par ligne */
function Portfolio() {
  const rows = [
    ["Immobilier", 68],
    ["Énergie", 52],
    ["Agroalimentaire", 41],
    ["Services", 18],
  ] as const;
  return (
    <div>
      <p className="text-[11px] text-muted">Part exposée par ligne du portefeuille</p>
      <ul className="mt-4 space-y-3">
        {rows.map(([label, v], i) => (
          <li key={label} className="grid grid-cols-[7.5rem_1fr_2.5rem] items-center gap-3 text-[12px]">
            <span className="text-text">{label}</span>
            <span className="h-1.5 overflow-hidden rounded-full bg-line">
              <span className="grow-x block h-full origin-left rounded-full bg-accent" style={{ width: `${v}%`, ...delay(i * 90) }} />
            </span>
            <span className="text-right tabular-nums text-muted">{v}&nbsp;%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Corporate : carte de sites, l'un sous un aléa */
function Sites() {
  const sites = [
    [62, 48, false],
    [150, 30, false],
    [210, 86, true],
    [104, 104, false],
  ] as const;
  return (
    <div>
      <p className="text-[11px] text-muted">Sites et zones d’aléa</p>
      <svg viewBox="0 0 280 142" className="mt-3 h-[120px] w-full" aria-hidden="true">
        {Array.from({ length: 13 }, (_, x) =>
          Array.from({ length: 6 }, (_, y) => <circle key={`${x}-${y}`} cx={12 + x * 21} cy={12 + y * 21} r={1.3} className="fill-ink" fillOpacity={0.15} />),
        )}
        {/* Zone d'aléa */}
        <ellipse cx="214" cy="88" rx="58" ry="34" className="pop fill-accent" fillOpacity={0.12} style={delay(200)} />
        <ellipse cx="214" cy="88" rx="58" ry="34" fill="none" className="stroke-accent" strokeDasharray="3 4" strokeOpacity={0.7} />
        {sites.map(([x, y, hit], i) => (
          <g key={i}>
            {hit ? <circle cx={x} cy={y} r={11} className="fill-accent opacity-30 motion-safe:animate-ping [transform-box:fill-box] [transform-origin:center]" /> : null}
            <circle cx={x} cy={y} r={hit ? 5.5 : 4.5} className={`pop ${hit ? "fill-accent" : "fill-ink"}`} fillOpacity={hit ? 1 : 0.55} style={delay(300 + i * 90)} />
          </g>
        ))}
        <text x="214" y="139" textAnchor="middle" className="fill-accent-strong font-sans text-[10px] font-medium">
          site exposé
        </text>
      </svg>
    </div>
  );
}

/* Institutionnel : calendrier d'adaptation 2025 → 2050 */
function Roadmap() {
  const projects = [
    ["Voirie littorale", 0, 38, true],
    ["Réseau d’eau", 22, 64, false],
    ["Équipements publics", 48, 92, false],
  ] as const;
  return (
    <div>
      <div className="flex justify-between text-[11px] text-muted">
        <span>2025</span>
        <span>Priorités d’adaptation</span>
        <span>2050</span>
      </div>
      <ul className="mt-4 space-y-3">
        {projects.map(([label, from, to, first], i) => (
          <li key={label}>
            <p className={`text-[12px] ${first ? "text-accent-strong" : "text-text"}`}>
              {first ? "① " : ""}
              {label}
            </p>
            <div className="relative mt-1.5 h-2 rounded-full bg-line">
              <span
                className={`grow-x absolute inset-y-0 origin-left rounded-full ${first ? "bg-accent" : "bg-ink/35"}`}
                style={{ left: `${from}%`, width: `${to - from}%`, ...delay(i * 140) }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
