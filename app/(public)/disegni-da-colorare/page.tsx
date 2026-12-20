import type { Metadata } from "next";
import Link from "next/link";
import { Contenitore } from "@/components/ui";
import { FaqVetrina, InBreve } from "@/components/vetrina";
import { JsonLd, jsonLdBreadcrumb, jsonLdFaq } from "@/components/seo/JsonLd";
import { CARTELLA_STAMPABILI, DISEGNI_DA_COLORARE, PERCORSO_DISEGNI_DA_COLORARE } from "@/lib/giochi/disegni-da-colorare";
import { CARTELLA_DISEGNI_NATALE, DISEGNI_NATALE, PERCORSO_DISEGNI_NATALE } from "@/lib/natale/disegni-natale";

/**
 * Disegni da colorare da stampare (4/12/2026, docs/piano-seo.md cantiere 9):
 * «disegni da colorare da stampare», 40.500 ricerche al mese, difficoltà 15
 * (Ubersuggest, novembre 2026). I sei disegni del gioco «Colora con Mizi» in
 * PDF A4 (lib/giochi/disegni-da-colorare.ts) e, sotto, i dieci di Natale.
 * Chi vuole colorare sul telefono va al gioco.
 */

export const metadata: Metadata = {
  title: "Disegni da colorare da stampare gratis per bambini (PDF)",
  description:
    "Disegni da colorare per bambini da stampare in A4: Mizi il pinguino, la torta di compleanno, la casa, il pesce, la farfalla, il razzo e dieci disegni di Natale. PDF gratis, senza registrazione.",
  alternates: { canonical: PERCORSO_DISEGNI_DA_COLORARE },
};

const RISPOSTA_BREVE =
  "Su Giocamizi ci sono sedici disegni da colorare da stampare, gratis e senza registrazione: sei disegni di tutti i giorni (Mizi il pinguino, la torta di compleanno, la casa, il pesce, la farfalla e il razzo) e dieci disegni di Natale. Ognuno si scarica in PDF A4 già impaginato; c'è anche un PDF unico con tutti e sei. Le linee sono grosse e le zone larghe, adatte ai bambini dai 3 anni.";

const FAQ = [
  {
    domanda: "Come si stampano i disegni da colorare?",
    risposta:
      "Tocca «Scarica il PDF» sotto il disegno: si apre un foglio A4 già impaginato, con il margine. Stampalo in bianco e nero, a grandezza reale. Se ne vuoi più di uno, scarica il PDF con tutti e sei e scegli le pagine al momento di stampare.",
  },
  {
    domanda: "Per che età vanno bene?",
    risposta:
      "Dai 3 anni: le linee sono spesse e le zone da colorare sono grandi, senza dettagli piccoli. I più grandi possono aggiungere loro i particolari: un prato sotto la casa, i pianeti intorno al razzo, i pesci amici.",
  },
  {
    domanda: "Si possono colorare anche dal telefono o dal tablet?",
    risposta:
      "Sì: sono gli stessi disegni del gioco «Colora con Mizi», che si colorano toccando le parti col secchiello o col dito, con i colori detti a voce. Alla fine il disegno si salva sul telefono.",
  },
  {
    domanda: "Sono gratis? Si possono usare a scuola?",
    risposta:
      "Sì, tutti e sedici, senza registrazione e senza pubblicità. Sono disegni nostri: si possono stampare a casa, a scuola o in ludoteca, anche per tutta la classe.",
  },
];

