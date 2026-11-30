import type { Metadata } from "next";
import { AmbassadorPass } from "@/components/AmbassadorPass";
import { Button, TextLink } from "@/components/Button";
import { FaqSection } from "@/components/FaqSection";
import { InView } from "@/components/motion";
import { PricingCalculator } from "@/components/PricingCalculator";
import { Check, Eyebrow, PageHero, Section, SectionHeader } from "@/components/ui";
import { ambassadorPerks, ambassadorPrice, ambassadorSeats, listPrice } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tarifs",
  description: `aldatoo Pro : ${ambassadorPrice} € HT par mois et par utilisateur pour les ${ambassadorSeats} premiers ambassadeurs, au lieu de ${listPrice} €.`,
};

const saving = Math.round((1 - ambassadorPrice / listPrice) * 100);

const guarantees = ["Sans engagement", "Security by Design", "100 % souverain", "Conforme RGPD"];

const featureGroups = [
  {
    title: "Analyse",
    items: ["Analyses comparatives illimitées", "Analyse RSE sur mesure", "Tableau de bord temps réel", "Aide à la décision interactive"],
  },
  {
    title: "Conseil et conformité",
    items: ["Questionnaire de préférences de durabilité (KYC RSE)", "Conformité au devoir de conseil", "Hébergement en France et conformité RGPD"],
  },
  {
    title: "Restitution et service",
    items: ["Restitutions graphiques", "Marque blanche offerte sous 10 utilisateurs", "Support prioritaire"],
  },
];

