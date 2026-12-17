import type { Metadata } from "next";
import Link from "next/link";
import { Contenitore } from "@/components/ui";
import { FaqVetrina, InBreve } from "@/components/vetrina";
import { JsonLd, jsonLdBreadcrumb, jsonLdFaq } from "@/components/seo/JsonLd";
import { auguriPerTema } from "@/cards/registry";
import { linkAlTool } from "@/lib/biglietti/biglietti";
import { PERCORSO_BIGLIETTI_NATALE, PERCORSO_BUON_ANNO, PERCORSO_NATALE } from "@/lib/natale/natale";

/**
 * Auguri di buon anno (1/12/2026, co-work, rotazione «biglietti»): «auguri di buon anno»
 * 18.100 ricerche al mese, 165.000 a dicembre (Ubersuggest, Italia, misurata l'1/12/2026).
 * È la gemella di /natale/biglietti-di-natale: lo sfondo «Capodanno» del creatore
 * (cards/registry.ts) e frasi brevi nostre, divise per chi le riceve.
 */

export const metadata: Metadata = {
  title: "Auguri di buon anno: frasi brevi e biglietti da stampare, gratis",
  description:
    "Auguri di buon anno brevi per nonni, maestre, amici e famiglia, anche da scrivere con i bambini. Biglietti di buon anno da personalizzare con il nome, stampare, mandare su WhatsApp o colorare. Gratis, senza registrazione.",
  alternates: { canonical: PERCORSO_BUON_ANNO },
};

const RISPOSTA_BREVE =
  "Per gli auguri di buon anno basta una frase breve con il nome di chi li riceve: «Buon anno, nonni: che sia pieno di abbracci». Su Giocamizi trovi le frasi divise per nonni, maestre, amici e famiglia e un biglietto di buon anno da personalizzare, da stampare, da mandare su WhatsApp o da far colorare ai bambini. È gratis e senza registrazione.";

const FAQ = [
  {
    domanda: "Quali auguri di buon anno brevi si possono scrivere?",
    risposta:
      "Una riga e il nome bastano: «Buon anno, nonni: che sia pieno di abbracci», «Grazie per i primi mesi insieme. Buon anno, maestra!», «Felice anno nuovo a tutti voi». In questa pagina trovi le frasi divise per chi le riceve, da copiare sul biglietto o in un messaggio.",
  },
  {
    domanda: "Come faccio un biglietto di buon anno personalizzato gratis?",
    risposta:
      "Apri il creatore con lo sfondo di Capodanno già scelto: fuochi d'artificio, orologio alla mezzanotte e coriandoli. Scrivi il nome di chi lo riceve e tocca una frase pronta, oppure scrivila tu. Poi scarichi il PNG, lo stampi o lo mandi su WhatsApp.",
  },
  {
    domanda: "Come si fanno gli auguri di buon anno con i bambini?",
    risposta:
      "Fatelo diventare un lavoretto: stampate il biglietto nella versione «Da colorare», lasciate che lo colorino e scrivano il nome di chi lo riceve. I più piccoli possono firmare con un disegno; i più grandi possono scegliere la frase da soli.",
  },
  {
    domanda: "Come si stampano i biglietti di buon anno?",
    risposta:
      "Scegli il biglietto di buon anno nel formato A6, scrivi il nome e la frase, poi scarica «Foglio A4 (4 copie)»: escono quattro biglietti su un foglio, con i segni di taglio. Stampa su carta un po' spessa, taglia e piega a metà.",
  },
  {
    domanda: "Come si fa un biglietto dei buoni propositi con i bambini?",
    risposta:
      "Su un cartoncino piegato a metà, fuori si scrive «Buon anno» con un disegno; dentro il bambino scrive o disegna tre buoni propositi piccoli e concreti, come «leggo una storia ogni sera» o «aiuto a preparare la tavola». Si regala a qualcuno di casa, che a fine anno può controllare insieme a lui com'è andata.",
  },
  {
    domanda: "Quando si mandano gli auguri di buon anno?",
    risposta:
      "Di solito tra il 31 dicembre e i primi giorni di gennaio. Per i nonni lontani o la maestra conviene prepararli prima delle vacanze e mandarli su WhatsApp la mattina del primo gennaio.",
  },
];

