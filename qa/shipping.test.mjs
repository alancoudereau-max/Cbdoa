// Contrôle des règles de livraison (src/lib/shipping.ts), sans navigateur : port Chronopost, deux secteurs de
// livraison à domicile par nos soins, minimum d'achat du secteur éloigné, et accord des textes avec ces règles.
//   node --experimental-strip-types --no-warnings --import ./qa/alias.mjs qa/shipping.test.mjs
// Règles données par Alan le 17/12/2026 : port à 5,99 €, offert dès 60 € (Chronopost, et livraison à domicile
// jusqu'au Russey) ; plus loin, Morteau par exemple, livraison à domicile à partir de 120 € d'achat seulement,
// alors offerte. Si une règle change, les montants attendus ci-dessous sont à mettre à jour.
import assert from "node:assert/strict";
import {
  availableShippingMethods,
  localDeliveryShortfall,
  localZoneFor,
  isLocalPostalCode,
  shippingPriceFor,
  shippingMethods,
  localZones,
  LOCAL_POSTAL_CODES,
  SHIPPING_PRICE_CENTS,
  FREE_SHIPPING_FROM_CENTS,
  LOCAL_FAR_MIN_ORDER_CENTS,
} from "../src/lib/shipping.ts";
import { cities } from "../src/data/cities.ts";
import { readFileSync } from "node:fs";

const plain = (s) => s.replace(/[\u00a0\u202f]/g, " ");
const euros = (cents) => `${String(cents / 100).replace(".", ",")} €`;
const lines = [{ grams: 1, quantity: 1 }];
const modes = (subtotalCents, postalCode) => Object.fromEntries(availableShippingMethods({ subtotalCents, lines, postalCode }).map((m) => [m.id, m]));
const LOCAL = "livraison-locale";

// Les montants
assert.equal(SHIPPING_PRICE_CENTS, 599);
assert.equal(FREE_SHIPPING_FROM_CENTS, 6000);
assert.equal(LOCAL_FAR_MIN_ORDER_CENTS, 12000);

// Le découpage confirmé par Alan : chaque code postal est dans son secteur, et dans un seul
const expected = {
  proche: ["25450", "25140", "25120", "25470", "25190", "25210"], // Damprichard, Charquemont, Maîche, Trévillers et Goumois, Saint-Hippolyte, Le Russey
  eloigne: ["25500", "25130", "25390", "25510", "25380", "25570"], // Morteau et Les Fins, Villers-le-Lac, Orchamps-Vennes, Pierrefontaine-les-Varans, Belleherbe, Grand'Combe-Châteleu
};
for (const [zone, codes] of Object.entries(expected)) for (const cp of codes) assert.equal(localZoneFor(cp)?.id, zone, `secteur de ${cp}`);
for (const cp of ["25300", "25800", "25150", "25000", "75011", "", " ", undefined, null]) {
  assert.equal(localZoneFor(cp), null, `hors secteur : ${cp}`);
  assert.equal(isLocalPostalCode(cp), false);
}
assert.equal(localZoneFor(" 25500 ")?.id, "eloigne"); // espaces autour du code
assert.equal(LOCAL_POSTAL_CODES.size, 12);
assert.equal(LOCAL_POSTAL_CODES.size, localZones.reduce((n, z) => n + z.postalCodes.length, 0), "un code postal figure dans deux secteurs");

// Chronopost : 5,99 €, offert dès 60 €, partout. Retrait : toujours gratuit.
for (const cp of ["75011", "25140", "25500", undefined]) {
  assert.equal(modes(100, cp).chronopost.computedPriceCents, 599);
  assert.equal(modes(5999, cp).chronopost.computedPriceCents, 599);
  assert.equal(modes(6000, cp).chronopost.computedPriceCents, 0);
  assert.equal(modes(6000, cp).chronopost.free, true);
  assert.equal(modes(100, cp).retrait.computedPriceCents, 0);
}

// Hors des deux secteurs : pas de livraison à domicile, quel que soit le panier
for (const cp of ["75011", "25300", "25800", undefined]) {
  assert.equal(modes(50000, cp)[LOCAL], undefined);
  assert.equal(localDeliveryShortfall({ subtotalCents: 100, postalCode: cp }), null);
}

