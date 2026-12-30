import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { LinkedInIcon } from "@/components/Logo";
import { Container, Eyebrow } from "@/components/ui";
import { contact, socials, subjects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez Slowfintech pour une démo d’aldatoo, l’accès anticipé à Deep4Climate ou un échange avec le Lab.",
};

const reasons = [
  { title: "Une démo d’aldatoo", text: "Un parcours guidé adapté à votre activité, en 30 minutes." },
  { title: "Une démo ou l’accès anticipé Deep4Climate", text: "Soyez parmi les premiers à tester l’outil sur vos actifs." },
  { title: "Un partenariat avec le Lab", text: "Investisseurs, institutionnels, chercheurs : co-développons." },
];

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ sujet?: string }> }) {
  const { sujet } = await searchParams;
  const defaultSubject = subjects.some((s) => s.value === sujet) ? sujet : "";
  return (
    <section>
      <Container className="grid gap-16 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="display mt-6 text-5xl text-ink sm:text-6xl">
            Parlons de vos <em>décisions.</em>
          </h1>
          <p className="mt-8 max-w-md text-[17px] leading-relaxed text-muted">
            Décrivez votre contexte en quelques lignes. L’équipe vous répond sous 48 heures ouvrées.
          </p>
          <ul className="mt-14">
            {reasons.map((r) => (
              <li key={r.title} className="rule py-6">
                <p className="text-lg font-medium text-ink">{r.title}</p>
                <p className="mt-1 text-[15px] text-muted">{r.text}</p>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${contact.email}`}
            className="group mt-10 flex items-center gap-3 text-[15px] font-medium text-ink"
          >
            <span className="badge-accent h-10 w-10" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="link-draw">{contact.email}</span>
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 inline-flex items-center gap-3 text-[15px] font-medium text-ink"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0a66c2] text-white">
              <LinkedInIcon className="h-4 w-4" />
            </span>
            <span className="link-draw">Suivre Slowfintech sur LinkedIn</span>
            <span className="sr-only">(nouvel onglet)</span>
          </a>
        </div>
        <div className="glass rounded-3xl p-8 sm:p-12 lg:col-span-7">
          <ContactForm defaultSubject={defaultSubject} />
        </div>
      </Container>
    </section>
  );
}
