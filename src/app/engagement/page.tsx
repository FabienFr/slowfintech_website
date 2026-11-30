import type { Metadata } from "next";
import { ManifestoScroll } from "@/components/ManifestoScroll";
import { FaqSection } from "@/components/FaqSection";
import { OddSpectrum } from "@/components/OddSpectrum";
import { PageHero, Section, SectionHeader } from "@/components/ui";
import { faqs, odds } from "@/lib/site";

export const metadata: Metadata = {
  title: "Notre engagement",
  description: "Les ODD prioritaires de Slowfintech et le manifeste Tech for Good & IA for Impact.",
};

const values = [
  { title: "Innover avec sens", text: "Nous créons des outils qui répondent aux défis sociaux et environnementaux d’aujourd’hui, en plaçant l’humain, la diversité et la planète au cœur de la tech." },
  { title: "Transparence et responsabilité", text: "Gouvernance ouverte, données protégées, engagement pour l’inclusion et la justice. Nous refusons les effets d’annonce : seuls comptent les résultats." },
  { title: "Impact durable et partagé", text: "Nous mesurons nos actions, partageons nos avancées et apprenons de chaque expérience, aux côtés de nos partenaires et de notre communauté." },
  { title: "Co-construire le futur", text: "La collaboration et l’intelligence collective sont les clés d’une innovation utile et durable. Réinventons la tech, ensemble." },
];

export default function EngagementPage() {
  return (
    <>
      <PageHero
        eyebrow="Notre engagement"
        title="Tech for Good,"
        accent="IA for Impact."
        lead="Nous sommes convaincus que la recherche et la technologie doivent servir le progrès humain et la planète. Chaque solution vise un impact positif, concret et mesurable, sans compromis sur l’éthique ni sur la transparence."
      />

      <Section>
        <SectionHeader
          index="01"
          eyebrow="Objectifs de développement durable"
          title={
            <>
              Quatre ODD, <em>notre boussole.</em>
            </>
          }
          lead="Parmi les 17 objectifs adoptés par les Nations unies en 2015, nous agissons en priorité sur les quatre qui font sens avec notre activité."
        />
        <div className="mt-20">
          <OddSpectrum items={odds} />
        </div>
      </Section>

      <Section>
        <ManifestoScroll values={values} />
      </Section>

      <Section tight>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <p className="display text-4xl text-ink lg:col-span-7">
            Un numérique <em>bas-carbone</em>, par conception.
          </p>
          <p className="text-[16px] leading-relaxed text-muted lg:col-span-5">
            Notre centre de données est écologique et situé en France. Ce site émet 0,06&nbsp;g de CO₂ par page vue, moins que 91&nbsp;% des
            pages mesurées par Website Carbon.
          </p>
        </div>
      </Section>

      <FaqSection
        index="03"
        eyebrow="Questions fréquentes"
        title={
          <>
            Ce qu’on nous <em>demande</em> souvent.
          </>
        }
        items={faqs}
      />
    </>
  );
}
