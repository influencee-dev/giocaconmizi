import type { Metadata } from "next";
import Link from "@/components/ui/Collegamento";
import { notFound } from "next/navigation";
import { BottoneLink, Contenitore, Faq, TitoloSezione } from "@/components/ui";
import { JsonLd, jsonLdBreadcrumb, jsonLdFaq } from "@/components/seo/JsonLd";
import { riassunto, titoloPagina } from "@/lib/seo/seo";
import {
  NUMERI_TABELLINE,
  TABELLINE,
  daImparare,
  delNumero,
  faqTabellina,
  numeroDaSlug,
  percorsoTabellina,
  risultati,
  slugTabellina,
} from "@/lib/seo/tabelline";

/**
 * La pagina di una tabellina (docs/piano-seo.md, cantiere 4, 30/11/2026): la tabella, i
 * trucchi di quel numero, quante ne restano davvero e il gioco che parte già su quella
 * tabellina. I testi stanno in lib/seo/tabelline.ts.
 */

type Params = { params: Promise<{ tabellina: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return NUMERI_TABELLINE.map((n) => ({ tabellina: slugTabellina(n) }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const n = numeroDaSlug((await params).tabellina);
  if (!n) return {};
  const del = delNumero(n);
  return {
    title: titoloPagina(`Tabellina ${del}: tabella, trucchi e gioco online`),
    description: riassunto(
      `La tabellina ${del}: ${risultati(n).join(", ")}. La tabella da leggere, i trucchi per impararla e un gioco gratis con Mizi che parte già sulla tabellina ${del}.`,
    ),
    alternates: { canonical: percorsoTabellina(n) },
  };
}

export default async function TabellinaPage({ params }: Params) {
  const n = numeroDaSlug((await params).tabellina);
  if (!n) notFound();
  const del = delNumero(n);
  const scheda = TABELLINE[n];
  const restano = daImparare(n);
  const faq = faqTabellina(n);
  const gioca = `/giochi/tabelline/gioca?tabellina=${n}`;

  return (
    <Contenitore className="py-10">
      <JsonLd data={jsonLdFaq(faq)} />
      <JsonLd
        data={jsonLdBreadcrumb([
          { nome: "Giochi", percorso: "/giochi" },
          { nome: "Tabelline con Mizi", percorso: "/giochi/tabelline" },
          { nome: `Tabellina ${del}`, percorso: percorsoTabellina(n) },
        ])}
      />

      <nav aria-label="Percorso" className="text-sm font-bold text-notte-tenue">
        <Link href="/giochi/tabelline" className="underline underline-offset-4">
          Il gioco delle tabelline
        </Link>{" "}
        › Tabellina {del}
      </nav>

      <h1 className="mt-3 text-3xl font-extrabold text-notte sm:text-4xl" data-tabellina-pagina={n}>
        La tabellina {del}
      </h1>
      {/* La risposta in apertura: i risultati, poi cosa c'è nella pagina (AEO). */}
      <p className="mt-4 max-w-2xl text-lg text-notte-tenue" data-risposta-breve>
        La tabellina {del} è: <strong className="text-notte">{risultati(n).join(", ")}</strong>. {scheda.carattere} Qui c&apos;è
        la tabella da leggere, i trucchi per impararla e un gioco gratis con Mizi che parte già sulla tabellina {del}: senza
        timer e senza pubblicità.
      </p>
      <div className="mt-6">
        <BottoneLink href={gioca} variante="viola">
          Gioca con la tabellina {del}
        </BottoneLink>
      </div>

      <section className="mt-10">
        <TitoloSezione>La tabella della tabellina {del}</TitoloSezione>
        <table className="mt-4 w-full max-w-sm overflow-hidden rounded-morbido bg-white text-xl shadow-sm" data-tabella>
          <caption className="sr-only">Tabellina {del}, da {n} × 1 a {n} × 10</caption>
          <tbody>
            {risultati(n).map((r, i) => (
              <tr key={i} className={i % 2 ? "bg-crema" : ""}>
                <th scope="row" className="px-5 py-2 text-left font-bold text-notte-tenue">
                  {n} × {i + 1}
                </th>
                <td className="px-5 py-2 text-right font-extrabold text-notte">{r}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-10">
        <TitoloSezione>Come si impara la tabellina {del}: i trucchi</TitoloSezione>
        <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-6 text-lg text-notte" data-trucchi>
          {scheda.trucchi.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      {n > 2 && (
        <section className="mt-10">
          <TitoloSezione>Quante ne restano da imparare davvero</TitoloSezione>
          <p className="mt-4 max-w-2xl text-lg text-notte">
            Chi conosce già le tabelline fino al {n - 1} sa anche metà di questa: {n} × 3 è come 3 × {n}. Della tabellina {del}{" "}
            {restano.length === 1 ? "ne resta solo una" : `ne restano solo ${restano.length}`}:{" "}
            <strong>{restano.map((f) => `${n} × ${f} = ${n * f}`).join(", ")}</strong>.
          </p>
        </section>
      )}

      <section className="mt-10">
        <TitoloSezione>Le altre tabelline</TitoloSezione>
        <ul className="mt-4 flex flex-wrap gap-2" data-altre-tabelline>
          {NUMERI_TABELLINE.filter((m) => m !== n).map((m) => (
            <li key={m}>
              <Link href={percorsoTabellina(m)} className="inline-flex rounded-full border-2 border-crema-scuro bg-white px-4 py-2 font-bold text-notte">
                Tabellina {delNumero(m)}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-lg text-notte-tenue">
          Tutte insieme, dal 1 al 10, sono nella pagina del{" "}
          <Link href="/giochi/tabelline" className="font-bold text-viola-forte underline underline-offset-4">
            gioco delle tabelline
          </Link>
          .
        </p>
      </section>

      {/* Faq ha già il suo titolo «Domande frequenti». */}
      <section className="mt-10">
        <Faq voci={faq} />
      </section>
    </Contenitore>
  );
}
