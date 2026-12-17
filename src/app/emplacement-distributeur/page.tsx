import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { locations, site } from "@/data/site";
import { MachinePostcard } from "@/components/content/MachinePostcard";
import { RechercheEmplacements, EMPLACEMENT_MESSAGE } from "@/components/content/RechercheEmplacements";
import { PageHero } from "@/components/ui/PageHero";
import { Faq } from "@/components/ui/Faq";
import { buildMetadata } from "@/lib/seo";
import { fr } from "@/lib/utils";

/**
 * « Proposer un emplacement » : la page de ceux qui ont un lieu (station de lavage, garage, terrain privé…) et se
 * demandent comment accueillir un distributeur. Tout ce qui y est écrit vient de l'exploitant : recherche permanente
 * d'emplacements, loyer négociable, professionnels comme particuliers, contrat d'exploitation ou autre formule
 * (28/11/2026), préférence pour les lieux privés où l'on passe. Ne pas y ajouter de chiffre ni de condition
 * qu'il n'a pas donnés.
 */
export const metadata: Metadata = buildMetadata({
  title: "Proposer un emplacement pour distributeur automatique",
  description:
    "CBDoux recherche des emplacements pour ses distributeurs automatiques : loyer négociable, professionnels et particuliers, contrat d'exploitation.",
  path: "/emplacement-distributeur",
  image: "/images/distributeurs/cabine.jpg",
  keywords: ["emplacement distributeur automatique", "louer un emplacement pour distributeur automatique", "accueillir un distributeur automatique", "installer un distributeur automatique", "emplacement distributeur cbd"],
});

const whatsappLink = `${site.whatsapp}?text=${encodeURIComponent(EMPLACEMENT_MESSAGE)}`;

const steps = [
  { title: "Vous nous écrivez", text: "Sur WhatsApp : la commune, le type de lieu et, si vous en avez une, une photo de l'emplacement." },
  { title: "Nous regardons le lieu", text: "Passage, accès, aspects pratiques : nous en parlons avec vous, puis nous venons voir l'emplacement s'il convient." },
  { title: "Nous nous mettons d'accord", text: "Le loyer et la formule se discutent ensemble : contrat d'exploitation, ou autre formule." },
  { title: "Nous installons et nous gérons", text: "CBDoux installe la machine, la réassortit, l'entretient et répond aux clients. Vous n'avez pas à vous en occuper." },
];

const guarantees = [
  "Chaque vente est validée en direct : le client se présente devant une caméra connectée avec haut-parleur intégré, et un membre de l'équipe vérifie sa majorité avant de déverrouiller l'achat, de jour comme de nuit.",
  "Des produits légaux : CBD issu de variétés de chanvre autorisées, THC inférieur à 0,3 %, lots analysés en laboratoire.",
  "Un paiement par carte bancaire uniquement : la machine ne contient pas d'espèces.",
  "Une machine suivie : produits conservés à 20 °C, réassort régulier, assistance joignable 7 jours sur 7.",
  "Un exploitant identifié : la SARL SMART VEND, qui exploite déjà deux distributeurs CBDoux dans le Doubs, à Charquemont et au Russey.",
];

const faq = [
  { q: "Qui peut proposer un emplacement pour un distributeur ?", a: "Les professionnels comme les particuliers : station de lavage, garage, commerce, ou tout lieu privé où l'on passe." },
  { q: "Combien rapporte un emplacement de distributeur automatique ?", a: "Le loyer est négociable : il se discute au cas par cas, selon le lieu. Écrivez-nous sur WhatsApp, nous en parlons ensemble." },
  { q: "Quel contrat signe-t-on ?", a: "Un contrat d'exploitation, ou une autre formule à discuter ensemble." },
  { q: "Qui s'occupe du distributeur une fois installé ?", a: "CBDoux : installation, réassort, entretien et assistance aux clients, joignable 7 jours sur 7. Vous mettez l'emplacement à disposition." },
  { q: "Comment évitez-vous la vente aux mineurs ?", a: "Aucune vente n'est possible sans validation : le client se présente devant une caméra connectée avec haut-parleur intégré, un membre de l'équipe vérifie qu'il est majeur, puis lui communique le code qui déverrouille l'achat. De jour comme de nuit." },
  { q: "À quoi ressemble un distributeur CBDoux ?", a: "L'un est installé dans une ancienne cabine téléphonique rénovée, l'autre dans un chalet en bois. Photos et fonctionnement sont sur notre page Distributeurs." },
];

