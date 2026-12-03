"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Lance une animation frame par frame (t de 0 à 1) et renvoie la fonction d'annulation. */
function animate(duration: number, onFrame: (t: number) => void) {
  const start = performance.now();
  let frame = 0;
  const tick = (now: number) => {
    const t = duration > 0 ? Math.min((now - start) / duration, 1) : 1;
    onFrame(t);
    if (t < 1) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}

/* -------------------------------------------------------------------------- */
/* Hooks                                                                      */
/* -------------------------------------------------------------------------- */

export type RevealState = "idle" | "waiting" | "shown";

/**
 * État de révélation d'un élément :
 * idle (rendu serveur, ou déjà visible au chargement : rien n'est caché) · waiting (sous la ligne de flottaison) · shown.
 * Les styles lisent cet état via data-state ; sans JavaScript ou avec les animations réduites, tout reste visible.
 */
// Par défaut, on se déclenche dès que le haut de l'élément dépasse 85 % de la hauteur d'écran :
// un seuil en pourcentage de l'élément ne serait jamais atteint par un bloc plus haut que l'écran (mobile).
export function useReveal<T extends Element>({ threshold = 0, fold = 0.8 } = {}): [RefObject<T | null>, RevealState] {
  const ref = useRef<T>(null);
  const [state, setState] = useState<RevealState>("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    // La position initiale vient du premier rappel de l'observer (calculée avec le rendu de l'image),
    // pas de getBoundingClientRect() : une lecture synchrone juste après l'hydratation forcerait un reflow.
    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false;
          if (entry.boundingClientRect.top < innerHeight * fold) {
            observer.disconnect();
            return;
          }
          if (!entry.isIntersecting) {
            setState("waiting");
            return;
          }
        }
        if (!entry.isIntersecting) return;
        setState("shown");
        observer.disconnect();
      },
      { threshold, rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, fold]);

  return [ref, state];
}

/**
 * Indice de l'élément qui traverse le milieu de l'écran, parmi ceux enregistrés via `register(index)`.
 * `media` limite le suivi à une media query (par exemple le grand écran ; sur mobile, on choisit au toucher).
 */
