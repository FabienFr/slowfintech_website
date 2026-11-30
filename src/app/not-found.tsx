import { Button } from "@/components/Button";
import { PageHero } from "@/components/ui";

export default function NotFound() {
  return (
    <PageHero
      eyebrow="Erreur 404"
      title="Page"
      accent="introuvable."
      lead="Ce lien ne correspond à aucune page du site."
      actions={
        <Button href="/" arrow>
          Retour à l’accueil
        </Button>
      }
    />
  );
}
