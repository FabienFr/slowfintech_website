export type Article = {
  slug: string;
  title: string;
  category: "Réglementation" | "Climat" | "aldatoo" | "Équipe" | "RSE";
  excerpt: string;
  paragraphs: string[];
};

export const articles: Article[] = [
  {
    slug: "deep4climate-decisions-investissement",
    title:
      "Deep4Climate place le climat au cœur des décisions d’investissement",
    category: "Climat",
    excerpt:
      "Comment un outil de lecture climatique aide les équipes à documenter un financement avant que le risque ne devienne une perte.",
    paragraphs: [
      "Deep4Climate part d’un constat simple : les données climatiques existent, mais elles arrivent trop tard, dans un format que les comités d’investissement ne peuvent pas utiliser.",
      "L’outil transforme ces données en lecture opérationnelle : exposition d’un actif, points de vigilance sur la durée du projet, et pistes d’adaptation à discuter avec le porteur.",
      "L’objectif n’est pas d’ajouter un score de plus. C’est de garder un projet finançable et assurable, avec une trace claire de ce qui a été regardé.",
    ],
  },
  {
    slug: "finance-durable-pays-basque",
    title:
      "Quand la finance durable rencontre l’innovation au Pays Basque",
    category: "Équipe",
    excerpt:
      "Slowfin Tech conçoit au Pays Basque des outils pour les courtiers, les investisseurs et les organisations qui doivent décider avec le climat.",
    paragraphs: [
      "Installée au Pays Basque, Slowfin Tech relie deux métiers qui se parlent peu : la data climatique et le conseil financier du quotidien.",
      "aldatoo rend visible la façon dont un professionnel intègre la RSE dans une recommandation. Deep4Climate projette l’impact du dérèglement sur un financement ou un investissement.",
      "Le fil conducteur reste le même : une technologie utile, hébergée en France, au service d’une décision que l’on peut expliquer.",
    ],
  },
  {
    slug: "nahima-selouane-finance-durable",
    title: "De la piste d’athlétisme à la finance durable",
    category: "Équipe",
    excerpt:
      "Nahima Selouane, fondatrice de Slowfin Tech, met l’exigence du sport collectif au service d’une finance qui intègre le climat.",
    paragraphs: [
      "Ancienne athlète, Nahima Selouane dirige Slowfin Tech avec une idée fixe : les décisions financières doivent pouvoir montrer leur effet sur le climat et les Objectifs de développement durable.",
      "La société développe aldatoo et Deep4Climate pour les banques, les courtiers et les investisseurs qui veulent documenter cette exigence sans alourdir le conseil.",
      "Le principe affiché est celui du consom’acteur : privilégier, dans chaque recommandation, les organisations engagées dans la transition.",
    ],
  },
  {
    slug: "finance-engagee-dereglement",
    title: "Innover pour une finance engagée face au dérèglement climatique",
    category: "Climat",
    excerpt:
      "Atténuer, adapter, tracer : trois gestes que les professionnels de la finance peuvent outiller dès maintenant.",
    paragraphs: [
      "Le dérèglement climatique n’est plus un scénario lointain pour un comité des risques. Il touche le chiffre d’affaires, l’assurabilité et la valeur des actifs.",
      "Une finance engagée commence par nommer ces effets dans le dossier, puis par proposer une trajectoire : atténuation, adaptation, suivi.",
      "Les outils Slowfintech sont conçus pour ce geste-là, pas pour produire un rapport qui reste dans un tiroir.",
    ],
  },
  {
    slug: "aldatoo-transparence-conseil",
    title: "aldatoo, la transparence au service du devoir de conseil",
    category: "aldatoo",
    excerpt:
      "Une lecture RSE partageable avec le client, pour aligner la recommandation sur ses préférences de durabilité.",
    paragraphs: [
      "aldatoo s’adresse aux professionnels qui doivent expliquer pourquoi une solution correspond aux priorités de leur client.",
      "La plateforme croise préférences de durabilité, lecture RSE et argumentaire. Le client voit le raisonnement, pas seulement la conclusion.",
      "C’est le sens de « Transparency by Design » : la preuve du conseil fait partie du produit, au même titre que l’analyse.",
    ],
  },
  {
    slug: "odd-boussole-rse",
    title: "Les ODD comme boussole, pas comme affiche",
    category: "RSE",
    excerpt:
      "Quatre objectifs suffisent à structurer une stratégie quand ils sont reliés à des décisions réelles.",
    paragraphs: [
      "Slowfintech retient quatre Objectifs de développement durable liés à son activité : travail décent, réduction des inégalités, consommation responsable et lutte contre le changement climatique.",
      "Chaque indicateur produit doit pouvoir être rattaché à l’un d’eux. Sinon, il n’entre pas dans le scoring.",
      "Cette discipline évite le catalogue d’engagements et garde la RSE dans le flux de décision.",
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

/** Temps de lecture estimé, à 200 mots par minute, arrondi à la minute supérieure. */
export function readingTime(article: Article) {
  const words = [article.excerpt, ...article.paragraphs].join(" ").split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

/** Articles liés : même catégorie d'abord, puis les plus récents. */
export function relatedArticles(slug: string, count = 2) {
  const current = getArticle(slug);
  const others = articles.filter((a) => a.slug !== slug);
  const same = others.filter((a) => a.category === current?.category);
  return [...same, ...others.filter((a) => a.category !== current?.category)].slice(0, count);
}

export const categories = ["Réglementation", "Climat", "aldatoo", "Équipe", "RSE"] as const satisfies readonly Article["category"][];