export function useScrollSpy(media?: string) {
  const [active, setActive] = useState(0);
  const elements = useRef<(Element | null)[]>([]);

  useEffect(() => {
    if (media && !window.matchMedia(media).matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(elements.current.indexOf(entry.target));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    elements.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [media]);

  const register = (index: number) => (el: Element | null) => {
    elements.current[index] = el;
  };

  return { active, setActive, register };
}

/** Grand écran, là où les sections à étapes sont épinglées. Doit correspondre au préfixe `lg:` des classes de piste. */
export const PINNED_MEDIA = "(min-width: 1024px)";

/** Classes de la piste (hauteur = un écran + le défilement consacré aux étapes) et du bloc épinglé dedans. */
export const pinnedTrackClass = "lg:h-[calc(100svh+var(--steps)*1svh)]";
export const pinnedStickyClass = "lg:sticky lg:top-0 lg:h-svh lg:pt-[72px]";

/**
 * Section « épinglée » : sur grand écran, le bloc reste à l'écran et le défilement fait avancer les étapes une à une.
 * `onStep(index)` est appelé à chaque changement d'étape, `onProgress(fraction)` à chaque image (avancement dans l'étape).
 * Ailleurs (mobile), `pinned` vaut false : le composant garde son comportement autonome (toucher, cycle, minuterie).
 * `perStep` : défilement consacré à chaque étape, en % de hauteur d'écran.
 */
export function usePinnedSteps(
  count: number,
  { perStep = 45, onStep, onProgress }: { perStep?: number; onStep?: (index: number) => void; onProgress?: (fraction: number) => void } = {},
) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const handlers = useRef({ onStep, onProgress });

  useEffect(() => {
    handlers.current = { onStep, onProgress };
  });

  useEffect(() => {
    const media = window.matchMedia(PINNED_MEDIA);
    const update = () => setPinned(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // Position dans la piste → étape active + avancement. Mesure groupée à l'image suivante (pas de reflow forcé).
  useEffect(() => {
    if (!pinned) return;
    let frame = 0;
    let current = -1;
    const measure = () => {
      frame = 0;
      const track = trackRef.current;
      if (!track) return;
      const { top, height } = track.getBoundingClientRect();
      const progress = Math.min(Math.max(-top / (height - window.innerHeight), 0), 0.9999);
      const position = progress * count;
      const index = Math.floor(position);
      if (index !== current) {
        current = index;
        handlers.current.onStep?.(index);
      }
      handlers.current.onProgress?.(position - index);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pinned, count]);

  /** Fait défiler jusqu'au milieu de l'étape choisie (clic sur un élément quand la section est épinglée). */
  const scrollToStep = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const span = track.offsetHeight - window.innerHeight;
    const top = track.getBoundingClientRect().top + window.scrollY + ((index + 0.5) / count) * span;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const trackStyle = { "--steps": count * perStep } as React.CSSProperties;

  return { trackRef, pinned, scrollToStep, trackStyle };
}

/** Interpole une valeur numérique vers sa cible. Sert aux simulateurs. */
export function useTween(target: number, duration = 900) {
  const [value, setValue] = useState(target);
  const fromRef = useRef(target);

  useEffect(() => {
    // Animations réduites : durée nulle, la valeur est posée à la première image (pas de setState synchrone dans l'effet)
    const ms = prefersReducedMotion() ? 0 : duration;
    const from = fromRef.current;
    return animate(ms, (t) => {
      const next = from + (target - from) * easeOutExpo(t);
      setValue(next);
      fromRef.current = next;
    });
  }, [target, duration]);

  return value;
}

/* -------------------------------------------------------------------------- */
/* Composants                                                                 */
/* -------------------------------------------------------------------------- */

const fr = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

/** Découpe « 2 300 Md$ » en préfixe, nombre et suffixe. L'espace avant l'unité reste dans le suffixe. */
function parseFigure(value: string) {
  const match = value.match(/^(\D*)(\d(?:[\d\s  ]*\d)?)(.*)$/);
  if (!match) return null;
  return { prefix: match[1], target: Number(match[2].replace(/\D/g, "")), suffix: match[3] };
}

/**
 * Compte de 0 jusqu'au nombre contenu dans `value` quand il entre à l'écran.
 * Le rendu serveur affiche la valeur finale : rien ne manque sans JavaScript.
 */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const figure = parseFigure(value);
  const target = figure?.target ?? null;
  const [ref, state] = useReveal<HTMLSpanElement>({ threshold: 0.6, fold: 1 });
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    if (target === null || state !== "shown") return;
    return animate(1600, (t) => setCurrent(Math.round(target * easeOutExpo(t))));
  }, [state, target]);

  // Rien à animer, ou déjà visible au chargement : valeur finale telle quelle
  if (!figure || state === "idle") {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      {/* La valeur finale pour les lecteurs d'écran, le compteur animé pour les yeux */}
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {figure.prefix}
        {/* Espace insécable normale : l'espace fine d'Intl est presque invisible dans la police serif */}
        {fr.format(current ?? 0).replace(/ /g, " ")}
        {figure.suffix}
      </span>
    </span>
  );
}

/** Halo lumineux qui suit le curseur à l'intérieur d'une carte. */
export function Spotlight({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article";
}) {
  const onMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  return (
    <Tag onPointerMove={onMove} className={`spotlight isolate ${className}`}>
      <span aria-hidden="true" className="spotlight-glow" />
      {children}
    </Tag>
  );
}

/** Enveloppe qui expose l'état de révélation en data-state (lu par les classes .grow-x, .pop, .wipe…). */
export function InView({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [ref, state] = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} data-state={state} className={`in-view ${className}`}>
      {children}
    </div>
  );
}

/**
 * Ne fait tourner les animations en boucle de son contenu (conduits, paquets, anneaux) que lorsqu'il est à l'écran :
 * moins de travail pour le fil principal au chargement et hors écran.
 */
export function Loops({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-playing={playing} className={`loops ${className}`}>
      {children}
    </div>
  );
}