export default function EmplacementPage() {
  // La cabine téléphonique : la photo qui montre le mieux ce qu'est une machine installée.
  const cabine = locations.vendingMachines.find((m) => m.nickname === "La cabine") ?? locations.vendingMachines[0];
  return (
    <div>
      <PageHero
        crumbs={[
          { name: "Distributeurs 24/7", path: "/distributeurs" },
          { name: "Proposer un emplacement", path: "/emplacement-distributeur" },
        ]}
        title={
          <>
            Vous avez un emplacement ? <em>Nous y installons un distributeur.</em>
          </>
        }
        titleClassName="max-w-[17ch]"
        lead={fr(`${site.name} est en recherche permanente de nouveaux emplacements pour ses distributeurs automatiques. Professionnel ou particulier, vous mettez un lieu à disposition : vous percevez un loyer, nous nous occupons de la machine.`)}
        guilloche={false}
        aside={<MachinePostcard machine={cabine} className="mx-auto w-[70%] max-w-[19rem] lg:ml-auto lg:mr-6" style={{ "--tilt": "1.6deg", "--drift": "10px" } as CSSProperties} sizes="(max-width: 1024px) 70vw, 300px" priority />}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Proposer mon emplacement
          </a>
          <p className="t-fine">
            WhatsApp&nbsp;: <span className="t-num whitespace-nowrap">{site.phoneDisplay}</span>
          </p>
        </div>
      </PageHero>

      {/* Les conditions, telles que l'exploitant les a données */}
      <section className="nuit section-tight">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-10">
          <h2 className="t-h2 lg:col-span-5">
            Ce que nous <em>proposons.</em>
          </h2>
          <ul className="points text-[1.0625rem] font-medium lg:col-span-6 lg:col-start-7">
            {["Un loyer, négociable", "Pour les professionnels comme pour les particuliers", "Un contrat d'exploitation, ou une autre formule à discuter"].map((c) => (
              <li key={c} className="border-t border-foreground/15 py-3.5 last:border-b before:top-[1.735rem]">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Les étapes */}
      <section className="wrap section">
        <h2 className="t-h2">Comment ça se passe</h2>
        <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, n) => (
            <li key={s.title} className={`border-t border-foreground/15 py-6 sm:pr-7 lg:border-b ${n ? "lg:border-l lg:pl-7" : ""} ${n % 2 ? "sm:border-l sm:pl-7" : ""}`}>
              <span aria-hidden className="step-num step-num-lg">
                {n + 1}
              </span>
              <h3 className="t-title mt-5">{s.title}</h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-foreground/75">{fr(s.text)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Quels lieux, et ce qui rassure un propriétaire */}
      <section className="nuit section">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 className="t-h2">Quels lieux nous intéressent</h2>
            <p className="t-lead mt-6 measure">{fr("Des emplacements privés, là où l'on passe : station de lavage, garage, commerce. La machine prend peu de place : l'une des nôtres tient dans une ancienne cabine téléphonique.")}</p>
            <Link href="/distributeurs" className="link mt-6 inline-block">
              Voir nos distributeurs en service
            </Link>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="font-sans text-base font-semibold tracking-normal">Ce que vous accueillez</h2>
            <ul className="mt-4">
              {guarantees.map((g) => (
                <li key={g} className="border-t border-foreground/25 py-3.5 last:border-b">
                  {fr(g)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="wrap section grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h2 className="t-h2">{fr("Emplacement : vos questions")}</h2>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <Faq items={faq} />
          <p className="mt-8 text-foreground/75">
            Pour comprendre le fonctionnement d'une machine et le cadre légal, lisez notre guide{" "}
            <Link href="/guides/distributeur-automatique-cbd" className="link">
              Distributeur automatique de CBD : fonctionnement et loi
            </Link>
            .
          </p>
        </div>
      </section>

      {/* L'appel, comme sur l'accueil, pour conclure */}
      <RechercheEmplacements link={false} />
    </div>
  );
}
