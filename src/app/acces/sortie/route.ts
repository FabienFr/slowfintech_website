import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, ACCESS_PATH } from "@/lib/demo-access";

/** Déconnexion de la démo : efface le cookie d'accès et renvoie vers la page de mot de passe. */
export function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL(ACCESS_PATH, request.url));
  response.cookies.delete(ACCESS_COOKIE);
  return response;
}
