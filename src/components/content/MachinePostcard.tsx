import Image from "next/image";
import type { CSSProperties } from "react";
import type { locations } from "@/data/site";
import { cn, fr } from "@/lib/utils";

type Machine = (typeof locations.vendingMachines)[number];

/**
 * La carte postale d'un distributeur : sa photo sur papier crème, avec la commune et le nom de son abri en légende.
 * Les photos actuelles datent d'avant l'échange des abris (décembre 2026) : là où le lieu compte (page Distributeurs,
 * pages de ville), `note` affiche la mention `photoNote` de la machine (« Photo prise à…, avant le déménagement »).
 * Sans photo (`image` vide dans src/data/site.ts), la carte est écrite : le repère pour trouver la machine.
 */
export function MachinePostcard({
  machine,
  className,
  style,
  sizes,
  priority,
  reveal,
  cityClassName = "text-[1.1875rem]",
  nicknameClassName = "text-[0.8125rem]",
  note = false,
}: {
  machine: Machine;
  className?: string;
  style?: CSSProperties;
  /** Largeurs d'affichage de la photo (attribut `sizes`) */
  sizes: string;
  priority?: boolean;
  reveal?: "left" | "right" | "up";
  cityClassName?: string;
  nicknameClassName?: string;
  /** Afficher la mention « photo prise avant le déménagement » */
  note?: boolean;
}) {
  return (
    <figure data-reveal={reveal} className={cn("paper postcard", className)} style={style}>
      {machine.image ? (
        <div className="overflow-hidden">
          <Image src={machine.image} alt={machine.imageAlt} width={machine.imageSize[0]} height={machine.imageSize[1]} sizes={sizes} className="block h-auto w-full" priority={priority} />
        </div>
      ) : (
        <div className="grid aspect-[5/4] place-content-center justify-items-center gap-3.5 border border-foreground/25 px-[8%] py-8 text-center">
          <span aria-hidden className="h-px w-10 bg-gold" />
          <p className="text-balance font-serif text-[clamp(1.25rem,4.6vw,1.75rem)] font-light leading-[1.15] tracking-[-0.02em]">{fr(machine.place)}</p>
          {machine.landmark && <p className="text-balance text-[0.9375rem] leading-snug text-foreground/80">{fr(machine.landmark)}</p>}
          <p className="text-[0.8125rem] text-foreground/70">{fr(`${machine.postalCode} ${machine.city}, ouvert 24 h/24`)}</p>
          <span aria-hidden className="h-px w-10 bg-gold" />
        </div>
      )}
      <figcaption>
        <span className={cn("t-note leading-tight", cityClassName)}>{machine.city}</span>
        <span className={cn("text-foreground/70", nicknameClassName)}>{machine.nickname}</span>
        {note && machine.image && machine.photoNote && <span className="basis-full whitespace-normal pt-1.5 text-[0.75rem] leading-snug text-foreground/65">{fr(machine.photoNote)}</span>}
      </figcaption>
    </figure>
  );
}
