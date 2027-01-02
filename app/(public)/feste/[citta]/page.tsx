import type { Metadata } from "next";
import Link from "next/link";
import { CtaAttivita } from "@/components/directory/Briciole";
import { notFound } from "next/navigation";
import { CITTA_FESTE, cittaFeste, localiDaFesta } from "@/lib/directory/feste";
import { CATEGORIE_ATTIVE, REGIONE, SCHEDE, categoriaDi, haListing, percorsoScheda, schedeDi, slugify } from "@/lib/directory/directory";
import { pubblicate } from "@/lib/directory/directory-db";
import { Contenitore, Faq, TitoloSezione } from "@/components/ui";
import { ReelInstagram } from "@/components/feste/ReelInstagram";
import { JsonLd, jsonLdBreadcrumb, jsonLdFaq } from "@/components/seo/JsonLd";
import { riassunto, site, titoloCheSta, url } from "@/lib/seo/seo";
import { cittaVicine } from "@/lib/directory/coordinate-citta";
import { temi } from "@/lib/biglietti/biglietti";
import { cerimonieDi, elencoCerimonie } from "@/lib/directory/cerimonie";

/**
 * Pagina locale "Festa di compleanno per bambini a [città]" (piano SEO/GEO/AEO):
 * keyword esatta nel titolo e nell'H1, locali veri per zona (GEO), risposta
 * breve citabile + FAQ con JSON-LD (AEO), e i link interni che trasformano la
 * ricerca locale in utenti del sito: guida festa e creatore di biglietti.
 */

export const revalidate = 600;

export function generateStaticParams() {
  return CITTA_FESTE.map((c) => ({ citta: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ citta: string }>;
}): Promise<Metadata> {
  const { citta } = await params;
  const voce = cittaFeste(citta);
  if (!voce) return {};
  return {
    title: titoloCheSta(`Festa di compleanno per bambini a ${voce.citta}: dove farla`, `Festa di compleanno per bambini a ${voce.citta}`),
    // Con i nomi delle prime location (1/1/2027): prima era una frase uguale in 110 pagine,
    // lunga 156-160 caratteri, e Google la tagliava.
    description: riassunto(
      (() => {
        const nomi = localiDaFesta(voce).map((l) => l.nome);
        const chi = nomi.length <= 3 ? nomi.join(", ") : `${nomi.slice(0, 3).join(", ")} e altre ${nomi.length - 3}`;
        return `Dove fare la festa di compleanno per bambini a ${voce.citta}: ${chi}. Zone, cosa chiedere e inviti gratis.`;
      })(),
    ),
    alternates: { canonical: `/feste/${voce.slug}` },
  };
}

/** I locali come ItemList di LocalBusiness: la lista leggibile dalle macchine. */
function jsonLdLocali(voce: NonNullable<ReturnType<typeof cittaFeste>>) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Location per feste di compleanno per bambini a ${voce.citta}`,
    itemListElement: voce.locali.map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "LocalBusiness",
        name: l.nome,
        description: `${l.tipo} — ${l.zona}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: voce.citta,
          ...(REGIONE[voce.slug] ? { addressRegion: REGIONE[voce.slug] } : {}),
          addressCountry: "IT",
        },
        // La nostra scheda come indirizzo, il sito ufficiale in sameAs (1/1/2027).
        ...(() => {
          const s = SCHEDE.find((x) => x.cittaSlug === voce.slug && x.nome === l.nome);
          return s ? { url: url(percorsoScheda(s)), ...(l.sito ? { sameAs: [l.sito] } : {}) } : l.sito ? { url: l.sito } : {};
        })(),
      },
    })),
  };
}

