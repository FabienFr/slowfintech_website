import type { CSSProperties } from "react";

type CssVariable = `--${string}`;

/** Variables CSS typées pour l'attribut style (valeurs calculées ; pour une valeur fixe, préférer une classe Tailwind `[--d:300ms]`). */
export function cssVars(vars: Partial<Record<CssVariable, string | number>>, style: CSSProperties = {}): CSSProperties {
  return { ...style, ...vars } as CSSProperties;
}

/** Retard d'animation, lu par les classes .fade-up, .grow-x, .pop… via --d. */
export function delay(ms: number, style?: CSSProperties): CSSProperties {
  return cssVars({ "--d": `${ms}ms` }, style);
}
