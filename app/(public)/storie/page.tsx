import { InBreve, TestataPagina } from "@/components/vetrina";
import { ScenaStorie } from "@/components/illustrazioni";
import type { Metadata } from "next";
import { titoloPagina } from "@/lib/seo/seo";
import Link from "next/link";
import { tutteLeStorie } from "@/lib/contenuti/content";
import { Contenitore, Faq, Griglia, TitoloSezione } from "@/components/ui";
import { JsonLd, jsonLdBreadcrumb, jsonLdElenco, jsonLdFaq } from "@/components/seo/JsonLd";
import { CardStoria } from "@/components/storie/CardStoria";

export const metadata: Metadata = {
  title: titoloPagina("Favole della buonanotte brevi: storie per bambini da leggere"),
  description:
    "Favole della buonanotte e storie brevi per bambini, da 2 a 7 minuti, in stampatello, minuscolo o corsivo. Gratis, con il pulsante Ascolta.",
  alternates: { canonical: "/storie" },
};

const caratteri = [
  { slug: "stampatello", nome: "In stampatello" },
  { slug: "minuscolo", nome: "In minuscolo" },
  { slug: "corsivo", nome: "In corsivo" },
];

export default function StoriePage() {
  const storie = tutteLeStorie();
  const minimo = Math.min(...storie.map((s) => s.minutes));
  const massimo = Math.max(...storie.map((s) => s.minutes));

  const faq = [
    {
      domanda: "Quanto durano le favole della buonanotte di Giocamizi?",
      risposta: `Da ${minimo} a ${massimo} minuti di lettura ad alta voce: la durata è scritta su ogni storia, così si sceglie quella giusta per la sera.`,
    },
    {
      domanda: "Le storie si possono ascoltare?",
      risposta: "Sì. Ogni storia ha il pulsante Ascolta, che la legge ad alta voce.",
    },
    {
      domanda: "Un bambino che sta imparando a leggere può leggerle da solo?",
      risposta:
        "Sì: lo stesso testo si vede in stampatello maiuscolo, per chi comincia, in minuscolo e in corsivo. Si parte dallo stampatello e si cambia carattere quando il bambino è pronto.",
    },
    {
      domanda: "Sono gratis?",
      risposta: "Sì, tutte. Si leggono dal browser, senza registrazione e senza pubblicità.",
    },
  ];

  return (
    <Contenitore largo className="pb-10 pt-8">
      <JsonLd data={jsonLdFaq(faq)} />
      <JsonLd data={jsonLdBreadcrumb([{ nome: "Storie", percorso: "/storie" }])} />
      <JsonLd
        data={jsonLdElenco(
          "Favole della buonanotte e storie per bambini da leggere — Giocamizi",
          storie.map((s) => ({ nome: s.title, percorso: `/storie/${s.slug}` })),
        )}
      />
      <TestataPagina occhiello="Da leggere insieme" tono="viola" foto="S-01" ripiego={<ScenaStorie />}>
        <h1 className="text-3xl font-extrabold text-notte sm:text-4xl">
          Favole della buonanotte e storie da leggere
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-notte-tenue">
          {storie.length} storie brevi per bambini, da {minimo} a {massimo} minuti di lettura, da
          leggere anche prima di dormire. Un testo, tre caratteri: stampatello maiuscolo per chi
          inizia, minuscolo per la prima elementare, corsivo per la seconda. Con il pulsante Ascolta.
        </p>
      </TestataPagina>

      <div className="mt-8 max-w-3xl">
        <InBreve>
          {`Su Giocamizi ci sono ${storie.length} favole della buonanotte e storie brevi per bambini, gratis, da leggere in ${minimo}-${massimo} minuti. Ogni storia si legge in stampatello maiuscolo, in minuscolo o in corsivo e si può ascoltare ad alta voce. Non servono app né registrazione e non c'è pubblicità.`}
        </InBreve>
      </div>

      <section className="mt-8">
        <TitoloSezione>Per età</TitoloSezione>
        <div className="flex flex-wrap gap-3">
          {[5, 6, 7].map((anni) => (
            <Link
              key={anni}
              href={`/storie/eta/${anni}-anni`}
              data-tap
              className="flex items-center justify-center rounded-bolla border-2 border-crema-scuro bg-white px-6 text-xl font-extrabold text-notte hover:border-viola hover:text-viola"
            >
              {anni} anni
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <TitoloSezione>Per carattere</TitoloSezione>
        <div className="flex flex-wrap gap-3">
          {caratteri.map((c) => (
            <Link
              key={c.slug}
              href={`/storie/${c.slug}`}
              data-tap
              className="flex items-center justify-center rounded-bolla border-2 border-crema-scuro bg-white px-6 text-lg font-bold text-notte hover:border-viola hover:text-viola"
            >
              {c.nome}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <TitoloSezione>Tutte le storie</TitoloSezione>
        {storie.length === 0 ? (
          <p className="rounded-[1.4rem] border border-notte/10 bg-white p-5 text-notte-tenue">
            Le prime 12 storie sono in scrittura. Il piano è in
            content/stories/_index.md.
          </p>
        ) : (
          <Griglia>
            {storie.map((s, i) => (
              <CardStoria
                key={s.slug}
                slug={s.slug}
                titolo={s.title}
                sommario={s.summary}
                eta={`${s.age} anni`}
                minuti={s.minutes}
                indice={i}
              />
            ))}
          </Griglia>
        )}
      </section>

      <Faq voci={faq} />
    </Contenitore>
  );
}
