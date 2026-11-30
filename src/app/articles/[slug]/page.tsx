import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { ArticleCover } from "@/components/ArticleCover";
import { TextLink } from "@/components/Button";
import { Container } from "@/components/ui";
import { articles, getArticle, readingTime, relatedArticles } from "@/lib/articles";

type Params = { slug: string };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const related = relatedArticles(slug);

  return (
    <article>
      <Container className="pt-12 sm:pt-16">
        <Link href="/articles" className="group inline-flex items-center gap-2 text-[14px] text-muted transition-colors hover:text-ink">
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
          Toutes les actualités
        </Link>

        <header className="mx-auto mt-10 max-w-4xl text-center">
          <p className="fade-up flex items-center justify-center gap-3 text-[12px] uppercase tracking-[0.16em]">
            <span className="text-accent-strong">{article.category}</span>
            <span className="text-muted" aria-hidden="true">
              ·
            </span>
            <span className="text-muted">{readingTime(article)} min de lecture</span>
          </p>
          <h1 className="display fade-up mt-6 text-4xl text-ink sm:text-6xl [--d:100ms]">
            {article.title}
          </h1>
        </header>

        <div className="fade-up mt-14 [--d:250ms]">
          <ArticleCover slug={article.slug} category={article.category} showLabel={false} className="aspect-[21/9]" />
        </div>
      </Container>

      <Container className="py-16 lg:py-24">
        <div className="mx-auto max-w-2xl">
          {/* Chapeau en serif, puis texte courant */}
          <p className="display text-3xl leading-snug text-ink">{article.excerpt}</p>
          <div className="mt-10 space-y-6 text-[18px] leading-[1.8] text-text">
            {article.paragraphs.map((paragraph, i) => (
              <p
                key={paragraph}
                className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-accent-strong" : ""}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Container>

      {/* À lire aussi */}
      <Container className="pb-24">
        <div className="border-t border-line pt-14">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display text-4xl text-ink">À lire aussi</h2>
            <TextLink href="/articles">Toutes les actualités</TextLink>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {related.map((a) => (
              <Link key={a.slug} href={`/articles/${a.slug}`} className="group grid gap-6 sm:grid-cols-[200px_1fr] sm:items-center">
                <ArticleCover slug={a.slug} category={a.category} showLabel={false} className="aspect-[4/3]" />
                <div>
                  <p className="text-[12px] uppercase tracking-[0.16em] text-accent-strong">{a.category}</p>
                  <h3 className="display mt-2 text-2xl leading-tight text-ink transition-colors duration-300 group-hover:text-accent-strong">{a.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </article>
  );
}
