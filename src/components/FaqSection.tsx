import { Button } from "./Button";
import { FaqList } from "./FaqList";
import { Eyebrow, Section } from "./ui";

/**
 * Bloc questions fréquentes : titre et accès direct à l'équipe collés à gauche, questions à droite.
 */
export function FaqSection({
  index,
  eyebrow = "Questions",
  title,
  items,
}: {
  index: string;
  eyebrow?: string;
  title: React.ReactNode;
  items: readonly { q: string; a: string }[];
}) {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
          <h2 className="display mt-6 text-5xl text-ink sm:text-6xl">{title}</h2>

          <div className="glass mt-12 hidden rounded-3xl p-7 lg:block">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Une autre question ?</p>
            <p className="display mt-3 text-2xl leading-snug text-ink">L’équipe vous répond sous 48 heures ouvrées.</p>
            <div className="mt-6">
              <Button href="/contact" arrow>
                Écrire à l’équipe
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={items} />
          <p className="mt-8 text-[15px] text-muted lg:hidden">
            Une autre question ?{" "}
            <a href="/contact" className="font-medium text-accent-strong underline underline-offset-4">
              Écrire à l’équipe
            </a>
          </p>
        </div>
      </div>
    </Section>
  );
}
