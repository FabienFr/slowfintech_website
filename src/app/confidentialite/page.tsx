import type { Metadata } from "next";

export const metadata: Metadata = { title: "Politique de confidentialité" };

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-20 text-[17px] leading-relaxed text-muted sm:px-8 lg:py-28">
      <h1 className="display mb-10 text-6xl text-ink">Politique de confidentialité</h1>
      <p>
        Les formulaires de contact et de newsletter collectent les informations que vous saisissez afin de répondre à votre demande ou de vous adresser les actualités Slowfintech, si vous y avez consenti.
      </p>
      <p>
        Dans cette version, les données sont validées puis ne sont pas enregistrées : l’envoi vers la messagerie n’est pas encore branché. Aucune revente n’est prévue. Vous pourrez retirer votre accord à tout moment une fois l’envoi activé.
      </p>
      <p>
        Base légale envisagée : intérêt légitime pour répondre à une demande de contact, et consentement pour la newsletter. Les durées de conservation et le contact du délégué seront précisés avec le traitement réel.
      </p>
    </article>
  );
}
