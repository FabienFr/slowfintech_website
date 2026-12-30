import Image from "next/image";
import earth from "@/assets/terre-inondee.webp";
import { Container } from "./ui";

/**
 * Bandeau photo : le globe reste dégagé à gauche, le texte se pose sur l'eau à droite.
 * Le voile marine est le même dans les deux thèmes, pour que le texte blanc reste lisible.
 * Sur mobile, le texte passe sous la photo.
 */
export function ClimateBanner() {
  return (
    <Container className="pb-20 lg:pb-28">
      <figure className="reveal relative overflow-hidden rounded-3xl border border-line bg-[#152d4d] shadow-[var(--glass-shadow)]">
        <div className="relative aspect-[4/3] sm:aspect-[2/1] lg:aspect-[12/5]">
          <Image
            src={earth}
            alt="Un globe terrestre à moitié immergé dans une prairie inondée"
            fill
            placeholder="blur"
            sizes="(min-width: 1240px) 1176px, 100vw"
            className="object-cover object-[30%_8%]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#152d4d]/15" />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden bg-gradient-to-l from-[#152d4d]/95 via-[#152d4d]/70 via-30% to-transparent to-65% lg:block"
          />
        </div>
        <figcaption className="p-8 text-white sm:p-10 lg:absolute lg:inset-y-0 lg:right-0 lg:flex lg:w-[36%] lg:items-center lg:p-12">
          <p className="display text-4xl leading-[1.1] sm:text-5xl">
            Visualiser, comprendre, <span className="text-[#73f893]">agir.</span>
          </p>
        </figcaption>
      </figure>
    </Container>
  );
}
