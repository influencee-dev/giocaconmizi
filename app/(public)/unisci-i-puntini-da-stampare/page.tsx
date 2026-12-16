import type { Metadata } from "next";
import Link from "next/link";
import { Contenitore } from "@/components/ui";
import { FaqVetrina, InBreve } from "@/components/vetrina";
import { JsonLd, jsonLdBreadcrumb, jsonLdFaq } from "@/components/seo/JsonLd";
import { CARTELLA_STAMPABILI, PERCORSO_DISEGNI_DA_COLORARE } from "@/lib/giochi/disegni-da-colorare";
import { PERCORSO_PUNTINI_DA_STAMPARE, PUNTINI_DA_STAMPARE } from "@/lib/giochi/puntini-da-stampare";

/**
 * Unisci i puntini da stampare (16/12/2026, docs/piano-seo.md cantiere 9):
 * «unisci i puntini da stampare pdf», 880 ricerche al mese, difficoltà 19
 * (Ubersuggest, novembre 2026). Sette figure nostre in PDF A4
 * (lib/giochi/puntini-da-stampare.ts): le cinque del gioco più il cuore e
 * l'albero di Natale. Chi vuole giocare sul telefono va al gioco.
 */

export const metadata: Metadata = {
  title: "Unisci i puntini da stampare per bambini (PDF gratis)",
  description:
    "Schede di unisci i puntini da stampare in A4: stella, casa, pesce, barca, razzo, cuore e albero di Natale, da 9 a 15 puntini numerati. PDF gratis, senza registrazione, dai 4 anni.",
  alternates: { canonical: PERCORSO_PUNTINI_DA_STAMPARE },
};

const RISPOSTA_BREVE =
  "Su Giocamizi ci sono sette schede di unisci i puntini da stampare, gratis e senza registrazione: la stella, la casa, il pesce, la barca a vela, il razzo, il cuore e l'albero di Natale. Ognuna si scarica in PDF A4 già impaginato; c'è anche un PDF unico con tutte e sette. Vanno da 9 a 15 puntini numerati, con il primo cerchiato: le prime cinque dai 4 anni, il cuore e l'albero per chi conta già fino a 15.";

const FAQ = [
  {
    domanda: "Come si stampano le schede di unisci i puntini?",
    risposta:
      "Tocca «Scarica il PDF» sotto la figura: si apre un foglio A4 già impaginato. Stampalo in bianco e nero, a grandezza reale. Per averle tutte, scarica il PDF con tutte e sette e scegli le pagine al momento di stampare.",
  },
  {
    domanda: "Da che età si può fare unisci i puntini?",
    risposta:
      "Dai 4 anni, quando il bambino riconosce i numeri fino a 10: la stella, la casa, il pesce e la barca hanno 9 o 10 puntini. Il razzo e il cuore arrivano a 11 e 12, l'albero di Natale a 15. Il puntino da cui partire è cerchiato.",
  },
  {
    domanda: "A cosa serve unisci i puntini?",
    risposta:
      "Si allenano insieme due cose: contare in ordine e guidare la matita da un punto all'altro. Alla fine compare il disegno, che si può colorare. Se il bambino si perde, basta chiedergli «qual è il numero dopo?» e lasciargli cercare.",
  },
  {
    domanda: "Si può fare anche sul telefono?",
    risposta:
      "Sì: le prime cinque figure sono quelle del gioco «Unisci i puntini», dove si toccano i numeri in ordine e Mizi li dice a voce; se si sbaglia due volte, il prossimo puntino si accende.",
  },
  {
    domanda: "Sono gratis? Si possono usare a scuola?",
    risposta:
      "Sì, tutte e sette, senza registrazione e senza pubblicità. Sono figure nostre: si possono stampare a casa, a scuola o in ludoteca, anche per tutta la classe.",
  },
];

export default function PuntiniDaStamparePage() {
  return (
    <Contenitore className="py-10">
      <JsonLd
        data={jsonLdBreadcrumb([
          { nome: "Giochi", percorso: "/giochi" },
          { nome: "Unisci i puntini da stampare", percorso: PERCORSO_PUNTINI_DA_STAMPARE },
        ])}
      />
      <JsonLd data={jsonLdFaq(FAQ)} />

      <nav aria-label="Percorso" className="text-sm font-bold text-notte-tenue">
        <Link href="/giochi" className="text-viola hover:underline">
          Giochi
        </Link>{" "}
        / Unisci i puntini da stampare
      </nav>

      <h1 className="mt-4 text-3xl font-extrabold text-notte sm:text-4xl">Unisci i puntini da stampare</h1>
      <p className="mt-3 max-w-2xl text-lg text-notte-tenue">
        Si parte dal puntino cerchiato, si va al 2, al 3 e avanti fino all&apos;ultimo: alla fine viene fuori il disegno. Scegli la figura, scarica il PDF e stampalo in A4.
      </p>
      <InBreve className="mt-6">{RISPOSTA_BREVE}</InBreve>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={`${CARTELLA_STAMPABILI}/puntini-tutti.pdf`}
          download="unisci-i-puntini-giocamizi.pdf"
          className="inline-flex items-center justify-center rounded-2xl bg-viola px-6 py-4 text-lg font-extrabold text-white"
          data-scarica-tutti
        >
          Scarica tutte e {PUNTINI_DA_STAMPARE.length} (PDF)
        </a>
        <Link
          href="/giochi/unisci-i-puntini"
          className="inline-flex items-center justify-center rounded-2xl border-2 border-viola px-6 py-4 text-lg font-extrabold text-viola"
        >
          Gioca dal telefono
        </Link>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3" data-puntini-da-stampare>
        {PUNTINI_DA_STAMPARE.map((f) => (
          <li key={f.slug} className="flex flex-col overflow-hidden rounded-[1.2rem] border border-notte/10 bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element -- anteprima WebP già piccola (600 px), dal nostro dominio */}
            <img
              src={`${CARTELLA_STAMPABILI}/puntini-${f.slug}.webp`}
              alt={f.alt}
              width={600}
              height={600}
              loading="lazy"
              className="aspect-square w-full object-contain p-2"
            />
            <div className="flex flex-1 flex-col gap-1 p-3">
              <h2 className="text-base font-extrabold text-notte">{f.titolo}</h2>
              <p className="text-sm text-notte-tenue">{f.eta}</p>
              <a
                href={`${CARTELLA_STAMPABILI}/puntini-${f.slug}.pdf`}
                download={`unisci-i-puntini-${f.slug}-giocamizi.pdf`}
                className="mt-auto pt-2 text-sm font-extrabold text-viola underline underline-offset-2"
                data-scarica-puntini={f.slug}
              >
                Scarica il PDF
              </a>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Come aiutarlo senza fare al posto suo</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <strong>Prima si conta, poi si traccia.</strong> Fategli toccare i puntini col dito dicendo i numeri ad alta voce; la matita arriva dopo.
          </li>
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <strong>Se si perde.</strong> Chiedete «qual è il numero dopo?» e lasciateglielo cercare. Il cerchio intorno all&apos;1 dice sempre da dove si è partiti.
          </li>
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <strong>Alla fine si colora.</strong> La figura chiusa diventa un disegno da colorare. Altri disegni nostri sono in{" "}
            <Link href={PERCORSO_DISEGNI_DA_COLORARE} className="font-bold text-viola underline">
              disegni da colorare da stampare
            </Link>
            .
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
