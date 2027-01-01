import { InBreve, TestataPagina } from "@/components/vetrina";
import type { Metadata } from "next";
import Link from "next/link";
import { games } from "@/games/registry";
import { Contenitore, Faq, TitoloSezione } from "@/components/ui";
import { JsonLd, jsonLdBreadcrumb, jsonLdFaq } from "@/components/seo/JsonLd";
import { COMPETENZE, paginaCompetenza } from "@/lib/giochi/competenze";
import { classi, etichettaClasse, titoloPagina } from "@/lib/seo/seo";

export const metadata: Metadata = {
  title: titoloPagina("Giochi per la LIM, gratis: scuola primaria e infanzia"),
  description:
    "Giochi per la LIM e i tablet della classe, dalla scuola dell'infanzia alla primaria: gratis, senza pubblicità, senza registrazione e senza timer.",
  alternates: { canonical: "/per-insegnanti" },
};

const PILLOLA =
  "flex items-center justify-center rounded-bolla border-2 border-crema-scuro bg-white px-6 text-lg font-bold text-notte hover:border-viola hover:text-viola";

export default function PerInsegnantiPage() {
  const vivi = games.filter((g) => g.status === "live");
  // Solo competenze che hanno davvero la pagina; i giochi delle altre si collegano uno per uno.
  const competenze = Object.keys(COMPETENZE);
  const senzaPagina = vivi.filter((g) => !paginaCompetenza(g.skill));

  const faq = [
    {
      domanda: "I giochi di Giocamizi funzionano sulla LIM?",
      risposta:
        "Sì. Si aprono nel browser con un link, senza installare niente: funzionano sulla LIM, sui tablet della classe e sui telefoni. Si gioca toccando, quindi alla lavagna può venire un bambino alla volta.",
    },
    {
      domanda: "Servono registrazioni o account per la classe?",
      risposta:
        "No. Per giocare non servono account, né della maestra né dei bambini: si apre il link e si comincia.",
    },
    {
      domanda: "Per quali classi ci sono giochi?",
      risposta:
        "Dalla scuola dell'infanzia, con giochi dai 3 anni su colori, forme, numeri e lettere, fino alla quinta primaria. Per la primaria gli esercizi sono divisi classe per classe, soprattutto di matematica e italiano.",
    },
    {
      domanda: "C'è pubblicità o un tempo da rispettare?",
      risposta:
        "No. Non c'è pubblicità e non c'è nessun timer: chi sbaglia riprova, e nessun bambino resta indietro davanti a tutti.",
    },
  ];

  return (
    <Contenitore largo className="pb-10 pt-8">
      <JsonLd data={jsonLdBreadcrumb([{ nome: "Per insegnanti", percorso: "/per-insegnanti" }])} />
      <JsonLd data={jsonLdFaq(faq)} />
      <TestataPagina occhiello="Per insegnanti" tono="verde" foto="I-04">
        <h1 className="text-3xl font-extrabold text-notte sm:text-4xl">
          Giochi per la LIM, dall’infanzia alla primaria
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-notte-tenue">
          I giochi si aprono con un link, senza registrazione e senza pubblicità.
          Funzionano sulla LIM, sui tablet della classe e sui telefoni. Nessun
          timer: nessun bambino resta indietro davanti a tutti.
        </p>
      </TestataPagina>

      <div className="mt-8 max-w-3xl">
        <InBreve>
          {`Giocamizi raccoglie ${vivi.length} giochi educativi gratuiti da usare in classe con la LIM o con i tablet, per bambini dai 3 ai 12 anni: matematica, ortografia, lettura, scienze, inglese, logica e coding. Si aprono dal browser, senza account, senza pubblicità e senza timer. Per la primaria ci sono pagine di esercizi dalla prima alla quinta.`}
        </InBreve>
      </div>

      <section className="mt-10">
        <TitoloSezione>Per competenza</TitoloSezione>
        <div className="flex flex-wrap gap-3">
          {competenze.map((slug) => (
            <Link key={slug} href={`/giochi/competenza/${slug}`} data-tap className={PILLOLA}>
              {COMPETENZE[slug].nome}
            </Link>
          ))}
        </div>
      </section>

      {senzaPagina.length > 0 && (
        <section className="mt-10">
          <TitoloSezione>Ortografia, scienze e orologio</TitoloSezione>
          <div className="flex flex-wrap gap-3">
            {senzaPagina.map((g) => (
              <Link key={g.slug} href={`/giochi/${g.slug}`} data-tap className={PILLOLA}>
                {g.title}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-10">
        <TitoloSezione>Esercizi per classe, tutto l’anno</TitoloSezione>
        <div className="flex flex-wrap gap-3">
          {classi.map((c) => (
            <Link key={c} href={`/compiti-vacanze/${c}`} data-tap className={PILLOLA}>
              {etichettaClasse(c)}
            </Link>
          ))}
        </div>
      </section>

      <Faq voci={faq} />

      <section className="mt-10">
        <TitoloSezione>Altri siti utili per la classe</TitoloSezione>
        <p className="max-w-2xl text-lg text-notte-tenue">
          Portali di schede, blog di maestre e progetti di coding e STEM, divisi per tema:{" "}
          <Link
            href="/risorse-educative-bambini/schede-didattiche-per-insegnanti"
            className="font-bold text-notte underline decoration-viola decoration-2 underline-offset-4"
          >
            schede didattiche e materiali per insegnanti
          </Link>
          .
        </p>
      </section>
    </Contenitore>
  );
}