export default async function FestaCittaPage({
  params,
}: {
  params: Promise<{ citta: string }>;
}) {
  const { citta } = await params;
  const voce = cittaFeste(citta);
  if (!voce) notFound();

  const altre = CITTA_FESTE.filter((c) => c.slug !== voce.slug);
  // Le 6 città più vicine (in linea d'aria): link interni con un senso per chi cerca.
  const vicine = cittaVicine(voce.slug)
    .map((v) => ({ ...v, citta: CITTA_FESTE.find((c) => c.slug === v.slug)?.citta }))
    .filter((v): v is { slug: string; km: number; citta: string } => Boolean(v.citta))
    // Entro 200 km; se sono meno di 3 (isole, città isolate) le 3 più vicine comunque.
    .filter((v, i) => v.km <= 200 || i < 3);
  // I locali che hanno chiesto di non comparire spariscono anche da qui.
  const p = await pubblicate();
  // Solo i posti che fanno feste (lib/directory/feste.ts, campo `festa`): i parchi da giornata fuori stanno nella directory.
  const locali = localiDaFesta(voce).filter((l) => p.get(`${voce.slug}/${slugify(l.nome)}`)?.tipo !== "rimuovi");

  // Le pagine sorelle: per ogni categoria della directory i posti di questa città, con il link
  // al listing (se c'è) o alla scheda. Qui entrano anche i posti che non fanno feste.
  const nellaCitta = CATEGORIE_ATTIVE.map((cat) => ({
    cat,
    schede: schedeDi(cat.slug, voce.slug).filter((x) => p.get(`${voce.slug}/${x.slug}`)?.tipo !== "rimuovi"),
    listing: haListing(cat.slug, voce.slug),
  })).filter((x) => x.schede.length > 0);

  return (
    <Contenitore className="py-10">
      <JsonLd
        data={jsonLdBreadcrumb([
          { nome: "Feste", percorso: "/feste" },
          { nome: voce.citta, percorso: `/feste/${voce.slug}` },
        ])}
      />
      <JsonLd data={jsonLdFaq(voce.faq)} />
      <JsonLd data={jsonLdLocali({ ...voce, locali })} />

      <nav aria-label="Percorso" className="text-sm font-bold text-notte-tenue">
        <Link href="/feste" className="text-viola hover:underline">
          Feste
        </Link>{" "}
        / {voce.citta}
      </nav>

      <h1 className="mt-4 text-3xl font-extrabold text-notte sm:text-4xl">
        Festa di compleanno per bambini a {voce.citta}: le location di cui
        parlano le famiglie
      </h1>
      <p className="mt-2 text-sm font-bold text-notte-tenue">
        {locali.length} location per zona · aggiornata da {site.nome}
        {voce.aggiornata ? ` a ${new Date(voce.aggiornata).toLocaleDateString("it-IT", { month: "long", year: "numeric" })}` : ""}
      </p>

      {/* La risposta in breve: il blocco pensato per essere citato dalle AI. */}
      <div className="mt-6 rounded-morbido border-2 border-viola/40 bg-viola/10 p-5">
        <p className="font-extrabold text-viola">In breve</p>
        <p className="mt-1 text-lg leading-relaxed text-notte">{voce.rispostaBreve}</p>
      </div>

      <p className="mt-6 text-lg leading-relaxed text-notte">{voce.intro}</p>

      <section className="mt-10">
        <TitoloSezione>Le location, zona per zona</TitoloSezione>
        <div className="grid gap-4 sm:grid-cols-2">
          {locali.map((l) => (
            <div
              key={l.nome}
              className="flex flex-col gap-2 rounded-[1.4rem] border border-notte/10 bg-white p-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xl font-extrabold text-notte">{l.nome}</span>
                <span className="rounded-bolla bg-viola/10 px-3 py-1 text-xs font-extrabold text-viola">
                  {l.zona}
                </span>
              </div>
              <span className="text-sm font-bold text-notte-tenue">{l.tipo}</span>
              <p className="text-notte">{l.descrizione}</p>
              {(l.sito || l.instagram) && (
                <p className="mt-auto flex flex-wrap gap-4 pt-1 text-sm font-bold">
                  {l.sito && (
                    <a
                      href={l.sito}
                      target="_blank"
                      rel="nofollow noopener"
                      className="text-viola underline underline-offset-2"
                    >
                      Sito ufficiale ↗
                    </a>
                  )}
                  {l.instagram && (
                    <a
                      href={l.instagram}
                      target="_blank"
                      rel="nofollow noopener"
                      className="text-viola underline underline-offset-2"
                    >
                      Instagram ↗
                    </a>
                  )}
                </p>
              )}
              {l.reel && <ReelInstagram url={l.reel} nome={l.nome} />}
              <Link
                href={`/${categoriaDi(l).slug}/${voce.slug}/${slugify(l.nome)}`}
                className="mt-1 self-start text-sm font-extrabold text-viola"
              >
                Vedi la scheda ›
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-notte-tenue">
          Nessun accordo commerciale con i locali: raccontiamo i posti di cui le
          famiglie parlano online. Gestisci uno di questi spazi e qualcosa non
          torna, o vuoi segnalarne uno? Scrivici dalla pagina{" "}
          <Link href="/chi-siamo" className="font-bold text-viola underline underline-offset-2">
            Chi siamo
          </Link>
          .
        </p>
      </section>

      {(() => {
        const conCerimonie = SCHEDE.filter((s) => s.cittaSlug === voce.slug)
          .map((s) => ({ s, c: cerimonieDi(s.cittaSlug, s.slug).map((x) => x.cerimonia) }))
          .filter((x) => x.c.length > 0 && p.get(`${voce.slug}/${x.s.slug}`)?.tipo !== "rimuovi");
        if (conCerimonie.length === 0) return null;
        return (
          <section className="mt-12" data-cerimonie-citta={conCerimonie.length}>
            <TitoloSezione>Battesimi, comunioni e cresime a {voce.citta}</TitoloSezione>
            <p className="max-w-2xl text-notte-tenue">
              Questi posti, sul loro sito, parlano anche di cerimonie: chiedete a loro cosa propongono e un preventivo scritto.
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {conCerimonie.map(({ s, c }) => (
                <li key={s.slug} className="rounded-[1.2rem] border border-notte/10 bg-white p-4">
                  <Link href={percorsoScheda(s)} className="font-extrabold text-viola underline underline-offset-2">
                    {s.nome}
                  </Link>
                  <span className="block text-sm text-notte-tenue">
                    {s.zona} · {elencoCerimonie(c)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        );
      })()}

      {nellaCitta.length > 0 && (
        <section className="mt-12" data-sorelle-citta={nellaCitta.length}>
          <TitoloSezione>Tutti i posti per bambini a {voce.citta}, per tipo</TitoloSezione>
          <p className="max-w-2xl text-notte-tenue">
            Anche quelli dove si va senza una festa: teatri, musei, fattorie didattiche, parchi e corsi che abbiamo verificato a {voce.citta} e dintorni.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {nellaCitta.map(({ cat, schede, listing }) => (
              <Link
                key={cat.slug}
                href={listing ? `/${cat.slug}/${voce.slug}` : percorsoScheda(schede[0])}
                data-tap
                className="flex flex-col gap-1 rounded-[1.4rem] border border-notte/10 bg-white p-4 transition-colors hover:border-viola"
              >
                <span className="font-extrabold text-notte">
                  {cat.nome} a {voce.citta}
                </span>
                <span className="text-sm text-notte-tenue">
                  {schede.slice(0, 3).map((x) => x.nome).join(", ")}
                  {schede.length === 4 ? " e un altro" : schede.length > 4 ? ` e altri ${schede.length - 3}` : ""}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-12">
        <TitoloSezione>Prima della festa, da qui</TitoloSezione>
        <div className="grid gap-4 sm:grid-cols-3">
          <Link
            href="/guide/festa-di-compleanno-semplice"
            data-tap
            className="flex flex-col gap-1 rounded-[1.4rem] border border-notte/10 bg-white p-4 transition-colors hover:border-viola"
          >
            <span className="font-extrabold text-notte">
              La guida: organizzare una festa semplice
            </span>
            <span className="text-sm text-notte-tenue">
              Quanti invitati, la scaletta, il budget onesto.
            </span>
          </Link>
          <Link
            href="/biglietti/crea"
            data-tap
            className="flex flex-col gap-1 rounded-[1.4rem] border border-notte/10 bg-white p-4 transition-colors hover:border-viola"
          >
            <span className="font-extrabold text-notte">L&apos;invito, gratis</span>
            <span className="text-sm text-notte-tenue">
              {temi.length} temi, conferma WhatsApp a un tocco e QR sul biglietto stampato.
            </span>
          </Link>
          <Link
            href="/biglietti/inviti-compleanno-bambini"
            data-tap
            className="flex flex-col gap-1 rounded-[1.4rem] border border-notte/10 bg-white p-4 transition-colors hover:border-viola"
          >
            <span className="font-extrabold text-notte">Tutti gli inviti</span>
            <span className="text-sm text-notte-tenue">
              Per età e per tema, da scaricare e stampare.
            </span>
          </Link>
        </div>
      </section>

      <Faq voci={voce.faq} />

      {vicine.length > 0 && (
        <section className="mt-10" data-citta-vicine={vicine.length}>
          <TitoloSezione>Feste nelle città vicine</TitoloSezione>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {vicine.map((v) => (
              <Link
                key={v.slug}
                href={`/feste/${v.slug}`}
                data-tap
                className="flex flex-col gap-1 rounded-[1.4rem] border border-notte/10 bg-white p-4 transition-colors hover:border-viola"
              >
                <span className="font-extrabold text-notte">Feste di compleanno a {v.citta}</span>
                <span className="text-sm text-notte-tenue">A circa {Math.max(5, Math.round(v.km / 5) * 5)} km da {voce.citta}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {altre.length > 0 && (
        <section className="mt-10 flex flex-wrap items-center gap-3 rounded-morbido bg-crema p-6">
          <p className="w-full font-bold text-notte">Tutte le città:</p>
          {altre.map((c) => (
            <Link
              key={c.slug}
              href={`/feste/${c.slug}`}
              className="rounded-bolla border-2 border-crema-scuro bg-white px-4 py-2 font-bold text-notte hover:border-viola"
            >
              {c.citta}
            </Link>
          ))}
        </section>
      )}
      <CtaAttivita />
    </Contenitore>
  );
}
