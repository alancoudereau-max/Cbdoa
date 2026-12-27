/** Pages locales (SEO) — une page par ville, contenu unique. */
import { visibleProducts, getProductsByCategory, formatPrice, lowestPerGramCents, type Category } from "@/data/products";
import { locations } from "@/data/site";
import { LOCAL_FAR_MIN_ORDER_CENTS } from "@/lib/shipping";

/** Nombre de références et prix au gramme le plus bas de chaque rayon, repris du catalogue : ces phrases restent justes quand il change. */
const REFERENCES = visibleProducts.length;
const perGramFrom = (c: Category) => formatPrice(lowestPerGramCents(getProductsByCategory(c)) ?? 0);

/**
 * Livraison (règles : src/lib/shipping.ts). Ces formules reviennent dans toutes les pages : les changer ici les
 * change partout.
 * - PORT : Chronopost, partout en France. PORT_F : la livraison à domicile par nos soins dans le secteur proche
 *   (Damprichard, Charquemont, Maîche, Trévillers, Goumois, Saint-Hippolyte, Le Russey).
 * - DES_120 : le secteur éloigné (Morteau, Villers-le-Lac, Orchamps-Vennes, Pierrefontaine-les-Varans, Belleherbe),
 *   où nous ne livrons nous-mêmes qu'à partir de ce montant d'achat, sans frais. En dessous, c'est Chronopost.
 */
const PORT = "5,99 €, offert dès 60 €";
const PORT_F = "5,99 €, offerte dès 60 €";
const DES_120 = `à partir de ${formatPrice(LOCAL_FAR_MIN_ORDER_CENTS)} d'achat`;
const DES_120_CAP = `À${DES_120.slice(1)}`;
/** Où se trouve le distributeur du Russey, tel que le décrit src/data/site.ts (il a déménagé en décembre 2026). */
const RUSSEY = locations.vendingMachines[1].placeInSentence;

export type CityMode = "distributeur" | "retrait" | "livraison-locale" | "expedition";

export type City = {
  slug: string;
  name: string;
  postalCode: string;
  department: string;
  /** Comment un habitant peut se procurer du CBDoux */
  modes: CityMode[];
  title: string;
  description: string;
  intro: string;
  body: string[];
  faq: { q: string; a: string }[];
  nearby: string[]; // slugs
};

/** « à Charquemont », « au Russey » : la préposition contractée avec l'article du nom de la commune. */
export const inCity = (name: string) => (name.startsWith("Le ") ? `au ${name.slice(3)}` : name.startsWith("Les ") ? `aux ${name.slice(4)}` : `à ${name}`);

