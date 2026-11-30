import { odds } from "@/lib/site";
import { cssVars } from "@/lib/style";
import { InView } from "./motion";

const TOTAL = 17;
const byNumber = new Map(odds.map((o) => [Number(o.n), o]));

/** Couleur officielle, assombrie vers le marine en bas (comme sur la page Engagement). */
const tone = (color: string) => `linear-gradient(180deg, ${color} 0%, color-mix(in oklab, ${color} 60%, #0f172a) 100%)`;

/**
 * Version miniature du spectre des 17 ODD : les 4 objectifs retenus se dressent, les autres restent au ras du sol.
 * Survoler un objectif dans la légende allume sa lame (CSS :has, sans JavaScript).
 */
export function OddTeaser() {
  return (
    <InView className="odd-teaser group/odd">
      <div className="flex h-44 items-end gap-[5px]" aria-hidden="true">
        {Array.from({ length: TOTAL }, (_, k) => {
          const n = k + 1;
          const odd = byNumber.get(n);
          return (
            <div key={n} className="flex h-full flex-1 flex-col justify-end">
              <span
                data-odd={odd ? n : undefined}
                className={`grow-y block w-full rounded-full transition-[opacity,filter] duration-500 ${
                  odd ? "h-full" : "h-[10%] bg-line"
                }`}
                style={cssVars({ "--d": `${k * 35}ms` }, odd ? { background: tone(odd.color) } : undefined)}
              />
            </div>
          );
        })}
      </div>
      {/* Échelle 1 → 17 */}
      <div className="mt-2 flex gap-[5px] font-mono text-[10px] tabular-nums text-muted" aria-hidden="true">
        {Array.from({ length: TOTAL }, (_, k) => (
          <span key={k} className={`flex-1 text-center ${byNumber.has(k + 1) ? "font-semibold text-ink" : "opacity-50"}`}>
            {k + 1}
          </span>
        ))}
      </div>

      {/* Légende */}
      <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3">
        {odds.map((o) => (
          <li key={o.n} data-legend={o.n} className="flex items-baseline gap-3 text-[14px] text-text">
            <span className="h-2 w-2 shrink-0 translate-y-[-1px] rounded-full" style={{ background: o.color }} aria-hidden="true" />
            <span>
              <span className="mr-1.5 font-mono text-[12px] tabular-nums text-muted">{o.n}</span>
              {o.short}
            </span>
          </li>
        ))}
      </ul>
    </InView>
  );
}