export default function DisegniDaColorarePage() {
  return (
    <Contenitore className="py-10">
      <JsonLd
        data={jsonLdBreadcrumb([
          { nome: "Giochi", percorso: "/giochi" },
          { nome: "Disegni da colorare da stampare", percorso: PERCORSO_DISEGNI_DA_COLORARE },
        ])}
      />
      <JsonLd data={jsonLdFaq(FAQ)} />

      <nav aria-label="Percorso" className="text-sm font-bold text-notte-tenue">
        <Link href="/giochi" className="text-viola hover:underline">
          Giochi
        </Link>{" "}
        / Disegni da colorare
      </nav>

      <h1 className="mt-4 text-3xl font-extrabold text-notte sm:text-4xl">Disegni da colorare da stampare</h1>
      <p className="mt-3 max-w-2xl text-lg text-notte-tenue">
        Disegni con linee grosse e zone larghe, pensati per i bambini piccoli. Scegli quello che ti piace, scarica il PDF e stampalo in A4.
      </p>
      <InBreve className="mt-6">{RISPOSTA_BREVE}</InBreve>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={`${CARTELLA_STAMPABILI}/tutti.pdf`}
          download="disegni-da-colorare-giocamizi.pdf"
          className="inline-flex items-center justify-center rounded-2xl bg-viola px-6 py-4 text-lg font-extrabold text-white"
          data-scarica-tutti
        >
          Scarica tutti e {DISEGNI_DA_COLORARE.length} (PDF)
        </a>
        <Link
          href="/giochi/colora-con-mizi"
          className="inline-flex items-center justify-center rounded-2xl border-2 border-viola px-6 py-4 text-lg font-extrabold text-viola"
        >
          Colora dal telefono
        </Link>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3" data-disegni-da-colorare>
        {DISEGNI_DA_COLORARE.map((d) => (
          <li key={d.slug} className="flex flex-col overflow-hidden rounded-[1.2rem] border border-notte/10 bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element -- anteprima WebP già piccola (600 px), dal nostro dominio */}
            <img
              src={`${CARTELLA_STAMPABILI}/${d.slug}.webp`}
              alt={d.alt}
              width={600}
              height={600}
              loading="lazy"
              className="aspect-square w-full object-contain p-2"
            />
            <div className="flex flex-1 flex-col gap-1 p-3">
              <h2 className="text-base font-extrabold text-notte">{d.titolo}</h2>
              <p className="text-sm text-notte-tenue">{d.eta}</p>
              <a
                href={`${CARTELLA_STAMPABILI}/${d.slug}.pdf`}
                download={`disegno-da-colorare-${d.slug}-giocamizi.pdf`}
                className="mt-auto pt-2 text-sm font-extrabold text-viola underline underline-offset-2"
                data-scarica-disegno={d.slug}
              >
                Scarica il PDF
              </a>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-12" data-disegni-natale-anteprima>
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Disegni di Natale da colorare</h2>
        <p className="mt-2 max-w-2xl text-notte-tenue">
          Babbo Natale, l&apos;albero, la renna, il pupazzo di neve e altri sei: dieci disegni in PDF nella pagina del Natale.
        </p>
        <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {DISEGNI_NATALE.slice(0, 5).map((d) => (
            <li key={d.slug} className="overflow-hidden rounded-[1rem] border border-notte/10 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element -- anteprima WebP già piccola, dal nostro dominio */}
              <img src={`${CARTELLA_DISEGNI_NATALE}/${d.slug}.webp`} alt={d.alt} width={600} height={800} loading="lazy" className="aspect-[3/4] w-full object-contain p-1" />
            </li>
          ))}
        </ul>
        <Link href={PERCORSO_DISEGNI_NATALE} className="mt-4 inline-block font-extrabold text-viola underline underline-offset-2">
          Tutti i disegni di Natale da colorare →
        </Link>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Idee per usarli</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <strong>Per la festa di compleanno.</strong> La torta colorata diventa il biglietto d&apos;invito o un segnaposto. Altre idee nel{" "}
            <Link href="/biglietti/kit-festa" className="font-bold text-viola underline">
              kit della festa
            </Link>
            .
          </li>
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <strong>Un colore alla volta.</strong> Mentre colora, chiedetegli il nome dei colori che usa: a 3-4 anni è il modo più naturale per impararli.
          </li>
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <strong>Un pomeriggio in classe.</strong> Il PDF con tutti e sei si stampa una volta e basta per un gruppo: ognuno sceglie il suo. Per chi conta già, ci sono anche gli{" "}
            <Link href="/unisci-i-puntini-da-stampare" className="font-bold text-viola underline">
              unisci i puntini da stampare
            </Link>{" "}
            e, per scienze, le{" "}
            <Link href="/foglie-da-colorare" className="font-bold text-viola underline">
              foglie da colorare
            </Link>{" "}
            con le loro forme.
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
