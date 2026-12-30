"use client";

import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { submitNewsletter } from "@/app/actions";
import { idleState } from "@/lib/form-state";
import { aldatooAppUrl, demoLinks, footerGroups, productForPath, socials } from "@/lib/site";
import { ACCESS_PATH } from "@/lib/demo-access";
import { Arrow } from "./Button";
import { Awards, LinkedInIcon, Logo } from "./Logo";

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const format = () =>
      setTime(new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" }).format(new Date()));
    format();
    const id = window.setInterval(format, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time ?? "--:--"}</span>;
}

export function Footer() {
  const [state, action, pending] = useActionState(submitNewsletter, idleState);

  const pathname = usePathname();
  if (pathname === ACCESS_PATH) return null;

  // Le cartouche n'existe que sur l'accueil (contact général) et sur les pages produit (démo du produit concerné)
  const product = productForPath(pathname);
  const showCallout = pathname === "/" || product !== null;

  return (
    <footer className="relative mt-12 overflow-hidden text-ink">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        {showCallout ? (
          <div className="glass reveal grid gap-10 rounded-3xl p-8 sm:p-12 lg:grid-cols-12 lg:items-end lg:p-14">
            <div className="lg:col-span-7">
              <p className="flex items-start gap-2 text-[12px] text-muted">
                <span className="relative mt-[5px] flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span>
                  Pays Basque · <LocalTime /> · réponse sous 48&nbsp;h ouvrées
                </span>
              </p>
              <h2 className="display mt-6 text-4xl sm:text-5xl lg:text-6xl">
                Innover <em className="accent-gradient">avec sens.</em>
              </h2>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-muted">
                L’innovation qui compte n’impressionne pas, elle préserve. Parlons de vos décisions et de ce que le climat y change.
              </p>
            </div>

            <div className="grid gap-3 lg:col-span-5">
              {product === "aldatoo" ? (
                <>
                  <ActionTile href={demoLinks.aldatoo} kicker="aldatoo · 30 minutes" title="Demander une démo" primary />
                  <ActionTile href={aldatooAppUrl} kicker="La plateforme" title="Accéder à aldatoo" />
                </>
              ) : product === "deep4climate" ? (
                <ActionTile href={demoLinks.deep4climate} kicker="Deep4Climate" title="Demander une démo" primary />
              ) : (
                <ActionTile href="/contact" kicker="Une question, un projet" title="Nous contacter" primary />
              )}
            </div>
          </div>
        ) : null}

        <div className="grid gap-12 pb-12 pt-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="full" className="text-ink" />
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-muted">
              Des outils d’IA pour une finance durable, souveraine et traçable. Hébergés en France.
            </p>
            <Awards className="mt-7" />
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-soft mt-7 inline-flex h-10 items-center gap-2.5 rounded-full px-4 text-[13px] text-ink transition-colors hover:border-accent"
            >
              <LinkedInIcon className="h-4 w-4 text-[#0a66c2] dark:text-white" />
              Suivre Slowfintech sur LinkedIn
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          </div>

          <nav aria-label="Pied de page" className="grid grid-cols-3 gap-6 lg:col-span-4">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-[12px] font-medium text-muted">{group.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="group inline-flex items-center gap-1 text-[14px] text-ink transition-colors hover:text-accent-strong">
                        {link.label}
                        <span
                          aria-hidden="true"
                          className="-translate-x-1 text-[12px] opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                        >
                          ↗
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <form action={action} className="lg:col-span-4" noValidate>
            <h3 className="text-[12px] font-medium text-muted">Lettre d’information · une fois par mois</h3>
            <div className="glass-soft mt-4 flex items-center rounded-full p-1.5 pl-5 transition-colors focus-within:border-accent">
              <label htmlFor="newsletter-email" className="sr-only">
                E-mail professionnel
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="vous@entreprise.fr"
                className="h-10 w-full bg-transparent text-[14px] text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="submit"
                disabled={pending}
                className="btn-accent group flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[13px] font-medium disabled:opacity-60"
              >
                {pending ? "…" : "S’inscrire"}
                <Arrow />
              </button>
            </div>
            <label className="mt-3 flex items-start gap-2.5 text-[12px] leading-relaxed text-muted">
              <input name="consent" type="checkbox" className="mt-0.5 accent-[var(--accent)]" />
              <span>
                J’accepte de recevoir la lettre et j’ai lu la{" "}
                <Link href="/confidentialite" className="underline underline-offset-2 hover:text-ink">
                  politique de confidentialité
                </Link>
                .
              </span>
            </label>
            {state.message ? (
              <p className={`mt-3 text-[13px] ${state.status === "error" ? "text-red-600 dark:text-red-400" : "text-accent-strong"}`} role="status">
                {state.message}
              </p>
            ) : null}
          </form>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        {/* Filigrane */}
        <div aria-hidden="true" className="footer-watermark mt-10 aspect-[2400/361] w-full select-none bg-ink" />

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-5 text-[12px] text-muted">
          <p>© {new Date().getFullYear()} Slowfin Tech SAS</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            0,06 g CO₂ par page vue · Website Carbon
          </p>
          <div className="flex items-center gap-3">
            <Link href="/mentions-legales" className="mr-2 hover:text-ink">
              Mentions légales
            </Link>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Slowfintech sur LinkedIn (nouvel onglet)"
              className="glass-soft flex h-8 w-8 items-center justify-center rounded-full text-ink transition-colors hover:border-accent"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="glass-soft flex h-8 items-center gap-1.5 rounded-full px-3 text-ink transition-colors hover:border-accent"
            >
              Haut de page <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ActionTile({ href, kicker, title, primary = false }: { href: string; kicker: string; title: string; primary?: boolean }) {
  return (
    <Link
      href={href}
      className={`group flex items-center justify-between gap-6 rounded-2xl p-5 transition-[transform,filter,border-color] duration-500 ease-out-expo hover:-translate-y-0.5 sm:p-6 ${
        primary ? "btn-accent hover:brightness-110" : "glass-soft hover:border-accent"
      }`}
    >
      <span>
        <span className={`block text-[12px] ${primary ? "opacity-75" : "text-muted"}`}>{kicker}</span>
        <span className="display mt-1 block text-3xl">{title}</span>
      </span>
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-500 ease-out-expo group-hover:-rotate-45 ${
          primary ? "bg-white/25" : "btn-accent"
        }`}
      >
        <Arrow />
      </span>
    </Link>
  );
}
