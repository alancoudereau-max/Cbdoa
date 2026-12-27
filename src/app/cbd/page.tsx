import type { Metadata } from "next";
import Link from "next/link";
import { cities, inCity } from "@/data/cities";
import { locations } from "@/data/site";
import { formatPrice } from "@/data/products";
import { localZones, SHIPPING_PRICE_CENTS, FREE_SHIPPING_FROM_CENTS } from "@/lib/shipping";
import { PageHero } from "@/components/ui/PageHero";
import { HautDoubsMap } from "@/components/content/HautDoubsMap";
import { Faq } from "@/components/ui/Faq";
import { buildMetadata } from "@/lib/seo";
import { fr } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "CBD près de chez vous : Haut-Doubs, Doubs, France",
  description: "Du CBD autour de vous, à toute heure : distributeurs 24 h/24 à Charquemont et au Russey, retrait gratuit, livraison à domicile et Chronopost en 24 h.",
  path: "/cbd",
  keywords: ["cbd autour de moi", "cbd près de chez moi", "cbd doubs", "cbd haut-doubs", "cbd ouvert dimanche", "acheter cbd franche-comté"],
});

const [charquemont, russey] = locations.vendingMachines;
// Les deux secteurs de livraison à domicile et leurs montants viennent des règles (src/lib/shipping.ts).
const [proche, eloigne] = localZones;
const PORT = `${formatPrice(SHIPPING_PRICE_CENTS)}, offert dès ${formatPrice(FREE_SHIPPING_FROM_CENTS)} d'achat`;

/** Les trois façons d'acheter près de chez soi : distributeur, retrait, livraison à domicile. */
const ways = [
  {
    title: "Aux distributeurs, 24 h/24",
    text: `À ${charquemont.city}, ${charquemont.placeInSentence}, et au Russey, à l'entrée du village côté Morteau, après le Super U. Ouverts jour et nuit, dimanches et jours fériés compris ; chaque vente est validée en direct par un membre de l'équipe.`,
    href: "/distributeurs",
    link: "Adresses et itinéraires",
  },
  {
    title: "En retrait gratuit",
    text: "Commandez en ligne, puis retirez votre commande à Damprichard ou au Russey, sur un rendez-vous fixé par WhatsApp, généralement dès le lendemain.",
    href: "/livraison",
    link: "Comment se passe un retrait",
  },
  {
    title: "Livré chez vous",
    text: `Par nos soins, en quelques heures : ${formatPrice(proche.priceCents)}, offerte dès ${formatPrice(proche.freeFromCents)} d'achat autour de Maîche, Charquemont, Damprichard et du Russey ; à partir de ${formatPrice(eloigne.minOrderCents)} d'achat vers Morteau, Villers-le-Lac ou Orchamps-Vennes. Ailleurs, Chronopost livre en 24 h.`,
    href: "/livraison",
    link: "Modes et tarifs de livraison",
  },
];

const faq = [
  {
    q: "Où trouver du CBD autour de moi dans le Haut-Doubs ?",
    a: `CBDoux exploite deux distributeurs automatiques ouverts 24 h/24 : à ${charquemont.city}, ${charquemont.placeInSentence}, et au Russey, ${russey.placeInSentence}. Vous pouvez aussi retirer gratuitement une commande à Damprichard ou au Russey, ou vous faire livrer à domicile.`,
  },
  {
    q: "Où acheter du CBD un dimanche, un jour férié ou en pleine nuit ?",
    a: "Aux distributeurs de Charquemont et du Russey : ils fonctionnent 24 h/24 et 7 jours sur 7, dimanches et jours fériés compris. Chaque vente y est validée en direct par un membre de l'équipe, par caméra connectée, de jour comme de nuit.",
  },
  {
    q: "Livrez-vous du CBD à domicile près de chez moi ?",
    a: `Oui, par nos soins et en quelques heures, dans deux secteurs du Haut-Doubs. ${proche.towns} : ${formatPrice(proche.priceCents)}, offerte dès ${formatPrice(proche.freeFromCents)} d'achat. ${eloigne.towns} : à partir de ${formatPrice(eloigne.minOrderCents)} d'achat, et la livraison est alors offerte. À la commande, votre code postal indique votre secteur.`,
  },
  {
    q: "Ma commune n'est pas dans la liste : puis-je commander ?",
    a: `Oui. Nous expédions partout en France métropolitaine par Chronopost, en 24 h et dans un colis neutre : ${PORT}.`,
  },
];

