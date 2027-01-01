import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd, jsonLdFaq } from "@/components/seo/JsonLd";
import { Contenitore, Faq } from "@/components/ui";
import { Condividi } from "@/components/ui/Condividi";
import { DOMANDE_GIORNATA, GIORNATA, LIVELLI_GIORNATA } from "@/lib/famiglia/giornata-mamma";

export const metadata: Metadata = {
  title: GIORNATA.titoloSeo,
  description: GIORNATA.descrizione,
  alternates: { canonical: GIORNATA.percorso },
  openGraph: { title: GIORNATA.titoloSeo, description: GIORNATA.descrizione, url: GIORNATA.percorso, type: "website" },
};

export default function GiornataDaMammaPage() {
  const domande = DOMANDE_GIORNATA.map((d) => ({ ...d }));
  return (
    <Contenitore className="pb-12 pt-8">
      <JsonLd data={jsonLdFaq(domande)} />
      <header className="mb-8 flex flex-col gap-4">
        <Link
          href="/per-le-mamme#giochi"
          className="w-fit rounded-full bg-crema-scuro px-3.5 py-1 text-xs font-extrabold uppercase tracking-wide text-notte"
        >
          Giochi per le mamme · gratis
        </Link>
        <h1 className="text-3xl font-extrabold text-notte sm:text-4xl">{GIORNATA.titolo}: il gioco per mamme</h1>
        <p className="max-w-2xl text-lg text-notte-tenue">
          Un gioco gratuito a livelli, in stile sala giochi anni Novanta, dalla colazione alla nanna. Si corre, si salta,
          si evitano i mattoncini per terra e si raccolgono minuti tutti per sé.
        </p>
      </header>

      <a
        href={GIORNATA.gioca}
        data-gioca-giornata
        className="group flex flex-col overflow-hidden rounded-[1.4rem] border border-notte/10 bg-white"
      >
        <Image
          src={GIORNATA.anteprima}
          alt="Il livello del gioco ambientato al supermercato, con la mamma che salta e la sua piccola assistente"
          width={1200}
          height={750}
          className="h-auto w-full"
          priority
        />
        <span className="m-5 inline-flex min-h-16 items-center justify-center rounded-2xl bg-viola-forte px-8 py-3 text-xl font-extrabold text-white">
          Gioca
        </span>
      </a>

      <div className="mt-5">
        <Condividi
          percorso={GIORNATA.percorso}
          titolo={GIORNATA.titolo}
          testo="Ho trovato un gioco che racconta le nostre giornate. Alla chat di classe si salta in testa."
          campagna="gioco-mamme"
          etichetta="Condividi con le amiche"
          piccolo
        />
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-notte">I dieci livelli</h2>
        <p className="mt-2 text-lg text-notte-tenue">Sono tutti aperti da subito: si giocano nell&apos;ordine che vuoi.</p>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          {LIVELLI_GIORNATA.map((l) => (
            <li key={l.ora} className="flex items-baseline gap-4 rounded-[1.2rem] border border-notte/10 bg-white px-5 py-4">
              <span className="w-14 shrink-0 font-extrabold text-viola">{l.ora}</span>
              <span className="text-lg font-bold text-notte">{l.nome}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12 flex flex-col gap-4">
        <h2 className="text-2xl font-extrabold text-notte">Come si gioca</h2>
        <p className="text-lg text-notte-tenue">
          Sul telefono si usano le frecce e i due tasti: Salta e Pupazzo, che l&apos;assistente lancia per aiutarti. Dal
          computer bastano le frecce, la barra spaziatrice e il tasto A. Con i minuti raccolti si comprano aiuti che
          restano, come le scarpe comode; in ogni livello c&apos;è anche un disegno nascosto.
        </p>
        <p className="text-lg text-notte-tenue">È una parodia: storie, dialoghi e personaggi sono inventati.</p>
        <p className="text-lg text-notte-tenue">
          Dopo tocca a loro: ci sono i{" "}
          <Link href="/giochi" className="font-bold text-notte underline decoration-viola decoration-2 underline-offset-4">
            giochi educativi per bambini
          </Link>{" "}
          e il{" "}
          <Link
            href="/giochi/tabelline"
            className="font-bold text-notte underline decoration-viola decoration-2 underline-offset-4"
          >
            gioco delle tabelline
          </Link>
          , che nel livello dei compiti torna utile.
        </p>
      </section>

      <Faq voci={domande} />
    </Contenitore>
  );
}
