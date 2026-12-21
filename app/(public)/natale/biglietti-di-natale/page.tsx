import type { Metadata } from "next";
import Link from "next/link";
import { Contenitore } from "@/components/ui";
import { FaqVetrina, InBreve } from "@/components/vetrina";
import { JsonLd, jsonLdBreadcrumb, jsonLdFaq } from "@/components/seo/JsonLd";
import { auguriPerTema } from "@/cards/registry";
import { linkAlTool } from "@/lib/biglietti/biglietti";
import { PERCORSO_BIGLIETTI_NATALE, PERCORSO_BIGLIETTI_NATALE_COLORARE, PERCORSO_BUON_ANNO, PERCORSO_LETTERINA, PERCORSO_NATALE } from "@/lib/natale/natale";

export const metadata: Metadata = {
  title: "Auguri di Natale: biglietti con frasi pronte da stampare, gratis",
  description:
    "Biglietti di Natale da stampare e personalizzare con il nome, gratis: quattro per foglio A4, da mandare su WhatsApp o da colorare. Frasi di auguri di Natale brevi per nonni, maestre, amici e famiglia. Senza registrazione.",
  alternates: { canonical: PERCORSO_BIGLIETTI_NATALE },
};

const RISPOSTA_BREVE =
  "Un biglietto di Natale fatto in casa si prepara in due minuti: scegli lo sfondo di Natale, scrivi il nome di chi lo riceve e una frase di auguri, poi lo stampi in A6 (quattro per foglio A4), lo mandi su WhatsApp o lo stampi in bianco e nero da far colorare ai bambini. Su Giocamizi è gratis e senza registrazione.";

const FAQ = [
  {
    domanda: "Quali auguri di Natale brevi si possono scrivere su un biglietto?",
    risposta:
      "Bastano poche parole e il nome di chi lo riceve: «Buon Natale, nonni: il regalo più bello siete voi», «Grazie per quest'anno insieme. Buon Natale, maestra!», «Auguri di un Natale sereno e di un anno nuovo felice». In questa pagina trovi le frasi divise per nonni, maestre, amici e famiglia, da copiare sul biglietto.",
  },
  {
    domanda: "Come faccio un biglietto di Natale personalizzato gratis?",
    risposta:
      "Apri il creatore con lo sfondo di Natale già scelto, scrivi il nome di chi lo riceve e tocca una frase pronta (o scrivila tu). Puoi aggiungere adesivi, Mizi e una foto, poi scarichi il PNG o lo mandi su WhatsApp.",
  },
  {
    domanda: "Ci sono biglietti di Natale da colorare?",
    risposta:
      "Sì: scegli la versione «Da colorare» e il biglietto diventa a soli contorni neri su fondo bianco, da stampare e far colorare ai bambini prima di regalarlo.",
  },
  {
    domanda: "Che frase scrivo sul biglietto di Natale per la maestra o i nonni?",
    risposta:
      "Una frase breve e personale funziona meglio di una lunga: «Grazie di esserci, buone feste!» per la maestra, «Ti auguro un Natale caldo come una tazza di cioccolata» per i nonni. Nel creatore trovi le frasi pronte e le puoi cambiare.",
  },
  {
    domanda: "Come si fa un biglietto di Natale fai da te con i bambini?",
    risposta:
      "Bastano un cartoncino A4 piegato a metà, tempera o pennarelli, colla e qualcosa da incollare (bottoni, adesivi, carta colorata). Le idee più semplici: l'albero fatto con le impronte delle mani, le palline di bottoni, la renna con l'impronta del piede, la finestrella che si apre e il pop-up con l'alberello. Dentro si scrive una frase breve e il nome di chi lo riceve.",
  },
  {
    domanda: "I biglietti di Natale da stampare sono gratis? Ci sono anche in PDF?",
    risposta:
      "Sì, sono gratis e senza registrazione. Quelli che personalizzi nel creatore si scaricano come immagine (PNG), anche già impaginati in quattro copie su un foglio A4. I quattro biglietti di Natale da colorare già pronti si scaricano invece in PDF A4, da stampare e tagliare.",
  },
  {
    domanda: "Come si scrive un biglietto per ringraziare di un regalo di Natale?",
    risposta:
      "Si nomina il regalo e si dice cosa ci si farà: «Grazie per il puzzle dei dinosauri: lo facciamo domenica con papà». Due righe bastano, poi il nome e un disegno. Meglio scriverlo nei giorni dopo Natale, entro l'Epifania. Nel creatore c'è il biglietto «Grazie del regalo» con lo sfondo di Natale.",
  },
  {
    domanda: "In che formato si stampa?",
    risposta:
      "A6 per il biglietto di carta classico (ne entrano quattro in un foglio A4, con i segni di taglio), A5 se lo vuoi più grande, verticale per WhatsApp e le storie.",
  },
];

