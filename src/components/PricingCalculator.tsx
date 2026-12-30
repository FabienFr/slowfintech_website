"use client";

import { useState } from "react";
import { demoLinks, listPrice } from "@/lib/site";
import { Button } from "./Button";
import { useTween } from "./motion";

const euro = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

export function PricingCalculator() {
  const [users, setUsers] = useState(1);
  const total = useTween(listPrice * users, 600);

  return (
    <div className="glass glass-flip h-full rounded-3xl p-8 sm:p-10">
      <p className="text-[12px] uppercase tracking-[0.2em] text-accent-strong">Simulateur</p>
      <h2 className="display mt-4 text-4xl text-ink">Votre tarif, en direct.</h2>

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
        <p className="display text-7xl tabular-nums text-accent-strong">{euro.format(Math.round(total))}&nbsp;€</p>
        <p className="mt-2 text-[14px] text-muted">
          HT par mois · {users} utilisateur{users > 1 ? "s" : ""} · sans engagement
        </p>
      </div>

      <div className="mt-10">
        <Button href={demoLinks.aldatoo} arrow className="w-full">
          Demander une démo
        </Button>
      </div>
    </div>
  );
}
