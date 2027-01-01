import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  REGIONI_CATEGORIA,
  categoria,
  datiCard,
  guideDellaCategoria,
  haListing,
  inRegione,
  percorsoScheda,
  quanti,
  regioneDiCategoria,
  schedeDi,
  vociRicerca,
} from "@/lib/directory/directory";
import { arricchimentoDi } from "@/lib/directory/occasioni";
import { fotoCategoria } from "@/lib/foto/foto";
import { GUIDE } from "@/lib/contenuti/guide";
import { cittaFeste } from "@/lib/directory/feste";
import { conModifiche, pubblicate } from "@/lib/directory/directory-db";
import { riassunto, titoloCheSta, url } from "@/lib/seo/seo";
import { Contenitore, Faq, TitoloSezione } from "@/components/ui";
import { JsonLd, jsonLdBreadcrumb, jsonLdFaq } from "@/components/seo/JsonLd";
import { Briciole, CtaAttivita, InBreve } from "@/components/directory/Briciole";
import { CardRicerca } from "@/components/directory/CardRicerca";
import { RicercaCosaDove } from "@/components/directory/RicercaCosaDove";

/**
 * Pagina categoria + regione (1/1/2027, docs/piano-seo.md cantiere 15): «Ludoteche in Lombardia».
 * Sta fra l'hub della categoria e gli elenchi delle città, come le pagine regione di Booking e
 * matrimonio.com. Esiste solo con posti in almeno tre città della regione (REGIONI_CATEGORIA).
 */

export const dynamicParams = true;
export const revalidate = 600;

export function generateStaticParams() {
  return REGIONI_CATEGORIA.map((r) => ({ categoria: r.categoria.slug, regione: r.regioneSlug }));
}

type P = { params: Promise<{ categoria: string; regione: string }> };

async function dati(params: P["params"]) {
  const { categoria: c, regione } = await params;
  const cat = categoria(c);
  const reg = regioneDiCategoria(c, regione);
  if (!cat || !reg) return null;
  return { cat, reg, inReg: inRegione(reg.regione) };
}

/** «Milano (4), Brescia (2) e Monza (1)». */
const elenco = (voci: string[]) => (voci.length > 1 ? `${voci.slice(0, -1).join(", ")} e ${voci.at(-1)}` : (voci[0] ?? ""));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const d = await dati(params);
  if (!d) return {};
  const { cat, reg, inReg } = d;
  const foto = fotoCategoria(cat.slug);
  const titolo = titoloCheSta(
    `${cat.nome} ${inReg}: ${reg.n} posti in ${reg.citta.length} città`,
    `${cat.nome} ${inReg}: ${reg.n} posti verificati`,
    `${cat.nome} ${inReg}`,
  );
  const descrizione = riassunto(
    `${quanti(cat, reg.n)} ${inReg} (${reg.citta.length > 4 ? `${reg.citta.slice(0, 4).map((c) => c.citta).join(", ")} e altre` : elenco(reg.citta.map((c) => c.citta))}): zona, età, feste e link al sito ufficiale di ogni posto.`,
  );
  const percorso = `/${cat.slug}/regione/${reg.regioneSlug}`;
  return {
    title: titolo,
    description: descrizione,
    alternates: { canonical: percorso },
    openGraph: {
      title: titolo,
      description: descrizione,
      url: percorso,
      type: "website",
      ...(foto ? { images: [{ url: foto.src, width: foto.larghezza, height: foto.altezza, alt: foto.alt }] } : {}),
    },
  };
}

