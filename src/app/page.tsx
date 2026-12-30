import { Button, TextLink } from "@/components/Button";
import { ClimateScenario } from "@/components/ClimateScenario";
import { Spotlight } from "@/components/motion";
import { OddTeaser } from "@/components/OddTeaser";
import { Recognitions } from "@/components/Recognitions";
import { AldatooLogo, Deep4ClimateLogo } from "@/components/Logo";
import { SplitWords } from "@/components/SplitWords";
import { Check, Container, Eyebrow, HeroBackdrop, Panel, Section, SectionHeader } from "@/components/ui";
import { listPrice, partners } from "@/lib/site";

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
            <h1 className="display mt-8 text-[2.6rem] sm:text-6xl lg:text-[4.75rem]">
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
              <Button href="#solutions" arrow>
                Découvrir nos solutions
              </Button>
              <Button href="/contact" variant="outline">
                Nous contacter
              </Button>
            </div>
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
                <span className="display text-3xl text-ink">{listPrice}&nbsp;€</span> HT / mois / utilisateur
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
        <Panel className="reveal grid gap-14 p-8 sm:p-14 lg:grid-cols-12 lg:gap-10">
          <figure className="flex flex-col lg:col-span-7">
            <Eyebrow index="02">Notre engagement</Eyebrow>
            <span aria-hidden="true" className="display mt-8 block h-14 text-[7rem] leading-none text-accent">
              “
            </span>
            <blockquote className="display text-3xl leading-[1.12] text-ink sm:text-4xl lg:text-5xl">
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
          index="03"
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
      <p className="display mt-3 text-3xl font-normal tracking-tight text-muted">{tagline}</p>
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

