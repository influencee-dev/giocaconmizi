import type { Metadata } from "next";
import { Condividi } from "@/components/ui/Condividi";
import { titoloPagina } from "@/lib/seo/seo";
import Image from "next/image";
import Link from "@/components/ui/Collegamento";
import { fotoGuida } from "@/lib/foto/foto";
import { SegnoAI } from "@/components/vetrina";
import { notFound } from "next/navigation";
import { GUIDE, guida, guideCorrelate } from "@/lib/contenuti/guide";
import { games } from "@/games/registry";
import { CardGioco, Contenitore, Faq, TitoloSezione } from "@/components/ui";
import { IllustrazioneSkill } from "@/components/illustrazioni";
import { IconaGioco } from "@/components/icone";
import {
  CorpoArticolo,
  FontiArticolo,
  IndiceArticolo,
  SchedaRapida,
} from "@/components/guide/Approfondimento";
import {
  JsonLd,
  jsonLdArticolo,
  jsonLdBreadcrumb,
  jsonLdFaq,
} from "@/components/seo/JsonLd";

/**
 * La pagina di una guida (piano AEO): la risposta breve in testa è il
 * paragrafo pensato per essere citato da motori e assistenti AI; le sezioni
 * sono la risposta completa; in fondo i giochi per passare dalla teoria
 * alla pratica. Tutto statico, generato da lib/contenuti/guide.ts.
 */

export function generateStaticParams() {
  return GUIDE.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const voce = guida(slug);
  if (!voce) return {};
  return {
    title: titoloPagina(voce.approfondimento?.titoloSeo ?? voce.titolo),
    description: voce.descrizione,
    alternates: { canonical: `/guide/${voce.slug}` },
  };
}

