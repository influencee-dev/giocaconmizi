import type { Metadata } from "next";
import Link from "@/components/ui/Collegamento";
import { Contenitore } from "@/components/ui";
import { FaqVetrina, InBreve } from "@/components/vetrina";
import { JsonLd, jsonLdBreadcrumb, jsonLdFaq } from "@/components/seo/JsonLd";
import { Biglietto } from "@/components/biglietti/Biglietto";
import { linkAlTool } from "@/lib/biglietti/biglietti";
import { PERCORSO_DISEGNI_NATALE } from "@/lib/natale/disegni-natale";
import {
  BIGLIETTI_NATALE_COLORARE,
  PDF_BIGLIETTI_NATALE_COLORARE,
  PERCORSO_BIGLIETTI_NATALE,
  PERCORSO_BIGLIETTI_NATALE_COLORARE,
  PERCORSO_NATALE,
} from "@/lib/natale/natale";

/**
 * Biglietti di Natale da colorare (5/12/2026): quattro biglietti già fatti, a
 * soli contorni neri, in un PDF A4 da stampare (quattro A6 per foglio, con i segni
 * di taglio). I biglietti qui sotto sono quelli veri del creatore, variante
 * «da colorare»: il PDF li fotografa da questa pagina (scripts/biglietti-natale-da-colorare.mjs).
 */

export const metadata: Metadata = {
  title: "Biglietti di Natale da colorare e stampare gratis (PDF)",
  description:
    "Quattro biglietti di Natale da colorare per bambini, già pronti in un PDF A4 da stampare e tagliare: auguri di Natale, per i nonni, grazie del regalo e buon anno. Gratis, senza registrazione.",
  alternates: { canonical: PERCORSO_BIGLIETTI_NATALE_COLORARE },
};

const RISPOSTA_BREVE =
  "Su Giocamizi ci sono quattro biglietti di Natale da colorare già pronti: auguri di Natale, un biglietto per i nonni, un grazie per il regalo e gli auguri di buon anno. Sono a soli contorni neri e stanno tutti e quattro in un PDF A4 da stampare e tagliare; il nome si scrive a mano. Chi vuole il nome già stampato apre il creatore nella versione «da colorare».";

const FAQ = [
  {
    domanda: "Come si stampano i biglietti di Natale da colorare?",
    risposta:
      "Scarica il PDF e stampalo in A4, a grandezza reale, anche in bianco e nero: nel foglio ci sono quattro biglietti in formato A6. Taglia lungo le linee tratteggiate e il biglietto è pronto da colorare.",
  },
  {
    domanda: "Posso mettere il nome di chi lo riceve?",
    risposta:
      "Sì, in due modi: lo scrivete a mano sul biglietto stampato, oppure toccate «Personalizzalo» sotto il biglietto: si apre il creatore con lo sfondo e la versione da colorare già scelti, scrivete il nome e la frase e lo stampate.",
  },
  {
    domanda: "Per che età vanno bene?",
    risposta:
      "Dai 3-4 anni per colorarli. Dai 6 anni i bambini possono scrivere da soli il nome di chi lo riceve e firmarlo: è un piccolo esercizio di scrittura con uno scopo vero.",
  },
  {
    domanda: "Sono gratis?",
    risposta: "Sì, senza registrazione e senza pubblicità. Si possono stampare quante volte si vuole, anche per tutta la classe.",
  },
];

