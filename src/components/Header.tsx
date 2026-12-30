"use client";

import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { demoLinks, nav, productForPath } from "@/lib/site";
import { ACCESS_PATH } from "@/lib/demo-access";
import { Arrow } from "./Button";
import { Logo } from "./Logo";
import { delay } from "@/lib/style";

export function Header() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    // Vérification initiale différée après la première image : lire scrollY juste après l'hydratation forcerait un reflow
    let timeout = 0;
    const frame = requestAnimationFrame(() => {
      timeout = window.setTimeout(onScroll);
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);


  if (pathname === ACCESS_PATH) return null;

  const product = productForPath(pathname);
  const cta = product ? { href: demoLinks[product], label: "Demander une démo" } : { href: "/contact", label: "Nous contacter" };

  return (
    <header
      className={`sticky top-0 z-40 text-ink transition-[background-color,border-color] duration-500 ${
        scrolled || open ? "border-b border-line bg-glass backdrop-blur-2xl backdrop-saturate-150" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1240px] items-center gap-3 px-5 sm:gap-6 sm:px-8">
        <Link href="/" className="shrink-0 -translate-y-1">
          <Logo />
          <span className="sr-only">, retour à l’accueil</span>
        </Link>

        <nav className="ml-auto hidden items-center gap-8 lg:flex" aria-label="Principal">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group relative py-2 text-[14px] transition-colors hover:text-ink ${active ? "text-ink" : "text-muted"}`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-px w-full origin-left bg-accent transition-transform duration-500 ease-out-expo ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3 lg:ml-0">
          <Link
            href={cta.href}
            className="btn-accent group hidden h-10 items-center gap-2 rounded-full px-5 text-[14px] font-medium transition-[filter] hover:brightness-110 lg:inline-flex"
          >
            {cta.label}
            <Arrow />
          </Link>
          <button
            type="button"
            className="glass-soft flex h-10 items-center gap-2 rounded-full px-3 text-[14px] sm:px-4 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            <span aria-hidden="true" className="flex w-4 flex-col gap-[5px]">
              <span className={`h-px w-full bg-current transition-transform duration-300 ${open ? "translate-y-[3px] rotate-45" : ""}`} />
              <span className={`h-px w-full bg-current transition-transform duration-300 ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
            </span>
            {open ? "Fermer" : "Menu"}
          </button>
        </div>
      </div>

      <span aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-px scale-x-0 bg-gradient-to-r from-[var(--accent-to)] to-[var(--accent-from)]" />

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line lg:hidden">
          <ul className="mx-auto w-full max-w-[1240px] px-5 pb-8 pt-4 sm:px-8">
            {nav.map((item, i) => (
              <li key={item.href} className="fade-up border-b border-line" style={delay(i * 40)}>
                <Link href={item.href} className="display block py-4 text-3xl">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-6">
              <Link href={cta.href} className="btn-accent inline-flex h-12 items-center rounded-full px-6 text-[15px] font-medium">
                {cta.label}
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
