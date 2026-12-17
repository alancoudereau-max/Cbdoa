/**
 * Livraison : modes, tarifs et règles.
 * Tous les montants sont en centimes d'euro (prix payé par le client). Modifiez ce fichier pour changer les tarifs.
 */

export type ShippingMethodId = "chronopost" | "livraison-locale" | "retrait";

export type ShippingMethod = {
  id: ShippingMethodId;
  name: string;
  description: string;
  delay: string;
  priceCents: number;
  /** Port offert à partir de ce sous-total (centimes). `null` = jamais offert. */
  freeFromCents: number | null;
  /** Poids total maximal (g) accepté par ce mode. `null` = illimité. */
  maxGrams: number | null;
  /** Nécessite une adresse postale */
  requiresAddress: boolean;
  /** Livraison par nos soins : réservée aux deux secteurs de `localZones`, qui fixent son prix et ses conditions */
  localOnly?: boolean;
  /** Paiement sur place possible (retrait) */
  allowPayOnPickup?: boolean;
  carrier?: string;
  trackingUrl?: (n: string) => string;
};

/**
 * Règles données par l'exploitant le 17/12/2026.
 * - Port : 5,99 €, offert dès 60 € d'achat. C'est le tarif de Chronopost, partout en France, et celui de la
 *   livraison à domicile par nos soins dans le secteur proche (jusqu'au Russey).
 * - Plus loin (Morteau, par exemple), nous ne livrons nous-mêmes qu'à partir de 120 € d'achat, et la livraison
 *   est alors offerte. En dessous, la commande part en Chronopost. Les deux secteurs : `localZones`, plus bas.
 * - La Lettre suivie et le Colissimo, proposés jusqu'alors à d'autres tarifs, ne le sont plus.
 */
export const SHIPPING_PRICE_CENTS = 599; // 5,99 €
/** Seuil du port offert : Chronopost, et livraison à domicile dans le secteur proche */
export const FREE_SHIPPING_FROM_CENTS = 6000; // 60 €
/** Seuil de la livraison à domicile offerte dans le secteur proche : le même que le seuil national */
export const LOCAL_FREE_FROM_CENTS = FREE_SHIPPING_FROM_CENTS;
/** Secteur éloigné : montant d'achat à partir duquel nous livrons nous-mêmes (la livraison est alors offerte) */
export const LOCAL_FAR_MIN_ORDER_CENTS = 12000; // 120 €

/** Poids d'emballage ajouté à chaque commande (sachet, enveloppe matelassée…) */
export const PACKAGING_GRAMS = 25;

export const shippingMethods: ShippingMethod[] = [
  {
    id: "chronopost",
    name: "Chronopost 24 h",
    description: "Partout en France métropolitaine. Commande avant 13 h, colis parti le jour même et livré le lendemain (jours ouvrés), contre signature. Emballage neutre et hermétique. Offert dès 60 € d'achat.",
    delay: "24 h",
    priceCents: SHIPPING_PRICE_CENTS,
    freeFromCents: FREE_SHIPPING_FROM_CENTS,
    maxGrams: null,
    requiresAddress: true,
    carrier: "Chronopost",
    trackingUrl: (n) => `https://www.chronopost.fr/tracking-no-cms/suivi-page?listeNumerosLT=${encodeURIComponent(n)}`,
  },
  {
    id: "livraison-locale",
    name: "Livraison à domicile (Haut-Doubs)",
    // Phrase générale. À la commande, c'est celle du secteur du client qui s'affiche (`checkoutDescription`).
    description: "Par nos soins, sur un créneau convenu par WhatsApp, remise en main propre à un adulte. Autour de Damprichard, Charquemont, Maîche et du Russey : 5,99 €, offerte dès 60 € d'achat. Plus loin (Morteau, Villers-le-Lac, Orchamps-Vennes, Pierrefontaine-les-Varans, Belleherbe) : à partir de 120 € d'achat, et elle est alors offerte.",
    delay: "Quelques heures",
    priceCents: SHIPPING_PRICE_CENTS,
    freeFromCents: LOCAL_FREE_FROM_CENTS,
    maxGrams: null,
    requiresAddress: true,
    localOnly: true,
  },
  {
    id: "retrait",
    name: "Retrait gratuit",
    description: "À Damprichard ou au Russey, sur rendez-vous confirmé par WhatsApp. Paiement par lien sécurisé ou sur place.",
    delay: "Dès le lendemain",
    priceCents: 0,
    freeFromCents: 0,
    maxGrams: null,
    requiresAddress: false,
    allowPayOnPickup: true,
  },
];

/**
 * Livraison à domicile par nos soins : deux secteurs, reconnus au code postal (découpage confirmé par l'exploitant
 * le 17/12/2026). Pour changer une commune de secteur, déplacez son code postal d'une liste à l'autre ; pour changer
 * une règle, ses montants. Les phrases qui citent ces montants sont contrôlées par `qa/shipping.test.mjs`.
 */
export type LocalZoneId = "proche" | "eloigne";

export type LocalZone = {
  id: LocalZoneId;
  /** Nom du secteur dans le tableau des tarifs : ses trois communes les plus connues */
  name: string;
  /** Ses communes principales, pour les textes */
  towns: string;
  postalCodes: string[];
  /** Montant d'achat minimal pour être livré à domicile (0 = pas de minimum) */
  minOrderCents: number;
  /** Prix de la livraison tant qu'elle n'est pas offerte */
  priceCents: number;
  /** Montant d'achat à partir duquel elle est offerte */
  freeFromCents: number;
  /** Phrase affichée sous le mode, à la commande */
  checkoutDescription: string;
};

