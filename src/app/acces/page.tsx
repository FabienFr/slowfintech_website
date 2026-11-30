import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { HeroBackdrop } from "@/components/ui";
import { safeNext } from "@/lib/demo-access";
import { AccessForm } from "./AccessForm";

export const metadata: Metadata = {
  title: "Accès à la démo",
  robots: { index: false, follow: false },
};

export default async function AccessPage({ searchParams }: { searchParams: Promise<{ suite?: string }> }) {
  const { suite } = await searchParams;
  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden px-5 py-16">
      <HeroBackdrop />
      <div className="glass relative w-full max-w-md rounded-3xl p-8 sm:p-10">
        <Logo className="text-ink" />
        <h1 className="display mt-10 text-5xl text-ink">
          Démo <em className="accent-gradient">privée.</em>
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted">
          Ce site est une version de travail. Saisissez le mot de passe qui vous a été communiqué.
        </p>
        <AccessForm suite={safeNext(suite)} />
      </div>
    </section>
  );
}
