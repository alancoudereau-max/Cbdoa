import { guides, type Guide } from "@/data/guides";
import { getProduct } from "@/data/products";
import { labelImage } from "@/lib/etiquettes";

/**
 * La photo qui accompagne un guide dans les listes : celle d'un des produits qu'il cite (une vraie photo
 * CBDoux, jamais une image d'illustration). Les guides sont parcourus dans l'ordre pour que deux guides
 * voisins ne montrent pas le même produit ; les guides sur les distributeurs montrent le chalet
 * (ou l'image qu'ils désignent eux-mêmes, champ `image`).
 */
const used = new Set<string>();
const images = new Map<string, { src: string; alt: string; paper: boolean }>();
for (const g of guides) {
  if (g.image) {
    images.set(g.slug, { ...g.image, paper: false });
    continue;
  }
  if (g.category === "Haut-Doubs" || g.category === "Distributeurs") {
    images.set(g.slug, { src: "/images/distributeurs/chalet.jpg", alt: "Un distributeur CBDoux, dans son chalet en bois", paper: false });
    continue;
  }
  const slug = g.relatedProducts.find((s) => !used.has(s) && getProduct(s)) ?? g.relatedProducts.find((s) => getProduct(s));
  const product = slug ? getProduct(slug) : undefined;
  if (!product) continue;
  used.add(product.slug);
  images.set(g.slug, { src: labelImage(product.image), alt: product.name, paper: true });
}

export function guideImage(guide: Guide) {
  return images.get(guide.slug) ?? null;
}
