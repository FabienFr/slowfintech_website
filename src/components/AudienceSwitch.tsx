"use client";

import { useState } from "react";
import { Button } from "./Button";
import { demoLinks } from "@/lib/site";
import { delay } from "@/lib/style";

type Audience = {
  id: string;
  label: string;
  title: string;
  text: string;
  who: string[];
  changes: [before: string, after: string, topic: string][];
};

const audiences: Audience[] = [
  {
    id: "conseil",
    label: "Intermédiaire ORIAS",
    title: "Un conseil RSE qui aide à vendre.",
    text: "Intégrez les préférences de durabilité de vos clients à chaque recommandation, différenciez-vous par votre expertise RSE, et gardez la trace de votre devoir de conseil face au contrôle de l’ACPR.",
    who: ["IOBSP", "COA", "CGP", "CIF", "Banques", "Experts-comptables"],
    changes: [
      ["Notées à la main, en fin de rendez-vous", "Captées par le questionnaire KYC RSE", "Préférences de durabilité"],
      ["Un argumentaire générique", "Des arguments alignés sur les valeurs du client, qui aident à conclure", "Aide à la vente"],
      ["À reconstituer en cas de contrôle ACPR", "Tracé et archivé à chaque dossier", "Devoir de conseil"],
    ],
  },
  {
    id: "entreprise",
    label: "TPE ou PME",
    title: "Des choix alignés sur vos engagements.",
    text: "Choisissez des partenaires alignés avec vos engagements RSE et montrez-le à vos clients, vos banques et vos salariés.",
    who: ["Achats", "Partenaires", "Financement", "Assurance"],
    changes: [
      ["Comparés sur le seul prix", "Comparés aussi sur leur engagement RSE", "Partenaires et fournisseurs"],
      ["Un engagement déclaratif", "Une analyse partageable avec vos banques", "Preuve RSE"],
      ["Dispersée entre plusieurs outils", "Réunie dans un seul tableau de bord", "Lecture de l’impact"],
    ],
  },
];


export function AudienceSwitch() {
  const [index, setIndex] = useState(0);
  const a = audiences[index];

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <p className="display text-3xl text-muted">Vous êtes</p>
        <div className="glass-soft relative grid w-full grid-cols-2 rounded-full p-1.5 sm:w-auto" role="tablist" aria-label="Votre profil">
          <span
            aria-hidden="true"
            className="btn-accent absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full transition-transform duration-500 ease-out-expo"
            style={{ transform: `translateX(${index * 100}%)` }}
          />
          {audiences.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-controls="audience-panel"
              onClick={() => setIndex(i)}
              className={`display relative h-12 whitespace-nowrap rounded-full px-3 text-lg transition-colors duration-300 sm:h-14 sm:px-8 sm:text-2xl ${
                i === index ? "text-on-accent" : "text-ink/70 hover:text-ink"
              }`}
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>

      <div id="audience-panel" role="tabpanel" className="glass mt-10 rounded-3xl">
        <div key={a.id} className="grid lg:grid-cols-12">
          <div className="border-b border-line p-8 sm:p-12 lg:col-span-5 lg:border-b-0 lg:border-r">
            <h3 className="display fade-up text-4xl leading-tight text-ink sm:text-5xl">{a.title}</h3>
            <p className="fade-up mt-6 text-[16px] leading-relaxed text-text" style={delay(80)}>
              {a.text}
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {a.who.map((w, i) => (
                <li key={w} className="fade-up badge-accent px-3 py-1 text-[12px] font-medium" style={delay(150 + i * 50)}>
                  {w}
                </li>
              ))}
            </ul>
            <div className="fade-up mt-10" style={delay(400)}>
              <Button href={demoLinks.aldatoo} arrow>
                Voir une démo
              </Button>
            </div>
          </div>

          <div className="p-8 sm:p-12 lg:col-span-7">
            <div className="flex items-baseline justify-between text-[11px] uppercase tracking-[0.2em] text-muted">
              <span>Ce qui change</span>
              <span className="hidden sm:inline">Avant → avec aldatoo</span>
            </div>
            <ol className="mt-6">
              {a.changes.map(([before, after, topic], i) => {
                const base = 200 + i * 260;
                return (
                  <li key={topic} className="rule py-6">
                    <p className="fade-up text-[12px] font-medium uppercase tracking-[0.14em] text-accent-strong" style={delay(base)}>
                      {topic}
                    </p>
                    <div className="mt-3 grid items-center gap-3 sm:grid-cols-[1fr_2.5rem_1.3fr]">
                      {/* Avant : le texte se barre */}
                      <p className="fade-up text-[15px] leading-relaxed text-muted" style={delay(base)}>
                        {/* Rature dessinée en arrière-plan : elle suit chaque ligne si le texte passe à la ligne */}
                        <span className="strike" style={delay(base + 350)}>
                          {before}
                        </span>
                      </p>
                      <span aria-hidden="true" className="draw-arrow hidden text-accent sm:block" style={delay(base + 450)}>
                        <svg viewBox="0 0 40 12" className="h-3 w-10">
                          <path d="M0 6h36M31 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <p className="fade-up display text-2xl leading-snug text-ink" style={delay(base + 550)}>
                        {after}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
