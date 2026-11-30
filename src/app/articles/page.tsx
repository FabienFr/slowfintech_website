import type { Metadata } from "next";
import { ArticlesBrowser } from "@/components/ArticlesBrowser";
import { Container, Eyebrow, Section, SectionHeader } from "@/components/ui";
import { SplitWords } from "@/components/SplitWords";
import { articles, categories, readingTime } from "@/lib/articles";
import { pressReview } from "@/lib/site";

export const metadata: Metadata = {
  title: "Actualités",
  description: "L’actualité de Slowfintech : finance climat, RSE, IA, et ce que la presse dit de nous.",
};

export default function ArticlesPage() {
  const items = articles.map((a) => ({ ...a, minutes: readingTime(a) }));

  return (
    <>
      <section className="relative">
        <Container className="pb-12 pt-14 sm:pt-20">
          <div className="grid gap-8 border-b border-line pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="fade-up">
                <Eyebrow>Actualités · {articles.length} articles</Eyebrow>
              </div>
              <h1 className="display mt-6 text-[3.4rem] text-ink sm:text-8xl lg:text-[7.5rem]">
                <SplitWords text="Le journal" delay={80} />{" "}
                <em className="blur-in accent-gradient inline-block [--d:300ms]">
                  du Lab.
                </em>
              </h1>
            </div>
            <p className="lead fade-up text-[17px] leading-relaxed text-muted lg:col-span-4 [--d:450ms]">
              Finance climat, RSE, intelligence artificielle : nos analyses, nos produits, notre équipe, et ce que la presse dit de nous.
            </p>
          </div>
        </Container>
      </section>

      <section>
        <Container className="pb-24 lg:pb-32">
          <ArticlesBrowser items={items} categories={categories} />
        </Container>
      </section>

      <Section>
        <SectionHeader
          eyebrow="Revue de presse"
          title={
            <>
              Ils parlent <em>de nous.</em>
            </>
          }
          lead="Radio, presse économique, reportages et distinctions : Slowfintech et sa fondatrice dans les médias."
        />
        <ol className="mt-16">
          {pressReview.map((p) => (
            <li
              key={p.title}
              className="reveal rule group grid gap-3 py-8 transition-colors lg:grid-cols-12 lg:items-baseline lg:gap-8"
            >
              <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-accent-strong lg:col-span-3">{p.outlet}</p>
              <p className="display text-3xl leading-tight text-ink transition-[translate] duration-500 ease-out-expo group-hover:translate-x-1 lg:col-span-7">
                {p.title}
              </p>
              <p className="text-[13px] text-muted lg:col-span-2 lg:text-right">
                <span className="glass-soft inline-block rounded-full px-3 py-1">{p.kind}</span>
              </p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
