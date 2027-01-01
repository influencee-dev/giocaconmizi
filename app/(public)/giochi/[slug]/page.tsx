import type { Metadata } from "next";
import { Condividi } from "@/components/ui/Condividi";
import Link from "next/link";
import { notFound } from "next/navigation";
import { games } from "@/games/registry";
import { testoGioco } from "@/lib/contenuti/content";
import { giochiVicini, paginaCompetenza } from "@/lib/giochi/competenze";
import { classi, etichettaClasse, riassunto, titoloPagina } from "@/lib/seo/seo";
import { CardGioco, Contenitore, Prosa, TitoloSezione } from "@/components/ui";
import { InBreve } from "@/components/vetrina";
import { IconaGioco } from "@/components/icone";
import { FigurinaDelGioco } from "@/components/giochi/FigurinaDelGioco";
import {
  JsonLd,
  jsonLdBreadcrumb,
  jsonLdFaq,
  jsonLdGioco,
} from "@/components/seo/JsonLd";

type Params = { params: Promise<{ slug: string }> };

/** Un gioco = una pagina indicizzata (piano §2, decisione 4). */
export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

/** «dai 6 agli 8 anni»: davanti a 8 e 11 ci vuole l'apostrofo nella voce, quindi «agli». */
function fasciaEta(min: number, max: number) {
  const agli = (n: number) => n === 8 || n === 11;
  return `${agli(min) ? "dagli" : "dai"} ${min} ${agli(max) ? "agli" : "ai"} ${max} anni`;
}

/** Le materie che si ritrovano nelle pagine «Esercizi di … elementare». */
const DI_SCUOLA = ["matematica", "numeri", "tempo", "ortografia", "lettura", "comprensione", "fonetica", "alfabeto", "scienze"];

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const gioco = games.find((g) => g.slug === slug);
  if (!gioco) return {};

  const testo = testoGioco(slug);
  // Oltre i 155 caratteri Google taglia a metà parola: qui si chiude a fine frase.
  const descrizione = riassunto(
    testo?.description ??
      `${gioco.title}: gioco educativo gratis per bambini ${fasciaEta(gioco.ageMin, gioco.ageMax)}. Senza pubblicità e senza timer.`,
  );

  // Il titolo per Google nomina quello che la gente cerca; il nome del gioco resta nell'H1.
  const titolo = testo?.titoloSeo ?? gioco.title;
  return {
    title: titoloPagina(titolo),
    description: descrizione,
    alternates: { canonical: `/giochi/${slug}` },
    openGraph: { title: titolo, description: descrizione },
  };
}

