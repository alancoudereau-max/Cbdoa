/**
 * Lexique du CBD : chaque mot du catalogue et des guides, expliqué en deux ou trois phrases.
 * Règles : les mêmes que pour les guides (aucune allégation de santé, vaporisation et usage cutané seulement,
 * forces « enrichies en cannabinoïdes »). Une définition ne dit rien que les guides ne disent déjà : quand un guide
 * change, relire le mot correspondant. L'ordre alphabétique est calculé, il n'y a pas à trier la liste.
 */

export type LexiqueEntry = {
  /** Le mot, tel qu'il s'affiche */
  term: string;
  /** Ancre de la définition dans la page (#…) */
  slug: string;
  /** Autres noms du même mot, affichés à sa suite */
  aka?: string;
  def: string;
  /** Pour aller plus loin : un guide, un rayon ou une page du site */
  more?: { href: string; label: string };
};

const entries: LexiqueEntry[] = [
  {
    term: "3x filtré",
    slug: "3x-filtre",
    def: "Résine obtenue en tamisant à sec la poudre de trichomes trois fois, à travers des mailles de plus en plus fines : 190, 120 puis 73 microns pour la nôtre. À chaque passage, il reste moins de débris végétaux.",
    more: { href: "/guides/3x-filtre-cbd-c-est-quoi", label: "3x filtré : comment c'est fait" },
  },
  {
    term: "Beldia",
    slug: "beldia",
    def: "Mot de l'arabe marocain qui désigne ce qui est « du pays », traditionnel. On l'emploie pour les résines travaillées à l'ancienne.",
    more: { href: "/guides/resines-cbd-pollen-kief-filtre-ice-o-lator", label: "Les familles de résines" },
  },
  {
    term: "Broad spectrum",
    slug: "broad-spectrum",
    aka: "spectre large",
    def: "Se dit d'un extrait de chanvre qui garde plusieurs cannabinoïdes et terpènes de la plante, mais dont le THC a été retiré.",
  },
  {
    term: "Cannabinoïdes",
    slug: "cannabinoides",
    def: "Famille de molécules produites par le chanvre. Les plus connus sont le CBD, le CBG, le CBN et le THC. Parmi eux, le THC est classé comme stupéfiant.",
    more: { href: "/guides/cbd-legal-france", label: "Ce que dit la loi" },
  },
  {
    term: "CBD",
    slug: "cbd",
    aka: "cannabidiol",
    def: "L'un des principaux cannabinoïdes du chanvre. Il n'est pas classé comme stupéfiant. En France, les fleurs, les résines et les cosmétiques au CBD sont autorisés si leur taux de THC ne dépasse pas 0,3 % ; les aliments au CBD ne le sont pas.",
    more: { href: "/guides/cbd-legal-france", label: "CBD légal en France" },
  },
  {
    term: "CBG",
    slug: "cbg",
    aka: "cannabigérol",
    def: "Autre cannabinoïde du chanvre, présent en petite quantité dans la plupart des variétés. Certaines sont sélectionnées pour en produire davantage.",
  },
  {
    term: "CBN",
    slug: "cbn",
    aka: "cannabinol",
    def: "Cannabinoïde qui apparaît quand le THC vieillit et s'oxyde. On le trouve à l'état de traces dans le chanvre.",
  },
  {
    term: "Certificat d'analyse",
    slug: "certificat-analyse",
    aka: "COA",
    def: "Rapport d'un laboratoire sur un lot : taux de CBD, taux de THC, méthode de mesure. C'est lui, et non le nom du produit, qui dit ce que contient une fleur ou une résine.",
    more: { href: "/guides/lire-analyse-laboratoire-coa", label: "Lire une analyse de laboratoire" },
  },
  {
    term: "Chanvre",
    slug: "chanvre",
    aka: "Cannabis sativa L.",
    def: "La plante dont viennent le CBD et les autres cannabinoïdes. En France, les fleurs et les résines vendues doivent provenir de variétés autorisées, dont la teneur en THC ne dépasse pas 0,3 %.",
  },
  {
    term: "Décarboxylation",
    slug: "decarboxylation",
    def: "Transformation, sous l'effet de la chaleur, des formes acides de la plante (CBDA, THCA) en CBD et en THC. C'est pourquoi une analyse donne un « CBD total » et un « THC total », qui comptent les deux formes.",
    more: { href: "/analyses-laboratoires", label: "Nos analyses de laboratoire" },
  },
  {
    term: "Distributeur automatique de CBD",
    slug: "distributeur-automatique",
    def: "Automate qui vend des produits au CBD à toute heure, sans vendeur sur place. Sur les nôtres, chaque vente est validée en direct par un membre de l'équipe, qui vérifie par caméra que le client est majeur.",
    more: { href: "/distributeurs", label: "Nos distributeurs 24 h/24" },
  },
  {
    term: "Enrichi",
    slug: "enrichi",
    aka: "fleur ou résine enrichie, « boostée »",
    def: "Se dit d'une fleur ou d'une résine qui reçoit, après la récolte, un extrait de chanvre concentré en cannabinoïdes. Chez CBDoux, ce sont les forces 2, 3 et Maxi.",
    more: { href: "/guides/comprendre-les-forces-cbd", label: "Comprendre les forces" },
  },
  {
    term: "Force",
    slug: "force",
    aka: "Classique, 2, 3, Maxi",
    def: "L'échelle de la gamme CBDoux : Classique pour un produit au naturel, puis Force 2, Force 3 et Maxi, de plus en plus enrichies en cannabinoïdes. La force n'indique pas le taux de CBD.",
    more: { href: "/guides/comprendre-les-forces-cbd", label: "Quelle force choisir" },
  },
  {
    term: "Full spectrum",
    slug: "full-spectrum",
    aka: "spectre complet",
    def: "Se dit d'un extrait qui conserve l'ensemble des cannabinoïdes et des terpènes de la plante, avec un taux de THC inférieur à 0,3 %. Nos huiles Full Spectrum sont à usage cutané.",
    more: { href: "/huiles-cbd", label: "Nos huiles cutanées" },
  },
  {
    term: "Greenhouse",
    slug: "greenhouse",
    aka: "culture sous serre",
    def: "Culture sous serre : la plante profite du soleil, à l'abri des intempéries. Un compromis entre le plein champ et l'intérieur.",
    more: { href: "/guides/comment-choisir-fleur-cbd", label: "Choisir sa fleur" },
  },
  {
    term: "Hydroponie",
    slug: "hydroponie",
    aka: "hydro",
    def: "Culture hors-sol, en intérieur : les racines poussent dans un substrat inerte arrosé d'une solution nutritive, ce qui permet de régler précisément l'alimentation de la plante.",
    more: { href: "/guides/comment-choisir-fleur-cbd", label: "Indoor, hydro, greenhouse" },
  },
  {
    term: "Ice o lator",
    slug: "ice-o-lator",
    aka: "bubble hash",
    def: "Résine obtenue à l'eau glacée, sans solvant : le froid rend les trichomes cassants, ils se détachent des fleurs et sont recueillis dans des sacs filtrants.",
    more: { href: "/guides/resines-cbd-pollen-kief-filtre-ice-o-lator", label: "Les résines à l'eau glacée" },
  },
  {
    term: "Ice rock",
    slug: "ice-rock",
    def: "Fleur enrobée d'extrait de chanvre, puis roulée dans des cristaux de CBD, d'où son aspect blanc et givré.",
    more: { href: "/guides/moon-rock-ice-rock-cbd-c-est-quoi", label: "Moon rock et ice rock" },
  },
  {
    term: "Indoor",
    slug: "indoor",
    aka: "culture en intérieur",
    def: "Culture en intérieur, sous lampes : la lumière, la température et l'humidité y sont réglées toute l'année.",
    more: { href: "/guides/comment-choisir-fleur-cbd", label: "Choisir sa fleur" },
  },
  {
    term: "Jaune mousseux",
    slug: "jaune-mousseux",
    def: "Résine blonde à la pâte claire et aérée, qui s'effrite sans effort.",
    more: { href: "/produit/jaune-mousseux", label: "Notre Jaune Mousseux" },
  },
  {
    term: "Manucure",
    slug: "manucure",
    def: "Taille des petites feuilles qui entourent la fleur, après la récolte. Les chutes forment le trim.",
    more: { href: "/guides/small-buds-trim-cbd-c-est-quoi", label: "Small buds et trim" },
  },
  {
    term: "Micron",
    slug: "micron",
    def: "Un millième de millimètre. C'est l'unité qui mesure les mailles des tamis à résine : plus la maille est fine, moins elle laisse passer de débris végétaux.",
  },
  {
    term: "Moon rock",
    slug: "moon-rock",
    def: "Tête de fleur travaillée en trois couches : la fleur au centre, un enrobage d'extrait de chanvre, puis du pollen, dans lequel elle est roulée.",
    more: { href: "/guides/moon-rock-ice-rock-cbd-c-est-quoi", label: "Moon rock et ice rock" },
  },
  {
    term: "Novel food",
    slug: "novel-food",
    aka: "nouveaux aliments",
    def: "Règlement européen sur les « nouveaux aliments » : un aliment qui n'était pas consommé de façon notable avant 1997 doit être autorisé avant d'être vendu. Le CBD ajouté à une denrée n'a pas cette autorisation : depuis mai 2026, la France fait retirer ces produits du marché.",
    more: { href: "/guides/cbd-legal-france", label: "Aliments au CBD : ce qui a changé" },
  },
  {
    term: "Piatella",
    slug: "piatella",
    def: "Résine extraite à l'eau glacée, puis affinée à froid pendant plusieurs semaines, jusqu'à devenir une pâte souple. Le terme, né à Barcelone, n'a pas de définition officielle dans le CBD.",
    more: { href: "/guides/piatella-cbd-c-est-quoi", label: "Piatella : c'est quoi" },
  },
  {
    term: "Pollen",
    slug: "pollen",
    aka: "kief",
    def: "Poudre blonde obtenue en tamisant à sec les fleurs séchées : ce sont les têtes de trichomes. Le mot n'a rien à voir avec le pollen des fleurs. Pressé, il devient un bloc de résine.",
    more: { href: "/guides/resines-cbd-pollen-kief-filtre-ice-o-lator", label: "Pollen, kief, résines pressées" },
  },
  {
    term: "Résine",
    slug: "resine",
    aka: "hash",
    def: "Concentré fait des trichomes de la fleur, séparés du reste de la plante. Une résine est plus concentrée qu'une fleur : 35 à 40 % de CBD pour nos résines au naturel, contre 18 à 24 % pour nos fleurs.",
    more: { href: "/resines-cbd", label: "Nos résines" },
  },
  {
    term: "Small buds",
    slug: "small-buds",
    aka: "pops",
    def: "Les petites têtes de la plante, récoltées sous les grosses : même variété, même culture, un prix plus doux.",
    more: { href: "/guides/small-buds-trim-cbd-c-est-quoi", label: "Small buds : pourquoi moins cher" },
  },
  {
    term: "Terpènes",
    slug: "terpenes",
    def: "Molécules aromatiques des plantes. Ce sont elles qui donnent à chaque variété de chanvre son odeur : agrumes, pin, terre, fruits.",
  },
  {
    term: "Test salivaire",
    slug: "test-salivaire",
    def: "Dépistage routier qui recherche le THC, pas le CBD. Les traces de THC d'un produit légal peuvent suffire à le rendre positif : nous déconseillons de conduire après usage.",
    more: { href: "/guides/cbd-et-conduite", label: "CBD et test salivaire" },
  },
  {
    term: "THC",
    slug: "thc",
    aka: "tétrahydrocannabinol",
    def: "Le cannabinoïde psychotrope du cannabis, classé comme stupéfiant. En France, un produit au CBD ne doit pas en contenir plus de 0,3 % ; en Suisse, le seuil est de 1 %.",
    more: { href: "/guides/cbd-suisse-france-frontiere", label: "CBD acheté en Suisse" },
  },
  {
    term: "Trichomes",
    slug: "trichomes",
    def: "Minuscules glandes en forme de champignon qui couvrent la fleur de chanvre. La plante y concentre ses cannabinoïdes et ses terpènes ; une résine est faite de ces trichomes.",
    more: { href: "/guides/resines-cbd-pollen-kief-filtre-ice-o-lator", label: "Comment naît une résine" },
  },
  {
    term: "Trim",
    slug: "trim",
    def: "Chutes de manucure : petites feuilles résineuses, pistils et mini-têtes. Il contient plus de matière végétale qu'une fleur et coûte moins cher.",
    more: { href: "/guides/small-buds-trim-cbd-c-est-quoi", label: "Small buds et trim" },
  },
  {
    term: "Vaporisation",
    slug: "vaporisation",
    def: "Chauffer une fleur ou une résine sans la brûler, entre 160 et 220 °C environ selon le rendu recherché. C'est l'usage auquel nos fleurs et nos résines sont destinées.",
    more: { href: "/guides/vaporiser-cbd-guide-pratique", label: "Vaporiser : températures et gestes" },
  },
];

/** Clé de tri : sans accents ni casse, les chiffres en tête (« 3x filtré » avant « Beldia »). */
const sortKey = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export const lexique: LexiqueEntry[] = [...entries].sort((a, b) => sortKey(a.term).localeCompare(sortKey(b.term), "fr"));

/** Les mots rangés par initiale (« 0-9 » pour ceux qui commencent par un chiffre), dans l'ordre alphabétique. */
export function lexiqueByLetter(): Array<{ letter: string; entries: LexiqueEntry[] }> {
  const groups = new Map<string, LexiqueEntry[]>();
  for (const e of lexique) {
    const first = sortKey(e.term)[0];
    const letter = /[a-z]/.test(first) ? first.toUpperCase() : "0-9";
    groups.set(letter, [...(groups.get(letter) ?? []), e]);
  }
  return [...groups.entries()].map(([letter, list]) => ({ letter, entries: list }));
}