export default async function RegionePage({ params }: P) {
  const d = await dati(params);
  if (!d) notFound();
  const { cat, reg, inReg } = d;
  const percorso = `/${cat.slug}/regione/${reg.regioneSlug}`;
  const p = await pubblicate();
  const perCitta = reg.citta
    .map((c) => ({
      ...c,
      schede: schedeDi(cat.slug, c.slug)
        .map((s) => conModifiche(s, p))
        .filter((s): s is NonNullable<typeof s> => s !== null),
    }))
    .filter((c) => c.schede.length > 0);
  const schede = perCitta.flatMap((c) => c.schede);

  // I numeri della regione: conti fissi sulle schede, come nell'hub e negli elenchi delle città.
  const conFesta = schede.filter((s) => s.festa).length;
  const conLaboratori = schede.filter((s) => arricchimentoDi(s.cittaSlug, s.slug).laboratori).length;
  const aggiornata = reg.citta.map((c) => cittaFeste(c.slug)?.aggiornata ?? "").sort().at(-1);
  const mese = aggiornata ? new Date(aggiornata).toLocaleDateString("it-IT", { month: "long", year: "numeric" }) : "";
  const risposta = [
    `${inReg[0].toUpperCase()}${inReg.slice(1)} Giocamizi ha verificato ${quanti(cat, schede.length)} in ${perCitta.length} città: ${elenco(perCitta.map((c) => `${c.citta} (${c.schede.length})`))}.`,
    !cat.giornata && conFesta > 0
      ? conFesta === schede.length
        ? "In ogni posto si può organizzare la festa di compleanno."
        : `${conFesta === 1 ? "In un posto" : `In ${conFesta} posti`} si può organizzare anche la festa di compleanno.`
      : "",
    conLaboratori > 0 ? `${conLaboratori === 1 ? "Un posto scrive" : `${conLaboratori} posti scrivono`} sul sito ufficiale che fa${conLaboratori === 1 ? "" : "nno"} laboratori per bambini.` : "",
    "Per ogni posto trovi la zona, cosa offre ai bambini e il link al sito ufficiale.",
  ]
    .filter(Boolean)
    .join(" ");

  const altreRegioni = REGIONI_CATEGORIA.filter((r) => r.categoria.slug === cat.slug && r.regioneSlug !== reg.regioneSlug);
  const altreCategorie = REGIONI_CATEGORIA.filter((r) => r.regioneSlug === reg.regioneSlug && r.categoria.slug !== cat.slug);
  const guide = guideDellaCategoria(cat.slug)
    .map((slug) => GUIDE.find((g) => g.slug === slug))
    .filter((g): g is NonNullable<typeof g> => g !== undefined);
  const prima = perCitta[0];
  const faq = [
    {
      domanda: `Dove trovo ${cat.nome.toLowerCase()} ${inReg}?`,
      risposta: risposta,
    },
    {
      domanda: `Quale città ${inReg} ha più posti?`,
      risposta: `${prima.citta}, con ${quanti(cat, prima.schede.length)}${perCitta.length > 1 ? `; poi ${elenco(perCitta.slice(1, 4).map((c) => `${c.citta} (${c.schede.length})`))}` : ""}. ${
        haListing(cat.slug, prima.slug) ? `L'elenco completo di ${prima.citta} ha la sua pagina, con la mappa e i filtri.` : ""
      }`.trim(),
    },
    {
      domanda: "Come scegliete i posti?",
      risposta:
        "Nessun posto paga per esserci: li troviamo noi e li teniamo solo se il sito ufficiale è vivo e dice cosa offre ai bambini. Prezzi e orari cambiano: prima di andare, controlla sul sito del posto.",
    },
  ];

  return (
    <>
      <JsonLd
        data={jsonLdBreadcrumb([
          { nome: cat.nome, percorso: `/${cat.slug}` },
          { nome: reg.regione, percorso },
        ])}
      />
      <JsonLd data={jsonLdFaq(faq)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${cat.nome} ${inReg}`,
          url: url(percorso),
          inLanguage: "it-IT",
          description: risposta,
          ...(aggiornata ? { dateModified: aggiornata } : {}),
          isPartOf: { "@type": "WebSite", name: "Giocamizi", url: url("/") },
          about: { "@type": "AdministrativeArea", name: reg.regione },
          ...(fotoCategoria(cat.slug) ? { image: url(fotoCategoria(cat.slug)!.src) } : {}),
          mainEntity: {
            "@type": "ItemList",
            name: `${cat.nome} ${inReg}`,
            numberOfItems: schede.length,
            itemListElement: schede.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: url(percorsoScheda(s)), name: s.nome })),
          },
        }}
      />

      <div className="bg-[#F0E8FA]">
        <Contenitore largo className="flex flex-col gap-4 pb-10 pt-8 sm:pb-12 sm:pt-10">
          <Briciole voci={[{ nome: cat.nome, href: `/${cat.slug}` }, { nome: reg.regione }]} />
          <h1 className="max-w-3xl text-[2.1rem] font-black leading-[1.05] tracking-tight text-notte sm:text-5xl">{`${cat.nome} ${inReg}`}</h1>
          <p className="flex flex-wrap gap-2 text-sm font-extrabold text-notte" data-conteggio>
            <span className="rounded-bolla bg-white px-3 py-1.5">{schede.length} posti</span>
            <span className="rounded-bolla bg-white px-3 py-1.5">{perCitta.length} città</span>
            {mese && <span className="rounded-bolla bg-white px-3 py-1.5">aggiornato a {mese}</span>}
          </p>
          <div className="mt-1 max-w-3xl">
            <RicercaCosaDove {...vociRicerca()} categoria={cat.slug} grande />
          </div>
        </Contenitore>
      </div>

      <Contenitore largo className="py-8">
        <InBreve testo={risposta} />

        {/* Le città della regione come indice in vista: ognuna porta al suo elenco (se c'è) o giù
            alla sua sezione. */}
        <nav aria-label="Città" className="mt-6 flex flex-wrap gap-2" data-citta-regione>
          {perCitta.map((c) => (
            <a key={c.slug} href={`#${c.slug}`} className="rounded-bolla border-2 border-crema-scuro bg-white px-4 py-2 font-bold text-notte hover:border-viola">
              {c.citta} <span className="text-viola">{c.schede.length}</span>
            </a>
          ))}
        </nav>

        {perCitta.map((c) => (
          <section key={c.slug} id={c.slug} className="mt-10 scroll-mt-24" data-citta={c.slug}>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl font-black text-notte sm:text-3xl">{`${cat.nome} a ${c.citta}`}</h2>
              {haListing(cat.slug, c.slug) && (
                <Link href={`/${cat.slug}/${c.slug}`} className="font-extrabold text-viola hover:underline">
                  {`Tutti i ${c.schede.length} posti di ${c.citta}, con la mappa ›`}
                </Link>
              )}
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {c.schede.map((s) => (
                <CardRicerca key={s.slug} s={datiCard(s)} />
              ))}
            </div>
          </section>
        ))}

        {(altreRegioni.length > 0 || altreCategorie.length > 0) && (
          <section className="mt-12">
            <TitoloSezione>Cerca anche</TitoloSezione>
            {altreCategorie.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {altreCategorie.map((r) => (
                  <Link
                    key={r.categoria.slug}
                    href={`/${r.categoria.slug}/regione/${r.regioneSlug}`}
                    className="rounded-bolla border-2 border-crema-scuro bg-white px-4 py-2 font-bold text-notte hover:border-viola"
                  >
                    {`${r.categoria.nome} ${inReg}`}
                  </Link>
                ))}
              </div>
            )}
            {altreRegioni.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2" data-altre-regioni>
                {altreRegioni.map((r) => (
                  <Link
                    key={r.regioneSlug}
                    href={`/${cat.slug}/regione/${r.regioneSlug}`}
                    className="rounded-bolla border-2 border-crema-scuro bg-white px-4 py-2 font-bold text-notte hover:border-viola"
                  >
                    {`${cat.nome} ${inRegione(r.regione)}`}
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}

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
    </>
  );
}
