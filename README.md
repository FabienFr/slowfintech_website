# Slowfintech

Site vitrine Next.js 16 (React 19.3, React Compiler, Tailwind v4) pour Slowfintech : aldatoo, Deep4Climate, le lab, les ambassadeurs et le contact.

## Charte et thèmes

Couleurs alignées sur les modales de l’app aldatoo (`legal-modal`, `company-legal-information-dialog`). Trois règles :

1. **Un seul fond continu** : le lavis de l’app (bleu-50 → ardoise-50 → émeraude-50 en clair, marine `#152d4d` → gris-900 en sombre), fixé derrière la page. Pas de bandes de couleur : les sections sont séparées par un filet.
2. **Une seule matière** : le verre des modales. `.glass` (blanc/90 ou ardoise-900/70, halos vert et bleu, reflet) pour les panneaux, `.glass-soft` pour les petites cartes. Composant `<Panel>` dans `src/components/ui.tsx`.
3. **Un seul accent par thème** : émeraude 600/700 en clair, menthe `#73f893` en sombre. Pastilles `.badge-accent`, bouton `.btn-accent`. Les couleurs ODD n’apparaissent qu’en filet.

Texte en échelle ardoise (900 / 700 / 500 en clair, blanc / 200 / 400 en sombre). Tous les tokens sont dans `src/app/globals.css`. Thème piloté comme dans aldatoo : classe `.dark` / `.light` sur `<html>`, mémorisée dans `localStorage.theme`.

## Animations

Sans librairie, toutes coupées si l’utilisateur réduit les animations :

- bascule de thème en cercle depuis le bouton (View Transitions API) ;
- titres qui montent mot par mot (`SplitWords`), reflet sur la ligne en dégradé ;
- compteurs à l’entrée dans l’écran (`CountUp`), valeurs interpolées dans le simulateur (`useTween`) ;
- filets qui se tracent et blocs qui apparaissent au défilement (CSS `animation-timeline`) ;
- barre de progression de lecture sous l’en-tête ;
- halo qui suit le curseur sur les cartes produits (`Spotlight`). La maquette HTML générique (bleu `#0066CC`) n’est pas utilisée : témoignages fictifs, compteur de places inventé, clé NewsAPI et adresse postale non publiée ont été écartés.

## Lancer

```bash
pnpm dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000).

## Pages

- `/` accueil
- `/engagement`
- `/aldatoo`
- `/tarifs` offre ambassadeurs 49 € HT et simulateur (`/ambassadeurs` redirige ici)
- `/deep4climate`
- `/lab`
- `/articles` et `/articles/[slug]`
- `/contact`
- `/mentions-legales`, `/confidentialite`

## À brancher avant mise en ligne

- Envoi réel des formulaires (les données sont validées côté serveur, puis jetées).
- Logo officiel, favicon et visuels fournis par le client.
- Mentions légales complètes (RCS, siège, hébergeur).
- URL LinkedIn confirmée.

## Conventions de code

- **Tailwind d'abord.** Les classes maison sont déclarées en `@utility` dans `globals.css` (`display`, `glass-soft`, `badge-accent`, `btn-accent`…) : elles acceptent les variantes (`hover:`, `lg:`, `dark:`). Les délais d'animation fixes s'écrivent en classe (`[--d:300ms]`) ; les valeurs calculées passent par `delay()` / `cssVars()` (`src/lib/style.ts`).
- **Hooks partagés** dans `src/components/motion.tsx` : `useReveal` (révélation à l'entrée dans l'écran), `useScrollSpy` (étape au milieu de l'écran), `useTween` (interpolation), et `<Loops>` qui ne fait tourner les décors en boucle que lorsqu'ils sont visibles.
- **Aléatoire déterministe** : `seededRandom()` (`src/lib/random.ts`) plutôt que `Math.random` ou `Math.sin`, pour un rendu identique serveur / navigateur. Les coordonnées trigonométriques sont arrondies.
- **Animations** : jamais d'opacité 0 sur un titre ou un texte qui doit rester lisible (LCP, contraste) ; tout est coupé si l'utilisateur réduit les animations.

## Contrôle qualité

```bash
pnpm lint && npx tsc --noEmit
# Build de contrôle sans toucher au .next du serveur de développement
NEXT_DIST_DIR=.next-audit pnpm build && NEXT_DIST_DIR=.next-audit pnpm start -p 3200
npx lighthouse http://localhost:3200 --preset=desktop
```

Dernier passage (Next 16.4.6) : performance 93–95 en mobile et 100 en desktop, accessibilité, bonnes pratiques et SEO à 100, CLS 0, aucun débordement horizontal de 360 à 1920 px. `pnpm audit` : aucune vulnérabilité connue.

## Accès protégé (démo)

Si la variable `DEMO_PASSWORD` est définie (`.env.local` en local, variables d'environnement chez l'hébergeur), tout le site passe derrière la page `/acces`, qui ne demande qu'un mot de passe. Le cookie reste valable 30 jours et le site n'est pas indexé.

- Fichiers : `src/proxy.ts` (ex-`middleware.ts`, renommé par Next 16), `src/app/acces/`, `src/lib/demo-access.ts`.
- Rendre le site public : supprimer `DEMO_PASSWORD`, puis redéployer. Nettoyage complet : supprimer aussi les trois fichiers ci-dessus.
