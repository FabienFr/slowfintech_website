import type { Metadata } from "next";

export const metadata: Metadata = { title: "Mentions légales" };

export default function MentionsPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-20 text-[17px] leading-relaxed text-muted sm:px-8 lg:py-28">
      <h1 className="display mb-10 text-5xl text-ink">Mentions légales</h1>
      <p>
        Le site présente Slowfin Tech et ses solutions aldatoo et Deep4Climate. Les informations d’identification complètes de la société (siège, capital, RCS, directeur de la publication, hébergeur) seront reportées ici avant la mise en production, à partir des mentions officielles.
      </p>
      <p>
        Les contenus de ce site sont destinés à l’information. Ils ne constituent ni un conseil en investissement, ni une offre de produit financier.
      </p>
    </article>
  );
}
