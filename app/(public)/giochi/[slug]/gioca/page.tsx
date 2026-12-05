import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { games } from "@/games/registry";
import { giocabile, giochiBrevi } from "@/games/elenco";
import { Giocatore } from "./Giocatore";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return games.filter((g) => giocabile(g.slug)).map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const gioco = games.find((g) => g.slug === slug);
  if (!gioco) return {};
  return {
    title: `Gioca a ${gioco.title}`,
    // La pagina indicizzata è /giochi/[slug]: questa è solo lo schermo di gioco.
    robots: { index: false, follow: true },
    alternates: { canonical: `/giochi/${slug}` },
  };
}

// Statica (5/12/2026): «?eta=» e «?demo=1» li legge Giocatore sul telefono.
export const dynamicParams = false;

export default async function GiocaPage({ params }: Params) {
  const { slug } = await params;

  const gioco = games.find((g) => g.slug === slug);
  if (!gioco || !giocabile(slug)) notFound();

  return (
    <Giocatore
      slug={slug}
      titolo={gioco.title}
      eta={gioco.ageMin}
      etaMin={gioco.ageMin}
      etaMax={gioco.ageMax}
      difficolta={gioco.difficulty}
      demo={false}
      giochi={giochiBrevi()}
    />
  );
}