// Secteur proche : pas de minimum, 5,99 €, offerte dès 60 €
for (const cp of expected.proche) {
  assert.equal(modes(100, cp)[LOCAL].computedPriceCents, 599, `${cp}, panier de 1 €`);
  assert.equal(modes(5999, cp)[LOCAL].computedPriceCents, 599);
  assert.equal(modes(6000, cp)[LOCAL].computedPriceCents, 0);
  assert.equal(modes(6000, cp)[LOCAL].free, true);
  assert.equal(modes(20000, cp)[LOCAL].computedPriceCents, 0);
  assert.equal(localDeliveryShortfall({ subtotalCents: 100, postalCode: cp }), null);
  assert.match(modes(100, cp)[LOCAL].description, /Offerte dès 60 € d'achat\.$/);
}

// Secteur éloigné : pas proposée sous 120 € ; à partir de 120 €, proposée et offerte
for (const cp of expected.eloigne) {
  assert.equal(modes(100, cp)[LOCAL], undefined, `${cp}, panier de 1 €`);
  assert.equal(modes(6000, cp)[LOCAL], undefined, `${cp}, panier de 60 €`);
  assert.equal(modes(11999, cp)[LOCAL], undefined);
  assert.equal(modes(12000, cp)[LOCAL].computedPriceCents, 0);
  assert.equal(modes(12000, cp)[LOCAL].free, true);
  assert.equal(modes(50000, cp)[LOCAL].computedPriceCents, 0);
  assert.match(modes(12000, cp)[LOCAL].description, /à partir de 120 € d'achat, et la livraison est offerte\.$/);
  // sous le minimum : la commande dit ce qu'il manque
  assert.equal(localDeliveryShortfall({ subtotalCents: 7500, postalCode: cp }).missingCents, 4500);
  assert.equal(localDeliveryShortfall({ subtotalCents: 7500, postalCode: cp }).zone.id, "eloigne");
  assert.equal(localDeliveryShortfall({ subtotalCents: 11999, postalCode: cp }).missingCents, 1);
  assert.equal(localDeliveryShortfall({ subtotalCents: 12000, postalCode: cp }), null);
  // sous le minimum, il reste Chronopost et le retrait
  assert.deepEqual(Object.keys(modes(6000, cp)), ["chronopost", "retrait"]);
}

// shippingPriceFor suit la même règle
const local = shippingMethods.find((m) => m.id === LOCAL);
assert.equal(shippingPriceFor(local, 5999, "25210"), 599);
assert.equal(shippingPriceFor(local, 6000, "25210"), 0);
assert.equal(shippingPriceFor(local, 12000, "25500"), 0);
assert.equal(shippingPriceFor(shippingMethods.find((m) => m.id === "chronopost"), 6000), 0);

// Les phrases citent les montants des règles
const [proche, eloigne] = localZones;
assert.deepEqual([proche.id, eloigne.id], ["proche", "eloigne"]);
assert.ok(proche.checkoutDescription.includes(`Offerte dès ${euros(proche.freeFromCents)} d'achat`));
assert.ok(eloigne.checkoutDescription.includes(`à partir de ${euros(eloigne.minOrderCents)} d'achat`));
assert.ok(local.description.includes(`${euros(proche.priceCents)}, offerte dès ${euros(proche.freeFromCents)} d'achat`), local.description);
assert.ok(local.description.includes(`à partir de ${euros(eloigne.minOrderCents)} d'achat`));
assert.ok(shippingMethods.find((m) => m.id === "chronopost").description.includes(`Offert dès ${euros(FREE_SHIPPING_FROM_CENTS)} d'achat`));

// Pages de ville : une commune annonce la livraison à domicile si, et seulement si, son code postal est dans un
// secteur. Dans le secteur éloigné, la page cite le minimum de 120 € et ne promet nulle part « offerte dès 60 € ».
for (const c of cities) {
  const zone = localZoneFor(c.postalCode);
  assert.equal(c.modes.includes(LOCAL), zone !== null, `livraison à domicile annoncée à ${c.name}`);
  const text = plain([c.title, c.description, c.intro, ...c.body, ...c.faq.map((f) => `${f.q} ${f.a}`)].join(" "));
  if (zone?.id === "eloigne") {
    assert.match(text, /120 € d'achat/, `${c.name} : minimum du secteur éloigné`);
    assert.doesNotMatch(text, /offerte dès 60 €/, `${c.name} : promesse du secteur proche`);
    assert.equal(c.modes[0], "expedition", `${c.name} : Chronopost d'abord`);
  }
  assert.doesNotMatch(text, /au même tarif/, `${c.name} : « au même tarif » n'est plus vrai partout`);
}

// CGV : le tableau des modes cite les codes postaux de chaque secteur, tous et seulement eux
const legal = readFileSync(new URL("../src/data/legal.ts", import.meta.url), "utf8");
for (const z of localZones) {
  const label = z.id === "proche" ? "secteur proche" : "secteur éloigné";
  const row = legal.split("\n").find((l) => l.includes(`Livraison locale par nos soins, ${label}`));
  assert.ok(row, `CGV : ligne du ${label}`);
  assert.deepEqual((row.match(/\b25\d{3}\b/g) ?? []).sort(), [...z.postalCodes].sort(), `CGV : codes postaux du ${label}`);
  assert.ok(row.includes(z.minOrderCents > 0 ? `à partir de ${euros(z.minOrderCents)} d'achat` : `offerte dès ${euros(z.freeFromCents)}`), `CGV : montant du ${label}`);
}

console.log(`livraison : tous les contrôles passent (${cities.length} pages de ville relues)`);