export default async function GuidaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const voce = guida(slug);
  if (!voce) notFound();

  const foto = fotoGuida(voce.slug, voce.foto.alt);
  const correlati = voce.giochi
    .map((s) => games.find((g) => g.slug === s && g.status === "live"))
    .filter((g) => g !== undefined);

  return (
    <Contenitore className="py-10">
      <JsonLd data={jsonLdArticolo({ ...voce, pubblicata: voce.approfondimento?.pubblicata }, foto)} />
      <JsonLd data={jsonLdFaq(voce.faq)} />
      <JsonLd
        data={jsonLdBreadcrumb([
          { nome: "Guide", percorso: "/guide" },
          { nome: voce.titoloBreve, percorso: `/guide/${voce.slug}` },
        ])}
      />

      <nav aria-label="Percorso" className="text-sm font-bold text-notte-tenue">
        <Link href="/guide" className="text-viola hover:underline">
          Guide
        </Link>{" "}
        / {voce.titoloBreve}
      </nav>

      <div className="mt-4 flex items-start gap-4">
        <span
          aria-hidden
          className="hidden h-24 min-w-24 shrink-0 items-center justify-center overflow-hidden rounded-morbido bg-crema px-3 py-2 sm:flex"
        >
          <IllustrazioneSkill skill={voce.skill} />
        </span>
        <h1 className="min-w-0 text-3xl font-extrabold text-notte sm:text-4xl">
          {voce.titolo}
        </h1>
      </div>
      <p className="mt-2 text-sm font-bold text-notte-tenue">
        {voce.etaMin}–{voce.etaMax} anni · {voce.minutiLettura} minuti di lettura ·
        di Giorgia Palazzo, mamma e creatrice del sito
        {voce.approfondimento && (
          <>
            {" "}· aggiornato il{" "}
            <time dateTime={voce.aggiornata}>
              {new Date(`${voce.aggiornata}T12:00:00Z`).toLocaleDateString("it-IT", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          </>
        )}
      </p>

      <div className="mt-4">
        <Condividi
          percorso={`/guide/${voce.slug}`}
          titolo={voce.titolo}
          testo={`Ho trovato questa guida su Giocamizi, scritta da una mamma: «${voce.titolo}». Ti può servire 👇`}
          campagna="guida"
          piccolo
        />
      </div>

      {foto && (
        <figure className="relative mt-6 aspect-video overflow-hidden rounded-morbido bg-crema-scuro" data-foto-guida>
          <Image
            src={foto.src}
            alt={`${foto.alt} (immagine generata con l'intelligenza artificiale)`}
            fill
            priority
            sizes="(min-width: 1024px) 896px, 100vw"
            className="object-cover"
          />
          <SegnoAI />
        </figure>
      )}

      {/* La risposta in breve: il blocco pensato per essere citato dalle AI. */}
      <div className="mt-6 rounded-morbido border-2 border-viola/40 bg-viola/10 p-5">
        <p className="font-extrabold text-viola">In breve</p>
        <p className="mt-1 text-lg leading-relaxed text-notte">{voce.rispostaBreve}</p>
      </div>

      {voce.approfondimento ? (
        <>
          <SchedaRapida voci={voce.approfondimento.schedaRapida} />
          <IndiceArticolo voci={voce.approfondimento.indice} />
          <CorpoArticolo html={voce.approfondimento.html} />
        </>
      ) : (
        voce.sezioni.map((sezione) => (
          <section key={sezione.titolo} className="mt-10">
            <h2 className="text-2xl font-extrabold text-notte">{sezione.titolo}</h2>
            {sezione.paragrafi.map((p, i) => (
              <p key={i} className="mt-4 text-lg leading-relaxed text-notte">
                {p}
              </p>
            ))}
          </section>
        ))
      )}

      {!voce.approfondimento && voce.strumenti && voce.strumenti.length > 0 && (
        <section className="mt-12" data-strumenti-guida>
          <TitoloSezione>Gli strumenti gratis per farlo</TitoloSezione>
          <div className="grid gap-3 sm:grid-cols-2">
            {voce.strumenti.map((s) => (
              <Link key={s.href} href={s.href} className="flex flex-col gap-1 rounded-[1.2rem] border-2 border-notte/10 bg-white p-4 hover:border-viola">
                <span className="font-extrabold text-viola">{s.testo} →</span>
                <span className="text-sm text-notte-tenue">{s.nota}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {correlati.length > 0 && (
        <section className="mt-12">
          <TitoloSezione>Per esercitarsi giocando, gratis</TitoloSezione>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {correlati.map((g) => (
              <CardGioco
                key={g.slug}
                slug={g.slug}
                titolo={g.title}
                descrizione={g.subskill}
                eta={`${g.ageMin}–${g.ageMax}`}
                minuti={g.minutes}
                illustrazione={<IconaGioco slug={g.slug} skill={g.skill} />}
              />
            ))}
          </div>
        </section>
      )}

      <Faq voci={voce.faq} />

      {voce.approfondimento && <FontiArticolo dati={voce.approfondimento} />}

      <section className="mt-12">
        <TitoloSezione>Leggi anche</TitoloSezione>
        <div className="grid gap-4 sm:grid-cols-3">
          {guideCorrelate(voce.slug).map((g) => (
            <Link
              key={g.slug}
              href={`/guide/${g.slug}`}
              data-tap
              className="flex flex-col gap-1 rounded-[1.4rem] border border-notte/10 bg-white p-4 transition-colors hover:border-viola"
            >
              <span className="font-extrabold text-notte">{g.titolo}</span>
              <span className="mt-auto pt-1 text-sm font-bold text-viola">
                {g.etaMin}–{g.etaMax} anni · {g.minutiLettura} minuti
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10 flex flex-wrap items-center gap-4 rounded-morbido bg-crema p-6">
        <p className="min-w-0 flex-1 text-lg font-bold text-notte">
          Le altre guide: tabelline, lettura, coding, orologio, schermi e compiti.
        </p>
        <Link
          href="/guide"
          data-tap
          className="rounded-2xl bg-viola px-6 py-4 font-extrabold text-white"
        >
          Tutte le guide
        </Link>
      </section>
      <div className="mt-10 flex flex-wrap items-center gap-3 border-t-2 border-crema-scuro pt-6">
        <p className="font-extrabold text-notte">Ti è stata utile? Mandala a un&apos;altra mamma</p>
        <Condividi
          percorso={`/guide/${voce.slug}`}
          titolo={voce.titolo}
          testo={`Ho trovato questa guida su Giocamizi, scritta da una mamma: «${voce.titolo}». Ti può servire 👇`}
          campagna="guida"
          piccolo
        />
      </div>
    </Contenitore>
  );
}
