"use client";

import { useRef } from "react";
import { ambassadorPrice, ambassadorSeats } from "@/lib/site";

export function AmbassadorPass() {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--rx", `${(0.5 - py) * 14}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * 18}deg`);
    el.style.setProperty("--px", `${px * 100}%`);
    el.style.setProperty("--py", `${py * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="pass-float [perspective:1200px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div
        ref={ref}
        className="pass relative mx-auto aspect-[1.586/1] w-full max-w-[460px] overflow-hidden rounded-[28px] text-white"
        aria-label={`Pass Ambassadeur aldatoo : offre de lancement à ${ambassadorPrice} euros HT par mois et par utilisateur, réservée aux ${ambassadorSeats} premiers`}
        role="img"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 100% 0%, rgb(115 248 147 / 0.28), transparent 55%), radial-gradient(90% 80% at 0% 100%, rgb(16 185 129 / 0.3), transparent 60%), linear-gradient(140deg, #183a5f 0%, #0d2140 55%, #081528 100%)",
          }}
        />
        <svg aria-hidden="true" viewBox="0 0 460 290" className="absolute inset-0 h-full w-full opacity-[0.14]" preserveAspectRatio="none">
          {Array.from({ length: 14 }, (_, i) => (
            <path
              key={i}
              d={`M-20 ${200 - i * 9} C 120 ${120 - i * 6}, 260 ${300 - i * 12}, 480 ${150 - i * 7}`}
              fill="none"
              stroke="#73f893"
              strokeWidth="0.8"
            />
          ))}
        </svg>
        <div aria-hidden="true" className="pass-sheen absolute inset-0" />

        <div className="relative flex h-full flex-col justify-between p-7">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[22px] font-semibold tracking-tight">aldatoo</p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/60">by Slowfintech</p>
            </div>
            <span className="rounded-full border border-white/25 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#73f893]">
              Offre de lancement
            </span>
          </div>

          <div aria-hidden="true" className="h-9 w-12 rounded-md border border-white/20 bg-gradient-to-br from-[#d9ffe3]/40 to-[#73f893]/10">
            <div className="mx-auto mt-[7px] h-[22px] w-8 rounded-sm border border-white/20" />
          </div>

          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/60">Pass Ambassadeur</p>
              <p className="mt-1 font-mono text-[15px] tracking-[0.2em]">01 — {String(ambassadorSeats).padStart(2, "0")}</p>
            </div>
            <div className="text-right">
              <p className="font-display text-5xl leading-none text-[#73f893]">{ambassadorPrice}&nbsp;€</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/60">HT / mois / utilisateur</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
