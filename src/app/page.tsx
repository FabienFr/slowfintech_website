import Link from "@/components/Link";
import { Arrow, Button, TextLink } from "@/components/Button";
import { ClimateScenario } from "@/components/ClimateScenario";
import { FaqSection } from "@/components/FaqSection";
import { Spotlight } from "@/components/motion";
import { OddTeaser } from "@/components/OddTeaser";
import { Recognitions } from "@/components/Recognitions";
import { AldatooLogo, Deep4ClimateLogo } from "@/components/Logo";
import { SplitWords } from "@/components/SplitWords";
import { TraceLedger, type Guarantee } from "@/components/TraceLedger";
import { Check, Container, Eyebrow, HeroBackdrop, Panel, Section, SectionHeader } from "@/components/ui";
import { ambassadorPrice, faqs, partners } from "@/lib/site";

const trust: Guarantee[] = [
  { title: "Souverain", text: "Données et hébergement en France, dans un centre de données écologique.", log: ["Hébergement", "France · centre de données bas-carbone"] },
  { title: "Conforme RGPD", text: "Accord de traitement des données fourni à chaque client.", log: ["Données client", "RGPD · accord de traitement signé"] },
  { title: "Explicable", text: "Modèles interprétables : chaque résultat peut être justifié en comité.", log: ["Modèle", "Interprétable · facteurs exposés"] },
  { title: "Devoir de conseil", text: "Pensé pour les obligations des métiers réglementés du conseil.", log: ["Devoir de conseil", "Recommandation tracée · PDF archivé"] },
];



