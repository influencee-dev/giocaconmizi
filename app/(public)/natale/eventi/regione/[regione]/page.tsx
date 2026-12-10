import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contenitore } from "@/components/ui";
import { FaqVetrina, InBreve } from "@/components/vetrina";
import { JsonLd, jsonLdBreadcrumb, jsonLdFaq } from "@/components/seo/JsonLd";
import { NOMI_TIPO_EVENTO, quando } from "@/lib/natale/eventi-natale";
import { EVENTI_REGIONALI_VERIFICATI_IL } from "@/lib/natale/eventi-regionali-dati";
import { inRegione, percorsoRegione, regioneEventi, regioniEventi } from "@/lib/natale/eventi-regioni";
import { PERCORSO_BIGLIETTI_NATALE, PERCORSO_EVENTI, PERCORSO_LETTERINA, PERCORSO_NATALE } from "@/lib/natale/natale";

/**
 * «Eventi di Natale per bambini in <regione>» (10/12/2026): gli eventi verificati
 * delle città e dei comuni della regione, con le date confermate dal crawler.
 * Dati strutturati Event per ognuno, come nelle pagine città.
 */

export const revalidate = 3600;

export function generateStaticParams() {
  return regioniEventi().map((r) => ({ regione: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ regione: string }> }): Promise<Metadata> {
  const { regione } = await params;
  const voce = regioneEventi(regione);
  if (!voce) return {};
  const dove = inRegione(voce.regione);
  return {
    title: `Eventi di Natale per bambini ${dove}: villaggi di Babbo Natale e mercatini`,
    description: `Cosa fare a Natale con i bambini ${dove}: villaggi e case di Babbo Natale, mercatini, piste di pattinaggio e laboratori, comune per comune, con date e link ufficiali.`,
    alternates: { canonical: percorsoRegione(voce) },
  };
}

export default async function EventiRegionePage({ params }: { params: Promise<{ regione: string }> }) {
  const { regione } = await params;
  const voce = regioneEventi(regione);
  if (!voce) notFound();
  const dove = inRegione(voce.regione);
  const verificati = EVENTI_REGIONALI_VERIFICATI_IL.split("-").reverse().join("/");
  const comuni = [...new Set(voce.eventi.map((v) => v.citta))];
  const villaggi = voce.eventi.filter((v) => v.evento.tipo === "villaggio" || v.evento.tipo === "casa-babbo-natale");
  const pagineCitta = [...new Map(voce.eventi.filter((v) => v.paginaCitta).map((v) => [v.paginaCitta!, v.citta])).entries()];
  const risposta = `${dove[0].toUpperCase()}${dove.slice(1)} a Natale con i bambini ci sono ${voce.eventi.length} eventi verificati, in ${comuni.length} ${comuni.length === 1 ? "comune" : "comuni"}: ${comuni.slice(0, 6).join(", ")}${comuni.length > 6 ? " e altri" : ""}. Le date vengono dai siti ufficiali e sono state ricontrollate il ${verificati}: prima di partire conviene rivedere orari e prenotazioni sul sito dell'evento.`;
  const faq = [
    {
      domanda: `Dove sono i villaggi di Babbo Natale ${dove}?`,
      risposta: villaggi.length
        ? `Quest'anno ${dove} ci sono questi villaggi di Natale e case di Babbo Natale: ${villaggi
            .slice(0, 5)
            .map((v) => `${v.evento.nome} a ${v.citta} (${quando(v.evento)})`)
            .join("; ")}. Orari e prenotazioni vanno controllati sul sito dell'evento.`
        : `Quest'anno non abbiamo trovato villaggi di Babbo Natale ${dove} con le date confermate da una fonte ufficiale. In questa pagina ci sono gli altri eventi di Natale per bambini.`,
    },
    {
      domanda: `Cosa fare a Natale con i bambini ${dove}?`,
      risposta: `Le proposte di quest'anno sono: ${voce.eventi
        .slice(0, 6)
        .map((v) => `${v.evento.nome} (${v.citta})`)
        .join(", ")}. Trovi date e link ufficiali in questa pagina.`,
    },
    {
      domanda: "Le date sono sicure?",
      risposta: `Mettiamo solo eventi con le date dell'edizione in corso ritrovate sulla pagina della fonte, ricontrollate il ${verificati}. Orari, prezzi e prenotazioni possono cambiare: verificali sempre sul sito dell'evento prima di partire.`,
    },
  ];

  return (
    <Contenitore className="py-10">
      <JsonLd
        data={jsonLdBreadcrumb([
          { nome: "Natale", percorso: PERCORSO_NATALE },
          { nome: "Eventi di Natale", percorso: PERCORSO_EVENTI },
          { nome: voce.regione, percorso: percorsoRegione(voce) },
        ])}
      />
      <JsonLd data={jsonLdFaq(faq)} />
      {voce.eventi.map(({ evento: e, citta }) => (
        <JsonLd
          key={`${citta}-${e.nome}`}
          data={{
            "@context": "https://schema.org",
            "@type": "Event",
            name: e.nome,
            startDate: e.dal,
            endDate: e.al,
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            eventStatus: "https://schema.org/EventScheduled",
            description: e.descrizione,
            location: {
              "@type": "Place",
              name: e.luogo,
              address: { "@type": "PostalAddress", addressLocality: citta, addressRegion: voce.regione, addressCountry: "IT" },
            },
            ...(e.sito ? { url: e.sito } : {}),
            ...(e.prezzo && /gratis|gratuit|libero/i.test(e.prezzo) ? { isAccessibleForFree: true } : {}),
          }}
        />
      ))}

      <nav aria-label="Percorso" className="text-sm font-bold text-notte-tenue">
        <Link href={PERCORSO_NATALE} className="text-viola hover:underline">
          Natale
        </Link>{" "}
        /{" "}
        <Link href={PERCORSO_EVENTI} className="text-viola hover:underline">
          Eventi
        </Link>{" "}
        / {voce.regione}
      </nav>
      <h1 className="mt-4 text-3xl font-extrabold text-notte sm:text-4xl">Eventi di Natale per bambini {dove}</h1>
      <InBreve className="mt-6">{risposta}</InBreve>
      {villaggi.length > 0 && (
        <p className="mt-4 text-notte" data-villaggi-babbo-natale>
          <strong>Villaggi di Natale e case di Babbo Natale {dove}:</strong>{" "}
          {villaggi.map((v) => `${v.evento.nome} (${v.citta})`).join(", ")}.
        </p>
      )}
      {pagineCitta.length > 0 && (
        <p className="mt-4 text-notte" data-pagine-citta>
          Con una pagina tutta loro:{" "}
          {pagineCitta.map(([href, citta], i) => (
            <span key={href}>
              {i > 0 && ", "}
              <Link href={href} className="font-bold text-viola underline">
                eventi di Natale a {citta}
              </Link>
            </span>
          ))}
          .
        </p>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2" data-eventi-regione={voce.eventi.length}>
        {voce.eventi.map(({ evento: e, citta, paginaCitta }) => (
          <article key={`${citta}-${e.nome}`} className="flex flex-col gap-2 rounded-[1.4rem] border border-notte/10 bg-white p-5">
            <span className="w-fit rounded-bolla bg-viola/10 px-3 py-1 text-xs font-extrabold text-viola">{NOMI_TIPO_EVENTO[e.tipo]}</span>
            <h2 className="text-xl font-extrabold text-notte">{e.nome}</h2>
            <p className="text-sm font-bold text-notte-tenue">
              {citta} · {e.luogo} · {quando(e)}
            </p>
            <p className="text-notte">{e.descrizione}</p>
            {(e.orari || e.prezzo || e.eta) && (
              <p className="text-sm text-notte-tenue">{[e.orari, e.prezzo, e.eta].filter(Boolean).join(" · ")}</p>
            )}
            <p className="mt-auto flex flex-wrap gap-4 pt-1 text-sm font-bold">
              <a href={e.sito ?? e.fonte} target="_blank" rel="nofollow noopener" className="text-viola underline underline-offset-2">
                {e.sito ? "Sito ufficiale ↗" : "Fonte ↗"}
              </a>
              {paginaCitta && (
                <Link href={paginaCitta} className="text-viola underline underline-offset-2">
                  Tutti gli eventi a {citta}
                </Link>
              )}
            </p>
          </article>
        ))}
      </div>

      <section className="mt-12 rounded-morbido border-2 border-rosa/40 bg-rosa/10 p-5">
        <p className="font-extrabold text-notte">Prima di uscire</p>
        <p className="mt-1 text-notte">
          Scrivete insieme{" "}
          <Link href={PERCORSO_LETTERINA} className="font-bold text-viola underline">
            la letterina a Babbo Natale
          </Link>{" "}
          da portare al villaggio, o preparate{" "}
          <Link href={PERCORSO_BIGLIETTI_NATALE} className="font-bold text-viola underline">
            i biglietti di Natale
          </Link>{" "}
          per nonni e maestre.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-extrabold text-notte sm:text-3xl">Domande frequenti</h2>
        <FaqVetrina voci={faq} />
      </section>
    </Contenitore>
  );
}
