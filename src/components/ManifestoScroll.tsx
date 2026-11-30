"use client";

import { useScrollSpy } from "./motion";
import { Eyebrow } from "./ui";

type Value = { title: string; text: string };

export function ManifestoScroll({ values }: { values: Value[] }) {
  const { active, register } = useScrollSpy();

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
        <Eyebrow index="02">Notre manifeste</Eyebrow>
        <h2 className="display mt-6 text-4xl text-ink sm:text-5xl">
          <em>Sustainability</em> as a Service.
        </h2>
        <ol className="mt-12 hidden space-y-1 lg:block">
          {values.map((v, i) => {
            const on = i === active;
            return (
              <li key={v.title}>
                <a
                  href={`#valeur-${i + 1}`}
                  className={`group flex items-center gap-4 py-2 text-[15px] transition-colors duration-500 ${on ? "text-ink" : "text-muted hover:text-ink"}`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-px bg-accent transition-[width] duration-700 ease-out-expo ${on ? "w-10" : "w-4 opacity-40"}`}
                  />
                  <span className="text-[12px] tabular-nums text-accent-strong">{String(i + 1).padStart(2, "0")}</span>
                  {v.title}
                </a>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="lg:col-span-8">
        {values.map((v, i) => (
          <article
            key={v.title}
            id={`valeur-${i + 1}`}
            ref={register(i)}
            className="scroll-mt-32 py-14 first:pt-0 lg:py-20"
          >
            <span className="font-mono text-[12px] tabular-nums text-muted">{String(i + 1).padStart(2, "0")} / {String(values.length).padStart(2, "0")}</span>
            <h3 className="display mt-6 text-4xl text-accent-strong sm:text-5xl lg:text-[3.4rem]">
              <Words text={`${v.title}.`} />
            </h3>
            <p className="mt-6 text-2xl leading-[1.35] tracking-tight text-ink sm:text-3xl lg:text-[2.1rem]">
              <Words text={v.text} />
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

/** Chaque mot dans son propre span = au milieu de l'écran. */
function Words({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className={`ink-word ${className}`}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}
