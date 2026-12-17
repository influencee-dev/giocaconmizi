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

// La pagina è fissa e sta nella cache di Vercel (17/12/2026, controllo della
// velocità): finché leggeva «?eta=» qui sul server veniva ricostruita a ogni
// visita (fino a 1 secondo prima di partire). L'età e la partita dimostrativa
// le rilegge Giocatore nel browser.
export default async function GiocaPage({ params }: Params) {
  const { slug } = await params;

  const gioco = games.find((g) => g.slug === slug);
  if (!gioco || !giocabile(slug)) notFound();

  return (
    <Giocatore
      slug={slug}
      titolo={gioco.title}
      etaMin={gioco.ageMin}
      etaMax={gioco.ageMax}
      difficolta={gioco.difficulty}
      giochi={giochiBrevi()}
    />
  );
}
