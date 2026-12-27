import type { Metadata } from "next";
import Link from "next/link";
import { lexique, lexiqueByLetter } from "@/data/lexique";
import { SITE_URL } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, fr } from "@/lib/utils";

const COUNT = lexique.length;

export const metadata: Metadata = buildMetadata({
  title: `Lexique du CBD : ${COUNT} mots expliqués simplement`,
  description: "Full spectrum, trichomes, pollen, small buds, COA, novel food : chaque mot du CBD expliqué en deux ou trois phrases, avec le guide pour aller plus loin.",
  path: "/lexique-cbd",
  keywords: ["lexique cbd", "cbd définition", "vocabulaire cbd", "full spectrum définition", "trichomes cbd", "small buds définition", "pollen cbd c'est quoi", "coa cbd"],
});

/** Le lexique pour les moteurs de recherche : un ensemble de termes définis, chacun avec son ancre dans la page. */
function lexiqueJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${SITE_URL}/lexique-cbd#lexique`,
    name: "Lexique du CBD",
    url: absoluteUrl("/lexique-cbd"),
    inLanguage: "fr-FR",
    hasDefinedTerm: lexique.map((e) => ({
      "@type": "DefinedTerm",
      name: e.term,
      ...(e.aka ? { alternateName: e.aka } : {}),
      description: e.def,
      url: absoluteUrl(`/lexique-cbd#${e.slug}`),
      inDefinedTermSet: `${SITE_URL}/lexique-cbd#lexique`,
    })),
  };
}

export default function LexiquePage() {
  const letters = lexiqueByLetter();
  return (
    <div>
      <JsonLd data={lexiqueJsonLd()} />
      <PageHero
        crumbs={[
          { name: "Guides", path: "/guides" },
          { name: "Lexique du CBD", path: "/lexique-cbd" },
        ]}
        title={
          <>
            Le lexique du CBD, <em>mot par mot</em>
          </>
        }
        lead={fr(`${COUNT} mots que l'on croise sur une fiche produit, une analyse de laboratoire ou dans la loi, expliqués en deux ou trois phrases. Chaque définition renvoie au guide qui la détaille.`)}
      />

      <section className="wrap grid gap-10 pb-24 lg:grid-cols-12 lg:gap-10">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="t-title">Aller à une lettre</p>
            <nav aria-label="Lettres du lexique" className="mt-4 flex flex-wrap gap-2">
              {letters.map((l) => (
                <a key={l.letter} href={`#${l.entries[0].slug}`} className="btn btn-ghost btn-sm">
                  {l.letter}
                </a>
              ))}
            </nav>
            <p className="t-fine mt-6 measure">
              Un mot manque ?{" "}
              <Link href="/contact" className="link">
                Écrivez-nous
              </Link>
              , nous l'ajouterons. Pour aller plus loin,{" "}
              <Link href="/guides" className="link">
                tous nos guides
              </Link>
              .
            </p>
          </div>
        </aside>

        <div className="lg:col-span-7 lg:col-start-6">
          {lexique.map((e) => (
            <article key={e.slug} id={e.slug} className="scroll-mt-28 border-t border-foreground/15 py-7 last:border-b">
              <h2 className="t-h3">
                {fr(e.term)}
                {e.aka && <span className="ml-3 font-sans text-[0.9375rem] font-normal tracking-normal text-foreground/65">{fr(e.aka)}</span>}
              </h2>
              <p className="mt-3 measure-wide text-foreground/85">{fr(e.def)}</p>
              {e.more && (
                <Link href={e.more.href} className="link mt-3 inline-block text-[0.9375rem]">
                  {fr(e.more.label)}
                </Link>
              )}
            </article>
          ))}
          <p className="t-fine mt-8">Informations à caractère général, non médicales. Produits réservés aux adultes, THC &lt; 0,3 %.</p>
        </div>
      </section>
    </div>
  );
}
