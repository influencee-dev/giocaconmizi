import type { Metadata } from "next";
import { riassunto, titoloCheSta, url } from "@/lib/seo/seo";
import Link from "next/link";
import Image from "next/image";
import { IconaLucide } from "@/components/directory/IconaLucide";
import { notFound } from "next/navigation";
import { CATEGORIE_ATTIVE, REGIONE, categoria, cittaDi, comeSiContano, datiCard, haListing, guideDellaCategoria, inRegione, percorsoScheda, regioneDiCategoria, slugRegione, quanti, schedeDi, vociRicerca } from "@/lib/directory/directory";
import { RicercaCosaDove } from "@/components/directory/RicercaCosaDove";
import { CardRicerca } from "@/components/directory/CardRicerca";
import { Contenitore, Faq, TitoloSezione } from "@/components/ui";
import { JsonLd, jsonLdBreadcrumb, jsonLdElenco, jsonLdFaq } from "@/components/seo/JsonLd";
import { Briciole, CtaAttivita, InBreve } from "@/components/directory/Briciole";
import { conModifiche, pubblicate } from "@/lib/directory/directory-db";
import { Illustrazione } from "@/components/directory/Illustrazione";
import { SegnoAI } from "@/components/vetrina";
import { fotoCategoria, fotoGuidaPiccola } from "@/lib/foto/foto";
import { cittaFeste } from "@/lib/directory/feste";
import { arricchimentoDi } from "@/lib/directory/occasioni";
import { GUIDE } from "@/lib/contenuti/guide";

/** Pagina categoria nazionale della directory (Figma 07–09). */

// Niente dynamicParams = false: con la rigenerazione (revalidatePath/Tag) Next 15 risponde 404
// (NoFallbackError) anche agli indirizzi veri. Gli indirizzi che non esistono li ferma notFound().
export const dynamicParams = true;
export const revalidate = 600;

