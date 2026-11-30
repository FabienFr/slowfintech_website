/**
 * Accès protégé à la démo : un cookie contient l'empreinte du mot de passe (jamais le mot de passe lui-même).
 * Utilisable dans le proxy comme dans les server actions : Web Crypto est disponible côté serveur.
 */
export const ACCESS_COOKIE = "slowfintech_demo";
export const ACCESS_PATH = "/acces";

export async function accessToken(password: string) {
  const data = new TextEncoder().encode(`slowfintech-demo:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** N'accepte qu'un chemin interne, pour éviter toute redirection vers un autre site. */
export function safeNext(value: unknown) {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//") ? value : "/";
}
