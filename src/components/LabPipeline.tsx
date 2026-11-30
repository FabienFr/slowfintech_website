import { cssVars } from "@/lib/style";

type Stage = { n: string; title: string; text: string };

const inputs = ["Données climatiques", "Données financières", "Référentiels RSE et ODD"];

const step = (k: number) => cssVars({ "--k": k });

export function LabPipeline({ stages }: { stages: Stage[] }) {
  return (
    <div className="pipeline group/pipeline">
      <div className="hidden items-stretch lg:grid lg:grid-cols-[170px_56px_1fr_44px_1fr_44px_1fr_44px_150px]">
        <ul className="flex flex-col justify-around gap-3 py-2">
          {inputs.map((label) => (
            <li key={label} className="glass-soft rounded-full px-4 py-2.5 text-center text-[13px] text-text">
              {label}
            </li>
          ))}
        </ul>

        {/* Convergence des trois sources vers l'étage I */}
        <svg viewBox="0 0 56 300" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
          {[50, 150, 250].map((y) => (
            <path
              key={y}
              d={`M0 ${y} C 30 ${y}, 26 150, 56 150`}
              fill="none"
              className="flow-path stroke-accent"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {stages.map((s, i) => (
          <StageGroup key={s.n} stage={s} index={i} />
        ))}

        {/* Sortie */}
        <div className="flex items-center">
          <div className="node node-pulse badge-accent relative w-full flex-col gap-2 rounded-3xl px-4 py-6 text-center transition-opacity duration-[400ms] ease-out-expo group-has-[.node:hover]/pipeline:not-hover:opacity-45" style={step(4)}>
            <span aria-hidden="true" className="node-ring" />
            <svg viewBox="0 0 20 20" className="h-6 w-6" aria-hidden="true">
              <path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-[13px] font-medium">Décision tracée</span>
          </div>
        </div>
      </div>

      {/* Mobile : chaîne verticale */}
      <ol className="flex flex-col items-stretch lg:hidden">
        <li className="flex flex-wrap justify-center gap-2">
          {inputs.map((label) => (
            <span key={label} className="glass-soft rounded-full px-3 py-2 text-[12px] text-text">
              {label}
            </span>
          ))}
        </li>
        {stages.map((s, i) => (
          <li key={s.n} className="flex flex-col items-center">
            <span className="flow-line-v my-1 h-10 w-[2px]" aria-hidden="true" />
            <StageCard stage={s} index={i} />
          </li>
        ))}
        <li className="flex flex-col items-center">
          <span className="flow-line-v my-1 h-10 w-[2px]" aria-hidden="true" />
          <span className="badge-accent gap-2 px-4 py-2 text-[13px] font-medium">Décision tracée</span>
        </li>
      </ol>
    </div>
  );
}

function StageGroup({ stage, index }: { stage: Stage; index: number }) {
  return (
    <>
      <StageCard stage={stage} index={index} />
      {/* Conduit vers l'étage suivant (ou vers la sortie) */}
      <div className="relative flex items-center" aria-hidden="true">
        <span className="flow-line h-[2px] w-full" />
        <span className="flow-dot" style={step(index + 1)} />
      </div>
    </>
  );
}

function StageCard({ stage, index }: { stage: Stage; index: number }) {
  return (
    <article className="node node-pulse glass relative w-full rounded-3xl p-6 transition-opacity duration-[400ms] ease-out-expo group-has-[.node:hover]/pipeline:not-hover:opacity-45" style={step(index + 1)}>
      <span aria-hidden="true" className="node-ring" />
      <span className="display text-3xl italic text-accent-strong">{stage.n}</span>
      <h3 className="mt-4 text-xl font-medium leading-snug tracking-tight text-ink">{stage.title}</h3>
      <p className="mt-2 text-[14px] leading-relaxed text-muted">{stage.text}</p>
    </article>
  );
}
