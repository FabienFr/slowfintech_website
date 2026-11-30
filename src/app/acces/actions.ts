"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ACCESS_COOKIE, accessToken, safeNext } from "@/lib/demo-access";

export type AccessState = { error: string };

export async function unlock(_prev: AccessState, formData: FormData): Promise<AccessState> {
  const expected = process.env.DEMO_PASSWORD;
  const given = formData.get("password");
  if (!expected) redirect("/");
  if (typeof given !== "string" || given !== expected) return { error: "Mot de passe incorrect." };

  (await cookies()).set(ACCESS_COOKIE, await accessToken(expected), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 jours
  });
  redirect(safeNext(formData.get("suite")));
}
