"use client";

import { useState } from "react";
import { ambassadorPrice, listPrice } from "@/lib/site";
import { Button } from "./Button";
import { useTween } from "./motion";

const euro = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

const plans = [
  ["ambassador", `Ambassadeur · ${ambassadorPrice} €`],
  ["standard", `Standard · ${listPrice} €`],
] as const;

export function PricingCalculator() {
  const [users, setUsers] = useState(1);
  const [plan, setPlan] = useState<"ambassador" | "standard">("ambassador");

  const unit = plan === "ambassador" ? ambassadorPrice : listPrice;
  const total = useTween(unit * users, 600);
  const catalogue = listPrice * users;

  return (
    <div className="glass glass-flip h-full rounded-3xl p-8 sm:p-10">
      <p className="text-[12px] uppercase tracking-[0.2em] text-accent-strong">Simulateur</p>
      <h2 className="display mt-4 text-4xl text-ink">Votre tarif, en direct.</h2>

      <div className="relative mt-8 grid grid-cols-2 rounded-full border border-line p-1" role="group" aria-label="Formule">
        <span
          aria-hidden="true"
          className="btn-accent absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/2)] rounded-full transition-transform duration-500 ease-out-expo"
          style={{ transform: `translateX(${plan === "ambassador" ? 0 : 100}%)` }}
        />
        {plans.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={plan === value}
            onClick={() => setPlan(value)}
            className={`relative h-10 rounded-full text-[13px] font-medium transition-colors duration-300 ${
              plan === value ? "text-on-accent" : "text-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <label className="mt-10 block">
        <span className="flex items-baseline justify-between text-[14px] text-muted">
          Nombre d’utilisateurs
          <span className="display text-3xl tabular-nums text-ink">{users}</span>
        </span>
        <input
          type="range"
          min={1}
          max={20}
          value={users}
          onChange={(event) => setUsers(Number(event.target.value))}
          className="range mt-5 w-full"
        />
        <span className="mt-2 flex justify-between text-[12px] text-muted">
          <span>1</span>
          <span>20</span>
        </span>
      </label>

      <div className="mt-10 border-t border-line pt-8" aria-live="polite">
        {/* Le tarif barré n'a de sens que pour l'offre remisée */}
        <p className={`text-[13px] text-muted line-through ${plan === "ambassador" ? "" : "invisible"}`}>{euro.format(catalogue)}&nbsp;€ HT / mois</p>
        <p className="display mt-1 text-7xl tabular-nums text-accent-strong">{euro.format(Math.round(total))}&nbsp;€</p>
        <p className="mt-2 text-[14px] text-muted">
          HT par mois · {users} utilisateur{users > 1 ? "s" : ""} · sans engagement
        </p>
      </div>

      <div className="mt-10">
        <Button href="/contact?sujet=ambassadeur" arrow className="w-full">
          Devenir ambassadeur
        </Button>
      </div>
    </div>
  );
}
