import type { Metadata } from "next";
import Link from "next/link";
import { Contenitore } from "@/components/ui";
import { FaqVetrina, InBreve } from "@/components/vetrina";
import { JsonLd, jsonLdBreadcrumb, jsonLdFaq } from "@/components/seo/JsonLd";
import { CARTELLA_STAMPABILI, PERCORSO_DISEGNI_DA_COLORARE } from "@/lib/giochi/disegni-da-colorare";
import { FOGLIE_DA_COLORARE, PERCORSO_FOGLIE_DA_COLORARE } from "@/lib/giochi/foglie-da-colorare";

/**
 * Foglie da colorare (20/12/2026, docs/piano-seo.md cantiere 9): «foglie da
 * colorare», 2.400 ricerche al mese, difficoltà 17 (Ubersuggest, novembre 2026).
 * Sei foglie nostre in PDF A4 (lib/giochi/foglie-da-colorare.ts) e un foglio con
 * tutte le forme e i loro nomi, per scienze alla primaria. Chi vuole giocare sul
 * telefono va al gioco «Le foglie».
 */

export const metadata: Metadata = {
  title: "Foglie da colorare e stampare: le forme delle foglie (PDF)",
  description:
    "Foglie da colorare in A4: ovale, palmata, a cuore, lanceolata, aghiforme e di quercia, più un foglio con le forme delle foglie e i loro nomi per la scuola. PDF gratis, senza registrazione.",
  alternates: { canonical: PERCORSO_FOGLIE_DA_COLORARE },
};

const RISPOSTA_BREVE =
  "Su Giocamizi ci sono sei foglie da colorare da stampare, gratis e senza registrazione: la foglia ovale, la palmata, quella a cuore, la lanceolata, il rametto di aghi e la foglia di quercia. Ognuna si scarica in PDF A4, grande e a contorni neri; c'è anche un PDF con tutte e sei e un foglio unico «Le forme delle foglie» con le sei forme e il loro nome, utile per scienze alla primaria.";

const FAQ = [
  {
    domanda: "Come si stampano le foglie da colorare?",
    risposta:
      "Tocca «Scarica il PDF» sotto la foglia: si apre un foglio A4 già impaginato. Stampalo in bianco e nero, a grandezza reale. Per averle tutte, scarica il PDF con le sei foglie e scegli le pagine al momento di stampare.",
  },
  {
    domanda: "Quali sono le forme delle foglie?",
    risposta:
      "Le forme che si imparano alla primaria sono ovale (come il faggio), palmata, con le punte come le dita di una mano (come l'acero), cuoriforme, a cuore (come il tiglio), lanceolata, lunga e stretta (come il salice) e aghiforme, sottile come un ago (come il pino). La quercia ha il bordo a lobi. Il foglio «Le forme delle foglie» le mette tutte insieme con il nome sotto.",
  },
  {
    domanda: "Come si usano a scuola?",
    risposta:
      "Il foglio con le sei forme si può dare a ogni bambino: colora le foglie e poi, durante una passeggiata in cortile o al parco, cerca una foglia vera per ogni forma. Le foglie grandi, una per pagina, servono per guardare da vicino picciolo, margine e nervature.",
  },
  {
    domanda: "Si può fare anche sul telefono?",
    risposta:
      "Sì: nel gioco «Le foglie» Mizi chiede le parti della foglia (margine, lamina, nervature, picciolo) e poi le cinque forme, e il bambino tocca quella giusta.",
  },
  {
    domanda: "Sono gratis? Si possono usare a scuola?",
    risposta:
      "Sì, tutte, senza registrazione e senza pubblicità. Sono disegni nostri: si possono stampare a casa, a scuola o in ludoteca, anche per tutta la classe.",
  },
];

