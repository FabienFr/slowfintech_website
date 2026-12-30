import type { Metadata } from "next";
import { ClimateBanner } from "@/components/ClimateBanner";
import { ClimateBoard } from "@/components/ClimateBoard";
import { Button } from "@/components/Button";
import { CapabilityDial } from "@/components/CapabilityDial";
import { DeepTracks } from "@/components/DeepTracks";
import { Deep4ClimateLogo } from "@/components/Logo";
import { Loops } from "@/components/motion";
import { ClimateScenario } from "@/components/ClimateScenario";
import { PageHero, Section, SectionHeader } from "@/components/ui";
import { demoLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Deep4Climate",
  description: "Deep4Climate transforme les données climatiques en décisions claires, pour rester finançable et assurable.",
};

const uses = [
  { title: "Gestion des risques", text: "Cartographier l’exposition physique et de transition d’un actif, d’un projet ou d’un portefeuille." },
  { title: "Décision éclairée", text: "Comparer des scénarios et documenter l’arbitrage retenu, pour le comité comme pour le régulateur." },
  { title: "Analyse multisectorielle", text: "Industrie, agriculture, construction, transport, immobilier : une lecture adaptée à chaque métier." },
  { title: "Adaptation et atténuation", text: "Identifier les actions correctives à mener tout au long de la vie du projet." },
  { title: "Anticipation réglementaire", text: "Se préparer aux exigences de reporting climat avant qu’elles ne deviennent bloquantes." },
  { title: "Intégration simple", text: "Une architecture modulaire, raccordable à vos outils existants." },
];

const tracks = [
  { name: "Deep4Finance", who: "Banques, assureurs, gestionnaires d’actifs", text: "Des investissements durables et un devoir de conseil renforcé." },
  { name: "Deep4Corporate", who: "Industrie, agriculture, construction, transport", text: "Rester finançable et assurable face aux aléas." },
  { name: "Deep4Institutional", who: "Collectivités et institutionnels", text: "Adapter les projets et piloter les investissements publics." },
];

export default function Deep4ClimatePage() {
  return (
    <>
      <PageHero
        brand={<Deep4ClimateLogo className="h-20 sm:h-24" />}
        eyebrow="Deep4Climate by Slowfintech"
        title="Anticiper le monde"
        accent="à +3 °C."
        lead="Deep4Climate transforme des données climatiques complexes en décisions claires, de la startup à la multinationale et aux institutionnels."
        actions={
          <>
            <Button href={demoLinks.deep4climate} arrow>
              Rejoindre l’accès anticipé
            </Button>
          </>
        }
      >
        <ClimateScenario kicker="Deep4Climate" />
      </PageHero>

      <ClimateBanner />

      <Section>
        <SectionHeader
          index="01"
          eyebrow="Le marché est prêt"
          title={
            <>
              Ce que le climat <em>coûte</em> déjà.
            </>
          }
          lead="Ordres de grandeur publiés en 2025 par des sources institutionnelles et des cabinets de référence."
        />
        <div className="mt-20">
          <ClimateBoard />
        </div>
      </Section>

      <Section>
        <SectionHeader
          index="02"
          eyebrow="Ce que fait l’outil"
          title={
            <>
              Un outil à 360°, <em>à la portée de tous.</em>
            </>
          }
        />
        <div className="mt-20">
          <CapabilityDial items={uses} />
        </div>
      </Section>

      <Section>
        <SectionHeader
          index="03"
          eyebrow="Trois déclinaisons"
          title={
            <>
              Un moteur, <em>trois lectures.</em>
            </>
          }
          lead="Les mêmes données climatiques, traduites dans la question que se pose chaque décideur."
        />
        <div className="mt-16">
          <Loops>
            <DeepTracks tracks={tracks} />
          </Loops>
        </div>
      </Section>
    </>
  );
}
