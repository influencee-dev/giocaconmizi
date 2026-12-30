import { TestataPagina } from "@/components/vetrina";
import type { Metadata } from "next";
import { games } from "@/games/registry";
import { giochiRecenti } from "@/lib/giochi/novita";
import Link from "next/link";
import { Contenitore, Faq, TitoloSezione } from "@/components/ui";
import { InBreve } from "@/components/vetrina";
import { eta } from "@/lib/seo/seo";
import { CatalogoGiochi } from "@/components/giochi/CatalogoGiochi";
import { GiochiSenzaRete } from "@/components/app/GiochiSenzaRete";
import { JsonLd, jsonLdBreadcrumb, jsonLdElenco, jsonLdFaq } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Tutti i giochi educativi",
  description:
    "Tutti i giochi educativi di Gioca con Mizi: colori, forme, numeri, lettere, logica, coding. Gratis, senza pubblicità, dai 3 ai 12 anni.",
  alternates: { canonical: "/giochi" },
};

const vivi = games.filter((g) => g.status === "live");
const competenze = [...new Set(vivi.map((g) => g.skill))];

/** Per ogni età: quanti giochi e che cosa allenano (le tre competenze con più giochi). */
const perEta = eta
  .map((anni) => {
    const adatti = vivi.filter((g) => g.ageMin <= anni && g.ageMax >= anni);
    const conta = new Map<string, number>();
    for (const g of adatti) conta.set(g.skill, (conta.get(g.skill) ?? 0) + 1);
    const cosa = [...conta.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([s]) => s);
    return { anni, quanti: adatti.length, cosa };
  })
  .filter((r) => r.quanti > 0);

// Le stesse domande, parola per parola, in pagina e nel JSON-LD.
const FAQ = [
  {
    domanda: "I giochi di Giocamizi sono gratis?",
    risposta: `Sì. Tutti i ${vivi.length} giochi di Giocamizi sono gratis, senza pubblicità e senza acquisti dentro i giochi. Non ci sono timer, vite né classifiche: si gioca finché si ha voglia.`,
  },
  {
    domanda: "Serve registrarsi per giocare?",
    risposta:
      "No. Ogni gioco si apre con un link e parte subito, senza account e senza chiedere il nome del bambino. Le figurine dell'album di Mizi restano solo sul telefono o sul tablet su cui si gioca.",
  },
  {
    domanda: "Per che età sono i giochi?",
    risposta: `Per bambini dai ${perEta[0].anni} ai ${perEta[perEta.length - 1].anni} anni. Ogni gioco dice la sua età e molti si adattano da soli: lo stesso gioco è più semplice a 6 anni e più difficile a 8. La tabella in questa pagina dice quanti giochi ci sono per ogni età.`,
  },
  {
    domanda: "Si possono usare in classe con la LIM?",
    risposta:
      "Sì. I giochi funzionano nel browser della LIM, sui tablet della classe e sui telefoni, senza installare niente e senza registrazione. La pagina «Per insegnanti» li divide per competenza e per classe della primaria.",
  },
  {
    domanda: "Funzionano anche senza connessione?",
    risposta:
      "Sì, se prima si tocca «Scarica i giochi» in fondo a questa pagina: i giochi restano sul telefono con la voce e i disegni e si aprono anche senza rete. Niente si scarica da solo.",
  },
  {
    domanda: "Chi ha fatto Giocamizi?",
    risposta:
      "Giocamizi (Gioca con Mizi) è un'idea di Giorgia Palazzo, nata per sua figlia; il sito è di Partidea SRL. Mizi è la pinguina che guida ogni gioco e parla con una voce registrata.",
  },
];

