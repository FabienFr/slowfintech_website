"use client";

import Link from "@/components/Link";
import { useState } from "react";
import type { Article } from "@/lib/articles";
import { Arrow } from "./Button";
import { ArticleCover } from "./ArticleCover";

type Item = Article & { minutes: number };
type Filter = "Tout" | Article["category"];

export function ArticlesBrowser({ items, categories }: { items: Item[]; categories: readonly Article["category"][] }) {
  const [filter, setFilter] = useState<Filter>("Tout");
  const list = filter === "Tout" ? items : items.filter((a) => a.category === filter);
  const [featured, ...rest] = list;
  const count = (c: Filter) => (c === "Tout" ? items.length : items.filter((a) => a.category === c).length);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par catégorie">
        {(["Tout", ...categories] as Filter[]).map((c) => {
          const on = c === filter;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(c)}
              className={`flex h-10 items-center gap-2 rounded-full px-4 text-[14px] transition-[color,background-color,border-color] duration-300 ${
                on ? "btn-accent" : "glass-soft text-text hover:border-accent"
              }`}
            >
              {c}
              <span className={`tabular-nums text-[12px] ${on ? "opacity-80" : "text-muted"}`}>{count(c)}</span>
            </button>
          );
        })}
      </div>

      <div key={filter} className="fade-up mt-14">
        {list.length === 0 ? <EmptyCategory category={filter} /> : null}

        {featured ? (
          <Link href={`/articles/${featured.slug}`} className="group grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
            <ArticleCover slug={featured.slug} category={featured.category} className="aspect-[16/10] lg:col-span-7" />
            <div className="lg:col-span-5">
              <Meta item={featured} label="À la une" />
              <h2 className="display mt-5 text-5xl text-ink transition-colors duration-300 group-hover:text-accent-strong sm:text-6xl">
                {featured.title}
              </h2>
              <p className="mt-6 text-[17px] leading-relaxed text-text">{featured.excerpt}</p>
              <ReadMore />
            </div>
          </Link>
        ) : null}

        {rest.length ? (
          <div className="mt-20 grid gap-x-8 gap-y-16 border-t border-line pt-16 md:grid-cols-2 lg:grid-cols-6">
            {rest.map((a, i) => (
              <Link key={a.slug} href={`/articles/${a.slug}`} className={`group block ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}>
                <ArticleCover slug={a.slug} category={a.category} className={i < 2 ? "aspect-[16/9]" : "aspect-[4/3]"} />
                <div className="mt-6">
                  <Meta item={a} />
                  <h3
                    className={`display mt-3 text-ink transition-colors duration-300 group-hover:text-accent-strong ${
                      i < 2 ? "text-4xl" : "text-3xl"
                    }`}
                  >
                    {a.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted">{a.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Meta({ item, label }: { item: Item; label?: string }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] uppercase tracking-[0.16em]">
      {label ? <span className="badge-accent px-2.5 py-0.5 text-[10px]">{label}</span> : null}
      <span className="text-accent-strong">{item.category}</span>
      <span className="text-muted" aria-hidden="true">
        ·
      </span>
      <span className="text-muted">{item.minutes} min de lecture</span>
    </p>
  );
}

function ReadMore() {
  return (
    <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-accent-strong">
      <span className="link-draw">Lire l’article</span>
      <Arrow />
    </span>
  );
}

function EmptyCategory({ category }: { category: Filter }) {
  return (
    <div className="glass rounded-3xl p-10 sm:p-14">
      <p className="text-[12px] uppercase tracking-[0.2em] text-accent-strong">{category} · bientôt</p>
      <p className="display mt-5 max-w-2xl text-4xl leading-tight text-ink sm:text-5xl">
        Notre veille réglementaire arrive : ORIAS, ACPR, CSRD, SFDR, préférences de durabilité.
      </p>
      <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted">
        Les premiers décryptages seront envoyés aux abonnés de la lettre d’information avant d’être publiés ici.
      </p>
      <a href="#newsletter-email" className="btn-accent group mt-8 inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium">
        Être prévenu
        <Arrow />
      </a>
    </div>
  );
}
