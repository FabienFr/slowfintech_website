import type { Metadata } from "next";
import { LabPipeline } from "@/components/LabPipeline";
import { ModelTraining } from "@/components/ModelTraining";
import { PillarFigures } from "@/components/PillarFigures";
import { TeamWeave } from "@/components/TeamWeave";
import { CountUp, Loops } from "@/components/motion";
import { Check, PageHero, Section, SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Le Lab",
  description: "La R&D Slowfintech au cœur de la finance climatique : IA prédictive, scoring multidimensionnel et aide à la décision.",
};

const pillars = [
  { n: "I", title: "IA prédictive", text: "Nos modèles anticipent l’exposition d’un actif aux risques climatiques tout en évaluant sa performance extra-financière. Une lecture croisée inédite." },
  { n: "II", title: "Scoring multidimensionnel", text: "Au-delà des notes RSE classiques : la criticité d’un actif face aux aléas climatiques, corrélée à son alignement avec les ODD." },
  { n: "III", title: "Décision augmentée", text: "Des tableaux de bord qui synthétisent données climatiques, indicateurs RSE et recommandations, pour des arbitrages rapides et traçables." },
];

// Version courte des piliers, pour les cartes de la chaîne de traitement
const pipelineStages = [
  { n: "I", title: "IA prédictive", text: "Anticiper l’exposition d’un actif aux risques climatiques tout en lisant sa performance extra-financière." },
  { n: "II", title: "Scoring multidimensionnel", text: "Mesurer la criticité face aux aléas, rattachée aux Objectifs de développement durable." },
  { n: "III", title: "Décision augmentée", text: "Des tableaux de bord qui réunissent climat, RSE et recommandations traçables." },
];

const cycle = [
  { n: "01", title: "Recherche scientifique", text: "Veille sur les publications climat, RSE et finance durable : travaux du GIEC, des régulateurs (CSRD, SFDR) et de la recherche académique." },
  { n: "02", title: "Développement et prototypage", text: "Modèles construits par itération, validés sur des données réelles de marchés financiers et des bases RSE certifiées. Chaque algorithme est documenté et auditable." },
  { n: "03", title: "Tests et mesure d’impact", text: "Pilotes avec des équipes d’investissement : on mesure la qualité de la décision et la réduction du temps d’analyse." },
  { n: "04", title: "Déploiement", text: "Passage à l’échelle sur notre infrastructure, avec un accompagnement à l’intégration dans vos processus RSE, climat, risque et conformité." },
];

const differences = [
  "Modèles entraînés sur des données climatiques et financières réelles, non simulées",
  "Chaque indicateur rattaché à un ou plusieurs Objectifs de développement durable",
  "Modèles interprétables, pour répondre aux exigences de traçabilité réglementaire",
  "Mise à jour continue au rythme des référentiels RSE",
  "Architecture modulaire, raccordement par API à venir",
];

const team = [
  { name: "Data scientists", role: "construisent et valident les modèles prédictifs sur des données réelles." },
  { name: "Experts climat", role: "traduisent les scénarios du GIEC et les aléas physiques en hypothèses de modèle." },
  { name: "Spécialistes RSE", role: "rattachent chaque indicateur aux référentiels et aux Objectifs de développement durable." },
  { name: "Développeurs IA", role: "industrialisent les modèles, de l’API jusqu’au tableau de bord." },
  { name: "Designers UX/UI", role: "rendent l’analyse lisible pour un comité, un conseiller ou un client." },
  { name: "Experts finance climat", role: "ancrent les résultats dans les métiers du crédit, de l’assurance et du placement." },
];

export default function LabPage() {
  return (
    <>
      <PageHero
        eyebrow="Slowfin Tech Lab"
        title="Une R&D au cœur de la"
        accent="finance climatique."
        lead="Nous transformons la complexité des données RSE et climatiques en outils de décision fiables, grâce à une recherche rigoureuse et des algorithmes entraînés sur des données réelles."
        actions={
          <dl className="rule grid w-full max-w-xl grid-cols-3 gap-6 pt-8">
            {[
              ["35 %", "du budget alloué à la R&D"],
              ["100 %", "développé en interne"],
              ["17", "ODD, référentiel universel"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="display text-5xl tabular-nums text-ink">
                  <CountUp value={v} />
                </dt>
                <dd className="mt-2 text-[13px] leading-snug text-muted">{l}</dd>
              </div>
            ))}
          </dl>
        }
      >
        <ModelTraining />
      </PageHero>

      {/* Chaîne de traitement : des données à la décision tracée (déplacée depuis l'accueil) */}
      <Section>
        <SectionHeader
          index="01"
          eyebrow="Process"
          title={
            <>
              De la donnée à la <em>décision</em>
            </>
          }
          lead="Chaque recommandation suit le même chemin : les données sont croisées, notées, puis restituées."
        />
        <div className="reveal mt-16">
          <Loops>
            <LabPipeline stages={pipelineStages} />
          </Loops>
        </div>
      </Section>

      <Section>
        <SectionHeader
          index="02"
          eyebrow="Notre approche"
          title={
            <>
              Trois piliers, <em>climat et RSE</em> réunis.
            </>
          }
          lead="Une architecture unifiée où performance climatique et responsabilité sociétale se renforcent mutuellement."
        />
        <div className="mt-16">
          <PillarFigures pillars={pillars} />
        </div>
      </Section>

      <Section>
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader index="03" eyebrow="Méthode" title="Du concept au terrain." />
            <ol className="mt-14">
              {cycle.map((c) => (
                <li key={c.n} className="reveal rule grid grid-cols-[3rem_1fr] gap-4 py-8">
                  <span className="text-[13px] tabular-nums text-accent-strong">{c.n}</span>
                  <div>
                    <h3 className="text-xl font-medium text-ink">{c.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="glass reveal self-start rounded-3xl p-10 lg:sticky lg:top-28 lg:col-span-5">
            <p className="text-[12px] uppercase tracking-[0.2em] text-accent-strong">Ce qui nous différencie</p>
            <p className="display mt-6 text-3xl text-ink">Une approche hybride, ancrée dans la réalité opérationnelle.</p>
            <ul className="mt-8 space-y-4">
              {differences.map((d) => (
                <li key={d} className="flex gap-3 text-[15px] leading-relaxed text-text">
                  <Check />
                  {d}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      <Section>
        <SectionHeader
          index="04"
          eyebrow="L’équipe"
          title={
            <>
              Pluridisciplinaire, <em>un seul objectif.</em>
            </>
          }
          lead="Investisseurs, partenaires institutionnels, chercheurs : construisons ensemble la finance de demain."
        />
        <div className="reveal mt-16">
          <Loops>
            <TeamWeave disciplines={team} />
          </Loops>
        </div>
      </Section>
    </>
  );
}