/** Stampare i biglietti di buon anno (17/12/2026, co-work, giro biglietti): come per Natale. */
const PASSI_STAMPA = [
  "Scegli «Biglietto di buon anno» o «Da colorare» qui sopra: si apre il creatore con lo sfondo di Capodanno.",
  "Scrivi il nome di chi lo riceve e tocca una frase pronta, oppure scrivi la tua.",
  "Nel formato A6 scarica «Foglio A4 (4 copie)»: quattro biglietti su un foglio, con i segni di taglio.",
  "Stampa su carta un po' spessa (almeno 160 grammi), taglia e piega a metà, oppure lascialo come cartolina.",
];

/**
 * Il biglietto dei buoni propositi (17/12/2026): un lavoretto di Capodanno da fare con i
 * bambini. Propositi piccoli e concreti, che si possono controllare: niente «essere più
 * buono», che un bambino non sa come fare.
 */
const PROPOSITI = [
  { eta: "3-5 anni (si disegnano)", esempi: ["Mi lavo i denti da solo, mattina e sera.", "Metto a posto i giochi prima di cena.", "Do da mangiare al pesce, al gatto o alle piante."] },
  { eta: "6-8 anni", esempi: ["Leggo una storia con mamma o papà ogni sera.", "Aiuto a preparare la tavola.", "Imparo ad andare in bicicletta senza rotelle."] },
  { eta: "9-12 anni", esempi: ["Preparo da solo lo zaino la sera prima.", "Imparo una ricetta e la cucino per tutti.", "Scrivo una lettera ai nonni ogni mese."] },
];

/** Frasi di buon anno brevi, nostre, per chi le riceve. */
const FRASI_BREVI = [
  { chi: "Per i nonni", frasi: ["Buon anno, nonni: che sia pieno di abbracci.", "Auguri! Quest'anno vi vengo a trovare ancora più spesso.", "Felice anno nuovo ai nonni più belli."] },
  { chi: "Per la maestra", frasi: ["Grazie per i primi mesi insieme. Buon anno, maestra!", "Buon anno, maestra: ci vediamo a gennaio!", "Auguri di buon anno da tutta la classe."] },
  { chi: "Per amici e compagni", frasi: ["Buon anno! Ci vediamo dopo le vacanze.", "Auguri! Quest'anno giochiamo ancora di più insieme.", "Felice anno nuovo, amico mio!"] },
  { chi: "Per tutta la famiglia", frasi: ["Felice anno nuovo a tutti voi.", "Che l'anno nuovo vi porti salute e serenità.", "Auguri di buon anno da tutti noi, con affetto."] },
  { chi: "Da scrivere con i bambini", frasi: ["Buon anno! L'ho colorato io per te.", "Ti voglio bene. Buon anno!", "Auguri! Quest'anno imparo a scrivere da solo."] },
];