export function generateStaticParams() {
  return CATEGORIE_ATTIVE.map((c) => ({ categoria: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ categoria: string }> }): Promise<Metadata> {
  const cat = categoria((await params).categoria);
  if (!cat) return {};
  const { posti, citta, prime } = numeri(cat.slug);
  const foto = fotoCategoria(cat.slug);
  const titolo = titoloCheSta(
    `${cat.titolo}: ${posti} posti in ${citta} città`,
    `${cat.nome}: ${posti} posti verificati in ${citta} città`,
    `${cat.titolo}: città per città`,
    cat.titolo,
  );
  // Come Booking e matrimonio.com (studio dell'1/1/2027): i numeri veri della categoria e i
  // nomi delle città nella descrizione, invece di una frase uguale per tutte. «… vicino a me»
  // vale circa 18.000 ricerche al mese (content/seo/parole-chiave.json). Mai oltre i 155.
  const descrizione = riassunto(
    `Cerchi ${conArticolo(cat.singolare)} vicino a te? ${posti} posti verificati in ${citta} città, da ${prime}: zona, età, feste e link al sito ufficiale.`,
  );
  return {
    title: titolo,
    description: descrizione,
    alternates: { canonical: `/${cat.slug}` },
    openGraph: {
      title: titolo,
      description: descrizione,
      url: `/${cat.slug}`,
      type: "website",
      ...(foto ? { images: [{ url: foto.src, width: foto.larghezza, height: foto.altezza, alt: foto.alt }] } : {}),
    },
  };
}

/** Quanti posti e in quante città, e le prime tre città per numero di posti. */
function numeri(slug: string) {
  const citta = cittaDi(slug);
  const posti = citta.reduce((n, c) => n + c.n, 0);
  const nomi = citta.slice(0, 3).map((c) => c.citta);
  const prime = nomi.length > 1 ? `${nomi.slice(0, -1).join(", ")} e ${nomi.at(-1)}` : (nomi[0] ?? "");
  return { posti, citta: citta.length, prime };
}


/** «una ludoteca», «uno spazio all'aperto», «un parco avventura». */
function conArticolo(singolare: string) {
  if (/^(ludoteca|fattoria|associazione|sala)\b/.test(singolare)) return `una ${singolare}`;
  if (/^(s[^aeiou]|z|gn|ps)/.test(singolare)) return `uno ${singolare}`;
  return `un ${singolare}`;
}

const COLORI = ["#F6E3CF", "#FCE1EC", "#E1F3FB", "#EFE6FA", "#FEF3D1", "#E3F4E8"];

export default async function CategoriaPage({ params }: { params: Promise<{ categoria: string }> }) {
  const cat = categoria((await params).categoria);
  if (!cat) notFound();
  const citta = cittaDi(cat.slug);
  const p = await pubblicate();
  const schede = schedeDi(cat.slug).map((s) => conModifiche(s, p)).filter((s): s is NonNullable<typeof s> => s !== null);
  const hrefCitta = (slug: string) => {
    if (haListing(cat.slug, slug)) return `/${cat.slug}/${slug}`;
    const unica = schede.find((s) => s.cittaSlug === slug) ?? schedeDi(cat.slug).find((s) => s.cittaSlug === slug)!;
    return percorsoScheda(unica);
  };
  const regioni = [...new Set(citta.map((c) => REGIONE[c.slug]).filter(Boolean))].sort();
  // «Vicino a me» (piano SEO, cantiere 6, 26/11/2026): chi cerca «ludoteca vicino
  // a me» trova subito la frase e le città più grandi come link in vista.
  const cercata = conArticolo(cat.singolare);
  const cittaVicine = citta.slice(0, 8);
  const foto = fotoCategoria(cat.slug);

  // I numeri veri della categoria (1/1/2027, studio di Booking e matrimonio.com): ogni pagina
  // categoria dice quanti posti, dove, quanti fanno feste e quanti scrivono sul loro sito che
  // fanno laboratori. Sono conti fissi sulle schede, diversi da una categoria all'altra.
  const { posti } = numeri(cat.slug);
  const conFesta = schede.filter((s) => s.festa).length;
  const conLaboratori = schede.filter((s) => arricchimentoDi(s.cittaSlug, s.slug).laboratori).length;
  const elenchi = citta.filter((c) => haListing(cat.slug, c.slug));
  const aggiornata = citta.map((c) => cittaFeste(c.slug)?.aggiornata ?? "").sort().at(-1);
  const mese = aggiornata ? new Date(aggiornata).toLocaleDateString("it-IT", { month: "long", year: "numeric" }) : "";
  const inNumeri = [
    `Su Giocamizi ci sono ${quanti(cat, posti)} in ${citta.length} città: ogni posto è controllato sul suo sito ufficiale.`,
    citta.length > 1 ? `Le città con più posti sono ${citta.slice(0, 3).map((c) => `${c.citta} (${c.n})`).join(", ").replace(/, ([^,]*)$/, " e $1")}.` : "",
    !cat.giornata && conFesta > 0
      ? conFesta === posti
        ? "In ogni posto si può organizzare la festa di compleanno."
        : `${conFesta === 1 ? "In un posto" : `In ${conFesta} posti`} si può organizzare anche la festa di compleanno.`
      : "",
    conLaboratori > 1 ? `${conLaboratori} posti scrivono sul loro sito che fanno laboratori per bambini.` : "",
    mese ? `Aggiornato a ${mese}.` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const faq = [
    ...cat.faq,
    {
      domanda: `Come trovo ${cercata} vicino a me?`,
      risposta: `Scegli la tua città in questa pagina: ${citta.length === 1 ? "c'è" : "ci sono"} ${citta.length} città con ${comeSiContano(cat)}, da ${citta
        .slice(0, 4)
        .map((c) => c.citta)
        .join(", ")}${citta.length > 4 ? " in giù" : ""}. Per ogni posto trovi la zona, cosa offre ai bambini e il link al sito ufficiale. Se la tua città non c'è ancora, guarda quella più vicina.`,
    },
    {
      domanda: `Quanti posti ci sono in questa pagina e come li scegliete?`,
      risposta: `${inNumeri} Nessun posto paga per esserci: li troviamo noi e li teniamo solo se il sito ufficiale è vivo e dice cosa offre ai bambini.`,
    },
  ];
  const evidenza = citta.slice(0, 3).map((c) => schede.find((s) => s.cittaSlug === c.slug)).filter((s) => s !== undefined);
  const guide = guideDellaCategoria(cat.slug)
    .map((slug) => GUIDE.find((g) => g.slug === slug))
    .filter((g): g is NonNullable<typeof g> => g !== undefined);

  return (
    <>
      <JsonLd data={jsonLdBreadcrumb([{ nome: cat.nome, percorso: `/${cat.slug}` }])} />
      <JsonLd data={jsonLdFaq(faq)} />
      {/* CollectionPage con la foto e l'elenco delle città: la pagina è una raccolta, come le
          categorie di Booking e GialloZafferano; ogni città è un ListItem col suo indirizzo. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: cat.titolo,
          url: url(`/${cat.slug}`),
          inLanguage: "it-IT",
          description: cat.sottotitolo,
          ...(aggiornata ? { dateModified: aggiornata } : {}),
          isPartOf: { "@type": "WebSite", name: "Giocamizi", url: url("/") },
          ...(foto
            ? {
                primaryImageOfPage: {
                  "@type": "ImageObject",
                  contentUrl: url(foto.src),
                  width: foto.larghezza,
                  height: foto.altezza,
                  caption: foto.alt,
                },
              }
            : {}),
          mainEntity: {
            ...jsonLdElenco(
              cat.titolo,
              citta.map((c) => ({ nome: `${cat.nome} a ${c.citta}`, percorso: hrefCitta(c.slug) })),
            ),
            "@context": undefined,
            numberOfItems: citta.length,
          },
        }}
      />
      {/* Testata: titolo, numeri e la grande ricerca «Cosa · Dove» a sinistra, la foto della
          categoria a destra (sul telefono sotto la ricerca). La foto è un <img> vero, con il
          testo alternativo: Google Immagini la lega a questa pagina (sitemap delle immagini). */}
      <div className="bg-[#F0E8FA]">
        <Contenitore largo className="grid items-center gap-6 pb-10 pt-8 sm:pb-14 sm:pt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div className="flex min-w-0 flex-col gap-4">
            <Briciole voci={[{ nome: cat.nome }]} />
            <h1 className="max-w-3xl text-[2.1rem] font-black leading-[1.05] tracking-tight text-notte sm:text-5xl lg:text-[3.4rem]">{cat.titolo}</h1>
            <p className="max-w-2xl text-lg font-semibold text-notte-tenue">{cat.sottotitolo}</p>
            <p className="flex flex-wrap gap-2 text-sm font-extrabold text-notte" data-conteggio>
              <span className="rounded-bolla bg-white px-3 py-1.5">{posti} posti</span>
              <span className="rounded-bolla bg-white px-3 py-1.5">{citta.length} città</span>
              {mese && <span className="rounded-bolla bg-white px-3 py-1.5">aggiornato a {mese}</span>}
            </p>
            <div className="mt-1">
              <RicercaCosaDove {...vociRicerca()} categoria={cat.slug} grande />
            </div>
          </div>
          {foto && (
            <figure className="relative aspect-video overflow-hidden rounded-[1.6rem] bg-crema-scuro shadow-sm" data-foto-categoria>
              <Image
                src={foto.src}
                alt={`${foto.alt} (immagine generata con l'intelligenza artificiale)`}
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
              <SegnoAI />
            </figure>
          )}
        </Contenitore>
      </div>

      {/* Tutte le categorie, come le sotto-categorie di matrimonio.com. */}
      <Contenitore largo className="-mt-6 sm:-mt-8">
        <nav aria-label="Categorie" className="flex gap-3 overflow-x-auto pb-2">
          {CATEGORIE_ATTIVE.map((c) => {
            const qui = c.slug === cat.slug;
            return (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                aria-current={qui ? "page" : undefined}
                className={`flex shrink-0 flex-col items-center gap-2 rounded-[1.4rem] border-2 px-4 py-3 text-center text-sm font-extrabold shadow-sm ${
                  qui ? "border-viola bg-viola text-white" : "border-white bg-white text-notte hover:border-viola"
                }`}
              >
                <IconaLucide nome={c.icona} className="h-8 w-8" tratto={1.9} />
                <span className="w-28 leading-tight">{c.nome}</span>
              </Link>
            );
          })}
        </nav>
      </Contenitore>

      <Contenitore largo className="py-8">
        <InBreve testo={cat.rispostaBreve} />
        <p className="mt-5 max-w-3xl text-lg text-notte" data-in-numeri>
          {inNumeri}
        </p>
        <p className="mt-4 max-w-3xl text-lg text-notte" data-vicino-a-te>
          <strong>{`Cerchi ${cercata} vicino a te?`}</strong> Scegli la tua città:{" "}
          {cittaVicine.map((c, i) => (
            <span key={c.slug}>
              <Link href={hrefCitta(c.slug)} className="font-bold text-viola underline underline-offset-2">
                {c.citta}
              </Link>
              {i < cittaVicine.length - 1 ? ", " : citta.length > cittaVicine.length ? " e le altre qui sotto." : "."}
            </span>
          ))}
        </p>

        <section className="mt-10">
          <TitoloSezione>Le città con più posti</TitoloSezione>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {citta.map((c, i) => (
              <Link
                key={c.slug}
                href={hrefCitta(c.slug)}
                data-tap
                className="overflow-hidden rounded-[1.4rem] border border-notte/10 bg-white transition-colors hover:border-viola"
              >
                <Illustrazione colore={COLORI[i % COLORI.length]} icona={cat.icona} alta="h-24 sm:h-28" />
                <span className="flex items-center justify-between gap-2 p-3">
                  <span className="font-extrabold text-notte">{c.citta}</span>
                  <span className="text-xs font-extrabold text-viola">{c.n} ›</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {regioni.length > 1 && (
          <section className="mt-10">
            <TitoloSezione>Cerca per regione</TitoloSezione>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
              {regioni.map((r) => (
                <div key={r} className="rounded-xl border-2 border-crema-scuro bg-white px-4 py-3">
                  <p className="font-extrabold text-notte">
                    {regioneDiCategoria(cat.slug, slugRegione(r)) ? (
                      <Link href={`/${cat.slug}/regione/${slugRegione(r)}`} className="hover:text-viola hover:underline" data-link-regione>
                        {`${cat.nome} ${inRegione(r)}`}
                      </Link>
                    ) : (
                      r
                    )}
                  </p>
                  <p className="mt-1 flex flex-wrap gap-x-2 text-sm font-bold">
                    {citta.filter((c) => REGIONE[c.slug] === r).map((c) => (
                      <Link key={c.slug} href={hrefCitta(c.slug)} className="text-viola hover:underline">
                        {c.citta}
                      </Link>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-10">
          <TitoloSezione>In evidenza</TitoloSezione>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {evidenza.map((s) => (
              <CardRicerca key={`${s.cittaSlug}-${s.slug}`} s={datiCard(s)} />
            ))}
          </div>
        </section>

        {/* L'indice di tutti i posti, città per città (1/1/2027): ogni scheda è a un clic
            dall'hub, come gli elenchi A-Z delle categorie di GialloZafferano. Testo vero, niente
            da aprire: Google e le AI leggono i nomi e seguono i link. */}
        <section className="mt-12" data-tutti-i-posti>
          <TitoloSezione>{`Tutti i posti, città per città (${posti})`}</TitoloSezione>
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {citta.map((c) => (
              <div key={c.slug} className="mb-4 break-inside-avoid">
                <p className="font-extrabold text-notte">
                  {elenchi.some((e) => e.slug === c.slug) ? (
                    <Link href={`/${cat.slug}/${c.slug}`} className="hover:text-viola hover:underline">
                      {`${cat.nome} a ${c.citta}`}
                    </Link>
                  ) : (
                    c.citta
                  )}
                </p>
                <ul className="mt-1 space-y-0.5 text-[0.95rem]">
                  {schede
                    .filter((s) => s.cittaSlug === c.slug)
                    .map((s) => (
                      <li key={s.slug}>
                        <Link href={percorsoScheda(s)} className="font-semibold text-viola hover:underline">
                          {s.nome}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {guide.length > 0 && (
          <section className="mt-10">
            <TitoloSezione>Guide per i genitori</TitoloSezione>
            <div className="grid gap-4 sm:grid-cols-2">
              {guide.map((g) => {
                const anteprima = fotoGuidaPiccola(g.slug);
                return (
                  <Link
                    key={g.slug}
                    href={`/guide/${g.slug}`}
                    data-tap
                    className="flex items-center gap-4 rounded-morbido bg-[#FEF3D1] p-4 transition-colors hover:bg-[#FCEAB8]"
                  >
                    {anteprima && (
                      <span className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-xl bg-crema-scuro sm:w-36">
                        <Image src={anteprima} alt="" fill sizes="144px" className="object-cover" />
                      </span>
                    )}
                    <span className="flex flex-col gap-1">
                      <span className="text-xs font-extrabold uppercase tracking-widest text-[#8A5700]">Guida per i genitori</span>
                      <span className="text-lg font-extrabold leading-snug text-notte">{g.titolo}</span>
                      <span className="font-extrabold text-viola">Leggi la guida ›</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        <Faq voci={faq} />

        {CATEGORIE_ATTIVE.length > 1 && (
          <section className="mt-10">
            <TitoloSezione>Altri posti per bambini</TitoloSezione>
            <div className="flex flex-wrap gap-2">
              {CATEGORIE_ATTIVE.filter((c) => c.slug !== cat.slug).map((c) => (
                <Link key={c.slug} href={`/${c.slug}`} className="rounded-bolla border-2 border-crema-scuro bg-white px-4 py-2 font-bold text-notte hover:border-viola">
                  {c.nome}
                </Link>
              ))}
            </div>
          </section>
        )}

        <CtaAttivita />
      </Contenitore>
    </>
  );
}