const faqs = [
  {
    q: "Le tarif s’entend-il par utilisateur ?",
    a: `Oui. L’offre Ambassadeur est à ${ambassadorPrice} € HT par mois et par utilisateur, facturée chaque mois.`,
  },
  {
    q: "Suis-je engagé ?",
    a: "Non. Toutes nos offres sont sans engagement : vous pouvez résilier à tout moment, sans frais.",
  },
  {
    q: "Que se passe-t-il après les 50 premières places ?",
    a: `L’offre passe au tarif standard de ${listPrice} € HT par mois et par utilisateur. Les ambassadeurs conservent leur tarif de ${ambassadorPrice} €.`,
  },
  {
    q: "Qu’est-ce qui est inclus ?",
    a: "Toutes les fonctionnalités de l’offre Pro, sans module caché : crédit, assurance et placement, analyses illimitées. La marque blanche est offerte en dessous de 10 utilisateurs.",
  },
  {
    q: "Pourquoi seulement 50 places ?",
    a: `C’est une offre de lancement, réservée aux ${ambassadorSeats} premiers professionnels qui nous accompagnent dans le déploiement d’aldatoo.`,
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
        eyebrow="Offre de lancement · aldatoo"
        title="Devenez"
        accent="ambassadeur."
        lead={`Les ${ambassadorSeats} premiers professionnels accèdent à l’offre Pro aldatoo à ${ambassadorPrice} € HT par mois et par utilisateur, au lieu de ${listPrice} €. Sans engagement, résiliable à tout moment.`}
        actions={
          <div className="w-full">
            <div className="flex flex-wrap gap-3">
              <Button href="/contact?sujet=ambassadeur" arrow>
                Réserver ma place
              </Button>
              <Button href="#offres" variant="outline">
                Comparer les offres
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
        <AmbassadorPass />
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
          lead="Toutes les fonctionnalités dans chaque offre, toujours sans engagement. Seul le tarif change."
        />

        <InView className="mt-16">
          <div className="glass grid overflow-visible rounded-3xl lg:grid-cols-3">
            {/* Ambassadeur */}
            <div className="relative isolate rounded-3xl p-8 shadow-[var(--glass-shadow)] sm:p-10 lg:-my-4 lg:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-3xl p-px [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]"
                style={{ background: "linear-gradient(160deg, var(--accent-from), transparent 45%, var(--accent-to))" }}
              />
              <div aria-hidden="true" className="absolute inset-0 -z-10 rounded-3xl bg-[linear-gradient(var(--accent-soft),var(--accent-soft)),linear-gradient(var(--field-b),var(--field-b))]" />
              <div className="flex items-center justify-between gap-4">
                <p className="text-[12px] uppercase tracking-[0.2em] text-accent-strong">Ambassadeur</p>
                <span className="badge-accent px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em]">{ambassadorSeats} places</span>
              </div>
              <div className="mt-8">
                <Price was={listPrice} now={ambassadorPrice} large />
              </div>
              <p className="mt-3 text-[14px] text-muted">HT / mois / utilisateur · sans engagement</p>

              <div className="mt-8" aria-label={`Soit ${saving} % de moins que le tarif catalogue de ${listPrice} €`}>
                <div className="flex justify-between text-[12px] text-muted">
                  <span>Sur le tarif catalogue</span>
                  <span className="font-medium text-accent-strong">−{saving}&nbsp;%</span>
                </div>
                <div className="relative mt-2 h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
                  <span
                    className="grow-x absolute inset-y-0 left-0 origin-left rounded-full bg-gradient-to-r from-[var(--accent-to)] to-[var(--accent-from)]"
                    style={{ width: `${(ambassadorPrice / listPrice) * 100}%` }}
                  />
                </div>
              </div>

              <div className="mt-10">
                <Button href="/contact?sujet=ambassadeur" arrow className="w-full">
                  Réserver ma place
                </Button>
              </div>
            </div>

            <Tier
              name="Standard"
              price={
                <p className="display text-6xl leading-none tabular-nums text-ink">
                  {listPrice}
                  <span className="text-4xl">&nbsp;€</span>
                </p>
              }
              unit="HT / mois / utilisateur · sans engagement"
              text={`Le tarif qui s’appliquera après les ${ambassadorSeats} places ambassadeur. Toutes les fonctionnalités incluses.`}
              cta={<TextLink href="/contact?sujet=tarifs">Nous contacter</TextLink>}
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
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Eyebrow index="02">Plus qu’un tarif</Eyebrow>
            <h2 className="display mt-6 text-4xl text-ink sm:text-5xl">
              Ce que gagnent <em>nos ambassadeurs.</em>
            </h2>
            <ol className="mt-12">
              {ambassadorPerks.map((p, i) => (
                <li key={p.title} className="reveal rule grid grid-cols-[2.5rem_1fr] gap-4 py-6">
                  <span className="pt-1 font-mono text-[12px] tabular-nums text-accent-strong">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="display text-3xl text-ink">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <SignatureBadge />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow index="03">Inclus dans chaque offre</Eyebrow>
            <h2 className="display mt-6 text-4xl text-ink sm:text-5xl">
              Tout en un, <em>sans module caché.</em>
            </h2>
            <div className="mt-14 space-y-12">
              {featureGroups.map((g, i) => (
                <div key={g.title} className="reveal grid gap-6 sm:grid-cols-[12rem_1fr]">
                  <p className="flex items-baseline gap-3">
                    <span className="text-[13px] tabular-nums text-accent-strong">{String(i + 1).padStart(2, "0")}</span>
                    <span className="display text-2xl text-ink">{g.title}</span>
                  </p>
                  <ul>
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
          </div>
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <PricingCalculator />
          </div>
        </div>
      </Section>

      <FaqSection
        index="04"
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

function Price({ was, now, large = false }: { was: number; now: number; large?: boolean }) {
  return (
    <p className="flex items-end gap-4 leading-none">
      <span className={`display text-ink tabular-nums ${large ? "text-8xl" : "text-6xl"}`}>
        {now}
        <span className={large ? "text-5xl" : "text-4xl"}>&nbsp;€</span>
      </span>
      <span className={`display text-muted tabular-nums line-through decoration-1 ${large ? "mb-2 text-4xl" : "mb-1 text-3xl"}`}>
        <span className="sr-only">au lieu de </span>
        {was}&nbsp;€
      </span>
    </p>
  );
}

function SignatureBadge() {
  return (
    <figure className="glass reveal rounded-3xl p-7 sm:p-9">
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-muted">
        <span>Votre signature d’e-mail</span>
        <span className="badge-accent px-2.5 py-1 text-[10px]">Illustration</span>
      </div>
      <div className="mt-6 rounded-2xl border border-line bg-[var(--glass-soft)] p-6">
        <div className="space-y-2" aria-hidden="true">
          <div className="h-2 w-5/6 rounded bg-line" />
          <div className="h-2 w-2/3 rounded bg-line" />
        </div>
        <p className="mt-6 text-[14px] text-text">Bien cordialement,</p>
        <div className="mt-4 flex items-center gap-5 border-t border-line pt-5">
          <div>
            <p className="text-[15px] font-medium text-ink">Camille Durand</p>
            <p className="text-[13px] text-muted">Courtière en crédit · Cabinet exemple</p>
          </div>
          {/* Badge */}
          <div className="ml-auto flex items-center gap-2.5 rounded-full border border-accent-border bg-accent-soft py-1.5 pl-1.5 pr-4">
            <span className="btn-accent flex h-8 w-8 items-center justify-center rounded-full" aria-hidden="true">
              <svg viewBox="0 0 20 20" className="h-4 w-4">
                <path d="M10 2.5l2.2 4.6 5 .7-3.6 3.5.9 5L10 13.9l-4.5 2.4.9-5L2.8 7.8l5-.7L10 2.5z" fill="currentColor" />
              </svg>
            </span>
            <span className="leading-tight">
              <span className="block text-[12px] font-semibold text-accent-strong">Ambassadeur aldatoo</span>
              <span className="block text-[10px] text-muted">Conseil RSE · 2026</span>
            </span>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-[12px] text-muted">Le badge est aussi fourni pour votre site.</figcaption>
    </figure>
  );
}
