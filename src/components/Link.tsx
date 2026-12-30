"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

/**
 * Lien interne sobre : Next ne précharge plus toutes les pages visibles à l'écran (16 requêtes sur l'accueil),
 * seulement celle que le visiteur s'apprête à ouvrir (survol, focus clavier ou toucher).
 * La navigation reste instantanée, sans télécharger des pages qui ne seront jamais vues.
 * Les adresses externes s'ouvrent dans un nouvel onglet.
 */
export default function Link({ href, onPointerEnter, onFocus, onTouchStart, children, ...props }: ComponentProps<typeof NextLink>) {
  const router = useRouter();
  const url = typeof href === "string" ? href : href.pathname ?? "";
  const external = /^https?:\/\//.test(url);
  const prefetch = () => {
    if (url.startsWith("/") && !url.startsWith("//")) router.prefetch(url);
  };

  return (
    <NextLink
      href={href}
      prefetch={false}
      onPointerEnter={(e) => {
        prefetch();
        onPointerEnter?.(e);
      }}
      onFocus={(e) => {
        prefetch();
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        prefetch();
        onTouchStart?.(e);
      }}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
      {external ? <span className="sr-only"> (nouvel onglet)</span> : null}
    </NextLink>
  );
}