/**
 * Come si stampa (9/12/2026, ricerche «biglietti di Natale da stampare» 2.400,
 * «… gratis» 1.600, «… e personalizzare» 480 + 320, «… pdf» 260 al mese).
 */
const PASSI_STAMPA = [
  "Scegli uno dei biglietti qui sopra: si apre il creatore con lo sfondo di Natale.",
  "Scrivi il nome di chi lo riceve e tocca una frase pronta, oppure scrivi la tua.",
  "Nel formato A6 scarica «Foglio A4 (4 copie)»: quattro biglietti su un foglio, con i segni di taglio.",
  "Stampa su carta un po' spessa (almeno 160 grammi), taglia e piega a metà, oppure lascialo come cartolina.",
];

/**
 * Fai da te con i bambini (13/12/2026, ricerche «biglietti di Natale fai da te» 2.400,
 * «fatti a mano» 1.600, «fai da te originali» 590, «fatti a mano semplici» 320 al mese).
 */
const FAI_DA_TE = [
  {
    titolo: "L'albero con le impronte delle mani",
    come: "Su un cartoncino piegato a metà il bambino appoggia la mano sporca di tempera verde tre volte, una sopra l'altra, con le dita verso il basso: diventano i rami. Sotto si disegna il tronco, sopra una stella di carta gialla.",
  },
  {
    titolo: "Le palline di bottoni",
    come: "Si disegna un albero semplice con il pennarello e si incollano bottoni colorati al posto delle palline. Va bene dai 4 anni con la colla vinilica; con i più piccoli si usano gli adesivi rotondi.",
  },
  {
    titolo: "La renna con l'impronta del piede",
    come: "L'impronta del piede in marrone, con il tallone in alto, è la testa della renna; le impronte delle due mani sopra sono le corna. Un pompon rosso per il naso e due occhietti disegnati.",
  },
  {
    titolo: "La finestrella che si apre",
    come: "Sul davanti del biglietto si taglia una finestra a forma di casetta (la tagliano i grandi). Dentro, al centro, il bambino disegna o incolla quello che si vede dalla finestra: la neve, la stella, la famiglia.",
  },
  {
    titolo: "Il pop-up più facile",
    come: "Dentro il biglietto piegato si fanno due tagli paralleli di 2 centimetri sulla piega, si spinge in dentro la linguetta e ci si incolla sopra un alberello di cartoncino: aprendo il biglietto, l'albero si alza.",
  },
];

/**
 * Dopo Natale: il biglietto per dire grazie del regalo (21/12/2026, co-work, giro biglietti).
 * Frasi nostre, senza genere; il nome del regalo lo scrive il bambino.
 */
const GRAZIE_REGALO = [
  {
    chi: "Ai nonni",
    frasi: ["Grazie, nonni: lo uso tutti i giorni!", "Grazie per il regalo, vi aspetto per giocarci insieme.", "Il vostro regalo mi è piaciuto tantissimo. Grazie!"],
  },
  {
    chi: "A zii, padrini e madrine",
    frasi: ["Grazie per il pensiero sotto l'albero!", "Grazie del regalo: avete indovinato!", "Grazie! Quando venite ve lo faccio vedere."],
  },
  {
    chi: "Ad amici e compagni",
    frasi: ["Grazie per il regalo, mi è piaciuto un sacco!", "Grazie! Ci giochiamo insieme dopo le vacanze?"],
  },
];

const COME_GRAZIE = [
  "Si nomina il regalo: «Grazie per il libro dei pirati» vale più di «grazie per il regalo».",
  "Si dice cosa ci si farà: «lo leggo con la mamma la sera», «lo porto al parco».",
  "Chi non scrive ancora disegna il regalo e firma con il suo nome; la frase la scrive un grande sotto dettatura.",
  "Meglio nei giorni dopo Natale, entro l'Epifania, finché il regalo è nuovo.",
];

