"use client";

// .dark / .light sur <html>, mémorisée dans localStorage.theme.
// Le script anti-flash de layout.tsx applique le thème avant le premier affichage.

type Theme = "dark" | "light";

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(theme);
  localStorage.setItem("theme", theme);
};

export function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = document.documentElement.classList.contains("dark") ? "light" : "dark";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduced) {
      applyTheme(next);
      return;
    }

    // Le nouveau thème s'ouvre en cercle à partir du bouton
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => applyTheme(next));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Basculer entre le thème clair et le thème sombre"
      className={`group fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-accent-border bg-glass dark:border-accent/70 dark:shadow-[0_0_18px_-6px_var(--accent)] text-accent-strong shadow-lg backdrop-blur-md transition-[border-color,transform] duration-300 ease-out-expo hover:scale-105 hover:border-accent active:scale-95 sm:bottom-6 sm:right-6 ${className}`}
    >
      {/* Bouton flottant comme dans l'app aldatoo : lune en mode sombre, soleil en mode clair (piloté par CSS) */}
      <svg viewBox="0 0 24 24" aria-hidden="true" className="hidden h-5 w-5 transition-transform duration-500 ease-out-expo group-hover:-rotate-12 dark:block">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 transition-transform duration-500 ease-out-expo group-hover:rotate-90 dark:hidden">
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
