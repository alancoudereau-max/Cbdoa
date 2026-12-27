/**
 * Guides & conseils — contenu SEO éditorial.
 * Règles : aucune allégation thérapeutique, vouvoiement, informations réglementaires sourcées.
 */
import { getProductsByCategory, getProduct, formatPrice, lowestPerGramCents, startingPriceLabel, type Category, type Product } from "@/data/products";
import { site, locations } from "@/data/site";
import { ON_ORDER_DELAY, ON_ORDER_MIN_GRAMS } from "@/lib/pricing";

/** Prix d'appel d'un produit, repris du catalogue (« dès 4,50 €/g ») : la phrase reste juste quand le prix change. */
const prix = (slug: string): string => {
  const p = getProduct(slug);
  return p ? startingPriceLabel(p) : "";
};
/** Où se trouve le distributeur du Russey (src/data/site.ts) : il a déménagé en décembre 2026. */
const RUSSEY = locations.vendingMachines[1].placeInSentence;

/**
 * Fourchette des prix au gramme d'un rayon, reprise du catalogue : du prix le plus bas (celui des grands
 * formats) au prix du gramme seul le plus élevé. « 3,60 à 8 € ».
 */
function perGramRange(c: Category): string {
  const list = getProductsByCategory(c);
  const high = Math.max(...list.flatMap((x) => x.variants.filter((v) => v.format === "1 g").map((v) => v.priceCents)));
  return `${formatPrice(lowestPerGramCents(list) ?? high).replace(/\s*€$/, "")} à ${formatPrice(high)}`;
}

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export type GuideSection = { heading: string; blocks: GuideBlock[] };

export type GuideFamily = "small-buds" | "resines" | "rocks";

export type Guide = {
  slug: string;
  title: string;
  description: string;
  category: "Réglementation" | "Bien choisir" | "Utilisation" | "Qualité & analyses" | "Livraison" | "Distributeurs" | "Haut-Doubs";
  publishedAt: string;
  /** Dernière mise à jour du fond (AAAA-MM-JJ), quand elle est postérieure à la publication : affichée et transmise à Google. */
  updatedAt?: string;
  /** Photo du guide dans les listes, quand ce n'est pas celle d'un produit cité (voir src/lib/guide-image.ts). */
  image?: { src: string; alt: string };
  /** Familles de produits dont la fiche renvoie à ce guide, en plus des produits cités (`guidesForProduct`). */
  families?: GuideFamily[];
  readingMinutes: number;
  intro: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
  relatedProducts: string[];
  relatedGuides: string[];
  keywords: string[];
};

const p = (text: string): GuideBlock => ({ type: "p", text });
const ul = (items: string[]): GuideBlock => ({ type: "ul", items });
const ol = (items: string[]): GuideBlock => ({ type: "ol", items });
const quote = (text: string): GuideBlock => ({ type: "quote", text });
const table = (headers: string[], rows: string[][]): GuideBlock => ({ type: "table", headers, rows });

