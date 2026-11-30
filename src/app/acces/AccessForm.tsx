"use client";

import { useActionState } from "react";
import { Arrow } from "@/components/Button";
import { unlock } from "./actions";

export function AccessForm({ suite }: { suite: string }) {
  const [state, action, pending] = useActionState(unlock, { error: "" });
  return (
    <form action={action} className="mt-8">
      <input type="hidden" name="suite" value={suite} />
      <label htmlFor="password" className="text-[13px] font-medium text-ink">
        Mot de passe
      </label>
      <div className="glass-soft mt-2 flex items-center rounded-full p-1.5 pl-5 transition-colors focus-within:border-accent">
        <input
          id="password"
          name="password"
          type="password"
          required
          autoFocus
          autoComplete="current-password"
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "password-error" : undefined}
          className="h-11 w-full bg-transparent text-[16px] text-ink placeholder:text-muted focus:outline-none"
          placeholder="••••••"
        />
        <button
          type="submit"
          disabled={pending}
          className="btn-accent group flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-[14px] font-medium disabled:opacity-60"
        >
          {pending ? "…" : "Entrer"}
          <Arrow />
        </button>
      </div>
      {state.error ? (
        <p id="password-error" role="alert" className="mt-3 text-[13px] text-red-600 dark:text-red-400">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}
