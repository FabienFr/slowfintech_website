import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, ACCESS_PATH, accessToken } from "@/lib/demo-access";

/**
 * Accès protégé pour partager la démo : une page avec un seul champ mot de passe (src/app/acces).
 *
 * - Actif uniquement si la variable d'environnement DEMO_PASSWORD est définie.
 * - Retour arrière : supprimer DEMO_PASSWORD (le site redevient public), puis ce fichier (proxy.ts, ex-middleware),
 *   src/app/acces et src/lib/demo-access.ts si l'on veut tout nettoyer.
 */
export async function proxy(request: NextRequest) {
  const password = process.env.DEMO_PASSWORD;
  if (!password) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  const granted = request.cookies.get(ACCESS_COOKIE)?.value === (await accessToken(password));

  if (pathname === ACCESS_PATH) {
    // Déjà connecté : inutile de revoir la page d'accès
    if (granted) return NextResponse.redirect(new URL("/", request.url));
    return withNoIndex(NextResponse.next());
  }

  if (granted) return withNoIndex(NextResponse.next());

  const url = new URL(ACCESS_PATH, request.url);
  url.searchParams.set("suite", pathname + search);
  return NextResponse.redirect(url);
}

/** Démo privée : pas d'indexation par les moteurs de recherche. */
function withNoIndex(response: NextResponse) {
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  // Tout le site, sauf les fichiers techniques et les images publiques (logos de la page d'accès)
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg|brand/).*)"],
};
