import type { Metadata } from "next";
import { Button, TextLink } from "@/components/Button";
import { FaqSection } from "@/components/FaqSection";
import { AldatooLogo } from "@/components/Logo";
import { InView } from "@/components/motion";
import { PricingCalculator } from "@/components/PricingCalculator";
import { Check, Eyebrow, PageHero, Section, SectionHeader, StepNumber } from "@/components/ui";
import { aldatooAppUrl, demoLinks, listPrice } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tarifs aldatoo",
  description: `aldatoo, l’outil du devoir de conseil : ${listPrice} € HT par mois et par utilisateur, toutes fonctionnalités incluses, sans engagement.`,
};

const guarantees = ["Sans engagement", "Security by Design", "100 % souverain", "Conforme RGPD"];

const featureGroups = [
  {
    title: "Conseil et conformité",
    items: ["Conformité au devoir de conseil", "Questionnaire de préférences de durabilité (KYC RSE)", "Hébergement en France et conformité RGPD"],
  },
  {
    title: "Analyse",
    items: ["Analyses comparatives illimitées", "Analyse RSE sur mesure", "Tableau de bord temps réel", "Aide à la décision interactive"],
  },
  {
    title: "Restitution et service",
    items: ["Restitutions graphiques", "Marque blanche offerte sous 10 utilisateurs", "Support prioritaire"],
  },
];

const faqs = [
  {
    q: "Le tarif s’entend-il par utilisateur ?",
    a: `Oui. aldatoo est à ${listPrice} € HT par mois et par utilisateur, facturée chaque mois.`,
  },
  {
    q: "Suis-je engagé ?",
    a: "Non. Toutes nos offres sont sans engagement : vous pouvez résilier à tout moment, sans frais.",
  },
  {
    q: "Qu’est-ce qui est inclus ?",
    a: "Toutes les fonctionnalités de l’offre Pro, sans module caché : crédit, assurance et placement, analyses illimitées. La marque blanche est offerte en dessous de 10 utilisateurs.",
  },
  {
    q: "Nous sommes un réseau ou un grand cabinet.",
    a: "Franchises, réseaux et cabinets multi-sites bénéficient d’une offre sur mesure. Contactez-nous pour en parler.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        brand={<AldatooLogo className="h-12 sm:h-14" />}
        eyebrow="Tarifs"
        title="Le devoir de conseil,"
        accent="à prix clair."
        lead={`aldatoo recueille les préférences de durabilité, argumente vos recommandations et garde la trace de votre devoir de conseil. ${listPrice} € HT par mois et par utilisateur, sans engagement.`}
        actions={
          <div className="w-full">
            <div className="flex flex-wrap gap-3">
              <Button href={demoLinks.aldatoo} arrow>
                Demander une démo
              </Button>
              <Button href={aldatooAppUrl} variant="outline">
                Accéder à aldatoo
              </Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[13px] text-muted">
              {guarantees.map((g) => (
                <li key={g} className="flex items-center gap-2">
                  <Check />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <PricingCalculator />
      </PageHero>

      <Section id="offres">
        <SectionHeader
          index="01"
          eyebrow="Les offres"
          title={
            <>
              Un prix clair, <em>par utilisateur.</em>
            </>
          }
          lead="Toutes les fonctionnalités dans chaque offre, toujours sans engagement."
        />

        <InView className="mt-16">
          <div className="glass grid rounded-3xl lg:grid-cols-2">
            <Tier
              name="Standard"
              price={
                <p className="display text-6xl leading-none tabular-nums text-ink">
                  {listPrice}
                  <span className="text-4xl">&nbsp;€</span>
                </p>
              }
              unit="HT / mois / utilisateur · sans engagement"
              text="Crédit, assurance et placement : toutes les fonctionnalités incluses."
              cta={<TextLink href={demoLinks.aldatoo}>Demander une démo</TextLink>}
            />

            <Tier
              name="Réseaux et grands cabinets"
              price="Sur mesure"
              unit="Franchises, réseaux, cabinets multi-sites"
              text="Un accompagnement et des conditions adaptés à votre organisation."
              cta={<TextLink href="/contact?sujet=tarifs">Parler à l’équipe</TextLink>}
              last
            />
          </div>
          <p className="mt-6 text-[13px] text-muted">
            Toutes les offres sont sans engagement, résiliables à tout moment. Prix hors taxes.
          </p>
        </InView>
      </Section>

      <Section>
        <Eyebrow index="02">Inclus dans chaque offre</Eyebrow>
        <h2 className="display mt-6 text-4xl text-ink sm:text-5xl">
          Tout en un, <em>sans module caché.</em>
        </h2>
        <div className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-10">
          {featureGroups.map((g, i) => (
            <div key={g.title} className="reveal">
              <p className="flex items-center gap-3">
                <StepNumber n={i + 1} />
                <span className="display text-2xl text-ink">{g.title}</span>
              </p>
              <ul className="mt-6">
                {g.items.map((item) => (
                  <li key={item} className="rule flex gap-3 py-3.5 text-[15px] text-text">
                    <Check />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <FaqSection
        index="03"
        title={
          <>
            Avant de <em>signer.</em>
          </>
        }
        items={faqs}
      />
    </>
  );
}

function Tier({
  name,
  price,
  unit,
  text,
  cta,
  last = false,
}: {
  name: string;
  price: React.ReactNode;
  unit: string;
  text: string;
  cta: React.ReactNode;
  last?: boolean;
}) {
  return (
    <div className={`flex flex-col border-t border-line p-8 sm:p-10 lg:border-t-0 lg:p-12 ${last ? "" : "lg:border-r"}`}>
      <p className="text-[12px] uppercase tracking-[0.2em] text-muted">{name}</p>
      <div className="mt-8">{typeof price === "string" ? <p className="display text-6xl leading-none text-ink">{price}</p> : price}</div>
      <p className="mt-3 text-[14px] text-muted">{unit}</p>
      <p className="mt-8 text-[15px] leading-relaxed text-text">{text}</p>
      <div className="mt-auto pt-10">{cta}</div>
    </div>
  );
}