export default async function GiocoPage({ params }: Params) {
  const { slug } = await params;
  const gioco = games.find((g) => g.slug === slug);
  if (!gioco) notFound();

  const testo = testoGioco(slug);
  const descrizione = testo?.description ?? gioco.mechanic;
  const vicini = giochiVicini(gioco, games);
  const competenza = paginaCompetenza(gioco.skill);
  // Prima elementare = 6 anni … quinta = 10 (come in /compiti-vacanze/[classe]).
  const classiDelGioco = DI_SCUOLA.includes(gioco.skill)
    ? classi.filter((_, i) => i + 6 >= gioco.ageMin && i + 6 <= gioco.ageMax)
    : [];

  return (
    <Contenitore className="py-10">
      <JsonLd
        data={jsonLdGioco({
          slug: gioco.slug,
          title: gioco.title,
          description: descrizione,
          ageMin: gioco.ageMin,
          ageMax: gioco.ageMax,
          skill: gioco.skill,
          subskill: gioco.subskill,
          minutes: gioco.minutes,
        })}
      />
      {/* Le stesse FAQ che il lettore vede in fondo alla pagina */}
      {testo && testo.faq.length > 0 && <JsonLd data={jsonLdFaq(testo.faq)} />}
      <JsonLd
        data={jsonLdBreadcrumb([
          { nome: "Giochi", percorso: "/giochi" },
          {
            nome: `${gioco.ageMin} anni`,
            percorso: `/giochi/eta/${gioco.ageMin}-anni`,
          },
          { nome: gioco.title, percorso: `/giochi/${gioco.slug}` },
        ])}
      />

      {/* Su desktop il testo lungo sta a sinistra e la card "Gioca" resta
          sticky a destra; sul telefono l'ordine è quello di sempre. */}
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-x-10">
        <div className="lg:col-start-1">
          <nav aria-label="Percorso" className="mb-4 text-sm font-bold text-notte-tenue">
            <Link href="/giochi" className="hover:text-viola">Giochi</Link>
            {" · "}
            <Link href={`/giochi/eta/${gioco.ageMin}-anni`} className="hover:text-viola">
              {gioco.ageMin} anni
            </Link>
          </nav>

          <h1 className="text-3xl font-extrabold text-notte sm:text-4xl">{gioco.title}</h1>
          <p className="mt-3 text-lg text-notte-tenue">{descrizione}</p>
          <div className="mt-3">
            <Condividi
              percorso={`/giochi/${gioco.slug}`}
              titolo={gioco.title}
              testo={`«${gioco.title}»: un gioco gratis per bambini dai ${gioco.ageMin} ai ${gioco.ageMax} anni, senza pubblicità e senza app. Provatelo su Giocamizi 👇`}
              campagna="gioco"
              piccolo
            />
          </div>
        </div>

        <aside className="mt-6 lg:col-start-2 lg:row-span-2 lg:mt-0">
          <div className="lg:sticky lg:top-6 lg:rounded-morbido lg:border-2 lg:border-crema-scuro lg:bg-white lg:p-5">
            <p className="font-bold text-viola">
              {gioco.ageMin}–{gioco.ageMax} anni · {gioco.minutes} minuti · {gioco.skill}
            </p>

            {gioco.status === "live" ? (
              <div className="mt-4 flex flex-col gap-4">
                <Link
                  href={`/giochi/${gioco.slug}/gioca`}
                  data-tap
                  className="inline-flex w-full items-center justify-center rounded-2xl bg-viola px-10 py-5 text-2xl font-extrabold text-white sm:w-auto lg:w-full"
                >
                  Gioca
                </Link>

                {/* La figurina di questo gioco nell'album di Mizi: presa o da prendere. */}
                <FigurinaDelGioco slug={gioco.slug} skill={gioco.skill} />

                {/* Lo stesso gioco si adatta all'età: qui la si sceglie prima di entrare. */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-notte-tenue">Gioca come se avesse</span>
                  {Array.from({ length: gioco.ageMax - gioco.ageMin + 1 }, (_, i) => gioco.ageMin + i).map(
                    (anni) => (
                      <Link
                        key={anni}
                        href={`/giochi/${gioco.slug}/gioca?eta=${anni}`}
                        className="flex items-center justify-center rounded-bolla border-2 border-crema-scuro bg-white px-4 py-2 font-bold text-notte hover:border-viola"
                        style={{ minHeight: "2.75rem", minWidth: "2.75rem" }}
                      >
                        {anni}
                      </Link>
                    ),
                  )}
                  <span className="font-bold text-notte-tenue">anni</span>
                </div>
              </div>
            ) : (
              <p className="mt-4 rounded-[1.4rem] border border-notte/10 bg-white p-5 text-notte-tenue lg:border-0 lg:p-0">
                Questo gioco è in costruzione. Meccanica prevista: {gioco.mechanic}
              </p>
            )}
          </div>
        </aside>

        {/* La risposta che si regge da sola, col nome del sito: è quella che citano le AI. */}
        {gioco.status === "live" && (
          <div className="mt-10 lg:col-start-1" data-in-breve-gioco>
            <InBreve>
              {`«${gioco.title}» è un gioco online gratuito di Giocamizi per bambini ${fasciaEta(gioco.ageMin, gioco.ageMax)}. Che cosa allena: ${gioco.subskill}. Una partita dura circa ${gioco.minutes} minuti e si gioca dal browser del telefono, del tablet o del computer, senza registrazione, senza pubblicità e senza timer.`}
            </InBreve>
          </div>
        )}

        {testo && (
          <div className="mt-10 lg:col-start-1">
            {/* Il titolo del testo è già l'h1 della pagina: qui si toglie, una pagina ha un solo h1. */}
            <Prosa html={testo.html.replace(/<h1[^>]*>[\s\S]*?<\/h1>/, "")} />
          </div>
        )}
      </div>

      {/* Dall'1/1/2027: prima una scheda portava solo al catalogo e all'età. */}
      <section className="mt-12" data-giochi-vicini>
        <TitoloSezione>Altri giochi come questo</TitoloSezione>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {vicini.map((g) => (
            <CardGioco
              key={g.slug}
              slug={g.slug}
              titolo={g.title}
              descrizione={g.subskill}
              eta={`${g.ageMin}–${g.ageMax}`}
              minuti={g.minutes}
              illustrazione={<IconaGioco slug={g.slug} skill={g.skill} />}
              compatta
            />
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {[
            ...(competenza ? [{ nome: competenza.nome, percorso: competenza.percorso }] : []),
            ...classiDelGioco.map((c) => ({ nome: `Esercizi di ${etichettaClasse(c)}`, percorso: `/compiti-vacanze/${c}` })),
            { nome: `Giochi per bambini di ${gioco.ageMin} anni`, percorso: `/giochi/eta/${gioco.ageMin}-anni` },
          ].map((l) => (
            <Link
              key={l.percorso}
              href={l.percorso}
              className="flex min-h-11 items-center rounded-bolla border-2 border-crema-scuro bg-white px-4 py-2 font-bold text-notte hover:border-viola"
            >
              {l.nome}
            </Link>
          ))}
        </div>
      </section>
    </Contenitore>
  );
}
