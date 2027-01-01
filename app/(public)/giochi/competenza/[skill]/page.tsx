import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { games } from "@/games/registry";
import { COMPETENZE } from "@/lib/giochi/competenze";
import { CardGioco, Contenitore, Griglia } from "@/components/ui";
import { IconaGioco } from "@/components/icone";
import { JsonLd, jsonLdBreadcrumb, jsonLdElenco } from "@/components/seo/JsonLd";

type Params = { params: Promise<{ skill: string }> };

export function generateStaticParams() {
  return Object.keys(COMPETENZE).map((skill) => ({ skill }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { skill } = await params;
  const voce = COMPETENZE[skill];
  if (!voce) return {};
  return {
    title: voce.nome,
    description: voce.descrizione,
    alternates: { canonical: `/giochi/competenza/${skill}` },
  };
}

export default async function HubCompetenzaPage({ params }: Params) {
  const { skill } = await params;
  const voce = COMPETENZE[skill];
  if (!voce) notFound();

  const selezione = games.filter((g) => voce.skills.includes(g.skill));

  return (
    <Contenitore className="py-10">
      <JsonLd
        data={jsonLdBreadcrumb([
          { nome: "Giochi", percorso: "/giochi" },
          { nome: voce.nome, percorso: `/giochi/competenza/${skill}` },
        ])}
      />
      {/* L'elenco dei giochi di questa competenza, leggibile dai motori e dalle AI. */}
      <JsonLd
        data={jsonLdElenco(
          `${voce.nome} — giochi educativi`,
          selezione.map((g) => ({ nome: g.title, percorso: `/giochi/${g.slug}` })),
        )}
      />

      <h1 className="text-3xl font-extrabold text-notte sm:text-4xl">{voce.nome}</h1>
      <p className="mt-4 max-w-2xl text-lg text-notte-tenue">{voce.descrizione}</p>

      <div className="mt-8">
        <Griglia>
          {selezione.map((g) => (
            <CardGioco
              key={g.slug}
              slug={g.slug}
              titolo={g.title}
              descrizione={g.subskill}
              eta={`${g.ageMin}–${g.ageMax}`}
              minuti={g.minutes}
              illustrazione={<IconaGioco slug={g.slug} skill={g.skill} />}
            />
          ))}
        </Griglia>
      </div>
    </Contenitore>
  );
}