export const cities: City[] = [
  {
    slug: "charquemont",
    name: "Charquemont",
    postalCode: "25140",
    department: "Doubs",
    modes: ["distributeur", "livraison-locale"],
    title: "CBD Charquemont : distributeur 24h/24 et livraison",
    description: "CBD à Charquemont (25140) : distributeur automatique CBDoux ouvert 24 h/24 rue de la Vierge, vente validée en direct, livraison à domicile. THC < 0,3 %.",
    intro: "Charquemont est le berceau de CBDoux : c'est ici, à la Station Lavage Central, rue de la Vierge, qu'a ouvert notre premier distributeur automatique de CBD. Il y est aujourd'hui installé dans un chalet en bois, accessible jour et nuit.",
    body: [
      "Le distributeur de Charquemont propose nos références phares (fleurs, résines, huiles cutanées) conservées à 20 °C dans des sachets hermétiques biphase, avec paiement par carte bancaire. Chaque vente y est validée en direct, par caméra connectée avec haut-parleur intégré : un membre de l'équipe vérifie votre majorité et vous communique le code d'achat. Il fonctionne 24 h/24, 7 j/7, le dimanche et les jours fériés compris — pratique après une journée de travail en Suisse voisine ou un week-end de randonnée sur le plateau.",
      `Vous préférez choisir tranquillement parmi les ${REFERENCES} références du catalogue ? Commandez en ligne et faites-vous livrer à domicile à Charquemont par nos soins, en quelques heures (${PORT}), ou retirez gratuitement votre commande à Damprichard ou au Russey, à quelques minutes.`,
    ],
    faq: [
      { q: "Où se trouve exactement le distributeur de Charquemont ?", a: "À la Station Lavage Central, rue de la Vierge, dans un chalet en bois. La cabine téléphonique qui l'abritait à l'origine est au Russey depuis décembre 2026. Un lien d'itinéraire est disponible sur notre page Distributeurs." },
      { q: "Puis-je être livré à Charquemont le jour même ?", a: "Oui, le plus souvent : nous livrons à domicile en quelques heures, sur un créneau convenu par WhatsApp. Et pour un besoin immédiat, le distributeur est ouvert 24 h/24." },
      { q: "Le distributeur de Charquemont est-il ouvert le dimanche ?", a: "Oui : il fonctionne 24 h/24, 7 jours sur 7, dimanches et jours fériés compris. La validation de la vente par caméra fonctionne de jour comme de nuit." },
    ],
    nearby: ["damprichard", "le-russey", "maiche"],
  },
  {
    slug: "le-russey",
    name: "Le Russey",
    postalCode: "25210",
    department: "Doubs",
    modes: ["distributeur", "retrait", "livraison-locale"],
    title: "CBD Le Russey : distributeur 24h/24, retrait gratuit",
    description: "CBD au Russey (25210) : distributeur CBDoux ouvert 24 h/24 avenue du Maréchal de Lattre de Tassigny, après le Super U. Retrait gratuit, livraison locale.",
    intro: `Au Russey, notre distributeur automatique a changé de place en décembre 2026. Installé dans une ancienne cabine téléphonique rénovée, il se trouve désormais ${RUSSEY}. Le bourg est aussi l'un de nos deux points de retrait gratuit.`,
    body: [
      "Le distributeur du Russey fonctionne 24 h/24 et 7 j/7, avec paiement par carte. Chaque vente est validée en direct par caméra connectée avec haut-parleur intégré : un membre de l'équipe vérifie votre majorité et vous communique le code d'achat. Les produits y sont conservés à 20 °C en sachets hermétiques, exactement comme dans notre boutique en ligne. Idéal pour les habitants du plateau — Le Bélieu, Narbief, Bonnétage, Les Fontenelles, Noël-Cerneux — comme pour les frontaliers de passage.",
      `Au Russey, nous livrons aussi nous-mêmes votre commande à domicile, en quelques heures, sur un créneau convenu par WhatsApp : ${PORT_F} d'achat. Et pour un retrait gratuit, choisissez simplement « Retrait — Le Russey » à la commande.`,
    ],
    faq: [
      { q: "Où se trouve le distributeur CBDoux du Russey ?", a: `Depuis décembre 2026, ${RUSSEY}. Il n'est plus devant l'Hôtel du Commerce, face à la mairie.` },
      { q: "Comment retirer ma commande au Russey ?", a: "Choisissez « Retrait gratuit » puis « Le Russey » lors de la commande. Nous vous contactons sur WhatsApp pour fixer un rendez-vous, généralement dès le lendemain. Paiement par lien sécurisé ou sur place." },
      { q: "Quelles communes sont livrées à domicile autour du Russey ?", a: `Au Russey et dans ses villages (Bonnétage, Les Fontenelles, Narbief…), comme à Maîche, Charquemont et Damprichard, la livraison à domicile coûte ${PORT_F} d'achat. Plus loin, à Morteau, Villers-le-Lac, Orchamps-Vennes ou Pierrefontaine-les-Varans, nous livrons nous-mêmes ${DES_120}, sans frais. Le code postal saisi à la commande vous indique ce qui est proposé chez vous.` },
    ],
    nearby: ["charquemont", "morteau", "maiche", "pierrefontaine-les-varans"],
  },
  {
    slug: "damprichard",
    name: "Damprichard",
    postalCode: "25450",
    department: "Doubs",
    modes: ["retrait", "livraison-locale"],
    title: "CBD Damprichard : retrait gratuit et livraison",
    description: "CBD à Damprichard (25450) : retrait gratuit sur rendez-vous, livraison à domicile dans un rayon de 10 km, distributeur 24 h/24 à Charquemont.",
    intro: "Damprichard est notre point de retrait historique : commandez en ligne, puis récupérez gratuitement vos produits sur rendez-vous, en toute discrétion.",
    body: [
      "Le retrait à Damprichard est gratuit et sans minimum d'achat. Après votre commande, nous convenons d'un créneau par WhatsApp — souvent dès le lendemain. Vous pouvez payer en ligne par carte, ou sur place en espèces ou par carte au moment du retrait. Pensez à vous munir d'une pièce d'identité : la vente est réservée aux adultes.",
      `Dans un rayon de 10 km autour de Damprichard (Trévillers, Indevillers, Charmauvillers, Fessevillers, Goumois…), nous livrons également à domicile, en quelques heures, pour ${PORT}. Et le distributeur 24/7 de Charquemont est à moins de dix minutes.`,
    ],
    faq: [
      { q: "Faut-il un minimum d'achat pour le retrait à Damprichard ?", a: "Non. Le retrait est gratuit dès le premier gramme." },
      { q: "Peut-on payer en espèces au retrait ?", a: "Oui, en choisissant « Payer sur place au retrait » lors de la commande." },
    ],
    nearby: ["charquemont", "maiche", "saint-hippolyte"],
  },
  {
    slug: "maiche",
    name: "Maîche",
    postalCode: "25120",
    department: "Doubs",
    modes: ["livraison-locale", "distributeur"],
    title: "CBD Maîche : livraison et distributeurs 24h/24",
    description: "CBD à Maîche (25120) : livraison à domicile par CBDoux en quelques heures, offerte dès 60 €. Distributeurs 24 h/24 à Charquemont et au Russey.",
    intro: "Maîche est au centre de notre zone de livraison locale : commandez en ligne et recevez vos produits chez vous en quelques heures, remis en main propre sur un créneau convenu.",
    body: [
      `À Maîche, pas besoin de se déplacer : CBDoux livre directement à domicile dans tout le secteur (Maîche, Les Écorces, Frambouhans, Charmauvillers, Thiébouhans, Mancenans-Lizerne…) pour ${PORT} d'achat. Vos produits arrivent dans leurs sachets hermétiques d'origine, remis en main propre à un adulte.`,
      "Pour un achat immédiat, deux distributeurs automatiques sont à un quart d'heure au plus : Charquemont (Station Lavage Central) et Le Russey (entrée du village côté Morteau, après le Super U), ouverts 24 h/24. Et pour un conseil personnalisé sur les forces ou les variétés, nous répondons sur WhatsApp 7 j/7.",
    ],
    faq: [
      { q: "Quel délai de livraison à Maîche ?", a: "Quelques heures après la commande, sur un créneau convenu par WhatsApp. Pour un besoin immédiat, les distributeurs de Charquemont et du Russey sont ouverts 24 h/24." },
      { q: "Le livreur peut-il déposer le colis dans la boîte aux lettres ?", a: "Non : la remise se fait en main propre à une personne majeure, par discrétion et parce que nous ne vendons qu'aux adultes." },
    ],
    nearby: ["charquemont", "damprichard", "le-russey"],
  },
  {
    slug: "morteau",
    name: "Morteau",
    postalCode: "25500",
    department: "Doubs",
    modes: ["expedition", "livraison-locale"],
    title: "CBD Morteau : livré en 24 h, distributeur 24h/24 au Russey",
    description: "CBD à Morteau (25500) : Chronopost 24 h à 5,99 €, offert dès 60 €, livraison à domicile dès 120 € d'achat, distributeur ouvert 24 h/24 au Russey, à 20 minutes.",
    intro: `Morteau, Les Fins, Montlebon, Grand'Combe-Châteleu : dans le val de Morteau, vos commandes CBDoux arrivent en 24 h par Chronopost. Et ${DES_120}, nous vous les livrons nous-mêmes, en main propre.`,
    body: [
      `Commandez en ligne parmi nos ${REFERENCES} références — Super Lemon Haze hydro, Amnesia, Orangello, résines 3X Filtré et Olivette Gold, huiles Full Spectrum cutanées. Passée avant 13 h, votre commande part le jour même et Chronopost la livre le lendemain, contre signature, dans un colis neutre : ${PORT} d'achat.`,
      `${DES_120_CAP}, vous pouvez choisir la livraison par nos soins : elle est offerte, se fait en quelques heures sur un créneau convenu par WhatsApp, et vos produits vous sont remis en main propre. Et nos distributeurs 24/7 du Russey (20 minutes) et de Charquemont restent accessibles à toute heure.`,
    ],
    faq: [
      { q: "Y a-t-il un distributeur de CBD près de Morteau ?", a: "Oui, au Russey, à une vingtaine de minutes de Morteau : avenue du Maréchal de Lattre de Tassigny, à l'entrée du village quand on arrive de Morteau, à côté des distributeurs de tacos, de kebabs et de boissons. Il est ouvert 24 h/24, dimanches et jours fériés compris, et chaque vente y est validée en direct par un membre de l'équipe." },
      { q: "Livrez-vous aussi Villers-le-Lac et Les Fins ?", a: `Oui, aux mêmes conditions qu'à Morteau : Chronopost en 24 h, ou livraison à domicile par nos soins ${DES_120} (codes postaux 25500 et 25130).` },
      { q: "Livraison par nos soins ou Chronopost : que choisir à Morteau ?", a: `Tout dépend du montant de votre commande. Chronopost livre le lendemain, contre signature : ${PORT} d'achat. ${DES_120_CAP}, vous pouvez aussi choisir la livraison par nos soins, offerte : remise en main propre, en quelques heures, sur rendez-vous.` },
    ],
    nearby: ["villers-le-lac", "le-russey", "pontarlier"],
  },
  {
    slug: "villers-le-lac",
    name: "Villers-le-Lac",
    postalCode: "25130",
    department: "Doubs",
    modes: ["expedition", "livraison-locale"],
    title: "CBD Villers-le-Lac : livré en 24 h ou à domicile",
    description: "CBD à Villers-le-Lac (25130) : Chronopost 24 h à 5,99 €, offert dès 60 €. Livraison à domicile par nos soins dès 120 € d'achat. Lots analysés, THC < 0,3 %.",
    intro: `À deux pas de la frontière suisse, Villers-le-Lac reçoit ses commandes CBDoux en 24 h par Chronopost ; ${DES_120}, nous les livrons nous-mêmes, en main propre. Des produits CBD légaux en France, analysés.`,
    body: [
      "Le Saut du Doubs, les bassins, la frontière : Villers-le-Lac vit entre deux pays. Côté CBD, la réglementation française s'applique : THC inférieur à 0,3 %, variétés autorisées, vente aux adultes. Tous nos produits respectent ces règles.",
      `Commandez en ligne : Chronopost livre le lendemain, contre signature, pour ${PORT} d'achat. ${DES_120_CAP}, vous pouvez choisir la livraison par nos soins, offerte : nous convenons d'un créneau par WhatsApp et livrons en quelques heures.`,
    ],
    faq: [
      { q: "Puis-je ramener du CBD acheté en Suisse en France ?", a: "La législation suisse autorise jusqu'à 1 % de THC, la France 0,3 % : un produit suisse peut donc être illégal en France. Nos produits sont conformes à la réglementation française." },
      { q: "Quel délai pour une livraison à Villers-le-Lac ?", a: `Le lendemain en Chronopost, pour une commande passée avant 13 h (jours ouvrés). ${DES_120_CAP}, quelques heures en livraison par nos soins, sur rendez-vous.` },
    ],
    nearby: ["morteau", "le-russey", "charquemont"],
  },
  {
    slug: "saint-hippolyte",
    name: "Saint-Hippolyte",
    postalCode: "25190",
    department: "Doubs",
    modes: ["livraison-locale", "expedition"],
    title: "CBD Saint-Hippolyte : livraison locale et Chronopost",
    description: "CBD à Saint-Hippolyte (25190) et dans la vallée du Dessoubre : livraison à domicile CBDoux ou Chronopost 24 h, retrait gratuit à Damprichard. THC < 0,3 %.",
    intro: "Au confluent du Doubs et du Dessoubre, Saint-Hippolyte est à la limite de notre zone de livraison locale et à un quart d'heure de notre point de retrait de Damprichard.",
    body: [
      `À Saint-Hippolyte, nous livrons à domicile par nos soins, en quelques heures : ${PORT_F} d'achat. Le code postal saisi à la commande vous le propose. Autre solution simple, le retrait gratuit à Damprichard : rendez-vous convenu par WhatsApp, paiement par lien sécurisé ou sur place.`,
      `Vous préférez un transporteur ? Chronopost livre le lendemain pour ${PORT}. Dans tous les cas, votre colis est neutre et vos produits voyagent dans des sachets hermétiques inodores.`,
    ],
    faq: [
      { q: "Saint-Hippolyte est-il dans la zone de livraison locale ?", a: `Oui : avec le code postal 25190, la livraison à domicile par nos soins vous est proposée à la commande (${PORT_F} d'achat). Le retrait gratuit à Damprichard (15 minutes) et Chronopost, livré le lendemain, restent disponibles.` },
    ],
    nearby: ["damprichard", "maiche", "pont-de-roide", "montbeliard"],
  },
  {
    slug: "pierrefontaine-les-varans",
    name: "Pierrefontaine-les-Varans",
    postalCode: "25510",
    department: "Doubs",
    modes: ["expedition", "livraison-locale", "distributeur"],
    title: "CBD Pierrefontaine-les-Varans : livraison en 24 h",
    description: "CBD à Pierrefontaine-les-Varans (25510) : Chronopost 24 h à 5,99 €, offert dès 60 €. Livraison par nos soins dès 120 € d'achat. Distributeur 24 h/24 au Russey.",
    intro: `À Pierrefontaine-les-Varans, vos commandes CBDoux arrivent en 24 h par Chronopost. Et ${DES_120}, nous vous les livrons nous-mêmes, en main propre, sur un créneau convenu par WhatsApp.`,
    body: [
      `À Pierrefontaine-les-Varans et dans les villages voisins — Laviron, Domprel, La Sommette, Germéfontaine —, Chronopost livre le lendemain, contre signature : ${PORT} d'achat. ${DES_120_CAP}, nous livrons nous-mêmes, en quelques heures, et la livraison est offerte : le code postal saisi à la commande vous la propose.`,
      "Pour un achat immédiat, le distributeur du Russey est ouvert 24 h/24, à une vingtaine de kilomètres : chaque vente y est validée en direct par caméra connectée.",
    ],
    faq: [
      { q: "Quel délai de livraison à Pierrefontaine-les-Varans ?", a: `Le lendemain par Chronopost, pour une commande passée avant 13 h (jours ouvrés). ${DES_120_CAP}, quelques heures en livraison par nos soins, sur un créneau convenu par WhatsApp : la remise se fait en main propre, à une personne majeure.` },
      { q: "Quelles communes autour de Pierrefontaine sont livrées à domicile ?", a: `Celles du code postal 25510, dont Laviron, Domprel, La Sommette et Germéfontaine, ${DES_120}. En dessous, Chronopost livre le lendemain.` },
    ],
    nearby: ["le-russey", "orchamps-vennes", "maiche"],
  },
  {
    slug: "orchamps-vennes",
    name: "Orchamps-Vennes",
    postalCode: "25390",
    department: "Doubs",
    modes: ["expedition", "livraison-locale"],
    title: "CBD Orchamps-Vennes et Fuans : livraison en 24 h",
    description: "CBD à Orchamps-Vennes, Fuans et Loray (25390) : Chronopost 24 h à 5,99 €, offert dès 60 €. Livraison à domicile par nos soins dès 120 € d'achat.",
    intro: `Orchamps-Vennes, Fuans, Loray : vos commandes CBDoux y arrivent en 24 h par Chronopost. Et ${DES_120}, nous vous les livrons nous-mêmes, en main propre, sur un créneau convenu.`,
    body: [
      `Entre Valdahon et Le Russey, Chronopost livre le lendemain, contre signature : ${PORT} d'achat. ${DES_120_CAP}, nous livrons nous-mêmes sur le plateau, en quelques heures, sur un créneau convenu par WhatsApp : la livraison est alors offerte.`,
      "Le distributeur 24/7 du Russey (entrée du village côté Morteau, après le Super U) est à un quart d'heure pour un achat immédiat. Et pour un conseil sur les variétés ou les forces, nous sommes disponibles sur WhatsApp 7 j/7.",
    ],
    faq: [
      { q: "Livrez-vous aussi Valdahon ?", a: `Par Chronopost, oui : livraison le lendemain, ${PORT} d'achat. La livraison par nos soins s'arrête au secteur d'Orchamps-Vennes.` },
    ],
    nearby: ["le-russey", "morteau", "valdahon", "pierrefontaine-les-varans"],
  },
  {
    slug: "valdahon",
    name: "Valdahon",
    postalCode: "25800",
    department: "Doubs",
    modes: ["expedition"],
    title: "CBD Valdahon : livraison en 24 h, colis discret",
    description: "CBD à Valdahon (25800) : CBDoux livre depuis le Haut-Doubs en 24 h par Chronopost, 5,99 €, offert dès 60 €. Distributeur ouvert 24 h/24 au Russey.",
    intro: "Valdahon est aux portes de notre secteur : vos commandes y arrivent en 24 h par Chronopost, et le distributeur du Russey reste ouvert jour et nuit, à 35 km environ.",
    body: [
      `Depuis Valdahon, Vercel-Villedieu-le-Camp, Étalans ou Avoudrey, le plus simple est la commande en ligne : passée avant 13 h, elle part le jour même et Chronopost la livre le lendemain, contre signature, pour ${PORT} d'achat. Le colis est neutre, sans mention de son contenu.`,
      `Vous passez par le plateau ? Le distributeur CBDoux du Russey est ouvert 24 h/24 : chaque vente y est validée en direct par caméra connectée. Et à quelques kilomètres de Valdahon, dans le secteur d'Orchamps-Vennes, nous livrons déjà nous-mêmes à domicile, ${DES_120}.`,
    ],
    faq: [
      { q: "La livraison à domicile par CBDoux est-elle possible à Valdahon ?", a: `Pas pour le moment : à Valdahon, c'est Chronopost qui livre, le lendemain, pour ${PORT} d'achat. La livraison par nos soins s'arrête au secteur d'Orchamps-Vennes.` },
      { q: "Y a-t-il un distributeur CBDoux à Valdahon ?", a: "Pas encore : les plus proches sont au Russey et à Charquemont, ouverts 24 h/24. Vous avez un emplacement à proposer à Valdahon ? Écrivez-nous sur WhatsApp." },
    ],
    nearby: ["orchamps-vennes", "le-russey", "besancon", "baume-les-dames"],
  },
  {
    slug: "pont-de-roide",
    name: "Pont-de-Roide",
    postalCode: "25150",
    department: "Doubs",
    modes: ["expedition", "retrait"],
    title: "CBD Pont-de-Roide : livraison en 24 h, retrait gratuit",
    description: "CBD à Pont-de-Roide-Vermondans (25150) : CBDoux livre en 24 h par Chronopost, 5,99 €, offert dès 60 €. Retrait gratuit à Damprichard, sur le plateau.",
    intro: "À Pont-de-Roide-Vermondans, vos commandes CBDoux arrivent en 24 h par Chronopost. Et si vous montez sur le plateau de Maîche, le retrait est gratuit à Damprichard.",
    body: [
      `Pont-de-Roide, Mathay, Noirefontaine, Villars-sous-Dampjoux : toute la vallée est livrée par Chronopost. Commande avant 13 h, colis parti le jour même et remis le lendemain contre signature, pour ${PORT} d'achat. L'emballage est neutre, sans mention de son contenu.`,
      "Par Saint-Hippolyte, le plateau de Maîche est à une demi-heure environ : retrait gratuit sur rendez-vous à Damprichard, et distributeur ouvert 24 h/24 à Charquemont, où chaque vente est validée en direct par caméra connectée.",
    ],
    faq: [
      { q: "CBDoux livre-t-il à domicile à Pont-de-Roide ?", a: "Par Chronopost, oui : livraison le lendemain, 5,99 €, offerte dès 60 € d'achat. La livraison par nos soins couvre le plateau de Maîche et une partie du secteur de Saint-Hippolyte." },
      { q: "Où retirer gratuitement ma commande ?", a: "À Damprichard ou au Russey, sur rendez-vous convenu par WhatsApp après votre commande." },
    ],
    nearby: ["saint-hippolyte", "montbeliard", "maiche"],
  },
  {
    slug: "pontarlier",
    name: "Pontarlier",
    postalCode: "25300",
    department: "Doubs",
    modes: ["expedition"],
    title: "CBD Pontarlier : livraison en 24 h, colis discret",
    description: "CBD à Pontarlier (25300) : CBDoux, boutique du Haut-Doubs, livre en 24 h par Chronopost pour 5,99 € (offert dès 60 €), en colis neutre.",
    intro: "Pontarlier et le Haut-Doubs pontissalien sont à une heure de nos distributeurs, mais à 24 h de votre porte : commandez avant 13 h, votre colis part le jour même.",
    body: [
      "CBDoux est une boutique du Doubs : nous connaissons le plateau, ses hivers et ses habitants frontaliers. Nos produits sont conservés à 20 °C dans des sachets hermétiques biphase et expédiés dans un colis neutre, sans aucune mention extérieure. Le libellé sur votre relevé bancaire est lui aussi neutre.",
      `Chronopost livre le lendemain, contre signature : ${PORT} d'achat. Toutes nos fleurs et résines affichent un THC inférieur à 0,3 %, analyses à l'appui.`,
    ],
    faq: [
      { q: "Combien de temps pour recevoir ma commande à Pontarlier ?", a: "Commande avant 13 h = expédition le jour même. Chronopost livre le lendemain (jours ouvrés)." },
      { q: "Le colis est-il discret ?", a: "Totalement : emballage neutre, sachets hermétiques inodores, libellé bancaire neutre." },
    ],
    nearby: ["morteau", "besancon", "villers-le-lac"],
  },
  {
    slug: "besancon",
    name: "Besançon",
    postalCode: "25000",
    department: "Doubs",
    modes: ["expedition"],
    title: "CBD Besançon : livraison en 24 h, colis discret",
    description: "Acheter du CBD à Besançon (25000) : CBDoux livre depuis le Haut-Doubs en 24 h, en colis discret. Fleurs, résines filtrées, huiles cutanées, THC < 0,3 %.",
    intro: "Besançon compte de nombreuses boutiques de CBD. CBDoux, c'est l'alternative en ligne d'une boutique du Haut-Doubs : des lots analysés, des prix au gramme transparents et une livraison en 24 h.",
    body: [
      "Notre catalogue est pensé pour les connaisseurs comme pour les débutants : fleurs indoor et hydroponie (Super Lemon Haze, Amnesia, Orangello), résines filtrées (3X Filtré) et pressées (Olivette Gold), huiles Full Spectrum cutanées, vape. Chaque fiche indique la force (Classique, 2, 3, Maxi), l'usage prévu et renvoie vers l'analyse du lot quand elle est publiée.",
      `À Besançon, Chronopost livre le lendemain pour ${PORT} d'achat. Votre colis est neutre et le libellé bancaire discret. Une question avant de commander ? WhatsApp 7 j/7.`,
    ],
    faq: [
      { q: "Proposez-vous un point de retrait à Besançon ?", a: "Pas pour le moment : nos points de retrait sont à Damprichard et au Russey. À Besançon, Chronopost livre le lendemain." },
      { q: "Vos prix sont-ils compétitifs par rapport aux boutiques bisontines ?", a: `Nos fleurs sont à partir de ${perGramFrom("fleurs")}/g et nos résines à partir de ${perGramFrom("resines")}/g (prix au gramme des plus grands formats), avec la livraison offerte dès 60 €.` },
    ],
    nearby: ["pontarlier", "valdahon", "baume-les-dames", "montbeliard"],
  },
  {
    slug: "baume-les-dames",
    name: "Baume-les-Dames",
    postalCode: "25110",
    department: "Doubs",
    modes: ["expedition"],
    title: "CBD Baume-les-Dames : livraison en 24 h par CBDoux",
    description: "CBD à Baume-les-Dames (25110) : fleurs, résines et huiles cutanées analysées, livrées par CBDoux en 24 h en colis neutre. 5,99 €, offert dès 60 €.",
    intro: "Baume-les-Dames est à une heure environ de nos distributeurs du Haut-Doubs, mais à 24 h de votre porte : commandez avant 13 h, votre colis part le jour même.",
    body: [
      `CBDoux est une boutique du Doubs, installée dans le Haut-Doubs. Depuis Baume-les-Dames, Autechaux, Pont-les-Moulins ou Hyèvre-Paroisse, la commande en ligne est la voie la plus rapide : Chronopost livre le lendemain, contre signature, pour ${PORT} d'achat.`,
      "Fleurs, résines, huiles à usage cutané, vape : chaque fiche indique la force, le prix au gramme et renvoie à l'analyse de laboratoire quand elle est publiée. Le colis est neutre, les sachets hermétiques. Une question avant de commander ? Nous répondons sur WhatsApp 7 jours sur 7.",
    ],
    faq: [
      { q: "Combien de temps pour être livré à Baume-les-Dames ?", a: "Commande avant 13 h, expédition le jour même : Chronopost livre le lendemain (jours ouvrés), contre signature." },
      { q: "Le colis est-il discret ?", a: "Oui : emballage neutre, sans mention de son contenu, et sachets hermétiques inodores." },
    ],
    nearby: ["besancon", "valdahon", "montbeliard"],
  },
  {
    slug: "montbeliard",
    name: "Montbéliard",
    postalCode: "25200",
    department: "Doubs",
    modes: ["expedition"],
    title: "CBD Montbéliard : commande en ligne, colis discret",
    description: "CBD livré à Montbéliard (25200) et dans le Pays de Montbéliard : Chronopost 24 h à 5,99 €, offert dès 60 €. Sélection analysée, THC < 0,3 %.",
    intro: "Depuis le Haut-Doubs, nous expédions chaque jour vers Montbéliard, Audincourt, Valentigney et Sochaux : commande avant 13 h, colis parti le jour même.",
    body: [
      "CBDoux est né à 45 minutes de Montbéliard, dans le Haut-Doubs horloger. Nous sélectionnons des fleurs et résines de chanvre pour leur qualité (trichomes, arômes, manucure) et publions nos analyses de laboratoire : THC toujours inférieur à 0,3 %.",
      `Commande avant 13 h, colis parti le jour même : Chronopost livre le lendemain, contre signature, pour ${PORT} d'achat. Emballage neutre, sachets hermétiques, numéro de suivi. Et si vous passez par le Haut-Doubs, nos distributeurs 24/7 de Charquemont et du Russey vous attendent.`,
    ],
    faq: [
      { q: "Quel est le délai de livraison pour Montbéliard ?", a: "Commande avant 13 h, livraison le lendemain par Chronopost (jours ouvrés), remise contre signature." },
    ],
    nearby: ["saint-hippolyte", "pont-de-roide", "belfort", "besancon"],
  },
  {
    slug: "belfort",
    name: "Belfort",
    postalCode: "90000",
    department: "Territoire de Belfort",
    modes: ["expedition"],
    title: "CBD Belfort : livraison en 24 h par CBDoux",
    description: "Achetez du CBD à Belfort (90000) chez CBDoux : fleurs, résines, huiles cutanées et vape analysées, livrées en 24 h en colis neutre. Port offert dès 60 €.",
    intro: "Belfort est à une heure environ de notre Haut-Doubs natal : vos commandes y arrivent en 24 h par Chronopost, dans un colis parfaitement neutre.",
    body: [
      "Fleurs indoor et hydroponie, résines filtrées, huiles Full Spectrum à usage cutané, pods : notre sélection est goûtée, validée puis analysée lot par lot. Les forces Classique, 2, 3 et Maxi permettent à chacun de trouver le bon niveau — les débutants commencent toujours par la force Classique.",
      `Commande avant 13 h = expédition le jour même, livraison le lendemain : ${PORT} d'achat. Commande en un clic sur WhatsApp, paiement par lien sécurisé.`,
    ],
    faq: [
      { q: "Expédiez-vous dans tout le Territoire de Belfort ?", a: "Oui, comme partout en France métropolitaine : Belfort, Delle, Giromagny, Valdoie… aux mêmes tarifs." },
    ],
    nearby: ["montbeliard", "besancon", "saint-hippolyte"],
  },
];

export function getCity(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug);
}

/** Communes proches de la frontière suisse : leur page renvoie au guide sur le CBD acheté en Suisse. */
const FRONTALIERES = new Set(["charquemont", "le-russey", "damprichard", "maiche", "morteau", "villers-le-lac", "saint-hippolyte", "orchamps-vennes", "pierrefontaine-les-varans", "pontarlier"]);

/**
 * Guides proposés au bas de la page d'une commune (identifiants de src/data/guides.ts) : les distributeurs là où il
 * y en a un tout près, la frontière suisse dans le Haut-Doubs, la livraison et la loi ailleurs.
 */
export function guideSlugsForCity(c: City): string[] {
  if (c.modes.includes("distributeur")) return ["distributeur-automatique-cbd", "cbd-suisse-france-frontiere", "cbd-haut-doubs-distributeurs-24h"];
  if (FRONTALIERES.has(c.slug)) return ["cbd-suisse-france-frontiere", "cbd-haut-doubs-distributeurs-24h", "livraison-cbd-discrete-france"];
  return ["livraison-cbd-discrete-france", "cbd-legal-france", "comment-choisir-fleur-cbd"];
}
