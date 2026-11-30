import { climateFacts } from "@/lib/site";
import { CountUp, InView } from "./motion";
import { delay } from "@/lib/style";

// Une note par source distincte, numérotée dans l'ordre d'apparition (comme dans un rapport annuel)
const sources: string[] = [...new Set(climateFacts.map((f) => f.source))];
const note = (source: string) => sources.indexOf(source) + 1;

const [ebitda, revenue, europe, world] = climateFacts;


/**
 * Le constat, mis en page comme un relevé financier : un chiffre vedette avec sa barre d'EBITDA érodée,
 * trois lignes de relevé avec chacune sa visualisation, les sources en notes.
 */
export function ClimateBoard() {
  return (
    <InView className="climate-board">
      <div className="grid gap-16 lg:grid-cols-12">
        {/* Chiffre vedette : un quart de l'EBITDA */}
        {/* Colonne collante : le chiffre vedette reste à l'écran pendant que le relevé défile */}
        <div className="lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
          <p className="display text-[7rem] leading-[0.85] tabular-nums text-ink sm:text-[10rem]">
            <CountUp value={ebitda.value} />
            <Note n={note(ebitda.source)} />
          </p>
          <p className="mt-8 max-w-md text-[17px] leading-relaxed text-text">{ebitda.label}</p>

          <figure className="mt-12" aria-label="Un quart de l’EBITDA 2050 menacé par les risques climatiques">
            <div className="relative flex h-16 overflow-hidden rounded-2xl border border-line">
              <span className="grow-x block h-full w-3/4 origin-left bg-ink/10" style={delay(0)} />
              {/* Part érodée : hachures d'accent, qui grignotent la barre depuis la droite */}
              <span className="grow-x erode block h-full w-1/4 origin-right border-l-2 border-accent" style={delay(500)} />
            </div>
            <figcaption className="mt-3 flex justify-between text-[13px]">
              <span className="text-muted">EBITDA 2050</span>
              <span className="font-medium text-accent-strong">−25&nbsp;% · climat</span>
            </figcaption>
          </figure>
        </div>

        {/* Relevé */}
        <div className="lg:col-span-5 lg:col-start-8">
          <Row value={revenue.value} n={note(revenue.source)} label={revenue.label}>
            {/* 10 segments, 4 allumés */}
            <div className="flex gap-1.5" aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => (
                <span
                  key={i}
                  className={`pop block h-8 flex-1 rounded-md ${i < 4 ? "bg-accent" : "bg-ink/10"}`}
                  style={delay(i * 60)}
                />
              ))}
            </div>
            <p className="mt-2 text-[12px] text-muted">4 pertes sur 10 frappent directement le chiffre d’affaires</p>
          </Row>

          <Row value={europe.value} n={note(europe.source)} label={europe.label}>
            {/* Accolade de période */}
            <div aria-hidden="true">
              <div className="grow-x relative h-3 origin-left border-x-2 border-b-2 border-accent" style={delay(0)} />
              <p className="mt-2 text-center text-[12px] text-muted">une décennie · Union européenne</p>
            </div>
          </Row>

          <Row value={world.value} n={note(world.source)} label={world.label} >
            {/* Estimations classiques contre coût réel : un rapport de 1 à 10 */}
            <div className="space-y-2 text-[12px]" aria-hidden="true">
              <div className="flex items-center gap-3">
                <span className="w-28 shrink-0 text-muted">Estimations</span>
                <span className="grow-x block h-3 w-[10%] origin-left rounded-full bg-ink/25" style={delay(0)} />
              </div>
              <div className="flex items-center gap-3">
                <span className="w-28 shrink-0 text-muted">Coût réel</span>
                <span className="grow-x block h-3 flex-1 origin-left rounded-full bg-gradient-to-r from-[var(--accent-to)] to-[var(--accent-from)]" style={delay(300)} />
                <span className="display shrink-0 text-2xl text-accent-strong">×10</span>
              </div>
            </div>
          </Row>
        </div>
      </div>

      {/* Sources en notes */}
      <ol className="mt-16 flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-6 text-[12px] text-muted">
        {sources.map((s, i) => (
          <li key={s}>
            <sup className="mr-1 text-accent-strong">{i + 1}</sup>
            {s}
          </li>
        ))}
      </ol>
    </InView>
  );
}

function Row({
  value,
  n,
  label,
  children,
}: {
  value: string;
  n: number;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rule grid gap-5 py-8">
      <p className="display text-5xl tabular-nums text-ink sm:text-6xl">
        <CountUp value={value} />
        <Note n={n} />
      </p>
      <p className="max-w-sm text-[15px] leading-relaxed text-text">{label}</p>
      {children}
    </div>
  );
}

function Note({ n }: { n: number }) {
  return <sup className="ml-1 align-super font-sans text-[max(0.18em,12px)] font-medium text-accent-strong">{n}</sup>;
}
