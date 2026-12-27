/**
 * Configuration centrale du site CBDoux.
 * → Tout ce qui est « à compléter » est signalé par TODO et se retrouve
 *   automatiquement dans les mentions légales, CGV, emails, JSON-LD…
 */

/**
 * Adresse publique du site. Elle est déterminée automatiquement au build dans next.config.ts
 * (domaine principal Netlify / Vercel, ou variable NEXT_PUBLIC_SITE_URL) : ne mettez pas de domaine en dur ici.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const site = {
  name: "CBDoux",
  tagline: "La douceur du Haut-Doubs",
  shortDescription:
    "Boutique CBD premium du Haut-Doubs : fleurs, résines, huiles cutanées et vape. Livraison discrète partout en France en 24 h, retrait à Damprichard & Le Russey, distributeurs 24/7.",
  url: SITE_URL,
  locale: "fr_FR",
  lang: "fr",
  email: "contact@smart-vend.fr",
  phoneDisplay: "07 67 98 25 63",
  phoneE164: "+33767982563",
  whatsapp: "https://wa.me/33767982563",
  facebook: "https://www.facebook.com/profile.php?id=61576530651113",
  /** Lien de partage de la fiche Google. Vide depuis le 17/12/2026 : la fiche du Russey a disparu (ancien lien : https://share.google/beGYu4oykwVRiF67i). */
  googleMaps: "" as string,
  logo: "/images/brand/cbdoux-bandeau.png",
  ogImage: "/images/og/og-default.jpg",
  foundingYear: 2026,
  /** Zone principale (SEO local) */
  areaServed: ["Damprichard", "Le Russey", "Charquemont", "Maîche", "Morteau", "Haut-Doubs", "Doubs", "France"],
  /** Délai de réponse / horaires de contact affichés */
  supportHours: "Du lundi au dimanche, 9 h – 21 h (WhatsApp)",
} as const;

/** Société exploitante — informations vérifiées sur la synthèse officielle du Guichet unique des entreprises (création de la société, mars 2026). */
export const company = {
  legalName: "SMART VEND",
  legalForm: "SARL",
  capital: "2 000 €",
  siren: "101 678 175",
  siret: "101 678 175 00015",
  rcs: "RCS Paris 101 678 175",
  /**
   * TVA : la société relève de la franchise en base (confirmé par l'exploitant le 16/11/2026).
   * Au 01/01/2027, les règles de TVA passent du code général des impôts (CGI) au code des impositions sur les
   * biens et services (CIBS) : la franchise en base y figure à l'article L. 233-3 (numérotation de l'ordonnance
   * n° 2026-671 du 27 juillet 2026 ; « L. 223-3 », cité par des articles antérieurs, est une numérotation
   * abandonnée). L'ancienne référence à l'article 293 B du CGI reste admise jusqu'au 30 juin 2028.
   * La mention ci-dessous cite les deux : elle est exacte avant comme après le 1er janvier 2027. À partir du
   * 1er juillet 2028, ne garder que « TVA non applicable, article L. 233-3 du CIBS ».
   * Si la société devient redevable de la TVA : passer vatExempt à false et renseigner vatNumber
   * (numéro attribué par le service des impôts), puis remettre « TTC » sur les prix.
   */
  vatExempt: true,
  vatMention: "TVA non applicable, article 293 B du CGI ; article L. 233-3 du CIBS à compter du 1er janvier 2027",
  vatNumber: "",
  address: {
    street: "50 avenue des Champs-Élysées",
    postalCode: "75008",
    city: "Paris",
    country: "France",
  },
  publicationDirector: "Michaël Lahaine, gérant", // représentant légal inscrit au registre — à mettre à jour en cas de changement de gérance
  /** Médiateur de la consommation (obligatoire pour tout e-commerçant — art. L612-1 C. conso). */
  mediator: {
    name: "[Médiateur de la consommation à compléter — ex. CNPM Médiation Consommation]", // TODO
    url: "[URL du médiateur]", // TODO
    address: "[adresse postale du médiateur]", // TODO
  },
  host: {
    name: "Netlify, Inc.",
    address: "101 2nd Street, San Francisco, CA 94105, États-Unis",
    url: "https://www.netlify.com",
  },
} as const;

