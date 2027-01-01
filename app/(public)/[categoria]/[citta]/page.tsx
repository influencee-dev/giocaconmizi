import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIE_ATTIVE, LISTING, REGIONE, categoria, inRegione, regioneDiCategoria, slugRegione, datiCard, faqFesteListing, guideDellaCategoria, haListing, listingVicini, percorsoScheda, quanti, rispostaListing, schedeDi, vociRicerca } from "@/lib/directory/directory";
import { arricchimentoDi } from "@/lib/directory/occasioni";
import { fotoCategoria } from "@/lib/foto/foto";
import { GUIDE } from "@/lib/contenuti/guide";
import { RicercaCosaDove } from "@/components/directory/RicercaCosaDove";
import { cittaFeste } from "@/lib/directory/feste";
import { conModifiche, pubblicate } from "@/lib/directory/directory-db";
import { riassunto, titoloCheSta, url } from "@/lib/seo/seo";
import { Contenitore, Faq, TitoloSezione } from "@/components/ui";
import { JsonLd, jsonLdBreadcrumb, jsonLdFaq } from "@/components/seo/JsonLd";
import { Briciole, CtaAttivita, InBreve } from "@/components/directory/Briciole";
import { ListingFiltrato } from "@/components/directory/ListingFiltrato";
import { chiaveScheda } from "@/lib/directory/directory-db";
import { posizioni as leggiPosizioni } from "@/lib/directory/posizioni";
import { CENTRO_CITTA } from "@/lib/directory/coordinate-citta";

/** Listing categoria + città, la pagina che conta per la SEO locale (Figma 01–03). */

// Niente dynamicParams = false: con la rigenerazione (revalidatePath/Tag) Next 15 risponde 404
// (NoFallbackError) anche agli indirizzi veri. Gli indirizzi che non esistono li ferma notFound().
export const dynamicParams = true;
export const revalidate = 600;

export function generateStaticParams() {
  return LISTING.map((l) => ({ categoria: l.categoria.slug, citta: l.cittaSlug }));
}

type P = { params: Promise<{ categoria: string; citta: string }> };

async function dati(params: P["params"]) {
  const { categoria: c, citta } = await params;
  const cat = categoria(c);
  if (!cat || !haListing(c, citta)) return null;
  const schede = schedeDi(c, citta);
  return { cat, schede, nomeCitta: schede[0].citta, citta };
}

/** «A, B, C e D» fino a quattro nomi, poi «A, B, C e altri 3 posti» (posto: va bene per ogni categoria). */
function nomiCorti(nomi: string[]) {
  if (nomi.length <= 4) return nomi.length > 1 ? `${nomi.slice(0, -1).join(", ")} e ${nomi.at(-1)}` : (nomi[0] ?? "");
  return `${nomi.slice(0, 3).join(", ")} e altri ${nomi.length - 3} posti`;
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const d = await dati(params);
  if (!d) return {};
  return {
    // Dalla forma più ricca alla più corta: vince la prima che sta in 65 caratteri (lib/seo/seo.ts).
    title: d.cat.giornata
      ? titoloCheSta(
          `${d.cat.nome} a ${d.nomeCitta} e dintorni: ${d.schede.length} posti per i bambini`,
          `${d.cat.nome} a ${d.nomeCitta} e dintorni: dove portare i bambini`,
          `${d.cat.nome} a ${d.nomeCitta} e dintorni: cosa c'è per i bambini`,
          `${d.cat.nome} a ${d.nomeCitta} e dintorni`,
        )
      : d.schede.some((s) => s.festa)
        ? titoloCheSta(
            `${d.cat.nome} a ${d.nomeCitta}: ${d.schede.length} posti per bambini e feste`,
            `${d.cat.nome} a ${d.nomeCitta}: dove portare i bambini e fare la festa`,
            `${d.cat.nome} a ${d.nomeCitta}: dove fare la festa`,
            `${d.cat.nome} a ${d.nomeCitta}`,
          )
        : // Nessuna scheda della pagina risulta fare feste: il titolo non le promette.
          titoloCheSta(
            `${d.cat.nome} a ${d.nomeCitta}: ${d.schede.length} posti per i bambini`,
            `${d.cat.nome} a ${d.nomeCitta}: dove portare i bambini`,
            `${d.cat.nome} a ${d.nomeCitta}: cosa c'è per i bambini`,
            `${d.cat.nome} a ${d.nomeCitta}`,
          ),
    // I nomi veri dei posti nella descrizione (1/1/2027): chi cerca «ludoteca milano» vede
    // subito quali sono, invece di una frase uguale in 115 pagine.
    description: riassunto(
      `${quanti(d.cat, d.schede.length)} a ${d.nomeCitta}${d.cat.giornata ? " e dintorni" : ""}: ${nomiCorti(d.schede.map((s) => s.nome))}. ` +
        (d.cat.giornata
          ? "Cosa c'è per i bambini, quando aprono e cosa controllare prima di partire."
          : d.schede.some((s) => s.festa)
            ? "Zone, feste di compleanno e cosa chiedere prima di prenotare."
            : "Per quali età e cosa controllare prima di andare."),
    ),
    alternates: { canonical: `/${d.cat.slug}/${d.citta}` },
    // L'anteprima social è la foto della categoria (lib/foto/foto.ts → fotoCategoria).
    ...(fotoCategoria(d.cat.slug)
      ? {
          openGraph: {
            url: `/${d.cat.slug}/${d.citta}`,
            type: "website" as const,
            images: [{ url: fotoCategoria(d.cat.slug)!.src, width: fotoCategoria(d.cat.slug)!.larghezza, height: fotoCategoria(d.cat.slug)!.altezza }],
          },
        }
      : {}),
  };
}