export const localZones: LocalZone[] = [
  {
    id: "proche",
    name: "Maîche, Charquemont, Le Russey",
    towns: "Damprichard, Charquemont, Maîche, Trévillers, Goumois, Saint-Hippolyte, Le Russey et leurs villages",
    postalCodes: [
      "25120", // Maîche, Les Bréseux, Cernay-l'Église, Mancenans-Lizerne, Mont-de-Vougney…
      "25140", // Charquemont, Frambouhans, Les Écorces, Fournet-Blancheroche
      "25190", // Saint-Hippolyte et les villages de ce code postal
      "25210", // Le Russey, Bonnétage, Les Fontenelles, Narbief…
      "25450", // Damprichard
      "25470", // Trévillers, Indevillers, Goumois, Charmauvillers, Thiébouhans…
    ],
    minOrderCents: 0,
    priceCents: SHIPPING_PRICE_CENTS,
    freeFromCents: LOCAL_FREE_FROM_CENTS,
    checkoutDescription: "Par nos soins, sur un créneau convenu par WhatsApp. Remise en main propre à un adulte. Offerte dès 60 € d'achat.",
  },
  {
    id: "eloigne",
    name: "Morteau, Villers-le-Lac, Orchamps-Vennes",
    towns: "Morteau, Les Fins, Villers-le-Lac, Orchamps-Vennes, Pierrefontaine-les-Varans, Belleherbe et leurs villages",
    postalCodes: [
      "25130", // Villers-le-Lac
      "25380", // Belleherbe, Vauclusotte
      "25390", // Orchamps-Vennes, Fuans, Loray
      "25500", // Morteau, Les Fins, Montlebon, Le Bélieu, Noël-Cerneux…
      "25510", // Pierrefontaine-les-Varans
      "25570", // Grand'Combe-Châteleu
    ],
    minOrderCents: LOCAL_FAR_MIN_ORDER_CENTS,
    priceCents: SHIPPING_PRICE_CENTS,
    freeFromCents: LOCAL_FAR_MIN_ORDER_CENTS,
    checkoutDescription: "Par nos soins, sur un créneau convenu par WhatsApp. Remise en main propre à un adulte. Dans votre secteur, nous livrons à partir de 120 € d'achat, et la livraison est offerte.",
  },
];

/** Tous les codes postaux où nous livrons nous-mêmes (les deux secteurs) */
export const LOCAL_POSTAL_CODES = new Set<string>(localZones.flatMap((z) => z.postalCodes));

/** Le secteur de livraison à domicile d'un code postal ; `null` hors des deux secteurs. */
export function localZoneFor(postalCode: string | undefined | null): LocalZone | null {
  if (!postalCode) return null;
  const cp = postalCode.trim();
  return localZones.find((z) => z.postalCodes.includes(cp)) ?? null;
}

export function isLocalPostalCode(postalCode: string | undefined | null): boolean {
  return localZoneFor(postalCode) !== null;
}

export type CartLineForShipping = { grams: number; quantity: number };

export function totalGrams(lines: CartLineForShipping[]): number {
  return lines.reduce((s, l) => s + l.grams * l.quantity, 0) + PACKAGING_GRAMS;
}

/**
 * Modes disponibles pour un panier donné + prix calculé. La livraison à domicile suit la règle du secteur du client :
 * elle n'est proposée que si le panier atteint le minimum du secteur, et porte son prix, son seuil et sa phrase.
 */
export function availableShippingMethods(opts: {
  subtotalCents: number;
  lines: CartLineForShipping[];
  postalCode?: string | null;
}): Array<ShippingMethod & { computedPriceCents: number; free: boolean }> {
  const grams = totalGrams(opts.lines);
  const zone = localZoneFor(opts.postalCode);
  return shippingMethods
    .filter((m) => (m.maxGrams === null ? true : grams <= m.maxGrams))
    .filter((m) => (m.localOnly ? zone !== null && opts.subtotalCents >= zone.minOrderCents : true))
    .map((m) => {
      const rule: ShippingMethod = m.localOnly && zone ? { ...m, priceCents: zone.priceCents, freeFromCents: zone.freeFromCents, description: zone.checkoutDescription } : m;
      const free = rule.freeFromCents !== null && opts.subtotalCents >= rule.freeFromCents;
      return { ...rule, computedPriceCents: free ? 0 : rule.priceCents, free };
    });
}

/**
 * Secteur éloigné, panier sous le minimum : la livraison à domicile n'est pas proposée. Renvoie le secteur et ce
 * qu'il manque au panier, pour le dire au client à la commande ; `null` dans tous les autres cas.
 */
export function localDeliveryShortfall(opts: { subtotalCents: number; postalCode?: string | null }): { zone: LocalZone; missingCents: number } | null {
  const zone = localZoneFor(opts.postalCode);
  if (!zone || opts.subtotalCents >= zone.minOrderCents) return null;
  return { zone, missingCents: zone.minOrderCents - opts.subtotalCents };
}

export function getShippingMethod(id: string): ShippingMethod | undefined {
  return shippingMethods.find((m) => m.id === id);
}

export function shippingPriceFor(method: ShippingMethod, subtotalCents: number, postalCode?: string | null): number {
  const zone = method.localOnly ? localZoneFor(postalCode) : null;
  const freeFromCents = zone ? zone.freeFromCents : method.freeFromCents;
  if (freeFromCents !== null && subtotalCents >= freeFromCents) return 0;
  return zone ? zone.priceCents : method.priceCents;
}