export const guides: Guide[] = [
  {
    // Adresse sans millésime depuis le 28/12/2026 (l'ancienne, /guides/cbd-legal-france-2026, y redirige : next.config.ts).
    // Chaque fin d'année : relire les sources citées, mettre à jour le titre, la description, `updatedAt` et la section TVA.
    slug: "cbd-legal-france",
    title: "CBD légal en France en 2027 : ce que dit vraiment la loi",
    description:
      "Fleurs, résines, huiles, vape : ce qui est autorisé en France en 2027. Seuil de THC, aliments retirés, vente aux mineurs, distributeurs, TVA des fleurs.",
    category: "Réglementation",
    publishedAt: "2026-11-08",
    updatedAt: "2026-12-28",
    readingMinutes: 9,
    intro:
      "Le CBD est légal en France, mais pas n'importe comment. Seuil de THC, aliments au CBD retirés du marché en 2026, vente aux mineurs, distributeurs automatiques, TVA des fleurs : voici l'état du droit à la fin de décembre 2026, avec ses sources, et ce qui reste en discussion pour 2027.",
    sections: [
      {
        heading: "Le CBD n'est pas un stupéfiant",
        blocks: [
          p("Le cannabidiol (CBD) est l'un des nombreux cannabinoïdes du chanvre (Cannabis sativa L.). Contrairement au THC, il n'est pas classé comme stupéfiant. La Cour de justice de l'Union européenne l'a rappelé dans l'arrêt « Kanavape » du 19 novembre 2020 : un État membre ne peut pas interdire la commercialisation d'un CBD légalement produit dans un autre État membre."),
          p("En France, le cadre actuel repose sur l'arrêté du 30 décembre 2021. Il autorise la culture, l'importation et la vente de produits issus de variétés de chanvre inscrites au catalogue, à condition que la teneur en THC de la plante ne dépasse pas 0,3 %."),
        ],
      },
      {
        heading: "Fleurs et résines : autorisées depuis la décision du Conseil d'État",
        blocks: [
          p("L'arrêté de 2021 interdisait initialement la vente des fleurs et feuilles brutes. Le Conseil d'État a annulé cette interdiction le 29 décembre 2022, estimant qu'elle était disproportionnée au regard de l'absence de nocivité démontrée du CBD. Depuis, fleurs, trims et résines de CBD peuvent être vendus, sous réserve du seuil de THC."),
          p("Concrètement, pour l'acheteur : une fleur ou une résine de CBD vendue en France doit afficher un THC inférieur à 0,3 % et provenir de variétés autorisées. Un vendeur sérieux met ses analyses de laboratoire à disposition, comme nous le faisons sur [notre page dédiée](/analyses-laboratoires)."),
        ],
      },
      {
        heading: "Aliments au CBD : retirés du marché depuis mai 2026",
        blocks: [
          p("Depuis le 15 mai 2026, la France applique strictement la réglementation européenne sur les nouveaux aliments (« novel food ») : les denrées alimentaires contenant du CBD — huiles à avaler, gummies, tisanes à base de fleurs, chocolats — ne peuvent plus être commercialisées tant qu'aucune autorisation européenne n'a été délivrée. Le ministère de l'Agriculture l'a rappelé dans un [communiqué du 20 mai 2026](https://agriculture.gouv.fr/telecharger/154551)."),
          p("Des organisations de la filière ont contesté ce plan de contrôle. En juillet 2026, le juge des référés du Conseil d'État a refusé de le suspendre ; à la fin de décembre 2026, aucune décision sur le fond n'était publiée, à notre connaissance. Le plan continue donc de s'appliquer."),
          p("Les fleurs et résines destinées à la vaporisation, les e-liquides et pods, ainsi que les cosmétiques (huiles et baumes à usage cutané) restent autorisés. C'est pourquoi nos huiles Full Spectrum sont exclusivement proposées pour un usage cutané, et nos fleurs et résines pour la vaporisation : nous ne les présentons ni pour l'infusion, ni pour la cuisine."),
        ],
      },
      {
        heading: "Vente aux mineurs : ce que dit la loi",
        blocks: [
          p("Pour les produits du vapotage, la règle est écrite : le code de la santé publique (article L. 3513-5) interdit d'en vendre ou d'en offrir aux moins de 18 ans, qu'ils contiennent ou non de la nicotine. Un pod au CBD est concerné."),
          p("Pour les fleurs et les résines, aucun texte national ne pose encore cette interdiction noir sur blanc, comme le relève une [analyse d'avocat publiée par Village de la Justice](https://www.village-justice.com/articles/commercialiser-produit-base-cbd-les-pieges-juridiques-penaux-eviter,59690.html). Au printemps 2026, le Sénat l'avait votée, avec l'interdiction de la vente en distributeur automatique, dans le projet de loi dit « RIPOST ». En juillet, la commission mixte paritaire a [supprimé cet article](https://www.senat.fr/rap/l25-904/l25-904.html) : la [loi du 18 août 2026](https://www.vie-publique.fr/loi/302565-loi-ripost-ordre-public-securite-et-tranquillite-18-aout-2026) ne contient ni l'une ni l'autre."),
          p("Deux propositions de loi veulent l'inscrire dans le code de la santé publique : [la n° 3152](https://www.assemblee-nationale.fr/dyn/17/dossiers/DLR5L17N54882), déposée à l'Assemblée nationale le 15 septembre 2026, et [la n° 21](https://www.senat.fr/leg/ppl26-021.html), déposée au Sénat le 8 octobre 2026. À la fin de décembre 2026, ni l'une ni l'autre n'a été examinée."),
          p("Chez CBDoux, la règle n'attend pas la loi : nous ne vendons à aucun mineur. Le site impose une vérification d'âge et une déclaration de majorité à la commande ; aux distributeurs, un membre de l'équipe vérifie la majorité du client par caméra avant de déverrouiller chaque vente."),
        ],
      },
      {
        heading: "Distributeurs automatiques : pas d'interdiction, deux textes en attente",
        blocks: [
          p("Aucun texte national n'interdit la vente de CBD en distributeur automatique : l'interdiction votée par le Sénat en mai 2026 a été retirée de la loi « RIPOST » avant son adoption. Les deux propositions de loi citées plus haut veulent encadrer ces machines : la première par une distance minimale de 500 mètres avec les lieux qui accueillent des mineurs, la seconde par une vérification effective de la majorité avant chaque vente."),
          p("Le détail des textes, et le fonctionnement de nos deux machines, sont dans [notre guide des distributeurs automatiques de CBD](/guides/distributeur-automatique-cbd)."),
        ],
      },
      {
        heading: "Les règles qui s'imposent aux vendeurs",
        blocks: [
          ul([
            "Taux de THC : 0,3 % au plus, sur des variétés de chanvre autorisées.",
            "Aucune denrée alimentaire au CBD, et aucun produit présenté comme un aliment.",
            "Interdiction des allégations thérapeutiques : un produit CBD n'est pas un médicament et ne peut pas promettre de soigner quoi que ce soit.",
            "Produits du vapotage : vente interdite aux moins de 18 ans.",
            "Traçabilité : origine des variétés, analyses de lots, conformité de l'étiquetage.",
            "Information du consommateur : précautions d'emploi, recommandation de ne pas conduire après usage, avertissement pour les femmes enceintes ou allaitantes.",
          ]),
          quote("Un site qui promet de « guérir » ou de « traiter » avec du CBD est hors la loi. La prudence est un bon indicateur de sérieux."),
        ],
      },
      {
        heading: "Et les cannabinoïdes de synthèse ?",
        blocks: [
          p("Depuis 2023, l'Agence nationale de sécurité du médicament (ANSM) a classé comme stupéfiants plusieurs cannabinoïdes de synthèse ou semi-synthèse apparus sur le marché (HHC et ses dérivés, puis d'autres molécules). Leur vente est interdite en France. Nos fleurs et résines sont proposées au naturel (force Classique) ou enrichies en cannabinoïdes (forces 2, 3 et Maxi)."),
        ],
      },
      {
        heading: "TVA des fleurs : 20 % pour toutes en 2027 ?",
        blocks: [
          p("Le projet de budget pour 2026 prévoyait une accise sur les fleurs de chanvre et une vente réservée à des points de vente agréés. Ces mesures n'ont pas été retenues dans la loi de finances promulguée en février 2026."),
          p("La loi de finances pour 2027, adoptée par le Parlement le 18 décembre 2026, place toutes les fleurs brutes de chanvre au taux normal de TVA de 20 %, qu'elles soient vendues pour être fumées ou présentées comme une infusion, [rapporte Le Cannabiste](https://lecannabiste.com/fleurs-de-cbd-la-tva-uniformisee-a-20-par-le-budget-2027/). À la date de cette mise à jour, elle attend la décision du Conseil constitutionnel et n'est pas encore promulguée."),
          p("Cette mesure touche la fiscalité des fleurs, pas leur statut légal."),
        ],
      },
      {
        heading: "Ce que cela change pour vous",
        blocks: [
          p("Acheter du CBD en France en 2027 reste légal et simple, à condition de choisir un vendeur transparent : analyses accessibles, THC inférieur à 0,3 %, vérification de l'âge, informations claires sur l'usage. Chez CBDoux, chaque fiche produit indique la force, l'usage prévu et renvoie vers [nos analyses](/analyses-laboratoires) et [nos conseils de prudence](/conseils-prudence)."),
          p("Vous travaillez en Suisse ? Le seuil y est de 1 % de THC, contre 0,3 % en France. Avant de passer la frontière, lisez [CBD acheté en Suisse : peut-on le ramener en France ?](/guides/cbd-suisse-france-frontiere)"),
        ],
      },
    ],
    faq: [
      { q: "Peut-on se faire contrôler avec du CBD sur soi ?", a: "Oui, comme pour tout produit. Conservez votre produit dans son emballage d'origine et gardez votre facture : elle atteste qu'il s'agit d'un produit légal (THC < 0,3 %) acheté auprès d'un vendeur déclaré." },
      { q: "La vente de CBD est-elle interdite aux mineurs ?", a: "Pour les produits du vapotage, oui : la loi interdit de les vendre aux moins de 18 ans. Pour les fleurs et les résines, aucun texte national ne l'écrit encore ; deux propositions de loi déposées à l'automne 2026 veulent l'y inscrire. CBDoux ne vend à aucun mineur : vérification d'âge sur le site, déclaration de majorité à la commande, majorité vérifiée par caméra aux distributeurs." },
      { q: "Les huiles CBD à avaler sont-elles encore vendues ?", a: "Non. Depuis le 15 mai 2026, les denrées alimentaires contenant du CBD ne sont plus autorisées en France. Nos huiles sont à usage cutané exclusivement." },
      { q: "Le CBD va-t-il être interdit en France en 2027 ?", a: "Aucune interdiction générale n'est actée à la fin de décembre 2026. Les textes en discussion portent sur la vente aux mineurs, les distributeurs automatiques, la traçabilité et la fiscalité des fleurs, pas sur l'interdiction des fleurs ou des résines." },
      { q: "Quel taux de THC est autorisé en France ?", a: "0,3 % au plus. Au-delà, le produit est classé comme stupéfiant, même s'il a été acheté légalement dans un pays où le seuil est plus haut, comme la Suisse (1 %)." },
    ],
    relatedProducts: ["super-lemon-haze-hydro-usa", "3x-filtre", "huile-full-spectrum-10"],
    relatedGuides: ["distributeur-automatique-cbd", "cbd-suisse-france-frontiere", "cbd-et-conduite"],
    keywords: ["cbd légal france", "cbd légal france 2027", "loi cbd 2027", "thc 0,3", "fleur cbd légale", "cbd interdit alimentaire", "vente cbd mineurs", "réglementation cbd"],
  },
  {
    slug: "comment-choisir-fleur-cbd",
    title: "Comment choisir sa fleur de CBD : indoor, hydro, greenhouse",
    description:
      "Indoor, hydroponie ou greenhouse ? Taux de CBD, trichomes, arômes, small buds et trim : le guide pour choisir une fleur de CBD de qualité, adaptée à vos goûts.",
    category: "Bien choisir",
    publishedAt: "2026-11-08",
    readingMinutes: 8,
    intro:
      "Toutes les fleurs de CBD ne se valent pas. Mode de culture, densité des têtes, richesse en trichomes, profil aromatique : voici les critères concrets que nous utilisons pour sélectionner nos variétés, et qui vous aideront à choisir la vôtre.",
    sections: [
      {
        heading: "Indoor, hydroponie, greenhouse : trois façons de cultiver",
        blocks: [
          table(
            ["Mode de culture", "Principe", "Ce que ça donne", "Prix"],
            [
              ["Indoor", "Intérieur, lumière artificielle, climat contrôlé", "Têtes denses, très aromatiques, aspect soigné", "€€€"],
              ["Hydroponie", "Culture indoor hors-sol, sur substrat inerte et solution nutritive", "Buds volumineux, propres, croissance rapide", "€€€"],
              ["Greenhouse", "Serre : soleil naturel + protection climatique", "Bon compromis arômes / prix", "€€"],
              ["Outdoor", "Plein champ", "Têtes plus aérées, profil plus rustique", "€"],
            ],
          ),
          p("Notre catalogue privilégie l'indoor et l'hydroponie (Super Lemon Haze, Amnesia, Orangello, Cali Fruit) avec quelques références greenhouse bien choisies (Critical Berry, Bubble Gum) pour les budgets plus serrés. Les meilleurs prix au gramme du moment sont réunis dans [notre sélection « CBD pas cher »](/cbd-pas-cher)."),
        ],
      },
      {
        heading: "Le taux de CBD : utile, mais pas suffisant",
        blocks: [
          p("Le pourcentage de CBD indiqué (18 %, 22 %, 24 %…) donne une idée de la concentration en cannabidiol du lot. Il se vérifie sur l'analyse de laboratoire (COA). Mais deux fleurs à 20 % peuvent offrir des expériences très différentes selon leurs terpènes, leur fraîcheur et leur conservation."),
          p("Nos forces Classique, 2 et 3 permettent d'ajuster le ressenti : la Force 2 et la Force 3 sont des fleurs enrichies en cannabinoïdes après récolte. Pour une première commande, la force Classique est le choix le plus sûr."),
        ],
      },
      {
        heading: "Reconnaître une belle fleur",
        blocks: [
          ul([
            "Des trichomes visibles : ce « givre » blanc ou doré sur les têtes concentre les cannabinoïdes et les arômes.",
            "Une manucure soignée : peu de feuilles, pas de tiges apparentes.",
            "Une densité correcte : la tête résiste légèrement sous les doigts sans s'effriter en poussière.",
            "Une odeur nette et franche à l'ouverture du sachet : agrumes, fruits, pin, terre… jamais de notes de moisi ou de foin.",
            "Une couleur vivante : verts profonds, pistils orangés, parfois des reflets violets selon la génétique.",
          ]),
        ],
      },
      {
        heading: "Les arômes : choisissez selon vos goûts",
        blocks: [
          p("Les terpènes sont les molécules aromatiques de la plante. Ce sont eux qui font la différence entre une Haze citronnée et une Bubble Gum sucrée. Quelques repères :"),
          ul([
            "Agrumes et citron : Super Lemon Haze, Amnesia Haze, Orangello — profils vifs et toniques.",
            "Fruits rouges et sucrés : Critical Berry, Fruit Haze, Bubble Gum — profils gourmands.",
            "Pin, bois, floral : Snow White — profil plus enveloppant, souvent apprécié le soir.",
          ]),
        ],
      },
      {
        heading: "Small buds et trim : les bons plans",
        blocks: [
          p("Les small buds sont les petites têtes récoltées sur les mêmes plants que les grosses : même génétique, même culture, prix plus doux. Le trim rassemble les petites feuilles résineuses et mini-buds issus de la manucure : il se vaporise comme une fleur, avec un rendu plus léger, à prix très accessible."),
          p("Nos small buds (Californienne Indoor, Royal Dwarf) sont proposées en force Maxi, réservée aux adultes habitués. Le Trim Premium Indoor est vendu par lots de 10, 50 et 100 g."),
        ],
      },
      {
        heading: "Notre méthode de sélection",
        blocks: [
          p("Chaque variété est goûtée et validée par nos soins avant d'entrer au catalogue, puis chaque lot est analysé par un laboratoire indépendant (THC < 0,3 %). Nous conservons les fleurs à 20 °C dans des sachets hermétiques biphase, y compris dans nos distributeurs automatiques. Et nous répondons à vos questions sur WhatsApp avant l'achat."),
        ],
      },
    ],
    faq: [
      { q: "Quelle fleur CBD pour débuter ?", a: "Une fleur en force Classique au profil doux et fruité : Fruit Haze ou Cali Fruit Indoor. Commencez par 1 g pour tester les arômes et votre sensibilité." },
      { q: "Pourquoi certaines fleurs sont-elles plus chères ?", a: "Le mode de culture (indoor et hydroponie coûtent plus cher que la serre), la génétique, le travail de manucure et le taux de CBD expliquent les écarts. Le prix au gramme baisse sur les formats 10 g." },
      { q: "Une fleur à 24 % de CBD est-elle plus « forte » qu'une 18 % ?", a: "Plus concentrée en CBD, oui. Mais le ressenti dépend aussi des terpènes, de la quantité utilisée et de votre sensibilité. Les forces 2, 3 et Maxi, enrichies en cannabinoïdes, vont plus loin que la fleur au naturel." },
    ],
    relatedProducts: ["super-lemon-haze-hydro-usa", "cali-fruit-indoor", "fruit-haze", "trim-premium-indoor"],
    relatedGuides: ["comprendre-les-forces-cbd", "fleur-ou-resine-cbd", "vaporiser-cbd-guide-pratique"],
    keywords: ["choisir fleur cbd", "fleur cbd indoor", "fleur cbd hydroponie", "meilleure fleur cbd", "fleur cbd débutant", "small buds cbd"],
  },
  {
    slug: "fleur-ou-resine-cbd",
    title: "Fleur ou résine de CBD : différences et conseils",
    description:
      "Fleur, résine, hash, pollen : comprenez les différences de fabrication, de texture, d'arômes et d'usage pour choisir le produit CBD qui vous correspond.",
    category: "Bien choisir",
    publishedAt: "2026-11-08",
    readingMinutes: 6,
    intro:
      "La fleur est la matière brute ; la résine en est le concentré. Entre les deux, une différence de texture, d'intensité aromatique et de manière de consommer. Voici comment trancher.",
    sections: [
      {
        heading: "La fleur : la plante telle quelle",
        blocks: [
          p("La fleur de CBD est la tête séchée du chanvre, manucurée et conservée. Elle offre le profil aromatique le plus fidèle à la variété et se vaporise facilement, à basse température. Son taux de CBD naturel se situe généralement entre 10 et 25 % selon les génétiques."),
        ],
      },
      {
        heading: "La résine : les trichomes concentrés",
        blocks: [
          p("La résine (hash) est obtenue en séparant les trichomes — ces glandes résineuses riches en cannabinoïdes et terpènes — du reste du végétal, puis en les pressant. Résultat : un produit plus concentré (35 à 45 % de CBD pour nos références Classique) et plus compact."),
          p("La qualité dépend surtout de la finesse de filtration. Notre 3X Filtré est tamisé en trois passes (190, 120 puis 73 microns) : il ne reste que les têtes de trichomes, sans matière végétale. L'Olivette Gold, pressée à partir d'un pollen tamisé premium, offre une texture grasse et friable caractéristique des pollens frais."),
        ],
      },
      {
        heading: "Pollen, hash, résine pressée : le vocabulaire",
        blocks: [
          ul([
            "Pollen : tamisage à sec, poudre de trichomes légèrement compactée, souvent dorée et friable.",
            "Hash / résine : pollen pressé et travaillé, plus compact, du brun clair au brun foncé.",
            "Résine traditionnelle (type Beldia) : robe brune, texture compacte, notes terreuses et épicées.",
            "Résines filtrées (3X) : pureté élevée, grain fin, arômes nets.",
          ]),
        ],
      },
      {
        heading: "Comparatif rapide",
        blocks: [
          table(
            ["", "Fleur", "Résine"],
            [
              ["Concentration CBD", "10 – 25 % (naturel)", "35 – 45 % et plus"],
              ["Arômes", "Fidèles à la variété, très lisibles", "Plus profonds, terreux, épicés"],
              ["Texture", "Têtes à effriter", "Bloc à chauffer légèrement et émietter"],
              ["Usage", "Vaporisation", "Vaporisation (chambre pour concentrés)"],
              ["Prix au gramme", perGramRange("fleurs"), perGramRange("resines")],
              ["Conservation", "Plusieurs mois en sachet hermétique", "Très bonne, peu sensible au séchage"],
            ],
          ),
        ],
      },
      {
        heading: "Lequel choisir ?",
        blocks: [
          p("Vous aimez découvrir des profils aromatiques variés, vous vaporisez à basse température : la fleur est votre terrain de jeu. Vous recherchez quelque chose de plus concentré, compact, facile à conserver et à doser au gramme près : la résine s'impose. Beaucoup de nos clients alternent selon le moment."),
          p("Dans tous les cas, les mêmes règles s'appliquent : réservé aux adultes, à aborder avec de petites quantités, sans conduire après usage."),
        ],
      },
    ],
    faq: [
      { q: "La résine est-elle plus « forte » que la fleur ?", a: "Elle est plus concentrée en CBD, donc une plus petite quantité suffit. Le ressenti dépend de la force choisie et de votre sensibilité." },
      { q: "Comment utiliser une résine de CBD ?", a: "Chauffez-la quelques secondes entre les doigts pour l'assouplir, émiettez-la, puis vaporisez-la (chambre pour concentrés ou tampon de dégommage). Elle n'est destinée ni à la combustion ni à un usage alimentaire." },
      { q: "Qu'est-ce qu'une résine triple filtrée ?", a: "Une résine passée au tamis trois fois (190, 120, 73 µ) pour ne garder que les trichomes : pureté proche de 99 %, aucun déchet végétal." },
    ],
    relatedProducts: ["3x-filtre", "olivette-gold", "beldia", "super-lemon-haze-hydro-usa"],
    relatedGuides: ["piatella-cbd-c-est-quoi", "comment-choisir-fleur-cbd", "vaporiser-cbd-guide-pratique", "comprendre-les-forces-cbd"],
    keywords: ["fleur ou résine cbd", "différence hash fleur cbd", "pollen cbd", "résine cbd filtrée", "hash cbd"],
  },
  {
    slug: "piatella-cbd-c-est-quoi",
    title: "Piatella CBD : c'est quoi, comment l'utiliser ?",
    description:
      "D'où vient la Piatella, comment reconnaître cette résine à la texture fondante, comment l'utiliser et la conserver : le guide CBDoux, sans jargon.",
    category: "Bien choisir",
    publishedAt: "2026-11-16",
    updatedAt: "2026-12-17",
    families: ["resines"],
    readingMinutes: 5,
    intro:
      "Piatella : le mot revient partout dans l'univers de la résine. Derrière ce nom venu de la scène barcelonaise du hash, une texture souple, presque fondante, et une aromatique généreuse. Voici ce qu'il faut savoir avant d'en commander.",
    sections: [
      {
        heading: "D'où vient le nom « Piatella » ?",
        blocks: [
          p("La Piatella (on écrit aussi « piattella ») est née à Barcelone. Des artisans y ont popularisé un affinage à froid : une résine extraite à l'eau glacée, sans solvant, est séchée puis conservée plusieurs semaines au frais, entre 4 et 10 °C environ, à l'abri de l'air. Sans jamais être chauffée, elle passe d'une texture sableuse à une pâte souple, presque crémeuse."),
          p("Le terme a ensuite voyagé. Dans l'univers du CBD, il désigne aujourd'hui des résines travaillées dans cet esprit — texture malléable, aromatique marquée — sans qu'il existe de définition officielle. Les procédés varient d'un fabricant à l'autre : c'est l'analyse de laboratoire, et non le nom, qui renseigne sur ce que contient réellement une résine."),
        ],
      },
      {
        heading: "Comment reconnaître une Piatella",
        blocks: [
          ul([
            "Une robe claire à brun doré, souvent plus pâle qu'une résine pressée classique.",
            "Une texture souple, qui se travaille entre les doigts sans partir en poudre.",
            "Une coupe nette, au cœur finement granuleux ou crémeux.",
            "Un parfum présent dès l'ouverture du sachet.",
          ]),
          p("Notre Piatella présente une robe brun doré et un cœur finement granuleux, à la texture généreuse, presque fondante : nous la montrons en vidéo sur sa fiche produit."),
        ],
      },
      {
        heading: "Piatella, 3X Filtré, Olivette, Beldia : quelles différences ?",
        blocks: [
          table(
            ["Résine", "Ce qui la caractérise", "Texture"],
            [
              ["Piatella", "Résine à la texture travaillée, dans l'esprit des affinages à froid", "Souple, fondante"],
              ["3X Filtré", "Tamisage à sec en trois passes : 190, 120 puis 73 microns", "Fine, homogène"],
              ["Olivette Gold", "Pollen tamisé puis pressé en boules", "Friable et grasse"],
              ["Beldia", "Résine pressée à l'ancienne, de caractère", "Compacte"],
            ],
          ),
          p("Le mot « beldia » vient de l'arabe marocain, où il désigne ce qui est « du pays », traditionnel : on l'emploie pour les résines travaillées à l'ancienne."),
        ],
      },
      {
        heading: "Comment l'utiliser",
        blocks: [
          p("Comme toutes nos résines, la Piatella est destinée à la vaporisation, dans une chambre pour concentrés ou avec un tampon de dégommage. Elle n'est destinée ni à la combustion ni à un usage alimentaire."),
          ul([
            "Prélevez une très petite quantité : notre Piatella est proposée en Force Maxi, l'enrichissement le plus élevé de la gamme.",
            "Montez progressivement en température.",
            "Attendez 15 à 30 minutes avant toute nouvelle prise.",
            "Ne conduisez pas après usage.",
          ]),
        ],
      },
      {
        heading: "Comment la conserver",
        blocks: [
          p("Une résine souple craint la chaleur et l'air. Gardez-la dans son sachet hermétique, à l'abri de la lumière, autour de 20 °C, et refermez bien après chaque utilisation : elle conserve ainsi sa texture et ses arômes plusieurs mois."),
        ],
      },
    ],
    faq: [
      { q: "C'est quoi, la Piatella ?", a: "Une résine à la texture souple, presque crémeuse, née à Barcelone : elle est extraite à l'eau glacée, sans solvant, puis affinée plusieurs semaines au froid. Dans le CBD, le mot désigne les résines travaillées dans cet esprit." },
      { q: "Quel est le prix de la Piatella CBD ?", a: `Chez CBDoux, la Piatella se vend au gramme, ${prix("piatella")} sur le plus grand format. Le détail des formats figure sur sa fiche produit.` },
      { q: "La Piatella est-elle plus forte qu'une autre résine ?", a: "Le nom ne dit rien de la concentration : ce sont la force et l'analyse qui comptent. Chez CBDoux, la Piatella est proposée en Force Maxi, réservée aux adultes habitués." },
      { q: "La Piatella CBD est-elle légale ?", a: "Oui, comme toute résine de CBD dont le THC reste inférieur à 0,3 %. Nos lots sont analysés." },
      { q: "Piatella ou 3X Filtré : que choisir ?", a: "Le 3X Filtré existe en force Classique, 2 et 3 : c'est le bon choix pour découvrir la résine. La Piatella, en Force Maxi, s'adresse aux adultes habitués qui recherchent une texture souple et une résine très concentrée." },
    ],
    relatedProducts: ["piatella", "beldia", "3x-filtre", "olivette-gold"],
    relatedGuides: ["resines-cbd-pollen-kief-filtre-ice-o-lator", "3x-filtre-cbd-c-est-quoi", "comprendre-les-forces-cbd"],
    keywords: ["piatella cbd", "piatella c'est quoi", "résine piatella", "piattella", "prix piatella cbd", "beldia cbd", "résine cbd premium"],
  },
  {
    slug: "3x-filtre-cbd-c-est-quoi",
    title: "3x filtré CBD : c'est quoi, comment c'est fait ?",
    description:
      "Que veut dire « 3x filtré » pour une résine de CBD ? Les trois tamisages (190, 120 et 73 microns), la texture, les différences avec le pollen et l'ice o lator.",
    category: "Bien choisir",
    publishedAt: "2026-12-17",
    readingMinutes: 5,
    families: ["resines"],
    intro:
      "« 3x filtré » : la mention figure sur beaucoup de résines de CBD, rarement avec une explication. Elle décrit une méthode de fabrication, le tamisage à sec répété trois fois, et dit quelque chose de la propreté de la résine. Voici ce qu'elle veut dire, et ce qu'elle ne dit pas.",
    sections: [
      {
        heading: "Ce que veut dire « 3x filtré »",
        blocks: [
          p("Une résine de CBD est faite des trichomes de la fleur de chanvre : de minuscules glandes en forme de champignon, où la plante concentre ses cannabinoïdes et ses terpènes. Pour les récolter sans solvant, on frotte ou on secoue les fleurs séchées au-dessus d'un tamis : les têtes de trichomes passent à travers les mailles, la matière végétale reste dessus. C'est le tamisage à sec."),
          p("« 3x filtré » signifie que cette poudre a été tamisée trois fois, à travers des mailles de plus en plus fines. À chaque passage, il reste un peu moins de débris de feuilles et de tiges, et la part des têtes de trichomes augmente."),
        ],
      },
      {
        heading: "Les trois tamisages, étape par étape",
        blocks: [
          p("Les mailles se mesurent en microns : un micron vaut un millième de millimètre. Pour notre 3X Filtré, elles sont de 190, 120 puis 73 microns."),
          table(
            ["Passage", "Maille", "Ce qu'il fait"],
            [
              ["Premier", "190 microns", "Il écarte les fragments de feuilles et de fleurs les plus gros"],
              ["Deuxième", "120 microns", "Il retient les débris végétaux plus fins"],
              ["Troisième", "73 microns", "Le plus serré : il affine le tri autour de la taille des têtes de trichomes"],
            ],
          ),
          p("Le nombre de passages et la taille des mailles varient d'un fabricant à l'autre. La poudre obtenue peut être vendue telle quelle, on parle alors de pollen, ou pressée en bloc."),
        ],
      },
      {
        heading: "Comment reconnaître un bon 3x filtré",
        blocks: [
          ul([
            "Une couleur claire et régulière, du blond au brun doré, sans reflets verts : le vert trahit la matière végétale.",
            "Une texture fine et homogène, qui s'effrite facilement.",
            "Un parfum net dès l'ouverture du sachet.",
            "Une analyse de laboratoire qui donne le taux de CBD et confirme un THC inférieur à 0,3 %.",
          ]),
          p("« 3x » n'est pas une norme : rien n'oblige un vendeur à prouver ses trois tamisages. C'est l'analyse du lot, et non la mention, qui dit ce que contient la résine. [Lire une analyse de laboratoire](/guides/lire-analyse-laboratoire-coa)."),
        ],
      },
      {
        heading: "3x filtré, pollen, ice o lator : quelles différences ?",
        blocks: [
          table(
            ["Résine", "Méthode", "Texture"],
            [
              ["Pollen (ou kief)", "Tamisage à sec, non pressé", "Poudre ou pépites blondes"],
              ["Résine pressée", "Pollen tamisé, puis pressé", "Bloc ou boule, du blond au brun"],
              ["3x filtré", "Tamisage à sec en trois passages", "Fine, homogène, facile à effriter"],
              ["Ice o lator", "Eau glacée et sacs filtrants", "Du sable blond à la pâte souple"],
              ["Piatella", "Résine à l'eau glacée, affinée au froid", "Souple, fondante"],
            ],
          ),
          p("Pour aller plus loin : [toutes les résines de CBD expliquées](/guides/resines-cbd-pollen-kief-filtre-ice-o-lator)."),
        ],
      },
      {
        heading: "Comment l'utiliser et le conserver",
        blocks: [
          p("Comme toutes nos résines, le 3X Filtré est destiné à la vaporisation, dans une chambre pour concentrés ou avec un tampon de dégommage. Il n'est destiné ni à la combustion ni à un usage alimentaire."),
          p("Gardez-le dans son sachet hermétique, à l'abri de la lumière et de la chaleur, autour de 20 °C : il conserve sa texture et ses arômes plusieurs mois."),
        ],
      },
      {
        heading: "Notre 3X Filtré",
        blocks: [
          p(`Le nôtre est tamisé à 190, 120 puis 73 microns. Il existe en force Classique (40 % de CBD), en Force 2 et en Force 3, ces deux dernières étant enrichies en cannabinoïdes. Il se vend au gramme ou par 10 g, ${prix("3x-filtre")} : [voir la fiche du 3X Filtré](/produit/3x-filtre).`),
        ],
      },
    ],
    faq: [
      { q: "Comment est fait le 3x filtré ?", a: "Par tamisage à sec : les fleurs séchées sont tamisées trois fois, à travers des mailles de plus en plus fines (190, 120 puis 73 microns pour le nôtre), pour garder surtout les têtes de trichomes. Aucun solvant n'est utilisé." },
      { q: "Le 3x filtré est-il plus fort qu'une autre résine ?", a: "Le tamisage ne change pas la force : il écarte la matière végétale. Chez CBDoux, la force (Classique, 2 ou 3) est indiquée à part, et la force Classique du 3X Filtré affiche 40 % de CBD." },
      { q: "Le 3x filtré CBD est-il légal ?", a: "Oui, comme toute résine de CBD dont le THC reste inférieur à 0,3 %. Nos lots sont analysés en laboratoire." },
    ],
    relatedProducts: ["3x-filtre", "olivette-gold", "jaune-mousseux", "piatella"],
    relatedGuides: ["resines-cbd-pollen-kief-filtre-ice-o-lator", "piatella-cbd-c-est-quoi", "fleur-ou-resine-cbd"],
    keywords: ["3x filtré cbd", "3x filtré c'est quoi", "résine 3x filtré", "hash triple filtré", "résine cbd filtrée", "tamisage à sec"],
  },
  {
    slug: "resines-cbd-pollen-kief-filtre-ice-o-lator",
    title: "Résines de CBD : pollen, kief, filtré, ice o lator",
    description:
      "Pollen, kief, résine pressée, 3x filtré, ice o lator, Piatella, Beldia, jaune mousseux : comment chaque résine de CBD est faite et comment choisir la vôtre.",
    category: "Bien choisir",
    publishedAt: "2026-12-17",
    readingMinutes: 6,
    families: ["resines"],
    intro:
      "Pollen, kief, pressé, filtré, ice o lator, Piatella : le rayon des résines de CBD a son vocabulaire, et il est rarement expliqué. Tous ces noms désignent pourtant la même matière, les trichomes du chanvre, travaillée de façons différentes. Voici comment s'y retrouver.",
    sections: [
      {
        heading: "Une résine de CBD, c'est quoi ?",
        blocks: [
          p("Les trichomes sont les minuscules glandes qui couvrent la fleur de chanvre : c'est là que la plante concentre ses cannabinoïdes et ses arômes. Une résine rassemble ces trichomes, séparés du reste de la plante. Elle est donc plus concentrée qu'une fleur : nos fleurs au naturel affichent 18 à 24 % de CBD, nos résines 35 à 40 %."),
          p("Il existe deux grandes façons de séparer les trichomes : à sec, avec des tamis, ou à l'eau glacée. Ni l'une ni l'autre n'utilise de solvant."),
        ],
      },
      {
        heading: "Les résines tamisées à sec : pollen, kief, pressées, filtrées",
        blocks: [
          p("Le pollen est la poudre blonde obtenue en tamisant les fleurs séchées. Le mot n'a rien à voir avec le pollen des fleurs ; on dit aussi kief. Vendu tel quel, non pressé, il se présente en poudre ou en petites pépites friables."),
          p("Pressé, ce même pollen devient un bloc, une plaque ou une boule. La pression, parfois aidée d'une légère chaleur, soude les trichomes entre eux et fonce la couleur, du blond au brun."),
          p("Tamisé plusieurs fois à travers des mailles de plus en plus fines, il devient « filtré » : double, triple filtré. Moins de matière végétale, davantage de têtes de trichomes. [Notre guide du 3x filtré](/guides/3x-filtre-cbd-c-est-quoi) détaille la méthode."),
        ],
      },
      {
        heading: "Les résines à l'eau glacée : ice o lator et Piatella",
        blocks: [
          p("L'ice o lator, qu'on appelle aussi « bubble hash », s'obtient en brassant les fleurs dans de l'eau glacée. Le froid rend les trichomes cassants : ils se détachent et sont recueillis dans une série de sacs filtrants. Une fois séchée, la résine va du sable blond à la pâte souple."),
          p("La Piatella part de ce type de résine, affinée ensuite plusieurs semaines au froid, sans chauffage : elle prend une texture souple, presque crémeuse. [Notre guide de la Piatella](/guides/piatella-cbd-c-est-quoi) raconte son histoire."),
        ],
      },
      {
        heading: "Les noms de tradition : Beldia, jaune mousseux, ketama, libanais",
        blocks: [
          p("D'autres noms ne décrivent pas une méthode mais un style, hérité des régions qui ont fait l'histoire de la résine."),
          ul([
            "Beldia : en arabe marocain, « du pays ». Le mot désigne les résines travaillées à l'ancienne, pressées, brunes et compactes.",
            "Jaune mousseux : une résine blonde à la pâte claire et aérée, qui s'effrite sans effort.",
            "Ketama : du nom d'une région du Rif, au Maroc, pour des résines tamisées de style traditionnel.",
            "Libanais rouge : une résine pressée à la robe brun-rouge, dans le style de la vallée de la Bekaa.",
          ]),
          p("Dans le CBD, ces appellations ne sont pas réglementées : deux « Beldia » de deux vendeurs peuvent être très différentes. Fiez-vous à la photo, à la description et surtout à l'analyse de laboratoire."),
        ],
      },
      {
        heading: "Le tableau pour s'y retrouver",
        blocks: [
          table(
            ["Nom", "Comment c'est fait", "Aspect"],
            [
              ["Pollen, kief", "Tamisage à sec, non pressé", "Poudre ou pépites blondes"],
              ["Résine pressée", "Pollen tamisé, puis pressé", "Bloc, plaque ou boule, du blond au brun"],
              ["2x, 3x filtré", "Plusieurs tamisages, mailles de plus en plus fines", "Fine, homogène"],
              ["Ice o lator", "Eau glacée et sacs filtrants", "Du sable blond à la pâte souple"],
              ["Piatella", "Résine à l'eau glacée, affinée au froid", "Souple, fondante"],
              ["Beldia", "Pressée, style traditionnel", "Brune, compacte"],
              ["Jaune mousseux", "Résine blonde aérée", "Claire, légère, friable"],
            ],
          ),
        ],
      },
      {
        heading: "Comment choisir",
        blocks: [
          ul([
            "Pour découvrir la résine : une référence en force Classique, comme le 3X Filtré ou l'Olivette Gold.",
            "Pour une texture souple : la Piatella. Pour une résine blonde facile à émietter : le Jaune Mousseux. Ces deux références, comme la Beldia, sont en force Maxi, réservée aux adultes habitués.",
            `Pour un prix au gramme plus bas : les pollens et résines vendus sur commande, à partir de ${ON_ORDER_MIN_GRAMS} g.`,
          ]),
          p("Toutes nos résines sont destinées à la vaporisation, dans une chambre pour concentrés, et non à la combustion ni à un usage alimentaire. [Voir les résines en stock](/resines-cbd) ou [les résines sur commande](/sur-commande)."),
        ],
      },
    ],
    faq: [
      { q: "Quelle est la différence entre pollen et résine de CBD ?", a: "Le pollen est une résine non pressée : la poudre de trichomes obtenue par tamisage. Une fois pressé, il devient un bloc de résine. C'est la même matière, sous deux formes." },
      { q: "Le kief et le pollen, c'est la même chose ?", a: "Oui : les deux mots désignent la poudre de trichomes tamisée à sec." },
      { q: "Une résine de CBD est-elle plus forte qu'une fleur ?", a: "Elle est plus concentrée, puisqu'elle rassemble les trichomes : nos résines au naturel affichent 35 à 40 % de CBD, nos fleurs 18 à 24 %. On en utilise donc une plus petite quantité." },
      { q: "Les résines de CBD sont-elles légales ?", a: "Oui, dès lors que leur taux de THC reste inférieur à 0,3 %. Nos lots sont analysés en laboratoire." },
    ],
    relatedProducts: ["jaune-mousseux", "olivette-gold", "beldia", "3x-filtre"],
    relatedGuides: ["3x-filtre-cbd-c-est-quoi", "piatella-cbd-c-est-quoi", "fleur-ou-resine-cbd"],
    keywords: ["résine cbd", "pollen cbd", "kief cbd", "ice o lator cbd", "beldia cbd", "jaune mousseux cbd", "hash cbd", "types de résine cbd"],
  },
  {
    slug: "small-buds-trim-cbd-c-est-quoi",
    title: "Small buds et trim CBD : c'est quoi, pourquoi moins cher ?",
    description:
      "Small buds et trim : les petites têtes et les chutes de manucure d'une fleur de CBD. Ce qui les distingue des grosses têtes, leur prix, comment les choisir.",
    category: "Bien choisir",
    publishedAt: "2026-12-17",
    readingMinutes: 5,
    families: ["small-buds"],
    intro:
      "Sur une même plante de chanvre, toutes les fleurs ne se ressemblent pas. Les plus grosses têtes partent au prix fort ; les petites, les small buds, et les chutes de manucure, le trim, coûtent nettement moins cher. Ce n'est pas un produit au rabais : c'est la même plante, dans un autre format.",
    sections: [
      {
        heading: "Les small buds : les petites têtes de la plante",
        blocks: [
          p("Une plante de chanvre porte ses plus grosses têtes au sommet des branches, là où la lumière arrive le mieux, et des têtes plus petites en dessous. Ces petites têtes, les small buds (« petits bourgeons », en anglais), sont récoltées sur les mêmes plants : même variété, même culture, mêmes trichomes."),
          p("Elles sont séparées des grosses têtes au moment du tri, après le séchage et la manucure. On les appelle aussi « pops » ou « popcorn », pour leur taille."),
        ],
      },
      {
        heading: "Pourquoi sont-elles moins chères ?",
        blocks: [
          p("Pour une raison d'apparence, pas de composition. Une grosse tête bien dessinée se vend plus cher ; une petite tête, moins recherchée, se vend moins cher. À variété et culture égales, le taux de CBD est du même ordre, parfois un peu plus bas : seule l'analyse du lot donne le chiffre exact."),
        ],
      },
      {
        heading: "Le trim : les chutes de manucure",
        blocks: [
          p("La manucure consiste à couper les petites feuilles qui entourent la fleur. Ces chutes, petites feuilles résineuses, pistils et mini-têtes, forment le trim. Il porte des trichomes, mais contient plus de matière végétale qu'une fleur."),
          p("C'est le format le moins cher. Son rendu est plus léger et plus herbacé que celui d'une fleur, et il se vend en lot plutôt qu'au gramme."),
        ],
      },
      {
        heading: "Grosses têtes, small buds, trim : le comparatif",
        blocks: [
          table(
            ["", "Grosses têtes", "Small buds", "Trim"],
            [
              ["Ce que c'est", "Les têtes du sommet des branches", "Les petites têtes de la même plante", "Les chutes de manucure"],
              ["Aspect", "Têtes larges et denses", "Petites têtes entières", "Petites feuilles et fragments"],
              ["Prix", "Le plus élevé", "Plus doux", "Le plus bas"],
            ],
          ),
        ],
      },
      {
        heading: "Comment les utiliser",
        blocks: [
          p("Comme une fleur : small buds et trim sont destinés à la vaporisation, et non à la combustion ni à un usage alimentaire. Les petites têtes s'émiettent facilement. [Notre guide de la vaporisation](/guides/vaporiser-cbd-guide-pratique) donne les températures et les bons gestes."),
        ],
      },
      {
        heading: "Nos small buds et notre trim",
        blocks: [
          ul([
            `En stock : la Californienne Indoor Small Buds (${prix("californienne-indoor-small-buds")}), la Royal Dwarf Small Buds (${prix("royal-dwarf-small-buds")}) et les Mango Pops (${prix("mango-pops")}), toutes trois en force Maxi, réservée aux adultes habitués.`,
            `En stock aussi : le Trim Premium Indoor, en CBD classique, vendu en lot (${prix("trim-premium-indoor")}).`,
            `Sur commande, à partir de ${ON_ORDER_MIN_GRAMS} g : des small buds de plusieurs variétés et un trim, en CBD classique, livrés sous ${ON_ORDER_DELAY} environ.`,
          ]),
          p("[Voir les fleurs en stock](/fleurs-cbd), [la section Sur commande](/sur-commande) ou, pour comparer les prix au gramme de tout le catalogue, [notre sélection « CBD pas cher »](/cbd-pas-cher)."),
        ],
      },
    ],
    faq: [
      { q: "Les small buds sont-elles de moins bonne qualité ?", a: "Non : elles viennent des mêmes plants que les grosses têtes. Elles sont simplement plus petites, donc moins recherchées et moins chères." },
      { q: "Quelle différence entre small buds et trim ?", a: "Les small buds sont de vraies fleurs, en petit format. Le trim rassemble les chutes de manucure : petites feuilles résineuses, pistils et mini-têtes. Il contient plus de matière végétale et coûte moins cher." },
      { q: "Les small buds contiennent-elles moins de CBD ?", a: "Le taux est du même ordre que celui des grosses têtes de la même variété, parfois un peu plus bas. Seule l'analyse du lot donne le chiffre exact." },
    ],
    relatedProducts: ["californienne-indoor-small-buds", "royal-dwarf-small-buds", "mango-pops", "trim-premium-indoor"],
    relatedGuides: ["comment-choisir-fleur-cbd", "comprendre-les-forces-cbd", "conserver-fleurs-resines-cbd"],
    keywords: ["small buds cbd", "small buds c'est quoi", "trim cbd", "trim cbd c'est quoi", "petites têtes cbd", "popcorn buds cbd", "fleur cbd pas cher"],
  },
  {
    slug: "moon-rock-ice-rock-cbd-c-est-quoi",
    title: "Moon rock et ice rock CBD : c'est quoi exactement ?",
    description:
      "Moon rock, ice rock : des fleurs de CBD enrobées d'extrait, puis de pollen ou de cristaux. Fabrication, différences, concentration et précautions d'usage.",
    category: "Bien choisir",
    publishedAt: "2026-12-17",
    readingMinutes: 4,
    families: ["rocks"],
    intro:
      "Une petite roche brune et poudrée pour l'un, blanche et givrée pour l'autre : le moon rock et l'ice rock ne ressemblent à aucune autre fleur de CBD. Ce sont des fleurs enrobées, parmi les produits les plus concentrés du rayon. Voici comment ils sont faits, et à qui ils s'adressent.",
    sections: [
      {
        heading: "Un moon rock, c'est quoi ?",
        blocks: [
          p("Un moon rock (« pierre de lune ») est une tête de fleur de CBD travaillée en trois couches : la fleur au centre, un enrobage d'extrait de chanvre, puis une dernière couche de pollen, la poudre de trichomes, dans laquelle la tête est roulée. Le résultat est une petite roche dense, à l'aspect poudré."),
        ],
      },
      {
        heading: "Et un ice rock ?",
        blocks: [
          p("Le principe est le même, mais la dernière couche change : la fleur enrobée d'extrait est roulée dans des cristaux de CBD. D'où son aspect blanc et givré, qui lui vaut son nom de « roche de glace »."),
          p("Il existe aussi des ice rocks au CBG ou au CBN : la recette ajoute alors l'un de ces deux autres cannabinoïdes du chanvre."),
        ],
      },
      {
        heading: "Quelle concentration ?",
        blocks: [
          p("C'est ce qui les distingue. En additionnant la fleur, l'extrait et le pollen ou les cristaux, la teneur annoncée par les producteurs dépasse nettement celle d'une fleur ou d'une résine : 60 à 70 % de CBD pour les références que nous proposons."),
          p("Deux précisions. Ces chiffres sont ceux du producteur : demandez-nous l'analyse du lot. Et concentré en CBD ne veut pas dire chargé en THC : comme tout produit au CBD vendu en France, un moon rock doit rester sous 0,3 % de THC."),
        ],
      },
      {
        heading: "Comment les utiliser",
        blocks: [
          p("Avec parcimonie. Un moon rock ou un ice rock se détache en petits fragments, à la main ou avec une lame plutôt qu'au grinder, que l'enrobage encrasse. Ils sont destinés à la vaporisation, dans une chambre pour concentrés, et non à la combustion ni à un usage alimentaire."),
          ul([
            "Commencez par une très petite quantité.",
            "Attendez 15 à 30 minutes avant toute nouvelle prise.",
            "Ne conduisez pas après usage.",
          ]),
          p("Ces produits s'adressent aux adultes qui connaissent déjà le CBD. Pour une première commande, une fleur en force Classique est un meilleur point de départ."),
        ],
      },
      {
        heading: "Comment les conserver",
        blocks: [
          p("Dans leur sachet hermétique, à l'abri de la lumière et surtout de la chaleur, qui ramollit l'enrobage et le rend collant. Autour de 20 °C, ils gardent leur tenue et leurs arômes."),
        ],
      },
      {
        heading: "Où en trouver chez CBDoux",
        blocks: [
          p(`Nos moon rocks et ice rocks se vendent sur commande, à partir de ${ON_ORDER_MIN_GRAMS} g, et sont livrés sous ${ON_ORDER_DELAY} environ : [voir la section Sur commande](/sur-commande).`),
        ],
      },
    ],
    faq: [
      { q: "Quelle différence entre moon rock et ice rock ?", a: "La dernière couche : du pollen pour le moon rock, brun et poudré ; des cristaux de CBD pour l'ice rock, blanc et givré." },
      { q: "Un moon rock CBD est-il légal ?", a: "Oui, s'il respecte la réglementation française : un taux de THC inférieur à 0,3 %. Demandez l'analyse du lot." },
      { q: "Un moon rock convient-il pour débuter ?", a: "Non. C'est un produit très concentré, réservé aux adultes qui connaissent déjà le CBD. Pour débuter, choisissez une fleur en force Classique." },
    ],
    relatedProducts: ["moon-rock", "ice-rock-cbd", "ice-rock-cbg", "ice-rock-cbn"],
    relatedGuides: ["comprendre-les-forces-cbd", "vaporiser-cbd-guide-pratique", "lire-analyse-laboratoire-coa"],
    keywords: ["moon rock cbd", "ice rock cbd", "moon rock c'est quoi", "ice rock c'est quoi", "moonrock cbd", "fleur cbd enrobée"],
  },
  {
    slug: "comprendre-les-forces-cbd",
    title: "Forces Classique, 2, 3 et Maxi : comprendre la gamme CBDoux",
    description:
      "Que signifient les forces Classique, 2, 3 et Maxi chez CBDoux ? Fleurs enrichies en cannabinoïdes, dosage progressif, précautions : choisir la bonne force.",
    category: "Utilisation",
    publishedAt: "2026-11-08",
    readingMinutes: 6,
    intro:
      "Nos fleurs et résines existent en plusieurs forces. Ce n'est pas un gadget marketing : c'est une échelle d'enrichissement en cannabinoïdes qui vous permet de choisir un ressenti adapté à votre expérience. Explications.",
    sections: [
      {
        heading: "Classique : la fleur au naturel",
        blocks: [
          p("La force Classique correspond à la fleur ou à la résine telle qu'elle sort de la culture et de la transformation, sans enrichissement. Taux de CBD naturel (18 à 24 % pour nos fleurs, 35 à 40 % pour nos résines). C'est la force que nous recommandons pour découvrir une variété ou pour un usage en journée."),
        ],
      },
      {
        heading: "Force 2 et Force 3 : enrichies en cannabinoïdes",
        blocks: [
          p("Une fleur « enrichie » (ou « boostée ») reçoit, après la récolte, un extrait de chanvre concentré en cannabinoïdes. La Force 2 est enrichie modérément, la Force 3 plus fortement. Le taux de THC reste inférieur à 0,3 %."),
          p("Le ressenti est plus présent et plus enveloppant. La Force 3 s'adresse aux consommateurs habitués ; nous déconseillons de conduire après usage, quelle que soit la force."),
        ],
      },
      {
        heading: "Force Maxi : l'enrichissement maximal",
        blocks: [
          p("La force Maxi est réservée à quelques références : des fleurs (Artic Blue, Mango Pops, small buds Californienne et Royal Dwarf) et des résines (Jaune Mousseux, Beldia, Piatella). C'est l'enrichissement en cannabinoïdes le plus élevé de notre gamme. Elle est réservée aux adultes habitués et déconseillée aux débutants."),
          ul([
            "Commencez par une très petite quantité.",
            "Attendez de ressentir les effets avant toute nouvelle prise (15 à 30 minutes en vaporisation).",
            "Ne conduisez pas et n'utilisez pas de machines après usage.",
            "En cas de doute, demandez-nous conseil avant l'achat.",
          ]),
          p("Les références en Force 3 et en force Maxi sont réunies sur une page : [notre sélection « CBD puissant »](/cbd-puissant)."),
        ],
      },
      {
        heading: "Start low, go slow",
        blocks: [
          quote("La bonne quantité est la plus petite qui vous convient."),
          p("Le ressenti varie selon la sensibilité, le poids, le moment de la journée et le mode de consommation. Une même fleur peut agir différemment d'une personne à l'autre. La règle d'or : commencer bas, augmenter lentement, et ne jamais consommer avant une activité exigeant de la vigilance."),
        ],
      },
      {
        heading: "Quelle force pour quel moment ?",
        blocks: [
          table(
            ["Force", "Pour qui", "Quand"],
            [
              ["Classique", "Découverte, usage régulier léger", "Journée, moments actifs"],
              ["Force 2", "Consommateurs occasionnels à réguliers", "Fin de journée, soirée"],
              ["Force 3", "Consommateurs habitués", "Soirée, sans conduite ensuite"],
              ["Maxi", "Adultes habitués uniquement", "Soirée calme, très petite quantité"],
            ],
          ),
        ],
      },
    ],
    faq: [
      { q: "Une fleur enrichie en cannabinoïdes est-elle légale ?", a: "Oui, dès lors que le THC reste inférieur à 0,3 % et que les cannabinoïdes utilisés sont autorisés en France (certains, comme le HHC, y sont interdits). Nos lots sont analysés." },
      { q: "La force Maxi est-elle adaptée à une première commande ?", a: "Non. Pour découvrir, choisissez la force Classique. La force Maxi est réservée aux adultes habitués." },
      { q: "Peut-on mélanger les forces ?", a: "Rien ne l'interdit, mais commencez toujours par la force la plus douce et attendez les effets avant d'aller plus loin." },
    ],
    relatedProducts: ["super-lemon-haze-hydro-usa", "snow-white", "californienne-indoor-small-buds", "beldia"],
    relatedGuides: ["cbd-et-conduite", "comment-choisir-fleur-cbd", "vaporiser-cbd-guide-pratique"],
    keywords: ["fleur cbd renforcée", "fleur cbd boostée", "force cbd", "cbd puissant", "dosage cbd fleur", "cbd débutant"],
  },
  {
    slug: "cbd-et-conduite",
    title: "CBD et test salivaire : faut-il éviter de conduire ?",
    description:
      "Peut-on conduire après avoir consommé du CBD ? Test salivaire, somnolence, délais : ce que dit la réglementation et nos recommandations.",
    category: "Réglementation",
    publishedAt: "2026-11-08",
    updatedAt: "2026-12-28",
    readingMinutes: 5,
    intro:
      "Le CBD est légal, mais conduire après en avoir consommé expose à deux risques distincts : une vigilance diminuée et un test salivaire positif au THC. Voici pourquoi nous déconseillons formellement de prendre le volant après usage.",
    sections: [
      {
        heading: "Le test salivaire ne fait pas la différence",
        blocks: [
          p("Les tests salivaires routiers recherchent le THC. Un produit CBD légal contient jusqu'à 0,3 % de THC : des traces suffisantes, selon la quantité consommée et la sensibilité du test, pour provoquer un résultat positif. En France, la conduite après usage de stupéfiants est sanctionnée dès lors que du THC est détecté, sans seuil minimal : la Cour de cassation l'a confirmé en juin 2023 pour les produits au CBD."),
          p("Même si vous êtes certain de n'avoir consommé que du CBD légal, la procédure (immobilisation, prise de sang de confirmation, éventuelles poursuites) est longue et incertaine. Le plus simple est de ne pas conduire."),
        ],
      },
      {
        heading: "Le taux de THC change le risque, sans l'annuler",
        blocks: [
          p("Le dépistage ne réagit pas au CBD lui-même : ce sont les traces de THC qui comptent. Une fleur proche du plafond légal de 0,3 % en apporte bien davantage qu'une variété à très faible teneur (moins de 0,01 % de THC). Avec cette dernière, le risque de dépistage positif est plus faible."),
          p("Plus faible ne veut pas dire nul. La quantité consommée, la régularité de l'usage et la sensibilité du test jouent aussi, et aucun produit ne permet de garantir un résultat négatif. Le taux de THC de chaque lot figure sur son certificat d'analyse : consultez-le avant de choisir, et ne prenez pas le volant après usage, quelle que soit la variété."),
          p("À l'inverse, un produit acheté en Suisse, où le chanvre est autorisé jusqu'à 1 % de THC, peut en contenir jusqu'à trois fois plus que le plafond français. Voir notre guide [CBD acheté en Suisse : peut-on le ramener en France ?](/guides/cbd-suisse-france-frontiere)"),
        ],
      },
      {
        heading: "Une vigilance qui peut baisser",
        blocks: [
          p("Le CBD peut entraîner une somnolence, en particulier aux forces élevées, en soirée ou en association avec la fatigue. Une baisse de vigilance au volant ou sur une machine est dangereuse, pour vous comme pour les autres."),
        ],
      },
      {
        heading: "Nos recommandations",
        blocks: [
          ul([
            "Ne conduisez pas et n'utilisez pas de machines après avoir consommé, même une petite quantité.",
            "Prévoyez votre consommation le soir, à domicile, sans trajet prévu ensuite.",
            "Les forces 3 et Maxi exigent encore plus de prudence : attendez le lendemain pour conduire.",
            "Conservez vos produits dans leur emballage d'origine avec la facture en cas de contrôle.",
          ]),
        ],
      },
      {
        heading: "Combien de temps attendre ?",
        blocks: [
          p("Il n'existe pas de délai officiel garanti. Le THC résiduel peut rester détectable dans la salive plusieurs heures après une inhalation. Par prudence, nous recommandons d'attendre au minimum une nuit complète avant de reprendre le volant."),
        ],
      },
    ],
    faq: [
      { q: "Le CBD est-il considéré comme un stupéfiant au volant ?", a: "Le CBD non, mais le THC qu'il peut contenir à l'état de traces oui. Un test salivaire positif au THC entraîne les mêmes conséquences qu'une consommation de cannabis." },
      { q: "Une fleur à très faible taux de THC évite-t-elle un test positif ?", a: "Elle réduit le risque, sans l'éliminer. Le dépistage recherche le THC : moins une variété en contient (moins de 0,01 % pour les plus basses), moins il y a de chances qu'il soit détecté. Aucun produit ne garantit un test négatif, et nous déconseillons toujours de conduire après usage." },
      { q: "Puis-je conduire après une huile CBD cutanée ?", a: "Nos huiles sont à usage cutané ; elles ne sont pas conçues pour être absorbées comme un produit inhalé. Par principe de prudence, restez attentif à votre état avant toute conduite." },
      { q: "Que faire en cas de contrôle positif ?", a: "Restez calme, présentez votre facture et l'emballage du produit, et demandez la prise de sang de confirmation. Un avocat pourra vous accompagner si des poursuites sont engagées." },
    ],
    relatedProducts: ["snow-white", "3x-filtre"],
    relatedGuides: ["cbd-legal-france", "cbd-suisse-france-frontiere", "comprendre-les-forces-cbd"],
    keywords: ["cbd et conduite", "cbd test salivaire", "conduire après cbd", "cbd volant", "cbd contrôle routier"],
  },
  {
    slug: "cbd-suisse-france-frontiere",
    title: "CBD acheté en Suisse : peut-on le ramener en France ?",
    description:
      "Jusqu'à 1 % de THC en Suisse, 0,3 % en France : ce que risque un frontalier avec du CBD suisse, à la douane et au volant, et comment rester en règle.",
    category: "Réglementation",
    publishedAt: "2026-12-28",
    readingMinutes: 6,
    intro:
      "En Suisse, le chanvre est légal jusqu'à 1 % de THC. En France, le plafond est de 0,3 %. Entre les deux, un produit acheté légalement à La Chaux-de-Fonds ou au Locle devient un stupéfiant en passant la frontière. Voici ce que cela change pour les frontaliers du Haut-Doubs, à la douane comme au volant.",
    sections: [
      {
        heading: "Deux pays, deux seuils de THC",
        blocks: [
          p("En Suisse, un produit du chanvre n'est interdit qu'à partir de 1 % de THC, rappelle le portail officiel [ch.ch](https://ch.ch/fr/securite-et-droit/police/cannabis) : en dessous, fleurs, huiles et pommades sont autorisées. En France, l'arrêté du 30 décembre 2021 fixe la limite à 0,3 %."),
          table(
            ["", "Suisse", "France"],
            [
              ["Taux de THC autorisé", "moins de 1 %", "0,3 % au plus"],
              ["Fleurs et résines de CBD", "autorisées", "autorisées sous ce seuil"],
              ["Produit entre 0,3 % et 1 % de THC", "légal", "classé comme stupéfiant"],
            ],
          ),
          p("La conséquence tient en une phrase : ce n'est pas le lieu d'achat qui compte, c'est le taux de THC du produit."),
        ],
      },
      {
        heading: "Ramener du CBD suisse en France : ce que dit la règle",
        blocks: [
          p("Un CBD acheté en Suisse n'est admis en France que si son analyse affiche 0,3 % de THC au plus ; la règle française exige aussi qu'il provienne de variétés de chanvre autorisées. Au-dessus de 0,3 %, c'est un stupéfiant au sens de la loi française, même avec la facture d'une boutique suisse : il peut être saisi, et la personne qui le transporte poursuivie."),
          p("Les autorités suisses le disent elles-mêmes : un chanvre autorisé en Suisse peut être interdit dans les pays voisins, où le seuil est plus bas, et il faut se renseigner avant d'en emporter."),
          p("Côté formalités, la Suisse n'est pas dans l'Union européenne : au retour en voiture ou en train, les achats sont admis sans déclaration jusqu'à 300 € par personne, [indique la douane française](https://www.douane.gouv.fr/fiche/franchises-douanieres-et-fiscales-en-quantites-et-en-valeurs). Cette franchise ne rend pas légal un produit qui dépasse le seuil de THC."),
        ],
      },
      {
        heading: "Le vrai risque : le volant",
        blocks: [
          p("En France, le dépistage salivaire recherche le THC, et la conduite après usage de stupéfiants est sanctionnée dès qu'il est détecté, sans seuil minimal. Un produit suisse proche de 1 % de THC peut en apporter jusqu'à trois fois plus qu'un produit français au plafond de 0,3 %."),
          p("En Haute-Savoie, le parquet a signalé début 2025 que de plus en plus de conducteurs étaient mis en cause pour conduite après usage de stupéfiants alors qu'ils avaient consommé, factures à l'appui, du CBD acheté en Suisse, [rapporte 20 minutes](https://www.20min.ch/fr/story/haute-savoie-f-conducteurs-pinces-en-france-pour-du-cbd-achete-en-suisse-103278474) d'après Le Dauphiné Libéré. La facture ne change rien : c'est le THC détecté qui compte."),
          p("La règle vaut des deux côtés de la frontière. En Suisse aussi, il est interdit de conduire avec du THC dans le sang, même issu d'un chanvre autorisé. Notre guide [CBD et test salivaire](/guides/cbd-et-conduite) détaille le sujet ; notre conseil ne varie pas : ne conduisez pas après usage."),
        ],
      },
      {
        heading: "Vérifier un produit avant de passer la frontière",
        blocks: [
          ul([
            "Demandez le certificat d'analyse du lot : le taux de THC doit y être de 0,3 % au plus. [Comment lire une analyse de laboratoire](/guides/lire-analyse-laboratoire-coa).",
            "Ne vous fiez pas à l'étiquette « CBD » ni au nom de la variété : seul le chiffre de l'analyse compte.",
            "Gardez le produit dans son emballage d'origine, avec la facture et l'analyse.",
            "Sans analyse, ou avec un taux supérieur à 0,3 %, ne passez pas la frontière avec le produit.",
          ]),
        ],
      },
      {
        heading: "Et dans l'autre sens : du CBD français en Suisse ?",
        blocks: [
          p("Un produit conforme en France, à 0,3 % de THC au plus, est sous le seuil suisse de 1 %. Reste la douane suisse : au-delà de 150 francs de marchandises par personne et par jour, la TVA suisse est due, indique l'[Office fédéral de la douane et de la sécurité des frontières](https://www.bazg.admin.ch/fr/voyages-achats-importation-privee-en-suisse). Renseignez-vous auprès de lui avant de passer la frontière avec des produits du chanvre."),
          p("Nous n'expédions pas en Suisse : nos colis sont livrés en France métropolitaine."),
        ],
      },
      {
        heading: "Frontaliers du Haut-Doubs : le plus simple",
        blocks: [
          p("Le plus simple est d'acheter en France un produit vendu selon la règle française. Chez CBDoux, chaque lot est analysé par un laboratoire indépendant et son taux de THC reste sous 0,3 % : [consultez les analyses](/analyses-laboratoires)."),
          p(`Nos deux distributeurs sont ouverts 24 h/24, à l'heure où l'on rentre du travail comme en pleine nuit : à [Charquemont](/cbd/charquemont), à la Station Lavage Central, rue de la Vierge, et au [Russey](/cbd/le-russey), ${RUSSEY}. Chaque vente y est validée en direct par un membre de l'équipe. [Adresses et itinéraires](/distributeurs).`),
          p("Vous préférez être livré ? Nous livrons à domicile dans le Haut-Doubs, de Maîche au Russey, et jusqu'à [Morteau](/cbd/morteau) et [Villers-le-Lac](/cbd/villers-le-lac) à partir de 120 € d'achat. Partout ailleurs en France, Chronopost livre en 24 h : [modes et tarifs de livraison](/livraison)."),
        ],
      },
    ],
    faq: [
      { q: "Le CBD suisse est-il légal en France ?", a: "Seulement si son taux de THC ne dépasse pas 0,3 %. La Suisse autorise le chanvre jusqu'à 1 % de THC : entre 0,3 % et 1 %, un produit est légal en Suisse et classé comme stupéfiant en France." },
      { q: "Que risque-t-on à la douane avec du CBD acheté en Suisse ?", a: "Si le produit dépasse 0,3 % de THC, il peut être saisi et la personne qui le transporte poursuivie, même avec une facture. S'il respecte le seuil français, gardez l'emballage d'origine, la facture et l'analyse du lot pour le prouver." },
      { q: "Peut-on conduire en France après avoir consommé du CBD suisse ?", a: "Nous le déconseillons formellement, comme pour tout CBD. Le dépistage recherche le THC, sans seuil minimal, et un produit suisse peut en contenir jusqu'à trois fois plus qu'un produit conforme à la règle française." },
      { q: "CBDoux livre-t-il en Suisse ?", a: "Non. Nous livrons en France métropolitaine. Nos distributeurs de Charquemont et du Russey, dans le Haut-Doubs, sont ouverts 24 h/24." },
    ],
    relatedProducts: ["amnesia-haze-hydro", "super-lemon-haze-hydro-usa", "3x-filtre"],
    relatedGuides: ["cbd-legal-france", "cbd-et-conduite", "lire-analyse-laboratoire-coa"],
    keywords: ["cbd suisse france", "ramener cbd suisse en france", "cbd suisse douane", "cbd suisse 1 % thc", "cbd frontalier", "cbd suisse légal en france", "cbd la chaux-de-fonds", "cbd le locle"],
  },
  {
    slug: "conserver-fleurs-resines-cbd",
    title: "Conserver ses fleurs et résines de CBD : les bons gestes",
    description:
      "Lumière, humidité, température, sachets hermétiques : comment conserver fleurs et résines de CBD pour préserver arômes et fraîcheur pendant des mois.",
    category: "Utilisation",
    publishedAt: "2026-11-08",
    readingMinutes: 5,
    intro:
      "Une fleur mal conservée perd ses arômes en quelques semaines. Bien stockée, elle garde ses qualités plusieurs mois. Voici nos règles — les mêmes que celles appliquées dans nos distributeurs automatiques.",
    sections: [
      {
        heading: "Les quatre ennemis du CBD",
        blocks: [
          ul([
            "La lumière : les UV dégradent les cannabinoïdes et les terpènes. Préférez un contenant opaque, rangé dans un placard.",
            "L'air : l'oxygène oxyde les terpènes. Un sachet hermétique ou un bocal bien fermé limite les échanges.",
            "La chaleur : au-delà de 25 °C, les terpènes s'évaporent plus vite. Visez une température stable autour de 20 °C.",
            "L'humidité : trop humide, la fleur risque de moisir ; trop sèche, elle devient friable et perd ses arômes.",
          ]),
        ],
      },
      {
        heading: "Les sachets biphase : notre choix",
        blocks: [
          p("Nos produits sont conditionnés dans des sachets hermétiques équipés d'un régulateur d'humidité biphase (bidirectionnel) : il absorbe l'excès d'humidité ou en restitue si l'air est trop sec, pour maintenir un taux stable. C'est également ce que nous utilisons dans nos distributeurs 24/7, régulés à 20 °C."),
          p("Conservez simplement votre produit dans ce sachet d'origine, refermé soigneusement après chaque utilisation."),
        ],
      },
      {
        heading: "Ce qu'il ne faut pas faire",
        blocks: [
          ul([
            "Le réfrigérateur ou le congélateur : la condensation et le froid cassent les trichomes et altèrent la texture.",
            "Le sachet ouvert sur une étagère : perte d'arômes en quelques jours.",
            "Le plastique souple non hermétique : odeurs et échanges d'air.",
            "Une boîte au-dessus d'un radiateur ou dans une voiture au soleil.",
          ]),
        ],
      },
      {
        heading: "Combien de temps ?",
        blocks: [
          p("Dans de bonnes conditions, une fleur conserve l'essentiel de ses qualités 6 à 12 mois. La résine, plus stable, se garde encore plus longtemps. Signes d'une mauvaise conservation : odeur de foin ou de moisi, fleur qui tombe en poussière, couleur ternie."),
          p("Tenez toujours vos produits hors de portée des enfants et des animaux."),
        ],
      },
    ],
    faq: [
      { q: "Peut-on conserver une fleur de CBD dans un bocal en verre ?", a: "Oui, un bocal hermétique opaque ou rangé à l'abri de la lumière est une très bonne solution, idéalement avec un régulateur d'humidité." },
      { q: "Les résines se conservent-elles mieux que les fleurs ?", a: "Oui, leur structure compacte les rend moins sensibles à l'air et au séchage. Le sachet d'origine fermé reste la meilleure option." },
      { q: "Pourquoi vos distributeurs sont-ils régulés à 20 °C ?", a: "Parce qu'une température stable autour de 20 °C préserve les terpènes et évite la condensation, même en plein hiver dans le Haut-Doubs." },
    ],
    relatedProducts: ["amnesia-haze-hydro", "olivette-gold"],
    relatedGuides: ["vaporiser-cbd-guide-pratique", "cbd-haut-doubs-distributeurs-24h"],
    keywords: ["conserver fleur cbd", "conservation cbd", "sachet cbd", "durée conservation cbd", "humidité fleur cbd"],
  },
  {
    slug: "vaporiser-cbd-guide-pratique",
    title: "Vaporiser son CBD : températures et bons gestes",
    description:
      "Vaporisation à basse température, réglages, matériel, pourquoi éviter la combustion : le guide pratique pour vos fleurs et résines de CBD.",
    category: "Utilisation",
    publishedAt: "2026-11-08",
    readingMinutes: 5,
    intro:
      "Nos fleurs et résines sont destinées à la vaporisation — pas à la combustion, ni à un usage alimentaire. La méthode préserve les arômes et se maîtrise facilement. Mode d'emploi.",
    sections: [
      {
        heading: "Pourquoi éviter la combustion",
        blocks: [
          p("Brûler une fleur détruit une grande partie des terpènes et produit des substances de combustion indésirables. La vaporisation chauffe la matière sans la brûler : la vapeur libère les arômes, sans fumée. C'est la méthode que nous recommandons."),
        ],
      },
      {
        heading: "La vaporisation : températures indicatives",
        blocks: [
          table(
            ["Plage", "Rendu"],
            [
              ["160 – 180 °C", "Vapeur légère, arômes très nets (citron, fruits), ressenti doux"],
              ["180 – 200 °C", "Équilibre entre arômes et densité de vapeur"],
              ["200 – 220 °C", "Vapeur dense, notes plus chaudes et terreuses"],
            ],
          ),
          ul([
            "Effritez finement la fleur (grinder) pour une chauffe homogène.",
            "Remplissez la chambre sans tasser.",
            "Commencez bas et montez progressivement au fil de la session.",
            "Pour la résine, utilisez une chambre pour concentrés ou un tampon de dégommage ; émiettez-la et montez un peu en température.",
          ]),
        ],
      },
      {
        heading: "Bien choisir son matériel",
        blocks: [
          ul([
            "Un vaporisateur portable à herbes sèches avec réglage de température : le plus simple pour débuter.",
            "Une chambre ou une capsule pour concentrés si vous vaporisez de la résine.",
            "Un grinder pour un effritage régulier, une petite brosse pour vider la chambre après chaque session.",
            "Un nettoyage régulier : une chambre propre restitue mieux les arômes.",
          ]),
        ],
      },
      {
        heading: "Et l'infusion, la cuisine ?",
        blocks: [
          p("Depuis le 15 mai 2026, la France applique la réglementation européenne sur les nouveaux aliments : les denrées contenant du CBD — tisanes de fleurs, huiles à avaler, préparations culinaires — ne peuvent plus être vendues. Nous ne proposons donc pas nos fleurs, notre trim ni nos résines pour l'infusion ou la cuisine : ils sont destinés à la vaporisation."),
          p("Notre guide sur la réglementation du CBD en France fait le point complet sur ce changement."),
        ],
      },
      {
        heading: "Les précautions de base",
        blocks: [
          ul([
            "Réservé aux adultes ; déconseillé aux femmes enceintes ou allaitantes.",
            "Petites quantités pour commencer, surtout en Force 3 ou Maxi.",
            "Pas de conduite ni de machines après usage.",
            "Demandez l'avis d'un professionnel de santé si vous suivez un traitement.",
          ]),
        ],
      },
    ],
    faq: [
      { q: "Quel vaporisateur choisir pour débuter ?", a: "Un vaporisateur portable à herbes sèches avec réglage de température par paliers suffit largement. Vérifiez qu'il accepte aussi les concentrés si vous souhaitez vaporiser de la résine." },
      { q: "Peut-on infuser ou cuisiner vos fleurs et résines ?", a: "Nous ne les proposons pas pour cet usage. Depuis le 15 mai 2026, les denrées alimentaires contenant du CBD ne peuvent plus être vendues en France : nos fleurs et résines sont destinées à la vaporisation." },
      { q: "Combien de temps dure une session de vaporisation ?", a: "Quelques minutes suffisent. Les effets apparaissent rapidement et durent généralement 1 à 3 heures." },
    ],
    relatedProducts: ["amnesia-haze-hydro", "trim-premium-indoor", "3x-filtre"],
    relatedGuides: ["comprendre-les-forces-cbd", "conserver-fleurs-resines-cbd", "cbd-legal-france"],
    keywords: ["vaporiser cbd", "température vaporisation cbd", "vaporisateur cbd", "vaporiser résine cbd", "cbd sans combustion"],
  },
  {
    slug: "lire-analyse-laboratoire-coa",
    title: "Lire une analyse de laboratoire CBD (COA) : mode d'emploi",
    description:
      "CBD total, THC total, méthode HPLC, numéro de lot, laboratoire indépendant : apprenez à lire un certificat d'analyse (COA) pour acheter votre CBD en confiance.",
    category: "Qualité & analyses",
    publishedAt: "2026-11-08",
    readingMinutes: 6,
    intro:
      "Le certificat d'analyse (COA, Certificate of Analysis) est la carte d'identité d'un lot de CBD. Il prouve la teneur en cannabinoïdes et la conformité au seuil de THC. Voici comment le lire ligne par ligne.",
    sections: [
      {
        heading: "Qu'est-ce qu'un COA ?",
        blocks: [
          p("Un COA est un rapport émis par un laboratoire après analyse d'un échantillon précis. Il indique la méthode utilisée, la date, le nom du produit et les résultats pour chaque cannabinoïde recherché. Chez CBDoux, nous publions ces rapports sur la page Analyses laboratoires."),
        ],
      },
      {
        heading: "Les lignes à regarder en priorité",
        blocks: [
          ul([
            "THC total (Δ9-THC + THCA converti) : doit être inférieur à 0,3 %. C'est le critère légal.",
            "CBD total (CBD + CBDA converti) : la concentration réelle en cannabidiol du lot.",
            "La date et la référence de l'échantillon : un COA doit correspondre au lot vendu, pas à un lot d'il y a deux ans.",
            "Le laboratoire : indépendant du vendeur, identifiable, avec ses coordonnées.",
            "La méthode : HPLC (chromatographie liquide) ou GC (chromatographie gazeuse) — voir ci-dessous.",
          ]),
        ],
      },
      {
        heading: "HPLC ou GC : quelle différence ?",
        blocks: [
          p("La chromatographie liquide haute performance (HPLC) analyse l'échantillon à froid : elle distingue les formes acides (THCA, CBDA) des formes neutres (THC, CBD). La chromatographie gazeuse (GC-MS, GC-FID) chauffe l'échantillon, ce qui convertit les acides en formes neutres. Les deux sont fiables ; l'important est que le « total » soit calculé correctement."),
        ],
      },
      {
        heading: "Exemple : nos analyses",
        blocks: [
          p("Notre Critical Berry (analyse du 9 février 2026, laboratoire CBD-THC Lab, méthode HPLC) affiche 12,43 % de CBD total pour 0,22 % de THC total. Notre résine 3X Filtré : 9,56 % de CBD pour 0,24 % de THC. L'extrait de cannabinoïdes utilisé pour enrichir nos forces 2 et 3 (distillat) affiche 46,69 % de CBD et un THC non détecté (GC-MS)."),
          p("Le taux de CBD mesuré sur la fleur brute peut être inférieur au taux affiché sur certains sites concurrents : nous préférons publier des valeurs réelles et expliquer les forces d'enrichissement plutôt que d'afficher des pourcentages invérifiables."),
        ],
      },
      {
        heading: "Les signaux d'alerte",
        blocks: [
          ul([
            "Pas de COA disponible, ou un COA « sur demande » jamais envoyé.",
            "Un rapport sans date, sans laboratoire identifiable ou sans numéro de lot.",
            "Un THC total proche ou supérieur à 0,3 %.",
            "Des taux de CBD extravagants (« 60 % de CBD » sur une fleur brute).",
          ]),
        ],
      },
    ],
    faq: [
      { q: "Pourquoi le taux de CBD affiché sur l'analyse est-il différent de celui de la fiche produit ?", a: "La fiche produit indique la force (Classique = au naturel, Force 2/3 = enrichie en cannabinoïdes). L'analyse porte sur un échantillon précis d'un lot ; des variations entre lots sont normales." },
      { q: "Puis-je obtenir l'analyse d'un lot précis ?", a: "Oui, demandez-la via le formulaire de contact ou sur WhatsApp en indiquant le produit et la date d'achat." },
      { q: "Qu'est-ce que le THC « non détecté » (ND) ?", a: "Le laboratoire n'a pas trouvé de THC au-dessus de son seuil de détection. C'est le cas de notre distillat d'enrichissement." },
    ],
    relatedProducts: ["critical-berry-indoor-usa", "3x-filtre", "snow-white"],
    relatedGuides: ["cbd-legal-france", "comment-choisir-fleur-cbd"],
    keywords: ["analyse laboratoire cbd", "coa cbd", "certificat analyse cbd", "thc total", "hplc cbd", "cbd testé laboratoire"],
  },
  {
    slug: "livraison-cbd-discrete-france",
    title: "Livraison de CBD en France : discrète, rapide, suivie",
    description:
      "Comment se passe une commande CBDoux : colis neutre, sachets hermétiques, Chronopost en 24 h pour 5,99 € (offert dès 60 €), suivi du colis, retrait gratuit.",
    category: "Livraison",
    publishedAt: "2026-11-08",
    updatedAt: "2026-12-17",
    readingMinutes: 5,
    intro:
      "Commander du CBD en ligne doit être aussi simple et discret que n'importe quel achat. Voici, étape par étape, ce qui se passe entre votre clic et la réception de votre colis.",
    sections: [
      {
        heading: "1. La commande et le paiement",
        blocks: [
          p("Vous choisissez vos produits, leur force et leur format, puis vous indiquez vos coordonnées et votre mode de livraison. En un clic, votre récapitulatif nous est envoyé sur WhatsApp. Nous confirmons la disponibilité, puis nous vous adressons votre facture avec un lien de paiement sécurisé par carte bancaire (ou un RIB). Aucune donnée bancaire n'est saisie sur le site et le libellé bancaire est neutre."),
        ],
      },
      {
        heading: "2. La préparation",
        blocks: [
          p("Chaque produit est pesé et conditionné dans un sachet hermétique inodore avec régulateur d'humidité, puis glissé dans un colis neutre : aucune mention de CBD ni de CBDoux à l'extérieur. Les commandes passées avant 13 h (jours ouvrés) partent le jour même."),
        ],
      },
      {
        heading: "3. L'expédition : 5,99 €, livré en 24 h",
        blocks: [
          table(
            ["Mode", "Délai indicatif", "Tarif"],
            [
              ["Chronopost, partout en France métropolitaine", "24 h (jours ouvrés)", "5,99 € — offert dès 60 €"],
              ["À domicile par nos soins : Maîche, Charquemont, Le Russey et alentour", "Quelques heures, créneau convenu", "5,99 € — offerte dès 60 €"],
              ["À domicile par nos soins : Morteau, Villers-le-Lac, Orchamps-Vennes et alentour", "Quelques heures, créneau convenu", "Offerte, dès 120 € d'achat"],
              ["Retrait sur rendez-vous à Damprichard ou au Russey", "Dès le lendemain", "Gratuit"],
            ],
          ),
          p("Dès le départ du colis, vous recevez sur WhatsApp (ou par email) le numéro de suivi Chronopost. Le colis vous est remis contre signature."),
          p(`Les produits de la section [Sur commande](/sur-commande) ne sont pas en stock : nous les commandons pour vous et vous les recevez sous ${ON_ORDER_DELAY} environ.`),
        ],
      },
      {
        heading: "4. Dans le Haut-Doubs : retrait et livraison locale",
        blocks: [
          p("Si vous habitez autour de Damprichard, du Russey, de Charquemont ou de Maîche, vous pouvez retirer gratuitement votre commande sur rendez-vous (paiement par lien sécurisé ou sur place), ou choisir la livraison à domicile par nos soins, en quelques heures : 5,99 €, offerte dès 60 € d'achat. Plus loin — Morteau, Villers-le-Lac, Orchamps-Vennes, Pierrefontaine-les-Varans, Belleherbe —, nous livrons nous-mêmes à partir de 120 € d'achat, sans frais ; en dessous, c'est Chronopost qui livre. Et [nos distributeurs automatiques](/distributeurs) restent accessibles à toute heure."),
        ],
      },
      {
        heading: "En cas de problème",
        blocks: [
          p("Colis en retard, perdu ou abîmé ? Contactez-nous sous 48 h avec votre numéro de commande (et des photos en cas de casse). Nous ouvrons une réclamation auprès du transporteur et vous renvoyons votre commande ou vous remboursons. Nos conditions de retour et de rétractation sont détaillées dans nos CGV."),
        ],
      },
    ],
    faq: [
      { q: "Le colis est-il vraiment discret ?", a: "Oui : sachets hermétiques inodores, colis neutre sans mention du contenu, libellé bancaire neutre." },
      { q: "Combien coûte la livraison ?", a: "5,99 € en Chronopost, partout en France, et elle est offerte dès 60 € d'achat. Dans le Haut-Doubs, la livraison par nos soins est au même tarif autour de Damprichard, de Charquemont, de Maîche et du Russey ; plus loin, vers Morteau ou Orchamps-Vennes, nous livrons nous-mêmes à partir de 120 € d'achat, sans frais. Le retrait à Damprichard ou au Russey est toujours gratuit." },
      { q: "Expédiez-vous hors de France ?", a: "La boutique en ligne expédie en France métropolitaine uniquement pour le moment." },
    ],
    relatedProducts: ["super-lemon-haze-hydro-usa", "huile-full-spectrum-20"],
    relatedGuides: ["cbd-haut-doubs-distributeurs-24h", "cbd-legal-france"],
    keywords: ["livraison cbd", "livraison cbd 24h", "cbd livraison discrète", "cbd colis neutre", "cbd chronopost", "cbd livraison rapide france", "commander cbd en ligne"],
  },
  {
    slug: "distributeur-automatique-cbd",
    title: "Distributeur automatique de CBD : légal ou interdit ?",
    description:
      "Comment fonctionne un distributeur automatique de CBD, où en trouver, qui vérifie l'âge du client, où en est la loi : le point d'un exploitant du Doubs.",
    category: "Distributeurs",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-28",
    readingMinutes: 8,
    image: { src: "/images/distributeurs/cabine.jpg", alt: "Un distributeur automatique de CBD CBDoux, installé dans une ancienne cabine téléphonique" },
    intro:
      "Ouverts jour et nuit, sans vendeur sur place, les distributeurs automatiques de CBD se multiplient en France. Comment se passe un achat, qui vérifie l'âge du client, que dit la loi ? Nous exploitons deux machines dans le Doubs : voici comment elles fonctionnent, et où en sont les textes.",
    sections: [
      {
        heading: "Un distributeur de CBD, c'est quoi ?",
        blocks: [
          p("C'est un automate, comme ceux qui vendent des boissons ou des en-cas, qui délivre des produits au CBD : fleurs, résines, huiles ou produits de vape, dans des sachets ou des boîtes scellés. Il fonctionne sans vendeur sur place et accepte le plus souvent la carte bancaire."),
          p("Son intérêt tient en deux mots : l'horaire et la discrétion. Une machine sert à 23 h, le dimanche ou un jour férié, quand les boutiques sont fermées."),
          p("Les produits, eux, obéissent aux mêmes règles qu'en boutique, à commencer par un taux de THC inférieur à 0,3 %."),
        ],
      },
      {
        heading: "Comment se passe un achat",
        blocks: [
          p("Tout dépend de la machine. Sur un automate ordinaire, on choisit, on paie, le produit tombe. Sur les distributeurs CBDoux, une étape précède le paiement : la validation de la vente par un membre de l'équipe."),
          ol([
            "Vous vous présentez devant la caméra connectée : la machine nous prévient, à toute heure.",
            "Un membre de l'équipe vous répond par le haut-parleur intégré, vérifie que vous êtes majeur (une pièce d'identité peut vous être demandée) et répond à vos questions.",
            "Il vous communique le code qui déverrouille l'achat. Sans ce code, aucune vente n'est possible.",
            "Vous choisissez votre produit, payez par carte bancaire, sans contact ou avec code, et récupérez votre sachet.",
          ]),
        ],
      },
      {
        heading: "Qui vérifie l'âge du client ?",
        blocks: [
          p("C'est la question que posent les élus, les parents et les préfets, et elle est légitime : un automate ordinaire ne sait pas à qui il vend, et une affichette « interdit aux mineurs » n'empêche rien."),
          p("Plusieurs réponses existent : lecteur de pièce d'identité, local dont l'accès est contrôlé, ou validation à distance par une personne. Nous avons choisi la dernière. Chaque vente de nos machines est déverrouillée par un membre de l'équipe, qui voit le client par caméra et lui parle. De jour comme de nuit, la machine reste verrouillée tant que la majorité n'est pas vérifiée."),
        ],
      },
      {
        heading: "Est-ce légal ? Où en est la loi",
        blocks: [
          p("À la fin de décembre 2026, aucun texte national n'interdit ni n'encadre spécifiquement la vente de CBD en distributeur automatique, à notre connaissance. Les produits vendus doivent respecter la réglementation générale du CBD : variétés autorisées, THC inférieur à 0,3 %, aucune denrée alimentaire au CBD depuis mai 2026, aucune promesse de santé."),
          p("Il s'en est pourtant fallu de peu. En mai 2026, le Sénat a adopté un [amendement du Gouvernement](https://www.senat.fr/enseance/2025-2026/602/Amdt_272.html) au projet de loi dit « RIPOST » : il interdisait la vente en distributeur automatique des produits du vapotage et des « produits à fumer à base de plantes autres que le tabac », la catégorie où le code de la santé publique range les fleurs et les résines de CBD, ainsi que la vente de ces dernières aux mineurs. L'Assemblée nationale avait conservé l'article. En juillet, la commission mixte paritaire l'a [supprimé](https://www.senat.fr/rap/l25-904/l25-904.html) : la [loi du 18 août 2026](https://www.vie-publique.fr/loi/302565-loi-ripost-ordre-public-securite-et-tranquillite-18-aout-2026) ne contient donc aucune interdiction des distributeurs."),
          p("Des règles locales existent déjà. Dans le Pas-de-Calais, après l'installation d'une machine à Bruay-la-Buissière, le préfet a pris en 2026 un arrêté qui interdit ces distributeurs à moins de 500 mètres des lieux accueillant des mineurs ; le tribunal administratif a refusé de le suspendre."),
          p("Depuis, deux propositions de loi veulent fixer une règle nationale :"),
          ul([
            "À l'Assemblée nationale, [la proposition n° 3152](https://www.assemblee-nationale.fr/dyn/17/dossiers/DLR5L17N54882), déposée le 15 septembre 2026 : elle inscrirait dans la loi l'interdiction de vendre ou d'offrir des produits au CBD aux mineurs, avec une amende, et interdirait d'installer un distributeur à moins de 500 mètres des écoles, des équipements sportifs et des lieux d'accueil de mineurs. Les machines déjà en place auraient six mois pour s'y conformer.",
            "Au Sénat, [la proposition n° 21](https://www.senat.fr/leg/ppl26-021.html), déposée le 8 octobre 2026 : la vente par distributeur resterait permise, à condition que la machine vérifie réellement la majorité de l'acheteur avant toute délivrance.",
          ]),
          p("À la fin de décembre 2026, aucune des deux n'a été examinée ni votée : elles n'ont pas d'effet pour l'instant. Nous mettrons cette page à jour si l'une d'elles avance."),
          p("De notre côté, nous n'avons pas attendu : la vérification de la majorité avant chaque vente, le principe que le texte du Sénat veut rendre obligatoire, est déjà en place sur nos deux machines."),
        ],
      },
      {
        heading: "Où trouver un distributeur de CBD ?",
        blocks: [
          p("Il n'existe pas d'annuaire officiel. Le plus simple est de chercher « distributeur CBD » sur une application de cartes, autour de vous : les machines déclarées par leur exploitant y apparaissent avec leur adresse et leurs horaires."),
          p(`Dans le Doubs, CBDoux exploite deux distributeurs ouverts 24 h/24 : à Charquemont, à la Station Lavage Central, rue de la Vierge, et au Russey, ${RUSSEY}. [Adresses, photos et itinéraires](/distributeurs).`),
        ],
      },
      {
        heading: "Reconnaître un distributeur sérieux",
        blocks: [
          ul([
            "L'exploitant est identifié sur la machine : nom, numéro de téléphone, site.",
            "L'âge est réellement vérifié avant la vente, pas seulement rappelé sur une affiche.",
            "Les analyses de laboratoire des produits sont consultables, avec un taux de THC inférieur à 0,3 %.",
            "Les produits sont conservés correctement : derrière une vitre, une fleur exposée au soleil ou au gel perd vite ses qualités. Nos machines sont maintenues à 20 °C et chaque sachet contient un régulateur d'humidité.",
            "Une assistance répond en cas de problème de paiement ou de produit non délivré.",
          ]),
        ],
      },
      {
        heading: "Vous avez un emplacement ?",
        blocks: [
          p("Station de lavage, garage, commerce, terrain privé : CBDoux recherche en permanence de nouveaux emplacements pour ses distributeurs, auprès des professionnels comme des particuliers, contre un loyer négociable. [Proposer un emplacement](/emplacement-distributeur)."),
        ],
      },
    ],
    faq: [
      { q: "Un distributeur automatique de CBD est-il légal en France ?", a: "À la fin de décembre 2026, aucun texte national ne l'interdit, à notre connaissance, et les produits vendus doivent respecter la réglementation du CBD (THC inférieur à 0,3 %). Une interdiction votée par le Sénat en mai 2026 a été retirée de la loi du 18 août 2026. Des arrêtés locaux peuvent restreindre leur implantation, et deux propositions de loi déposées à l'automne 2026 veulent les encadrer : elles ne sont pas votées." },
      { q: "Les distributeurs de CBD ont-ils été interdits en 2026 ?", a: "Non. Le Sénat avait voté leur interdiction en mai 2026, dans le projet de loi dit « RIPOST », mais la commission mixte paritaire a supprimé cet article en juillet : la loi promulguée le 18 août 2026 ne les interdit pas." },
      { q: "Un mineur peut-il acheter dans un distributeur de CBD ?", a: "Sur une machine sans contrôle, rien ne l'en empêche techniquement : c'est ce que les textes en discussion veulent corriger. Sur les distributeurs CBDoux, non : la machine reste verrouillée tant qu'un membre de l'équipe n'a pas vérifié la majorité du client par caméra." },
      { q: "Les distributeurs de CBD sont-ils ouverts le dimanche et la nuit ?", a: "Oui, c'est leur raison d'être. Les nôtres fonctionnent 24 h/24 et 7 jours sur 7, dimanches et jours fériés compris." },
      { q: "Quels moyens de paiement accepte un distributeur de CBD ?", a: "Le plus souvent la carte bancaire. Nos machines acceptent la carte, sans contact ou avec code ; elles ne prennent pas les espèces." },
      { q: "J'ai payé et le produit n'est pas tombé : que faire ?", a: `Appelez-nous ou écrivez-nous sur WhatsApp au ${site.phoneDisplay}. Après vérification à la caméra, nous vous remboursons : le remboursement apparaît sur votre compte sous deux à trois heures, parfois jusqu'à trois jours selon les banques.` },
    ],
    relatedProducts: ["super-lemon-haze-hydro-usa", "3x-filtre", "amnesia-haze-hydro"],
    relatedGuides: ["cbd-haut-doubs-distributeurs-24h", "cbd-legal-france", "lire-analyse-laboratoire-coa"],
    keywords: ["distributeur cbd", "distributeur automatique cbd", "distributeur cbd légal", "distributeur cbd interdit", "distributeur cbd 24h/24", "distributeur cbd ouvert dimanche", "où trouver un distributeur de cbd"],
  },
  {
    slug: "cbd-haut-doubs-distributeurs-24h",
    title: "CBD dans le Haut-Doubs : distributeurs 24h/24 et retrait",
    updatedAt: "2026-12-17",
    description:
      "Charquemont, Le Russey, Damprichard, Maîche, Morteau : où trouver du CBD dans le Haut-Doubs ? Distributeurs 24 h/24, retrait gratuit et livraison locale CBDoux.",
    category: "Haut-Doubs",
    publishedAt: "2026-11-08",
    readingMinutes: 5,
    intro:
      "CBDoux est né dans le Haut-Doubs avec une idée simple : rendre un CBD premium accessible à toute heure, sans contrainte et en toute discrétion. Voici où nous trouver entre Charquemont, Le Russey et Damprichard — et comment nous livrons le reste de la France.",
    sections: [
      {
        heading: "Une cabine téléphonique devenue distributeur",
        blocks: [
          p("Notre premier distributeur automatique a ouvert à Charquemont, à la Station Lavage Central (rue de la Vierge), dans une ancienne cabine téléphonique entièrement rénovée : un objet du quotidien transformé en point d'accès discret, ouvert 24 h/24 et 7 j/7, avec paiement par carte bancaire. Un second a suivi au Russey, dans un chalet en bois."),
          p(`En décembre 2026, les deux abris ont échangé leurs places. À Charquemont, le distributeur est désormais installé dans le chalet, toujours à la Station Lavage Central. Au Russey, il est installé dans la cabine téléphonique et il a changé d'adresse : il se trouve ${RUSSEY}. Même principe aux deux endroits : accès simple, discret, à toute heure.`),
          p("Sur les deux machines, chaque vente est validée en direct : vous vous présentez devant la caméra connectée, un membre de l'équipe vous répond par son haut-parleur intégré, vérifie votre majorité et vous communique le code d'achat. De jour comme de nuit."),
        ],
      },
      {
        heading: "Pourquoi nos distributeurs conservent mieux",
        blocks: [
          ul([
            "Température régulée à 20 °C par thermostat, été comme hiver.",
            "Sachets hermétiques avec régulateur d'humidité biphase.",
            "Réassort régulier avec les mêmes lots analysés que la boutique en ligne.",
          ]),
        ],
      },
      {
        heading: "Retrait gratuit et livraison locale",
        blocks: [
          p("Vous préférez commander en ligne et récupérer votre commande en main propre ? Choisissez le retrait gratuit à Damprichard ou au Russey : nous convenons d'un rendez-vous par WhatsApp, généralement dès le lendemain. Vous pouvez régler par lien de paiement sécurisé ou sur place (espèces ou carte)."),
          p("Nous livrons aussi à domicile par nos soins, en quelques heures. À Maîche, Charquemont, Damprichard, Frambouhans, Les Fontenelles, Bonnétage ou au Russey : 5,99 €, offert dès 60 € d'achat. Plus loin, à Morteau, Villers-le-Lac ou Orchamps-Vennes : à partir de 120 € d'achat, sans frais."),
        ],
      },
      {
        heading: "Et au-delà : Pontarlier, Besançon, toute la France",
        blocks: [
          p("Pour Pontarlier, Besançon, Montbéliard, Belfort et partout ailleurs en France métropolitaine, nous expédions en Chronopost, livré en 24 h pour 5,99 € (offert dès 60 €), dans un colis neutre. Le Haut-Doubs reste notre maison, mais la boutique en ligne est ouverte à tous les adultes de France."),
        ],
      },
      {
        heading: "SMART VEND, la structure derrière CBDoux",
        blocks: [
          p("CBDoux est le nom commercial de la SARL SMART VEND, spécialisée dans la distribution automatique de produits de bien-être. Fiabilité des machines, qualité des produits, conformité réglementaire : un nouveau standard de distribution, plus propre et plus intelligent. [En savoir plus sur CBDoux](/a-propos)."),
        ],
      },
    ],
    faq: [
      { q: "Les distributeurs acceptent-ils les espèces ?", a: "Non, uniquement la carte bancaire (sans contact ou code), 24 h/24." },
      { q: "Comment retirer une commande à Damprichard ?", a: "Choisissez « Retrait gratuit » lors de la commande ; nous vous contactons sur WhatsApp pour fixer un rendez-vous, généralement dès le lendemain." },
      { q: "Livrez-vous à Morteau ou Maîche ?", a: "Oui. À Maîche et dans les communes voisines, la livraison à domicile coûte 5,99 € et elle est offerte dès 60 € d'achat. À Morteau et à Villers-le-Lac, nous livrons nous-mêmes à partir de 120 € d'achat, sans frais ; en dessous, Chronopost livre le lendemain." },
    ],
    relatedProducts: ["super-lemon-haze-hydro-usa", "3x-filtre", "amnesia-haze-hydro"],
    relatedGuides: ["distributeur-automatique-cbd", "livraison-cbd-discrete-france", "conserver-fleurs-resines-cbd"],
    keywords: ["cbd haut-doubs", "cbd charquemont", "cbd le russey", "cbd damprichard", "cbd maîche", "distributeur cbd 24h", "cbd morteau"],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export const guideCategories = Array.from(new Set(guides.map((g) => g.category)));

/** Famille d'un produit, pour lui associer les guides qui l'expliquent (petites têtes, résines, fleurs enrobées). */
function familyOf(p: Product): GuideFamily | undefined {
  if (p.objet) return undefined;
  if (p.onOrder === "rocks") return "rocks";
  if (p.onOrder === "small-buds" || /small-buds|trim|pops/.test(p.slug)) return "small-buds";
  if (p.category === "resines") return "resines";
  return undefined;
}

/**
 * Guides proposés sur une fiche produit : d'abord ceux dont il est le sujet (premier produit cité), puis ceux qui
 * le citent, puis ceux de sa famille. Les références sur commande, qu'aucun guide ne cite, ont ainsi les leurs.
 */
export function guidesForProduct(p: Product, max = 3): Guide[] {
  const citing = guides.filter((g) => g.relatedProducts.includes(p.slug));
  const about = citing.filter((g) => g.relatedProducts[0] === p.slug);
  const family = familyOf(p);
  const byFamily = family ? guides.filter((g) => g.families?.includes(family)) : [];
  return Array.from(new Set([...about, ...byFamily, ...citing])).slice(0, max);
}