export default function AuguriBuonAnnoPage() {
  const scelte = [
    { titolo: "Biglietto di buon anno", testo: "Fuochi d'artificio e orologio alla mezzanotte, frasi pronte.", href: linkAlTool({ tipo: "auguri", tema: "capodanno", variante: "colorato", formato: "a6" }) },
    { titolo: "Da colorare", testo: "Solo contorni neri: lo stampi e lo colorano i bambini.", href: linkAlTool({ tipo: "auguri", tema: "capodanno", variante: "colorare", formato: "a6" }) },
    { titolo: "Per WhatsApp", testo: "Verticale, pronto da mandare la mattina del primo gennaio.", href: linkAlTool({ tipo: "auguri", tema: "capodanno", variante: "chiaro", formato: "story" }) },
    { titolo: "Invito alla festa di Capodanno", testo: "Per salutare l'anno nuovo con gli amici.", href: linkAlTool({ tipo: "invito", tema: "capodanno", variante: "colorato", formato: "a6" }) },
  ];

  return (
    <Contenitore className="py-10">
      <JsonLd
        data={jsonLdBreadcrumb([
          { nome: "Natale", percorso: PERCORSO_NATALE },
          { nome: "Auguri di buon anno", percorso: PERCORSO_BUON_ANNO },
        ])}
      />
      <JsonLd data={jsonLdFaq(FAQ)} />

      <nav aria-label="Percorso" className="text-sm font-bold text-notte-tenue">
        <Link href={PERCORSO_NATALE} className="text-viola hover:underline">
          Natale
        </Link>{" "}
        / Auguri di buon anno
      </nav>

      <h1 className="mt-4 text-3xl font-extrabold text-notte sm:text-4xl" data-buon-anno>
        Auguri di buon anno brevi, con biglietti da stampare
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-notte-tenue">
        Scegli una frase per chi riceve gli auguri, mettila sul biglietto di buon anno, poi stampalo o mandalo su WhatsApp. C&apos;è anche la versione da colorare.
      </p>
      <InBreve className="mt-6">{RISPOSTA_BREVE}</InBreve>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {scelte.map((s) => (
          <Link key={s.titolo} href={s.href} className="flex flex-col gap-2 rounded-[1.4rem] border-2 border-notte/10 bg-white p-5 hover:border-viola" data-scelta-buon-anno>
            <span className="text-lg font-extrabold text-notte">{s.titolo}</span>
            <span className="text-sm text-notte-tenue">{s.testo}</span>
            <span className="mt-auto pt-2 text-sm font-extrabold text-viola">Crea il biglietto →</span>
          </Link>
        ))}
      </div>

      <section className="mt-12" data-frasi-brevi>
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Frasi di auguri di buon anno brevi</h2>
        <p className="mt-2 max-w-2xl text-notte-tenue">
          Su un biglietto piccolo, o in un messaggio, una frase corta funziona meglio. Scegline una per chi la riceve e aggiungi il nome.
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

      <section className="mt-12" data-da-stampare>
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Biglietti di buon anno da stampare, gratis</h2>
        <ol className="mt-4 grid max-w-3xl gap-3">
          {PASSI_STAMPA.map((p, i) => (
            <li key={p} className="flex gap-3 rounded-xl bg-crema px-4 py-3 text-notte">
              <span className="font-extrabold text-viola">{i + 1}.</span>
              <span>{p}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12" data-buoni-propositi>
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Il biglietto dei buoni propositi, da fare con i bambini</h2>
        <p className="mt-2 max-w-2xl text-notte-tenue">
          Un lavoretto per il primo gennaio: su un cartoncino piegato a metà, fuori «Buon anno» e un disegno; dentro tre buoni propositi del bambino, scritti o disegnati. Lo regala a qualcuno di casa, che lo tiene fino al Capodanno dopo per vedere insieme com&apos;è andata. Funziona se i propositi sono piccoli e si vede quando sono fatti: «mi lavo i denti da solo» sì, «sono più buono» no.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {PROPOSITI.map((g) => (
            <div key={g.eta} className="rounded-[1.2rem] border border-notte/10 bg-white p-4">
              <h3 className="font-extrabold text-viola">{g.eta}</h3>
              <ul className="mt-2 flex flex-col gap-2">
                {g.esempi.map((e) => (
                  <li key={e} className="text-notte">
                    «{e}»
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-2xl text-notte-tenue">
          Per la copertina va bene anche il biglietto di buon anno{" "}
          <Link href={linkAlTool({ tipo: "auguri", tema: "capodanno", variante: "colorare", formato: "a6" })} className="font-bold text-viola underline">
            da colorare
          </Link>
          : si stampa, lo colorano e dentro scrivono i propositi.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-notte sm:text-3xl">Le frasi pronte nel creatore</h2>
        <p className="mt-2 text-notte-tenue">Compaiono per prime quando scegli lo sfondo di Capodanno; le puoi sempre cambiare.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {auguriPerTema.capodanno
            .map((f) => f.replace(/\{nome\}/g, "…"))
            .map((f) => (
              <li key={f} className="rounded-xl bg-crema px-4 py-3 text-notte">
                {f}
              </li>
            ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-extrabold text-notte sm:text-3xl">Domande frequenti</h2>
        <FaqVetrina voci={FAQ} />
      </section>

      <p className="mt-10 text-notte">
        Prima di Capodanno c&apos;è Natale: qui trovi{" "}
        <Link href={PERCORSO_BIGLIETTI_NATALE} className="font-bold text-viola underline">
          i biglietti di auguri di Natale
        </Link>
        .
      </p>
    </Contenitore>
  );
}