export default async function ListingPage({ params }: P) {
  const d = await dati(params);
  if (!d) notFound();
  const { cat, nomeCitta, citta } = d;
  const [p, pos] = await Promise.all([pubblicate(), leggiPosizioni()]);
  const schede = d.schede.map((s) => conModifiche(s, p)).filter((s): s is NonNullable<typeof s> => s !== null);
  const altre = CATEGORIE_ATTIVE.filter((c) => c.slug !== cat.slug && haListing(c.slug, citta));
  const vicine = listingVicini(cat.slug, citta);
  // La pagina della regione, se la categoria ci ha posti in almeno tre città.
  const regione = REGIONE[citta] ? regioneDiCategoria(cat.slug, slugRegione(REGIONE[citta])) : undefined;
  // In testa all'elenco, i numeri di questa pagina (1/1/2027): quanti posti, quanti fanno feste,
  // quanti scrivono sul sito ufficiale che fanno laboratori. La risposta lunga resta sotto.
  const conFesta = schede.filter((s) => s.festa).length;
  const conLaboratori = schede.filter((s) => arricchimentoDi(s.cittaSlug, s.slug).laboratori).length;
  const inNumeri = [
    `${quanti(cat, schede.length)} a ${nomeCitta}${cat.giornata ? " e dintorni" : ""}, ogni posto controllato da Giocamizi sul suo sito ufficiale.`,
    !cat.giornata && conFesta > 0 ? (conFesta === schede.length ? "In ogni posto si può fare la festa di compleanno." : `${conFesta === 1 ? "In un posto" : `In ${conFesta} posti`} si può fare anche la festa di compleanno.`) : "",
    conLaboratori > 0 ? `${conLaboratori === 1 ? "Un posto scrive" : `${conLaboratori} posti scrivono`} sul sito ufficiale che fa${conLaboratori === 1 ? "" : "nno"} laboratori per bambini.` : "",
  ]
    .filter(Boolean)
    .join(" ");
  const foto = fotoCategoria(cat.slug);
  const guide = guideDellaCategoria(cat.slug)
    .map((slug) => GUIDE.find((g) => g.slug === slug))
    .filter((g): g is NonNullable<typeof g> => g !== undefined);
  const faq = [
    ...cat.faq.slice(1, 3),
    {
      domanda: `Dove si festeggia un compleanno per bambini a ${nomeCitta}?`,
      risposta: cat.giornata
        ? `Per la festa di compleanno a ${nomeCitta} abbiamo una pagina a parte, con le location zona per zona: ludoteche, sale feste e parchi giochi al coperto. I ${cat.nome.toLowerCase()} di questa pagina sono soprattutto posti da giornata fuori.`
        : `Oltre ai posti di questa pagina, a ${nomeCitta} ci sono altre location per le feste: le trovi tutte, zona per zona, nella pagina dedicata alle feste di compleanno in città.`,
    },
    // Nelle categorie «da giornata fuori» la domanda sulle feste ha già la sua risposta qui sopra.
    ...(cat.giornata ? [] : [faqFesteListing(cat, nomeCitta, schede)]),
  ];

  return (
    <Contenitore largo className="py-8">
      <JsonLd
        data={jsonLdBreadcrumb([
          { nome: cat.nome, percorso: `/${cat.slug}` },
          { nome: nomeCitta, percorso: `/${cat.slug}/${citta}` },
        ])}
      />
      <JsonLd data={jsonLdFaq(faq)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${cat.nome} a ${nomeCitta}`,
          url: url(`/${cat.slug}/${citta}`),
          inLanguage: "it-IT",
          description: inNumeri,
          isPartOf: { "@type": "WebSite", name: "Giocamizi", url: url("/") },
          ...(foto ? { image: url(foto.src) } : {}),
          mainEntity: {
            "@type": "ItemList",
            name: `${cat.nome} a ${nomeCitta}`,
            numberOfItems: schede.length,
            itemListElement: schede.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: url(percorsoScheda(s)),
              name: s.nome,
            })),
          },
        }}
      />

      <div className={`-mx-4 -mt-8 mb-6 px-4 pb-4 pt-4 sm:mx-0 sm:rounded-b-[2rem] sm:px-8 sm:pb-6 sm:pt-6`} style={{ background: "#F0E8FA" }}>
        <RicercaCosaDove {...vociRicerca()} categoria={cat.slug} citta={citta} compatta />
      </div>
      <Briciole voci={[{ nome: cat.nome, href: `/${cat.slug}` }, { nome: nomeCitta }]} />
      <h1 className="mt-3 text-3xl font-black tracking-tight text-notte sm:text-5xl">
        {cat.nome} a {nomeCitta} <span className="text-2xl font-extrabold text-notte-tenue sm:text-3xl">({schede.length})</span>
      </h1>
      <p className="mt-3 max-w-3xl text-lg text-notte" data-in-numeri>
        {inNumeri}
      </p>
      <p className="mt-2 text-sm font-bold text-notte-tenue">
        Aggiornato a {new Date(cittaFeste(citta)?.aggiornata ?? Date.now()).toLocaleDateString("it-IT", { month: "long", year: "numeric" })} · solo posti
        verificati da Giocamizi, nessun accordo commerciale
      </p>

      <div className="mt-6">
        <ListingFiltrato
          schede={schede.map(datiCard)}
          nome={cat.nome}
          centro={CENTRO_CITTA[citta]}
          posizioni={Object.fromEntries(
            schede.flatMap((s) => {
              const x = pos.get(chiaveScheda(s));
              return x ? [[datiCard(s).chiave, x]] : [];
            }),
          )}
        />
      </div>

      <div className="mt-12">
        <InBreve testo={rispostaListing(cat, nomeCitta, schede)} />
      </div>

      <section className="mt-12">
        <TitoloSezione>Cerca anche</TitoloSezione>
        <div className="flex flex-wrap gap-2">
          <Link href={`/feste/${citta}`} className="rounded-bolla border-2 border-crema-scuro bg-white px-4 py-2 font-bold text-notte hover:border-viola">
            Feste di compleanno a {nomeCitta}
          </Link>
          {regione && (
            <Link href={`/${cat.slug}/regione/${regione.regioneSlug}`} className="rounded-bolla border-2 border-viola bg-white px-4 py-2 font-bold text-notte hover:bg-[#F0E8FA]" data-link-regione>
              {`${cat.nome} ${inRegione(regione.regione)}`}
            </Link>
          )}
          {altre.map((c) => (
            <Link key={c.slug} href={`/${c.slug}/${citta}`} className="rounded-bolla border-2 border-crema-scuro bg-white px-4 py-2 font-bold text-notte hover:border-viola">
              {c.nome} a {nomeCitta}
            </Link>
          ))}
        </div>
        {vicine.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2" data-citta-vicine>
            {vicine.map((l) => (
              <Link key={l.cittaSlug} href={`/${cat.slug}/${l.cittaSlug}`} className="rounded-bolla border-2 border-crema-scuro bg-white px-4 py-2 font-bold text-notte hover:border-viola">
                {cat.nome} a {l.citta}
              </Link>
            ))}
          </div>
        )}
      </section>

      {guide.length > 0 && (
        <section className="mt-12">
          <TitoloSezione>Prima di scegliere</TitoloSezione>
          <div className="flex flex-wrap gap-2">
            {guide.map((g) => (
              <Link key={g.slug} href={`/guide/${g.slug}`} className="rounded-bolla bg-[#FEF3D1] px-4 py-2 font-bold text-notte hover:bg-[#FCEAB8]">
                {g.titolo} ›
              </Link>
            ))}
          </div>
        </section>
      )}

      <Faq voci={faq} />
      <CtaAttivita />
    </Contenitore>
  );
}
