import { SplitWords } from "./SplitWords";
import { delay } from "@/lib/style";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  id,
  className = "",
  tight = false,
  divider = true,
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  tight?: boolean;
  divider?: boolean;
}) {
  return (
    <section id={id} className={`relative ${className}`}>
      <Container>
        <div className={`${divider ? "border-t border-line" : ""} ${tight ? "py-16 lg:py-20" : "py-24 lg:py-32"}`}>{children}</div>
      </Container>
    </section>
  );
}

export function Panel({
  children,
  className = "",
  soft = false,
  flip = false,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  soft?: boolean;
  flip?: boolean;
  as?: "div" | "article" | "aside" | "figure";
}) {
  const material = soft ? "glass-soft rounded-2xl" : `glass rounded-3xl ${flip ? "glass-flip" : ""}`;
  return <Tag className={`${material} ${className}`}>{children}</Tag>;
}

/**
 * Numéro d'une étape ou d'un élément de liste : pastille ronde et neutre,
 * pour ne pas être confondu avec le numéro de section (vert, à deux chiffres, dans l'eyebrow).
 */
export function StepNumber({ n, className = "" }: { n: number | string; className?: string }) {
  return (
    <span
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-[12px] font-medium tabular-nums text-ink ${className}`}
    >
      {Number(n)}
    </span>
  );
}

export function Eyebrow({ index, children }: { index?: string; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.2em] text-muted">
      {index ? <span className="tabular-nums text-accent-strong">{index}</span> : null}
      {index ? <span aria-hidden="true" className="h-px w-8 bg-current opacity-40" /> : null}
      <span>{children}</span>
    </p>
  );
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  lead,
  aside,
}: {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <div className="reveal grid gap-8 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 className="display mt-6 text-[2.1rem] text-ink sm:text-5xl lg:text-[3.5rem]">{title}</h2>
      </div>
      {lead || aside ? (
        <div className="lg:col-span-4">
          {lead ? <p className="lead text-[17px] leading-relaxed text-muted">{lead}</p> : null}
          {aside ? <div className="mt-6">{aside}</div> : null}
        </div>
      ) : null}
    </div>
  );
}

export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
      <div className="aurora absolute inset-0" />
      <div className="grid-lines absolute inset-0" />
    </div>
  );
}

/**
 * Header d'une page, avec eyebrow, titre, accent, lead et actions.
 */
export function PageHero({
  eyebrow,
  brand,
  title,
  accent,
  lead,
  actions,
  children,
}: {
  eyebrow: string;
  /** Logo */
  brand?: React.ReactNode;
  title: string;
  accent?: string;
  lead?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const titleWords = title.split(" ").length;
  return (
    <section className="relative overflow-hidden text-ink">
      <HeroBackdrop />
      <Container className="relative grid gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-12 lg:pb-28 lg:pt-24">
        <div className={children ? "lg:col-span-7" : "lg:col-span-10"}>
          {brand ? <div className="fade-up mb-8">{brand}</div> : null}
          <div className="fade-up">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h1 className="display mt-7 text-[2.5rem] sm:text-6xl lg:text-[4.5rem]">
            <SplitWords text={title} delay={100} />
            {accent ? (
              <>
                {" "}
                <em className="blur-in accent-gradient inline-block" style={delay(200 + titleWords * 55)}>
                  {accent}
                </em>
              </>
            ) : null}
          </h1>
          {lead ? (
            <p className="lead fade-up mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl [--d:450ms]">
              {lead}
            </p>
          ) : null}
          {actions ? (
            <div className="fade-up mt-10 flex flex-wrap gap-3 [--d:550ms]">
              {actions}
            </div>
          ) : null}
        </div>
        {children ? (
          <div className="fade-up lg:col-span-5 lg:self-end [--d:650ms]">
            {children}
          </div>
        ) : null}
      </Container>
    </section>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <span className={`badge-accent check-mark mt-0.5 h-5 w-5 shrink-0 ${className}`} aria-hidden="true" />
  );
}