export default function GiochiPage() {
  return (
    <Contenitore largo className="pb-10 pt-8">
      <JsonLd data={jsonLdBreadcrumb([{ nome: "Giochi", percorso: "/giochi" }])} />
      <JsonLd
        data={jsonLdElenco(
          "Tutti i giochi educativi — Gioca con Mizi",
          games.map((g) => ({ nome: g.title, percorso: `/giochi/${g.slug}` })),
        )}
      />

      <TestataPagina occhiello="Gratis, senza timer" tono="azzurro" foto="G-01">
        <h1 className="text-3xl font-extrabold text-notte sm:text-4xl">
          Tutti i giochi
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-notte-tenue">
          Un gioco, una competenza. Nessun timer, nessun punteggio da battere:
          si gioca finché si ha voglia.
        </p>
      </TestataPagina>

      <InBreve className="mt-6">
        Giocamizi è un sito italiano di giochi educativi gratis per bambini dai{" "}
        {perEta[0].anni} ai {perEta[perEta.length - 1].anni} anni: {vivi.length} giochi di numeri,
        lettere, logica, coding, inglese e scienze. Non c’è pubblicità, non serve registrarsi e
        non ci sono timer né classifiche. Si gioca dal telefono, dal tablet o sulla LIM, con la
        voce di Mizi, la pinguina che guida ogni gioco.
      </InBreve>

      <CatalogoGiochi
        novita={giochiRecenti(4).map((g) => g.slug)}
        giochi={games.map((g) => ({
          slug: g.slug,
          title: g.title,
          subskill: g.subskill,
          ageMin: g.ageMin,
          ageMax: g.ageMax,
          minutes: g.minutes,
          skill: g.skill,
        }))}
      />

      <div className="mt-10">
        <GiochiSenzaRete />
      </div>

      <section className="mt-10" data-giochi-per-eta>
        <TitoloSezione>Quanti giochi ci sono per ogni età</TitoloSezione>
        <p className="max-w-2xl text-lg text-notte-tenue">
          I {vivi.length} giochi di Giocamizi allenano {competenze.length} competenze diverse.
          Scegli l’età: si apre l’elenco dei giochi adatti.
        </p>
        <div className="mt-4 overflow-hidden rounded-[1.2rem] border border-notte/10 bg-white">
          <table className="w-full table-fixed text-left text-base text-notte">
            <thead>
              <tr className="bg-crema text-sm font-extrabold">
                <th className="w-[28%] px-3 py-3 sm:px-5">Età</th>
                <th className="w-[22%] px-3 py-3 sm:px-5">Giochi</th>
                <th className="px-3 py-3 sm:px-5">Cosa si allena di più</th>
              </tr>
            </thead>
            <tbody>
              {perEta.map((r) => (
                <tr key={r.anni} className="border-t border-notte/10">
                  <td className="px-3 py-3 sm:px-5">
                    <Link
                      href={`/giochi/eta/${r.anni}-anni`}
                      className="font-bold underline decoration-viola decoration-2 underline-offset-4"
                    >
                      {r.anni} anni
                    </Link>
                  </td>
                  <td className="px-3 py-3 sm:px-5">{r.quanti}</td>
                  <td className="break-words px-3 py-3 text-notte-tenue sm:px-5">{r.cosa.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-2xl text-lg text-notte-tenue">
          Per la scuola:{" "}
          <Link href="/per-insegnanti" className="font-bold text-notte underline decoration-viola decoration-2 underline-offset-4">
            giochi per la classe e la LIM
          </Link>
          ,{" "}
          <Link href="/giochi/tabelline" className="font-bold text-notte underline decoration-viola decoration-2 underline-offset-4">
            gioco delle tabelline
          </Link>
          ,{" "}
          <Link href="/coding" className="font-bold text-notte underline decoration-viola decoration-2 underline-offset-4">
            giochi di coding
          </Link>{" "}
          e{" "}
          <Link href="/compiti-vacanze/seconda-elementare" className="font-bold text-notte underline decoration-viola decoration-2 underline-offset-4">
            esercizi di seconda elementare
          </Link>
          . Chi siamo e come trattiamo i dati dei bambini:{" "}
          <Link href="/chi-siamo" className="font-bold text-notte underline decoration-viola decoration-2 underline-offset-4">
            chi c’è dietro Giocamizi
          </Link>
          .
        </p>
      </section>

      <JsonLd data={jsonLdFaq(FAQ)} />
      <Faq voci={FAQ} />
    </Contenitore>
  );
}