/** Frasi di auguri di Natale brevi, per chi le riceve (24/11/2026, ricerche «auguri di Natale brevi»). */
const FRASI_BREVI = [
  {
    chi: "Per i nonni",
    frasi: [
      "Buon Natale, nonni: il regalo più bello siete voi.",
      "Tanti auguri e un abbraccio grande come l'albero.",
      "Ti auguro un Natale caldo come una tazza di cioccolata.",
    ],
  },
  {
    chi: "Per la maestra",
    frasi: [
      "Grazie per quest'anno insieme. Buon Natale, maestra!",
      "Buone feste, maestra: ci vediamo a gennaio!",
      "Auguri di buon Natale da tutta la classe.",
    ],
  },
  {
    chi: "Per amici e compagni",
    frasi: [
      "Buon Natale! Ci vediamo dopo le vacanze.",
      "Auguri! Che Babbo Natale ti porti quello che desideri.",
      "Buone feste! Ci vediamo sotto l'albero.",
    ],
  },
  {
    chi: "Per tutta la famiglia",
    frasi: [
      "Auguri di un Natale sereno e di un anno nuovo felice.",
      "Buon Natale da tutti noi, con affetto.",
      "Salute, pace e tanti sorrisi: buone feste!",
    ],
  },
  {
    chi: "Da scrivere con i bambini",
    frasi: ["Ti voglio bene. Buon Natale!", "Buon Natale! L'ho disegnato io per te.", "Auguri! Ho scelto io i colori."],
  },
];

