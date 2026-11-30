"use client";

import { useId, useState } from "react";

/**
 * Questions fréquentes : une seule ouverte à la fois, ouverture fluide en hauteur,
 * trait d'accent sur la question active. De vrais boutons, donc pas d'anneau de focus au clic.
 */
export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();

  return (
    <ol className="border-t border-line">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <li key={item.q} className="relative border-b border-line">
            {/* Trait d'accent de la question ouverte */}
            <span
              aria-hidden="true"
              className={`absolute -left-px top-0 w-[2px] bg-accent transition-[height] duration-700 ease-out-expo ${on ? "h-full" : "h-0"}`}
            />
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={on}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="group flex w-full items-start gap-5 py-7 pl-6 text-left focus-visible:outline-offset-[-2px]"
              >
                <span className={`pt-1.5 font-mono text-[12px] tabular-nums transition-colors ${on ? "text-accent-strong" : "text-muted"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`display flex-1 text-2xl leading-snug transition-colors duration-300 sm:text-3xl ${
                    on ? "text-ink" : "text-ink/75 group-hover:text-ink"
                  }`}
                >
                  {item.q}
                </span>
                {/* + qui pivote en × */}
                <span
                  aria-hidden="true"
                  className={`relative mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[rotate,border-color] duration-500 ease-out-expo ${
                    on ? "btn-accent rotate-45" : "glass-soft text-ink group-hover:border-accent"
                  }`}
                >
                  <span className="absolute h-px w-3.5 bg-current" />
                  <span className="absolute h-3.5 w-px bg-current" />
                </span>
              </button>
            </h3>
            <div
              id={`${id}-a${i}`}
              role="region"
              aria-labelledby={`${id}-q${i}`}
              className={`grid transition-[grid-template-rows] duration-700 ease-out-expo ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p
                  className={`max-w-2xl pb-8 pl-[3.85rem] pr-14 text-[16px] leading-relaxed text-text transition-[opacity,translate] duration-500 ease-out-expo ${
                    on ? "translate-y-0 opacity-100 delay-150" : "-translate-y-2 opacity-0"
                  }`}
                >
                  {item.a}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
