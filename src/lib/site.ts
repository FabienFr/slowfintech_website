export const nav = [
  { href: "/aldatoo", label: "aldatoo" },
  { href: "/deep4climate", label: "Deep4Climate" },
  { href: "/lab", label: "Le Lab" },
  { href: "/engagement", label: "Engagement" },
  { href: "/articles", label: "Actualités" },
  { href: "/tarifs", label: "Tarifs" },
] as const;

export const footerGroups = [
  {
    title: "Produits",
    links: [
      { href: "/aldatoo", label: "aldatoo" },
      { href: "/deep4climate", label: "Deep4Climate" },
      { href: "/tarifs", label: "Tarifs" },
    ],
  },
  {
    title: "Entreprise",
    links: [
      { href: "/lab", label: "Le Lab" },
      { href: "/engagement", label: "Engagement" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Ressources",
    links: [
      { href: "/articles", label: "Actualités" },
      { href: "/tarifs#offres", label: "Ambassadeurs" },
      { href: "/confidentialite", label: "Confidentialité" },
    ],
  },
] as const;

export const partners = [
  "Village by CA",
  "Bpifrance",
  "Finance Innovation",
  "Institut de la Finance Durable",
  "France FinTech",
] as const;

export const climateFacts = [
  {
    value: "25\u00a0%",
    label: "de l’EBITDA des entreprises pourrait être perdu d’ici 2050 sous l’effet des risques climatiques physiques et de transition.",
    source: "Boston Consulting Group, mars 2025",
  },
  {
    value: "40\u00a0%",
    label: "des pertes liées au climat toucheraient directement le chiffre d’affaires dans un scénario à +2\u00a0°C.",
    source: "Boston Consulting Group, mars 2025",
  },
  {
    value: "145\u00a0Md€",
    label: "de pertes économiques dues aux catastrophes climatiques dans l’Union européenne sur la dernière décennie.",
    source: "CCI Paris Île-de-France, février 2025",
  },
  {
    value: "2\u00a0300\u00a0Md$",
    label: "par an : le coût réel des catastrophes, environ dix fois les estimations classiques.",
    source: "UNDRR (ONU), mai 2025",
  },
] as const;

export const recognitions = [
  { title: "Grand Prix Impact", detail: "Lauréat" },
  { title: "Certified Project", detail: "Finance Innovation, 2023" },
  { title: "101 Femmes Entrepreneures", detail: "Nahima Selouane, reçue à Matignon" },
] as const;

export const press = ["France Bleu", "La Vie Économique du Sud-Ouest", "French Tech Pays Basque"] as const;

export const roles = [
  { value: "iobsp", label: "Courtier en crédit (IOBSP)" },
  { value: "coa", label: "Courtier en assurance (COA)" },
  { value: "cgp", label: "Conseiller en gestion de patrimoine (CGP)" },
  { value: "cif", label: "Conseiller en investissements financiers (CIF)" },
  { value: "banque", label: "Banque ou assureur" },
  { value: "entreprise", label: "TPE, PME ou ETI" },
  { value: "institution", label: "Collectivité ou institution" },
  { value: "autre", label: "Autre" },
] as const;

// Sujet de la demande : permet de router le message vers la bonne personne
export const subjects = [
  { value: "demo", label: "Une démo d’aldatoo" },
  { value: "ambassadeur", label: "L’offre ambassadeur" },
  { value: "tarifs", label: "Une question sur les tarifs" },
  { value: "deep4climate", label: "L’accès anticipé Deep4Climate" },
  { value: "partenariat", label: "Un partenariat avec le Lab" },
  { value: "support", label: "Le support (déjà client)" },
  { value: "autre", label: "Autre chose" },
] as const;

export const contact = {
  // Adresse reprise de la maquette de la DG : à confirmer avant mise en ligne
  email: "contact@slowfintech.com",
} as const;

// Ce que reçoivent les ambassadeurs, en plus du tarif (maquette de la DG, validé)
export const ambassadorPerks = [
  { title: "Visibilité", text: "Votre cabinet présenté comme ambassadeur sur notre site et nos réseaux." },
  { title: "Accès prioritaire", text: "Les nouvelles fonctionnalités entre vos mains avant leur sortie officielle." },
  { title: "Support dédié", text: "Un interlocuteur de l’équipe, expert RSE, pour vous et vos collaborateurs." },
  { title: "Badge ambassadeur", text: "À afficher sur votre site et dans vos signatures d’e-mail." },
] as const;

export const timings = [
  { value: "lt3", label: "Moins de 3 mois" },
  { value: "3to6", label: "Entre 3 et 6 mois" },
  { value: "gt6", label: "Plus de 6 mois" },
] as const;

export const faqs = [
  {
    q: "Pourquoi les organisations doivent-elles faire des choix d’investissement éclairés ?",
    a: "Pour anticiper les risques, saisir les opportunités durables et répondre aux attentes réglementaires. Un arbitrage documenté protège la pérennité autant que la compétitivité.",
  },
  {
    q: "Quel rôle la finance climat joue-t-elle dans la performance ?",
    a: "Elle oriente les flux vers des projets plus résilients, réduit l’exposition aux aléas physiques et de transition, et donne un cadre commun aux équipes risque, finance et RSE.",
  },
  {
    q: "Quel est le lien entre la RSE et la finance durable ?",
    a: "La RSE fixe les engagements. La finance durable mobilise les décisions — crédit, assurance, placement, achat — qui rendent ces engagements vérifiables.",
  },
  {
    q: "Que recouvrent les ODD pour une organisation ?",
    a: "Les 17 Objectifs de développement durable de l’ONU servent de langage commun. Slowfintech priorise quatre d’entre eux, alignés sur son métier : travail décent, inégalités, consommation responsable et action climat.",
  },
  {
    q: "À qui s’adressent aldatoo et Deep4Climate ?",
    a: "aldatoo s’adresse aux intermédiaires immatriculés à l’ORIAS (IOBSP, COA, CGP, CIF), aux banques et aux entreprises qui veulent intégrer la RSE à leurs décisions. Deep4Climate s’adresse aux organisations qui doivent rester finançables et assurables face au climat.",
  },
  {
    q: "Pourquoi recueillir les préférences de durabilité de vos clients ?",
    a: "Depuis le 2 août 2022, les règles MIF 2 et DDA demandent de recueillir les préférences de durabilité des clients lors du conseil en investissement et en assurance-vie. aldatoo vous aide à les recueillir, à en tenir compte dans vos recommandations et à en garder la trace, sous la supervision de l’AMF et de l’ACPR.",
  },
  {
    q: "Où sont hébergées les données ?",
    a: "L’hébergement est situé en France. La conformité RGPD et le devoir de conseil font partie du cadrage produit, avec un accord de traitement disponible pour les clients.",
  },
] as const;

export const listPrice = 89;
export const ambassadorPrice = 49;
export const ambassadorSeats = 50;

export const aldatooFeatures = [
  "Analyses comparatives illimitées",
  "Analyse RSE sur mesure",
  "Tableau de bord temps réel",
  "Aide à la décision interactive",
  "Restitutions graphiques",
  "Questionnaire de préférence de durabilité (KYC RSE)",
  "Conformité au devoir de conseil",
  "Marque blanche offerte sous 10 utilisateurs",
  "Hébergement en France et conformité RGPD",
  "Support prioritaire",
] as const;

export const odds = [
  {
    n: "8",
    short: "Travail décent",
    title: "Travail décent et croissance économique",
    text: "Des outils qui renforcent le conseil, sans remplacer le jugement du professionnel.",
    color: "#A21942",
  },
  {
    n: "10",
    short: "Inégalités réduites",
    title: "Inégalités réduites",
    text: "Rendre la finance durable accessible au-delà des seules grandes institutions.",
    color: "#DD1367",
  },
  {
    n: "12",
    short: "Consommation responsable",
    title: "Consommation et production responsables",
    text: "Aider à choisir des acteurs engagés, dans le crédit, l’assurance et le placement.",
    color: "#BF8B2E",
  },
  {
    n: "13",
    short: "Action climat",
    title: "Lutte contre les changements climatiques",
    text: "Intégrer le dérèglement dans la décision, avec un numérique sobre et hébergé en France.",
    color: "#3F7E44",
  },
] as const;

export const pressReview = [
  { outlet: "France Bleu", kind: "Radio", title: "Innover pour une finance engagée face au dérèglement climatique" },
  { outlet: "La Vie Économique du Sud-Ouest", kind: "Presse", title: "Slowfin Tech : quand la finance durable rencontre l’innovation au Pays Basque" },
  { outlet: "La French Tech Pays Basque", kind: "Vidéo", title: "Deep4Climate : la solution qui intègre le climat dans les décisions financières" },
  { outlet: "Matignon", kind: "Distinction", title: "Nahima Selouane reçue pour le concours national « 101 Femmes Entrepreneures »" },
  { outlet: "101 Femmes Entrepreneures", kind: "Distinction", title: "Nahima Selouane parmi les entrepreneures des Pyrénées-Atlantiques" },
  { outlet: "Portrait · Marc Duperyon", kind: "Portrait", title: "Nahima Selouane : de la piste d’athlétisme à la finance durable" },
] as const;

export const socials = {
  linkedin: "https://www.linkedin.com/company/slowfintech/home/",
} as const;