export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden text-ink">
        <HeroBackdrop />
        <Container className="relative grid gap-16 pb-16 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-24">
          <div className="lg:col-span-7">
            <div className="fade-up">
              <Eyebrow>Finance climat · RSE · Intelligence artificielle</Eyebrow>
            </div>
            <h1 className="display mt-8 text-[3.2rem] sm:text-7xl lg:text-[6rem]">
              <SplitWords text="Le climat est une donnée financière." delay={100} />
              <em className="blur-in accent-gradient block [--d:450ms]">
                Décidez en conséquence.
              </em>
            </h1>
            <p className="lead fade-up mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl [--d:600ms]">
              Slowfintech conçoit des outils d’IA qui intègrent le climat et la RSE dans chaque décision de crédit, d’assurance, de
              placement et d’investissement. Traçables, explicables, hébergés en France.
            </p>
            <div className="fade-up mt-10 flex flex-wrap gap-3 [--d:700ms]">
              <Button href="/contact" arrow>
                Demander une démo
              </Button>
              <Button href="/aldatoo" variant="outline">
                Découvrir aldatoo
              </Button>
            </div>
            <Link
              href="/aldatoo"
              className="fade-up glass-soft group mt-6 inline-flex items-center gap-4 rounded-full py-2 pl-3 pr-5 transition-colors hover:border-accent [--d:780ms]"
            >
              <AldatooLogo className="h-7" />
              <span className="h-5 w-px bg-line" aria-hidden="true" />
              <span className="text-[13px] text-text">Le conseil RSE pour les intermédiaires ORIAS</span>
              <Arrow className="text-accent-strong" />
            </Link>
          </div>
          <div className="fade-up lg:col-span-5 lg:pt-6 [--d:800ms]">
            <ClimateScenario />
          </div>
        </Container>

        <Container className="relative">
          <div className="fade-up flex flex-col gap-5 border-t border-line py-8 lg:flex-row lg:items-center lg:gap-12 [--d:950ms]">
            <p className="shrink-0 text-[12px] uppercase tracking-[0.2em] text-muted">Ils nous accompagnent</p>
            <ul className="flex flex-wrap gap-x-10 gap-y-3">
              {partners.map((name) => (
                <li key={name} className="text-[15px] font-medium tracking-tight text-muted transition-colors hover:text-ink">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>


      <Section id="solutions">
        <SectionHeader
          index="01"
          eyebrow="Nos solutions"
          title={
            <>
              Deux outils, une exigence : une décision que l’on peut <em>expliquer</em>.
            </>
          }
        />

        <div className="mt-20 grid gap-6 lg:grid-cols-2">
          <ProductCard
            audience="Pour les professionnels du conseil"
            name={<AldatooLogo className="h-14 sm:h-16" />}
            tagline="Transparency by Design"
            text="Montrez à vos clients comment la RSE éclaire chacune de vos recommandations : un argument de vente en plus, et un devoir de conseil documenté sans rallonger vos rendez-vous."
            features={["Questionnaire de préférences de durabilité (KYC RSE)", "Analyses RSE sur mesure et comparatifs illimités", "Restitutions client, en marque blanche"]}
            meta="Intermédiaires ORIAS (IOBSP, COA, CGP, CIF) · banques · experts-comptables · TPE et PME"
            footnote={
              <>
                Dès <span className="display text-3xl text-ink">{ambassadorPrice}&nbsp;€</span> HT / mois / utilisateur
              </>
            }
            href="/aldatoo"
            cta="Découvrir aldatoo"
          />
          <ProductCard
            flip
            audience="Entreprises, investisseurs, institutionnels"
            name={
              <>
                <span className="flex flex-wrap items-center gap-x-4 gap-y-3">
                  <Deep4ClimateLogo className="h-14 shrink-0 sm:h-16" />
                  <span className="text-[2.6rem] leading-none sm:text-[length:inherit]">
                    Deep<span className="text-accent-strong">4</span>Climate
                  </span>
                </span>
              </>
            }
            tagline="Anticiper le monde à +3 °C"
            text="Transformez des données climatiques complexes en décisions claires : limiter les pertes, adapter les projets, anticiper la réglementation, rester assurable."
            features={["Cartographie des risques physiques et de transition", "Analyse multisectorielle par actif ou par projet", "Intégration simple à vos outils existants"]}
            meta="Visualiser · Comprendre · Agir"
            footnote="Programme d’accès anticipé"
            href="/deep4climate"
            cta="Découvrir Deep4Climate"
          />
        </div>
      </Section>


      <Section>
        <SectionHeader
          index="02"
          eyebrow="Confiance"
          title={
            <>
              Conçu pour les métiers <em>réglementés</em>.
            </>
          }
          lead="Security by Design : la sécurité, la souveraineté et la traçabilité sont posées dès la conception, pas ajoutées après coup."
        />
        <div className="mt-20">
          <TraceLedger items={trust} />
        </div>
        <div className="reveal rule mt-20 grid gap-6 pt-8 sm:grid-cols-12 sm:items-end">
          <p className="display text-6xl tabular-nums text-ink sm:col-span-4 lg:col-span-3">
            0,06&nbsp;g <span className="text-2xl text-muted">CO₂</span>
          </p>
          <p className="text-[15px] leading-relaxed text-muted sm:col-span-8 lg:col-span-6">
            <span className="font-medium text-ink">Numérique responsable.</span> C’est ce qu’émet une page de ce site, moins que 91&nbsp;% des
            pages mesurées par Website Carbon.
          </p>
        </div>
      </Section>

      <Section>
        <Panel className="reveal grid gap-14 p-8 sm:p-14 lg:grid-cols-12 lg:gap-10">
          <figure className="flex flex-col lg:col-span-7">
            <Eyebrow index="03">Notre engagement</Eyebrow>
            <span aria-hidden="true" className="display mt-8 block h-14 text-[7rem] leading-none text-accent">
              “
            </span>
            <blockquote className="display text-4xl leading-[1.1] text-ink sm:text-5xl lg:text-[3.6rem]">
              Seul, notre impact est invisible. <em className="accent-gradient">Ensemble, il devient puissant.</em>
            </blockquote>
            <figcaption className="mt-auto flex items-center gap-4 pt-10">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              <span>
                <span className="block text-[15px] font-medium text-ink">Nahima Selouane</span>
                <span className="block text-[13px] text-muted">Fondatrice et présidente de Slowfin Tech</span>
              </span>
            </figcaption>
          </figure>
          <div className="flex flex-col lg:col-span-5 lg:border-l lg:border-line lg:pl-10">
            <p className="text-[12px] uppercase tracking-[0.2em] text-muted">4 objectifs sur 17</p>
            <p className="display mt-3 text-3xl leading-snug text-ink">
              Les ODD qui structurent notre stratégie RSE et nos choix produit.
            </p>
            <div className="mt-10">
              <OddTeaser />
            </div>
            <div className="mt-auto pt-10">
              <TextLink href="/engagement">Lire notre manifeste</TextLink>
            </div>
          </div>
        </Panel>
      </Section>

      <Section>
        <SectionHeader
          index="04"
          eyebrow="Reconnaissances"
          title={
            <>
              Distingués, et <em>suivis de près.</em>
            </>
          }
          lead="Des prix pour notre impact, un label de l’écosystème Finance Innovation, et une fondatrice reçue à Matignon."
        />
        <div className="reveal mt-16">
          <Recognitions />
        </div>
        {/* Remplace l'ancienne section « À lire » : un lien suffit, l'accueil reste léger */}
        <p className="mt-14 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-line pt-8">
          <span className="display text-3xl text-ink">
            Nos analyses, <em>nos actualités.</em>
          </span>
          <TextLink href="/articles">Lire le journal du Lab</TextLink>
        </p>
      </Section>


      <FaqSection
        index="05"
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

function ProductCard({
  audience,
  name,
  tagline,
  text,
  features,
  meta,
  footnote,
  href,
  cta,
  flip = false,
}: {
  audience: string;
  name: React.ReactNode;
  tagline: string;
  text: string;
  features: string[];
  meta: string;
  footnote: React.ReactNode;
  href: string;
  cta: string;
  flip?: boolean;
}) {
  return (
    <Spotlight as="article" className={`glass reveal flex flex-col rounded-3xl p-8 sm:p-12 ${flip ? "glass-flip" : ""}`}>
      <div className="flex items-center justify-between gap-4">
        <p className="text-[12px] uppercase tracking-[0.2em] text-muted">{audience}</p>
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" aria-hidden="true" />
      </div>
      <h3 className="mt-14 text-5xl font-semibold tracking-tight text-ink sm:text-6xl">{name}</h3>
      <p className="display mt-3 text-3xl italic text-muted">{tagline}</p>
      <p className="mt-8 max-w-md text-[17px] leading-relaxed text-text">{text}</p>
      <ul className="mt-8 space-y-3 text-[15px] text-text">
        {features.map((f) => (
          <li key={f} className="flex gap-3">
            <Check />
            {f}
          </li>
        ))}
      </ul>
      <p className="mb-12 mt-8 text-[13px] text-muted">{meta}</p>
      <div className="mt-auto flex flex-wrap items-end justify-between gap-6 border-t border-line pt-8">
        <p className="text-[14px] text-muted">{footnote}</p>
        <TextLink href={href}>{cta}</TextLink>
      </div>
    </Spotlight>
  );
}