/** Points de retrait & distributeurs automatiques */
export const locations = {
  pickupPoints: [
    {
      id: "damprichard",
      name: "Damprichard",
      postalCode: "25450",
      description: "Retrait gratuit sur rendez-vous, confirmé par WhatsApp après votre commande.",
    },
    {
      id: "le-russey",
      name: "Le Russey",
      postalCode: "25210",
      description: "Retrait gratuit sur rendez-vous, confirmé par WhatsApp après votre commande.",
    },
  ],
  /**
   * Les deux distributeurs. En décembre 2026 (confirmé par l'exploitant le 17/12/2026) :
   *  - le distributeur du Russey a quitté l'Hôtel du Commerce (face à la mairie) pour l'entrée du village côté Morteau ;
   *  - les deux abris ont été échangés : l'ancienne cabine téléphonique est maintenant au Russey, le chalet en bois
   *    à Charquemont.
   * Les photos datent d'avant ces changements : chacune montre l'abri, pas son emplacement actuel, et le dit
   * (`photoNote`). L'exploitant enverra de nouvelles photos une fois l'habillage des machines terminé : remplacer
   * alors `image`, `imageSize`, `imageAlt` et retirer `photoNote`.
   */
  vendingMachines: [
    {
      id: "charquemont",
      city: "Charquemont",
      postalCode: "25140",
      place: "Station Lavage Central",
      /** Le lieu, en une proposition à glisser dans une phrase : « notre distributeur est installé … ». */
      placeInSentence: "à la Station Lavage Central, rue de la Vierge",
      /** Ce qui aide à trouver la machine une fois sur place. */
      landmark: undefined as string | undefined,
      /** L'abri de la machine, sous sa photo. */
      nickname: "Le chalet",
      details:
        "Distributeur installé à la station de lavage, à l'abri dans son chalet en bois. Accès simple et discret à toute heure. Produits conservés à 20 °C en sachets de conservation biphase.",
      hours: "24 h/24 — 7 j/7",
      payment: "Carte bancaire",
      /** Photo réelle du chalet (fournie par l'exploitant le 16/11/2026), recadrée sur l'abri : elle a été prise au Russey. */
      image: "/images/distributeurs/chalet.jpg" as string | undefined,
      imageSize: [730, 832] as [number, number],
      imageAlt: "Distributeur automatique de CBD CBDoux dans son chalet en bois, avec sa caméra connectée",
      photoNote: "Photo prise au Russey, avant le déménagement du chalet à Charquemont." as string | undefined,
      /** Rue communiquée par l'exploitant (le numéro reste à préciser). */
      street: "Rue de la Vierge" as string | undefined,
      /** Position exacte de la machine (latitude, longitude), quand l'exploitant l'a relevée. */
      geo: undefined as [number, number] | undefined,
      /** Recherche Google Maps sur le lieu (pas de fiche Google propre à ce distributeur). */
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Station+de+lavage+rue+de+la+Vierge+25140+Charquemont" as string | undefined,
      /** Lien « laisser un avis Google » : à renseigner quand la fiche Google de ce distributeur existera. */
      reviewUrl: undefined as string | undefined,
    },
    {
      id: "le-russey",
      city: "Le Russey",
      postalCode: "25210",
      /**
       * Le nouvel emplacement, tel que l'exploitant l'a décrit le 17/12/2026 : « à côté des distributeurs de tacos,
       * kebab et de boissons ; après le Super U si on part du centre ; à l'entrée du village si on arrive côté
       * Morteau », puis l'adresse relevée sur place : « à proximité de 87 Av. du Maréchal de Lattre de Tassigny,
       * 25210 Le Russey », coordonnées 47,1548497, 6,7202281.
       */
      place: "Entrée du village côté Morteau, après le Super U",
      placeInSentence: "avenue du Maréchal de Lattre de Tassigny, à l'entrée du village côté Morteau : après le Super U quand on vient du centre, à côté des distributeurs de tacos, de kebabs et de boissons",
      landmark: "À côté des distributeurs de tacos, de kebabs et de boissons" as string | undefined,
      nickname: "La cabine",
      details:
        "Le distributeur du Russey a changé de place en décembre 2026. Installé dans une ancienne cabine téléphonique rénovée, il se trouve désormais avenue du Maréchal de Lattre de Tassigny, à l'entrée du village côté Morteau : après le Super U quand on vient du centre, à côté des distributeurs de tacos, de kebabs et de boissons. Produits conservés à 20 °C en sachets de conservation biphase.",
      hours: "24 h/24 — 7 j/7",
      payment: "Carte bancaire",
      /** Photo réelle de la cabine (fournie par l'exploitant le 16/11/2026) : elle a été prise à Charquemont. */
      image: "/images/distributeurs/cabine.jpg" as string | undefined,
      imageSize: [1100, 1499] as [number, number],
      imageAlt: "Distributeur automatique de CBD CBDoux dans son ancienne cabine téléphonique : vitre, caméra connectée et affichage « vente interdite aux mineurs »",
      photoNote: "Photo prise à Charquemont, avant le déménagement de la cabine au Russey." as string | undefined,
      /** L'adresse la plus proche, telle que l'exploitant l'a relevée : la machine est « à proximité » du 87. */
      street: "Près du 87 avenue du Maréchal de Lattre de Tassigny" as string | undefined,
      /** Position exacte de la machine (latitude, longitude), relevée par l'exploitant le 17/12/2026. */
      geo: [47.1548497, 6.7202281] as [number, number] | undefined,
      /** L'itinéraire mène au point exact. */
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=47.1548497%2C6.7202281" as string | undefined,
      /**
       * La fiche Google de ce distributeur (cid 4117224708896034599, place ChIJV5x9unzxjUcRJ481Cg9SIzk) n'existe plus
       * depuis le déménagement (constaté le 17/12/2026). Remettre ici le lien « laisser un avis » quand une fiche
       * sera de nouveau publiée : https://search.google.com/local/writereview?placeid=…
       */
      reviewUrl: undefined as string | undefined,
    },
  ],
} as const;

