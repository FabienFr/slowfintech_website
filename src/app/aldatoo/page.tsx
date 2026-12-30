import type { Metadata } from "next";
import { AudienceSwitch } from "@/components/AudienceSwitch";
import { Button, TextLink } from "@/components/Button";
import { AldatooLogo } from "@/components/Logo";
import { MeetingFlow } from "@/components/MeetingFlow";
import { SuiteBento } from "@/components/SuiteBento";
import { CountUp } from "@/components/motion";
import { PageHero, Panel, Section, SectionHeader } from "@/components/ui";
import { aldatooAppUrl, demoLinks, listPrice } from "@/lib/site";

export const metadata: Metadata = {
  title: "aldatoo · le conseil RSE pour les intermédiaires ORIAS",
  description:
    "aldatoo aide les intermédiaires immatriculés à l’ORIAS (IOBSP, COA, CGP, CIF) à recueillir les préférences de durabilité, argumenter et vendre leurs recommandations, et tracer leur devoir de conseil.",
};

const steps = [
  { n: "01", title: "Recueillir", text: "Le questionnaire KYC RSE capte les priorités éthiques et environnementales de votre client en quelques minutes." },
  { n: "02", title: "Aligner", text: "aldatoo identifie les acteurs et solutions qui correspondent à ces priorités, et vous dit pourquoi." },
  { n: "03", title: "Argumenter", text: "Vous obtenez un argumentaire sur mesure, adossé à une analyse RSE à jour." },
  { n: "04", title: "Restituer", text: "Votre client reçoit une restitution claire, à vos couleurs. Le raisonnement est visible, pas seulement la conclusion." },
];

export default function AldatooPage() {
  return (
    <>
      <PageHero
        brand={<AldatooLogo className="h-12 sm:h-14" />}
        eyebrow="by Slowfintech"
        title="Tous acteurs pour un"
        accent="monde durable."
        lead="L’application des intermédiaires ORIAS pour intégrer la RSE à chaque conseil : vous recueillez les préférences de durabilité, vous argumentez mieux, vous concluez plus vite, et votre devoir de conseil reste tracé."
        actions={
          <>
            <DemoActions />
            <div className="w-full pt-2">
              <TextLink href="/tarifs">Voir les tarifs</TextLink>
            </div>
          </>
        }
      >
        <Panel className="p-7 sm:p-8">
          <p className="display text-3xl font-normal tracking-tight text-muted">Transparency by Design</p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            La preuve du conseil fait partie du produit, au même titre que l’analyse.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
            <div>
              <p className="display text-5xl text-accent-strong"><CountUp value="+45 %" /></p>
              <p className="mt-1 text-[13px] text-muted">de productivité</p>
            </div>
            <div>
              <p className="display text-5xl text-ink"><CountUp value="98 %" /></p>
              <p className="mt-1 text-[13px] text-muted">de satisfaction</p>
            </div>
          </div>
          <p className="mt-4 text-[11px] text-muted">Mesures déclarées par les utilisateurs pilotes.</p>
        </Panel>
      </PageHero>

      <Section>
        <SectionHeader
          index="01"
          eyebrow="Pour qui"
          title={
            <>
              Pour ceux qui doivent <em>justifier</em> un conseil.
            </>
          }
        />
        <div className="mt-16">
          <AudienceSwitch />
        </div>
      </Section>

      <Section>
        <SectionHeader
          index="02"
          eyebrow="Comment ça marche"
          title={
            <>
              Quatre étapes, <em>un seul</em> rendez-vous.
            </>
          }
        />
        <div className="mt-16">
          <MeetingFlow steps={steps} />
        </div>
        <Callout title="Voyez-le sur un de vos dossiers." text="Une démo de 30 minutes, adaptée à votre activité." />
      </Section>

      <Section>
        <SectionHeader
          index="03"
          eyebrow="Inclus dans l’offre Pro"
          title={
            <>
              Tout en un, <em>sans module caché.</em>
            </>
          }
          lead="Crédit, assurance, placement : une seule solution, les mêmes outils pour chaque métier."
          aside={
            <div className="flex flex-wrap items-center gap-6">
              <Button href="/tarifs" arrow>
                {listPrice}&nbsp;€ HT / mois / utilisateur
              </Button>
              <TextLink href="/contact?sujet=tarifs">Réseaux et grands cabinets</TextLink>
            </div>
          }
        />
        <div className="mt-16">
          <SuiteBento />
        </div>
      </Section>
    </>
  );
}

function DemoActions() {
  return (
    <>
      <Button href={demoLinks.aldatoo} arrow>
        Demander une démo
      </Button>
      <Button href={aldatooAppUrl} variant="outline">
        Accéder à aldatoo
      </Button>
    </>
  );
}

function Callout({ title, text }: { title: string; text: string }) {
  return (
    <Panel className="reveal mt-16 flex flex-col gap-8 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="display text-3xl text-ink sm:text-4xl">{title}</p>
        <p className="mt-3 text-[16px] text-muted">{text}</p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-3">
        <DemoActions />
      </div>
    </Panel>
  );
}