export default function BigliettiNataleDaColorarePage() {
  return (
    <Contenitore className="py-10">
      <JsonLd
        data={jsonLdBreadcrumb([
          { nome: "Natale", percorso: PERCORSO_NATALE },
          { nome: "Biglietti di Natale da colorare", percorso: PERCORSO_BIGLIETTI_NATALE_COLORARE },
        ])}
      />
      <JsonLd data={jsonLdFaq(FAQ)} />

      <nav aria-label="Percorso" className="text-sm font-bold text-notte-tenue">
        <Link href={PERCORSO_NATALE} className="text-viola hover:underline">
          Natale
        </Link>{" "}
        / Biglietti da colorare
      </nav>

      <h1 className="mt-4 text-3xl font-extrabold text-notte sm:text-4xl">Biglietti di Natale da colorare</h1>
      <p className="mt-3 max-w-2xl text-lg text-notte-tenue">
        Quattro biglietti già pronti, a soli contorni: stampali, tagliali e lascia il colore ai bambini.
      </p>
      <InBreve className="mt-6">{RISPOSTA_BREVE}</InBreve>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={PDF_BIGLIETTI_NATALE_COLORARE}
          download="biglietti-di-natale-da-colorare-giocamizi.pdf"
          className="inline-flex items-center justify-center rounded-2xl bg-viola px-6 py-4 text-lg font-extrabold text-white"
          data-scarica-biglietti
        >
          Scarica i 4 biglietti (PDF A4)
        </a>
        <Link
          href={linkAlTool({ tipo: "auguri", tema: "natale", variante: "colorare", formato: "a6" })}
          className="inline-flex items-center justify-center rounded-2xl border-2 border-viola px-6 py-4 text-lg font-extrabold text-viola"
        >
          Crea il tuo con il nome
        </Link>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4" data-biglietti-natale-colorare>
        {BIGLIETTI_NATALE_COLORARE.map((b) => (
          <li key={b.id} className="flex flex-col overflow-hidden rounded-[1.2rem] border border-notte/10 bg-white">
            <div className="p-2" data-biglietto-stampa={b.id}>
              <Biglietto
                dati={{
                  tipo: b.tipo,
                  tema: b.tema,
                  variante: "colorare",
                  nome: "",
                  eta: "",
                  frase: b.frase,
                  data: "",
                  ora: "",
                  luogo: "",
                  conferma: "",
                  firma: "",
                  conMizi: false,
                  carattere: "tondo",
                  stickers: b.adesivi,
                }}
                larghezza={620}
                altezza={874}
              />
            </div>
            <div className="flex flex-1 flex-col gap-1 p-3">
              <h2 className="text-base font-extrabold text-notte">{b.titolo}</h2>
              <Link
                href={linkAlTool({ tipo: b.tipo, tema: b.tema, variante: "colorare", formato: "a6" })}
                className="mt-auto pt-1 text-sm font-extrabold text-viola underline underline-offset-2"
                data-personalizza={b.id}
              >
                Personalizzalo
              </Link>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Come si fanno, in tre passi</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <strong>1. Stampa.</strong> Un foglio A4 a grandezza reale: dentro ci sono tutti e quattro i biglietti, in formato A6.
          </li>
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <strong>2. Taglia.</strong> Segui le linee tratteggiate. Su un cartoncino leggero il biglietto sta in piedi meglio.
          </li>
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <strong>3. Colora e firma.</strong> I bambini colorano, scrivono il nome di chi lo riceve e firmano sul retro.
          </li>
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Altre idee per Natale</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <Link href={PERCORSO_BIGLIETTI_NATALE} className="font-bold text-viola underline">
              Biglietti di Natale colorati
            </Link>{" "}
            con le frasi di auguri per nonni, maestre e amici, da stampare o mandare su WhatsApp.
          </li>
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <Link href={PERCORSO_DISEGNI_NATALE} className="font-bold text-viola underline">
              Disegni di Natale da colorare
            </Link>
            : dieci disegni in PDF, da Babbo Natale al caminetto.
          </li>
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <Link href="/disegni-da-colorare" className="font-bold text-viola underline">
              Disegni da colorare per tutto l&apos;anno
            </Link>
            : Mizi, la torta, la casa, il pesce, la farfalla e il razzo.
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-extrabold text-notte sm:text-3xl">Domande frequenti</h2>
        <FaqVetrina voci={FAQ} />
      </section>
    </Contenitore>
  );
}