export default function FoglieDaColorarePage() {
  return (
    <Contenitore className="py-10">
      <JsonLd
        data={jsonLdBreadcrumb([
          { nome: "Disegni da colorare", percorso: PERCORSO_DISEGNI_DA_COLORARE },
          { nome: "Foglie da colorare", percorso: PERCORSO_FOGLIE_DA_COLORARE },
        ])}
      />
      <JsonLd data={jsonLdFaq(FAQ)} />

      <nav aria-label="Percorso" className="text-sm font-bold text-notte-tenue">
        <Link href={PERCORSO_DISEGNI_DA_COLORARE} className="text-viola hover:underline">
          Disegni da colorare
        </Link>{" "}
        / Foglie da colorare
      </nav>

      <h1 className="mt-4 text-3xl font-extrabold text-notte sm:text-4xl">Foglie da colorare e stampare</h1>
      <p className="mt-3 max-w-2xl text-lg text-notte-tenue">
        Sei foglie grandi, a contorni neri, una per pagina: ognuna ha una forma diversa. Scegli la foglia, scarica il PDF e stampalo in A4.
      </p>
      <InBreve className="mt-6">{RISPOSTA_BREVE}</InBreve>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={`${CARTELLA_STAMPABILI}/foglie-tutte.pdf`}
          download="foglie-da-colorare-giocamizi.pdf"
          className="inline-flex items-center justify-center rounded-2xl bg-viola px-6 py-4 text-lg font-extrabold text-white"
          data-scarica-tutti
        >
          Scarica tutte e {FOGLIE_DA_COLORARE.length} (PDF)
        </a>
        <Link
          href="/giochi/le-foglie"
          className="inline-flex items-center justify-center rounded-2xl border-2 border-viola px-6 py-4 text-lg font-extrabold text-viola"
        >
          Gioca dal telefono
        </Link>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3" data-foglie-da-colorare>
        {FOGLIE_DA_COLORARE.map((f) => (
          <li key={f.slug} className="flex flex-col overflow-hidden rounded-[1.2rem] border border-notte/10 bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element -- anteprima WebP già piccola (600 px), dal nostro dominio */}
            <img
              src={`${CARTELLA_STAMPABILI}/foglie-${f.slug}.webp`}
              alt={f.alt}
              width={600}
              height={600}
              loading="lazy"
              className="aspect-square w-full object-contain p-2"
            />
            <div className="flex flex-1 flex-col gap-1 p-3">
              <h2 className="text-base font-extrabold text-notte">{f.titolo}</h2>
              <p className="text-sm text-notte-tenue">
                Forma {f.forma}, {f.albero}
              </p>
              <a
                href={`${CARTELLA_STAMPABILI}/foglie-${f.slug}.pdf`}
                download={`foglia-${f.slug}-giocamizi.pdf`}
                className="mt-auto pt-2 text-sm font-extrabold text-viola underline underline-offset-2"
                data-scarica-foglia={f.slug}
              >
                Scarica il PDF
              </a>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-12 grid items-center gap-6 sm:grid-cols-[1fr_16rem]" data-forme-delle-foglie>
        <div>
          <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Le forme delle foglie, su un foglio solo</h2>
          <p className="mt-3 max-w-2xl text-notte-tenue">
            Le sei forme insieme, con il nome sotto: ovale, palmata, cuoriforme, lanceolata, aghiforme e lobata. Si colora, si ritaglia e si incolla sul quaderno di scienze, oppure si porta al parco per cercare una foglia vera per ogni forma.
          </p>
          <a
            href={`${CARTELLA_STAMPABILI}/foglie-forme.pdf`}
            download="forme-delle-foglie-giocamizi.pdf"
            className="mt-4 inline-flex items-center justify-center rounded-2xl bg-viola px-6 py-4 text-lg font-extrabold text-white"
            data-scarica-forme
          >
            Scarica «Le forme delle foglie» (PDF)
          </a>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- anteprima WebP già piccola (600 px), dal nostro dominio */}
        <img
          src={`${CARTELLA_STAMPABILI}/foglie-forme.webp`}
          alt="Foglio A4 «Le forme delle foglie»: sei foglie da colorare con il nome sotto, ovale, palmata, cuoriforme, lanceolata, aghiforme e lobata"
          width={600}
          height={849}
          loading="lazy"
          className="w-full rounded-[1.2rem] border border-notte/10 bg-white"
        />
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Le parti della foglia</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <strong>Il picciolo.</strong> Il gambo che tiene la foglia attaccata al ramo: nei disegni è il tubicino in basso, da colorare anche lui.
          </li>
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <strong>La lamina.</strong> La parte larga e piatta della foglia.
          </li>
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <strong>Il margine.</strong> Il bordo: liscio nella foglia ovale, a punte nella palmata, a lobi nella quercia.
          </li>
          <li className="rounded-[1.2rem] bg-crema p-4 text-notte">
            <strong>Le nervature.</strong> Le righe sottili dove passa il nutrimento. Un&apos;idea: colorarle di un verde più scuro.
          </li>
        </ul>
        <p className="mt-4 text-notte-tenue">
          Altri disegni nostri sono in{" "}
          <Link href={PERCORSO_DISEGNI_DA_COLORARE} className="font-bold text-viola underline">
            disegni da colorare da stampare
          </Link>{" "}
          e in{" "}
          <Link href="/unisci-i-puntini-da-stampare" className="font-bold text-viola underline">
            unisci i puntini da stampare
          </Link>
          .
        </p>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-extrabold text-notte sm:text-3xl">Domande frequenti</h2>
        <FaqVetrina voci={FAQ} />
      </section>
    </Contenitore>
  );
}