export default function BigliettiNatalePage() {
  const scelte = [
    { titolo: "Auguri di Natale", testo: "Sfondo con albero e renne, frasi di auguri pronte.", href: linkAlTool({ tipo: "auguri", tema: "natale", variante: "colorato", formato: "a6" }) },
    { titolo: "Da colorare", testo: "Solo contorni neri: lo stampi e lo colorano i bambini.", href: linkAlTool({ tipo: "auguri", tema: "natale", variante: "colorare", formato: "a6" }) },
    { titolo: "Per WhatsApp", testo: "Verticale, pronto da mandare dal telefono.", href: linkAlTool({ tipo: "auguri", tema: "natale", variante: "chiaro", formato: "story" }) },
    { titolo: "Invito alla festa di Natale", testo: "Per la merenda o la festa con gli amici.", href: linkAlTool({ tipo: "invito", tema: "natale", variante: "colorato", formato: "a6" }) },
  ];

  return (
    <Contenitore className="py-10">
      <JsonLd
        data={jsonLdBreadcrumb([
          { nome: "Natale", percorso: PERCORSO_NATALE },
          { nome: "Biglietti di Natale", percorso: PERCORSO_BIGLIETTI_NATALE },
        ])}
      />
      <JsonLd data={jsonLdFaq(FAQ)} />

      <nav aria-label="Percorso" className="text-sm font-bold text-notte-tenue">
        <Link href={PERCORSO_NATALE} className="text-viola hover:underline">
          Natale
        </Link>{" "}
        / Biglietti di Natale
      </nav>

      <h1 className="mt-4 text-3xl font-extrabold text-notte sm:text-4xl">Biglietti di auguri di Natale brevi, con frasi pronte</h1>
      <p className="mt-3 max-w-2xl text-lg text-notte-tenue">
        Scegli il biglietto, scrivi il nome di chi lo riceve, stampalo o mandalo su WhatsApp. C&apos;è anche la versione da colorare, e quattro{" "}
        <Link href={PERCORSO_BIGLIETTI_NATALE_COLORARE} className="font-bold text-viola underline" data-link-biglietti-colorare>
          biglietti di Natale da colorare già pronti in PDF
        </Link>
        .
      </p>
      <InBreve className="mt-6">{RISPOSTA_BREVE}</InBreve>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {scelte.map((s) => (
          <Link key={s.titolo} href={s.href} className="flex flex-col gap-2 rounded-[1.4rem] border-2 border-notte/10 bg-white p-5 hover:border-viola">
            <span className="text-lg font-extrabold text-notte">{s.titolo}</span>
            <span className="text-sm text-notte-tenue">{s.testo}</span>
            <span className="mt-auto pt-2 text-sm font-extrabold text-viola">Crea il biglietto →</span>
          </Link>
        ))}
      </div>

      <section className="mt-12" data-da-stampare>
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Biglietti di Natale da stampare e personalizzare, gratis</h2>
        <ol className="mt-4 grid max-w-3xl gap-3">
          {PASSI_STAMPA.map((p, i) => (
            <li key={p} className="flex gap-3 rounded-xl bg-crema px-4 py-3 text-notte">
              <span className="font-extrabold text-viola">{i + 1}.</span>
              <span>{p}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 max-w-2xl text-notte-tenue">
          Preferisci un PDF già pronto? I{" "}
          <Link href={PERCORSO_BIGLIETTI_NATALE_COLORARE} className="font-bold text-viola underline">
            biglietti di Natale da colorare
          </Link>{" "}
          sono quattro, in un PDF A4 da stampare e tagliare.
        </p>
      </section>

      <section className="mt-12" data-fai-da-te>
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Biglietti di Natale fai da te con i bambini: 5 idee semplici</h2>
        <p className="mt-2 max-w-2xl text-notte-tenue">
          Per un biglietto fatto a mano bastano un cartoncino piegato a metà, un po&apos; di colore e una frase breve dentro. Queste
          cinque idee vanno bene dai 3-4 anni, con un grande che aiuta nei tagli.
        </p>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2">
          {FAI_DA_TE.map((idea, i) => (
            <li key={idea.titolo} className="rounded-[1.2rem] border border-notte/10 bg-white p-4">
              <h3 className="font-extrabold text-viola">
                {i + 1}. {idea.titolo}
              </h3>
              <p className="mt-1 text-notte">{idea.come}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12" data-grazie-regalo>
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Dopo Natale: il biglietto per dire grazie del regalo</h2>
        <p className="mt-2 max-w-2xl text-notte-tenue">
          Nei giorni dopo Natale un biglietto di ringraziamento per i nonni o gli zii è un modo semplice per far pensare i bambini a chi ha scelto il regalo per loro. Due righe bastano.
        </p>
        <ul className="mt-4 grid max-w-3xl gap-3">
          {COME_GRAZIE.map((c) => (
            <li key={c} className="rounded-xl bg-crema px-4 py-3 text-notte">
              {c}
            </li>
          ))}
        </ul>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {GRAZIE_REGALO.map((g) => (
            <div key={g.chi} className="rounded-[1.2rem] border border-notte/10 bg-white p-4">
              <h3 className="font-extrabold text-viola">{g.chi}</h3>
              <ul className="mt-2 flex flex-col gap-2">
                {g.frasi.map((f) => (
                  <li key={f} className="text-notte">
                    «{f}»
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link
          href={linkAlTool({ tipo: "ringraziamento", tema: "natale", variante: "colorato", formato: "a6" })}
          className="mt-6 inline-flex items-center justify-center rounded-2xl bg-viola px-6 py-4 text-lg font-extrabold text-white"
          data-crea-grazie-natale
        >
          Crea il biglietto «Grazie del regalo»
        </Link>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Le frasi pronte nel creatore</h2>
        <p className="mt-2 text-notte-tenue">Nel creatore compaiono per prime quando scegli lo sfondo di Natale; le puoi sempre cambiare.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {auguriPerTema.natale.map((f) => (
            <li key={f} className="rounded-xl bg-crema px-4 py-3 text-notte">
              {f.replace(/\{nome\}/g, "…")}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" data-frasi-brevi>
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Frasi di auguri di Natale brevi</h2>
        <p className="mt-2 max-w-2xl text-notte-tenue">
          Su un biglietto piccolo una frase corta funziona meglio. Scegline una per chi lo riceve, copiala nel creatore e
          aggiungi il nome.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FRASI_BREVI.map((g) => (
            <div key={g.chi} className="rounded-[1.2rem] border border-notte/10 bg-white p-4">
              <h3 className="font-extrabold text-viola">{g.chi}</h3>
              <ul className="mt-2 flex flex-col gap-2">
                {g.frasi.map((f) => (
                  <li key={f} className="italic text-notte">
                    «{f}»
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-extrabold text-notte sm:text-3xl">Domande frequenti</h2>
        <FaqVetrina voci={FAQ} />
      </section>

      <p className="mt-10 text-notte">
        Ti serve anche{" "}
        <Link href={PERCORSO_LETTERINA} className="font-bold text-viola underline">
          la letterina a Babbo Natale
        </Link>
        ? E dopo Natale,{" "}
        <Link href={PERCORSO_BUON_ANNO} className="font-bold text-viola underline">
          gli auguri di buon anno
        </Link>
        . Per uscire:{" "}
        <Link href="/natale/eventi" className="font-bold text-viola underline">
          gli eventi di Natale per bambini nella tua città
        </Link>
        .
      </p>
    </Contenitore>
  );
}
