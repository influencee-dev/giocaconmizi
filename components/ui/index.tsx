import Link from "@/components/ui/Collegamento";
import type { ReactNode } from "react";
import { Freccia } from "@/components/vetrina/freccia";

/**
 * Contenitore centrato. `largo` (vetrina, header, footer) occupa quasi tutta
 * la pagina; il default resta a misura di lettura per i testi lunghi.
 */
export function Contenitore({
  children,
  className = "",
  largo = false,
}: {
  children: ReactNode;
  className?: string;
  largo?: boolean;
}) {
  return (
    <div
      className={`mx-auto w-full ${largo ? "max-w-6xl px-4 sm:px-8" : "max-w-4xl px-4 sm:px-6"} ${className}`}
    >
      {children}
    </div>
  );
}

const varianti = {
  rosa: "bg-viola text-white hover:bg-notte",
  azzurro: "bg-notte text-white hover:bg-viola",
  viola: "bg-viola text-white hover:bg-notte",
  giallo: "bg-giallo text-notte hover:bg-arancione hover:text-white",
  chiaro: "bg-white text-notte border-2 border-notte/12 hover:border-viola",
} as const;

export type VarianteBottone = keyof typeof varianti;

/** Bottone-link. Rispetta il minimo di 64px imposto in globals.css. */
export function BottoneLink({
  href,
  children,
  variante = "rosa",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variante?: VarianteBottone;
  className?: string;
}) {
  return (
    <Link
      href={href}
      data-tap
      className={`inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-lg font-extrabold transition-colors ${varianti[variante]} ${className}`}
    >
      {children}
      <Freccia />
    </Link>
  );
}

/** Titolo di sezione con la stessa impaginazione ovunque. */
export function TitoloSezione({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 text-[1.75rem] font-black leading-tight tracking-tight text-notte sm:text-4xl">
      {children}
    </h2>
  );
}

/** Griglia di card: 1 colonna sul telefono, 2 dal tablet in su. */
export function Griglia({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}

/** Card di un gioco nella griglia degli hub. */
export function CardGioco({
  slug,
  titolo,
  descrizione,
  eta,
  minuti,
  illustrazione,
  compatta = false,
  stelle,
}: {
  slug: string;
  titolo: string;
  descrizione: string;
  eta: string;
  minuti: number;
  /** Scenetta SVG in testa alla card (components/illustrazioni). */
  illustrazione?: ReactNode;
  /** Variante stretta per il catalogo: 2 colonne anche sul telefono. */
  compatta?: boolean;
  /** Le stelle prese nell'album di Mizi (1-3), se il gioco è già stato finito. */
  stelle?: number;
}) {
  if (compatta) {
    return (
      <Link
        href={`/giochi/${slug}`}
        data-tap
        className="flex flex-col gap-1 overflow-hidden rounded-[1.3rem] border-2 border-azzurro/40 bg-[#E2F2FB] p-2 transition-transform hover:-translate-y-0.5 hover:border-viola"
      >
        {illustrazione && (
          <span aria-hidden className="mb-1 flex h-16 items-center justify-center rounded-[0.9rem] bg-white p-1.5">
            {illustrazione}
          </span>
        )}
        <span className="px-1 text-base font-extrabold leading-tight text-notte">{titolo}</span>
        <span className="mt-auto flex items-center justify-between gap-1 px-1 pb-1 pt-1 text-xs font-bold text-notte-tenue">
          <span>
            {eta} anni · {minuti} min
          </span>
          {stelle ? (
            <span role="img" aria-label={`Già finito: ${stelle} ${stelle === 1 ? "stella" : "stelle"} su 3`} data-stelle-gioco={stelle}>
              {"⭐".repeat(stelle)}
            </span>
          ) : null}
        </span>
      </Link>
    );
  }
  return (
    <Link
      href={`/giochi/${slug}`}
      data-tap
      className="group flex flex-col gap-2 overflow-hidden rounded-[1.6rem] border-2 border-azzurro/40 bg-[#E2F2FB] p-2.5 transition-transform hover:-translate-y-1 hover:border-viola"
    >
      {illustrazione && (
        <span aria-hidden className="mb-1 flex h-28 items-center justify-center rounded-[1.1rem] bg-white p-2">
          {illustrazione}
        </span>
      )}
      <span className="px-2 pt-1 text-xl font-extrabold leading-tight text-notte">{titolo}</span>
      <span className="px-2 text-[15px] text-notte-tenue">{descrizione}</span>
      <span className="mt-auto flex items-center justify-between gap-2 px-2 pb-1 pt-3">
        <span className="rounded-lg border border-notte/15 bg-white px-2.5 py-1 text-xs font-bold text-notte">
          {eta} anni · {minuti} min
        </span>
        <span className="rounded-xl bg-notte px-3.5 py-2 text-sm font-extrabold text-white transition-colors group-hover:bg-viola">
          Gioca
        </span>
      </span>
    </Link>
  );
}

/** Blocco FAQ: la versione visibile della stessa lista che va in JSON-LD. */
export function Faq({ voci }: { voci: { domanda: string; risposta: string }[] }) {
  return (
    <section className="mt-10">
      <TitoloSezione>Domande frequenti</TitoloSezione>
      <dl className="flex flex-col gap-4">
        {voci.map((voce) => (
          <div
            key={voce.domanda}
            className="rounded-[1.2rem] border border-notte/10 bg-white p-5"
          >
            <dt className="text-lg font-extrabold text-notte">{voce.domanda}</dt>
            <dd className="mt-1 text-notte-tenue">{voce.risposta}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Testo lungo che arriva dai .md di content/. */
export function Prosa({ html }: { html: string }) {
  return (
    <div
      className="prosa flex flex-col gap-4 text-lg leading-relaxed text-notte"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