/**
 * Fonctionnement des distributeurs (confirmé par l'exploitant le 16/11/2026, précisé le 17/11) : chaque vente est
 * déverrouillée à distance par un membre de l'équipe, qui voit le client par une caméra connectée, lui parle par le
 * haut-parleur intégré à cette caméra (ce n'est pas un interphone), vérifie sa majorité puis lui communique le code
 * d'achat, de jour comme de nuit.
 */
export const vendingSupervision = {
  title: "Chaque vente validée en direct",
  short: "Caméra connectée avec haut-parleur intégré : un membre de l'équipe vous voit, vous répond, vérifie votre majorité et vous conseille avant de déverrouiller l'achat, de jour comme de nuit.",
  steps: [
    { title: "Présentez-vous devant la caméra", text: "Le distributeur nous prévient dès que vous êtes là, à toute heure." },
    { title: "Nous vous répondons par le haut-parleur", text: "Un membre de l'équipe vérifie que vous êtes majeur (une pièce d'identité peut vous être demandée) et répond à vos questions." },
    { title: "Recevez votre code", text: "Nous vous communiquons le code qui déverrouille l'achat. Sans code, aucune vente n'est possible." },
    { title: "Payez par carte et récupérez votre sachet", text: "Paiement sans contact ou avec code, produit conservé à 20 °C en sachet hermétique." },
  ],
  support: "Une question ou un souci devant la machine ? Appelez ou écrivez-nous sur WhatsApp : nous répondons 7 j/7.",
} as const;

/** Navigation principale */
export const mainNav = [
  { href: "/boutique", label: "Boutique" },
  { href: "/fleurs-cbd", label: "Fleurs" },
  { href: "/resines-cbd", label: "Résines" },
  { href: "/huiles-cbd", label: "Huiles" },
  { href: "/vape-cbd", label: "Vape" },
  { href: "/sur-commande", label: "Sur commande" },
  { href: "/livraison", label: "Livraison" },
  { href: "/distributeurs", label: "Distributeurs 24/7" },
  { href: "/guides", label: "Guides" },
] as const;

export const footerNav = {
  boutique: [
    { href: "/boutique", label: "Tout le catalogue" },
    { href: "/fleurs-cbd", label: "Fleurs CBD" },
    { href: "/resines-cbd", label: "Résines CBD" },
    { href: "/huiles-cbd", label: "Huiles CBD cutanées" },
    { href: "/vape-cbd", label: "Vape & pods CBD" },
    { href: "/sur-commande", label: "Sur commande" },
    { href: "/cbd-puissant", label: "CBD puissant" },
    { href: "/cbd-pas-cher", label: "CBD pas cher" },
    { href: "/nouveautes", label: "Nouveautés" },
  ],
  infos: [
    { href: "/livraison", label: "Livraison & retrait" },
    { href: "/distributeurs", label: "Distributeurs 24/7" },
    { href: "/emplacement-distributeur", label: "Proposer un emplacement" },
    { href: "/analyses-laboratoires", label: "Analyses laboratoires" },
    { href: "/conseils-prudence", label: "Conseils & prudence" },
    { href: "/faq", label: "Questions fréquentes" },
  ],
  maison: [
    { href: "/a-propos", label: "À propos de CBDoux" },
    { href: "/guides", label: "Guides & actualités" },
    { href: "/lexique-cbd", label: "Lexique du CBD" },
    { href: "/cbd", label: "CBD près de chez vous" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/mentions-legales", label: "Mentions légales" },
    { href: "/cgv", label: "CGV" },
    { href: "/confidentialite", label: "Confidentialité" },
    { href: "/cookies", label: "Cookies" },
    { href: "/retours", label: "Retours & rétractation" },
  ],
} as const;
