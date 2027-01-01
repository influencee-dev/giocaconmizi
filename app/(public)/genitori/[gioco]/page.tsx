import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd, jsonLdFaq } from "@/components/seo/JsonLd";
import { Contenitore, Faq } from "@/components/ui";
import { Condividi } from "@/components/ui/Condividi";
import {
  CARTE_GIOCHI_MAMME,
  GIOCHI_MAMME,
  anteprimaGiocoMamme,
  percorsoGiocoMamme,
  schermoGiocoMamme,
} from "@/lib/famiglia/giochi-mamme";

type Props = { params: Promise<{ gioco: string }> };

// Solo i giochi dell'elenco: ogni altro indirizzo in /genitori risponde 404.
export const dynamicParams = false;
export const generateStaticParams = () => GIOCHI_MAMME.map((g) => ({ gioco: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { gioco } = await params;
  const g = GIOCHI_MAMME.find((x) => x.slug === gioco);
  if (!g) return {};
  const url = percorsoGiocoMamme(g);
  return {
    title: g.titoloSeo,
    description: g.descrizione,
    alternates: { canonical: url },
    openGraph: { title: g.titoloSeo, description: g.descrizione, url, type: "website" },
  };
}

/** La pagina di un gioco per le mamme: presentazione, tasto Gioca, comandi, domande. */
export default async function GiocoMammePage({ params }: Props) {
  const { gioco } = await params;
  const g = GIOCHI_MAMME.find((x) => x.slug === gioco);
  if (!g) notFound();
  const altri = CARTE_GIOCHI_MAMME.filter((c) => c.percorso !== percorsoGiocoMamme(g));
  return (
    <Contenitore className="pb-12 pt-8">
      <JsonLd data={jsonLdFaq(g.domande)} />
      <header className="mb-8 flex flex-col gap-4">
        <Link
          href="/per-le-mamme#giochi"
          className="w-fit rounded-full bg-crema-scuro px-3.5 py-1 text-xs font-extrabold uppercase tracking-wide text-notte"
        >
          Giochi per le mamme · gratis
        </Link>
        <h1 className="text-3xl font-extrabold text-notte sm:text-4xl">{g.titoloSeo}</h1>
        <p className="max-w-2xl text-lg text-notte-tenue">{g.introduzione}</p>
      </header>

      <a
        href={schermoGiocoMamme(g)}
        data-gioca-mamme
        className="group flex flex-col overflow-hidden rounded-[1.4rem] border border-notte/10 bg-white"
      >
        <Image src={anteprimaGiocoMamme(g)} alt={g.alt} width={1200} height={750} className="h-auto w-full" priority />
        <span className="m-5 inline-flex min-h-16 items-center justify-center rounded-2xl bg-viola-forte px-8 py-3 text-xl font-extrabold text-white">
          Gioca
        </span>
      </a>

      <div className="mt-5">
        <Condividi
          percorso={percorsoGiocoMamme(g)}
          titolo={g.titolo}
          testo={g.condividi}
          campagna="gioco-mamme"
          etichetta="Condividi con le amiche"
          piccolo
        />
      </div>

      <section className="mt-12 flex flex-col gap-4">
        <h2 className="text-2xl font-extrabold text-notte">Come si gioca</h2>
        <p className="text-lg text-notte-tenue">{g.comandi}</p>
        {g.nota && <p className="text-lg text-notte-tenue">{g.nota}</p>}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-notte">Gli altri giochi per le mamme</h2>
        <ul className="mt-4 flex flex-col gap-3 text-lg text-notte-tenue">
          {altri.map((c) => (
            <li key={c.percorso}>
              <Link
                href={c.percorso}
                className="font-bold text-notte underline decoration-viola decoration-2 underline-offset-4"
              >
                {c.titolo}
              </Link>
              : {c.testo}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-lg text-notte-tenue">
          Per i piccoli ci sono i{" "}
          <Link href="/giochi" className="font-bold text-notte underline decoration-viola decoration-2 underline-offset-4">
            giochi educativi per bambini
          </Link>
          .
        </p>
      </section>

      <Faq voci={g.domande} />
    </Contenitore>
  );
}