const modeLabel: Record<string, string> = {
  distributeur: "distributeur 24 h/24",
  retrait: "retrait gratuit",
  "livraison-locale": "livraison à domicile",
  expedition: "livraison en 24 h",
};

// Communes qui ont leur propre distributeur ; ailleurs, le plus proche est « à proximité ».
const machineTowns = new Set<string>(locations.vendingMachines.map((m) => m.id));

export default function CbdIndexPage() {
  return (
    <div>
      <PageHero
        crumbs={[{ name: "CBD près de chez vous", path: "/cbd" }]}
        title={
          <>
            Du CBD premium, <em>près de chez vous</em>
          </>
        }
        lead="Distributeurs ouverts jour et nuit, retrait gratuit, livraison à domicile dans le Haut-Doubs et Chronopost en 24 h partout en France."
      />
      <section className="wrap grid gap-12 pb-16 sm:pb-24 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <HautDoubsMap />
            <p className="t-fine mt-4 measure">
              Livraison à domicile par nos soins dans un rayon de 30 km autour du Russey et de 10 km autour de Damprichard, côté français. Au-delà, Chronopost en 24 h.
            </p>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ul>
            {cities.map((c) => (
              <li key={c.slug} className="border-t border-foreground/15 last:border-b">
                <Link href={`/cbd/${c.slug}`} className="group grid gap-x-10 gap-y-1.5 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:py-6">
                  <h2 className="softens t-h3">CBD {inCity(c.name)}</h2>
                  <p className="t-num text-[0.9375rem] text-foreground/70 sm:text-right">
                    {c.postalCode}, {c.department}
                  </p>
                  <p className="text-[0.9375rem] text-foreground/75 sm:col-span-2 first-letter:uppercase">
                    {fr(c.modes.map((m) => (m === "distributeur" && !machineTowns.has(c.slug) ? "distributeur 24 h/24 à proximité" : modeLabel[m])).join(", "))}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 measure-wide text-foreground/75">
            Votre ville n'est pas listée ? Nous expédions partout en France métropolitaine :{" "}
            <Link href="/livraison" className="link">
              voir les modes et tarifs de livraison
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Trois façons d'acheter près de chez soi */}
      <section className="nuit section">
        <div className="wrap">
          <h2 className="t-h2 max-w-[20ch]">
            Trois façons d'acheter, <em>à toute heure</em>
          </h2>
          <ul className="mt-12 grid md:grid-cols-3">
            {ways.map((w, n) => (
              <li key={w.title} className={`border-t border-foreground/15 py-6 md:border-b md:pr-7 ${n ? "md:border-l md:pl-7" : ""}`}>
                <h3 className="t-title">{fr(w.title)}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-foreground/75">{fr(w.text)}</p>
                <Link href={w.href} className="link mt-4 inline-block text-[0.9375rem]">
                  {w.link}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h2 className="t-h2">CBD près de chez vous : vos questions</h2>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <Faq items={faq} />
          <p className="mt-8 text-foreground/75">
            Une autre question ?{" "}
            <Link href="/faq" className="link">
              Toutes les questions fréquentes
            </Link>
            , ou notre guide{" "}
            <Link href="/guides/cbd-haut-doubs-distributeurs-24h" className="link">
              CBD dans le Haut-Doubs
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
