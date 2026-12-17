import type { ReactNode } from "react";
import Link from "next/link";
import type { GuideBlock } from "@/data/guides";
import type { LegalBlock } from "@/data/legal";
import { fr } from "@/lib/utils";

type AnyBlock = GuideBlock | LegalBlock;

/**
 * Liens dans un paragraphe ou une puce : « [texte](/chemin) » devient un lien vers une page du site,
 * « [texte](https://…) » un lien vers une source extérieure (nouvel onglet). Le reste du texte passe par `fr`.
 */
const LINK = /\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]+)\)/g;

function rich(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const at = m.index ?? 0;
    if (at > last) parts.push(fr(text.slice(last, at)));
    const [, label, href] = m;
    parts.push(
      href.startsWith("/") ? (
        <Link key={at} href={href}>
          {fr(label)}
        </Link>
      ) : (
        <a key={at} href={href} target="_blank" rel="noopener noreferrer">
          {fr(label)}
        </a>
      ),
    );
    last = at + m[0].length;
  }
  if (!parts.length) return fr(text);
  if (last < text.length) parts.push(fr(text.slice(last)));
  return parts;
}

/** Rendu des blocs de contenu éditorial (guides, pages légales). */
export function Blocks({ blocks }: { blocks: AnyBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return <p key={i}>{rich(b.text)}</p>;
          case "ul":
            return (
              <ul key={i}>
                {b.items.map((it) => (
                  <li key={it}>{rich(it)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i}>
                {b.items.map((it) => (
                  <li key={it}>{rich(it)}</li>
                ))}
              </ol>
            );
          case "quote":
            return <blockquote key={i}>{fr(b.text)}</blockquote>;
          case "table":
            return (
              <div key={i} className="overflow-x-auto max-w-full">
                <table>
                  <thead>
                    <tr>
                      {b.headers.map((h, j) => (
                        <th key={j}>{fr(h)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>
                        {r.map((c, k) => (
                          <td key={k}>{fr(c)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default:
            return null;
        }
      })}
    </>
  );
}
