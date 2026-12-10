/**
 * Le pagine «Eventi di Natale per bambini in <regione>» (dal 10/12/2026, scelta di
 * Giorgia). Una regione unisce gli eventi delle pagine città (eventi-natale.ts, con
 * il link alla pagina della città) e quelli dei comuni senza pagina propria
 * (eventi-regionali-dati.ts). Esce solo con almeno MIN_EVENTI_REGIONE eventi non
 * ancora finiti: niente pagine sottili.
 */
import { REGIONE, slugify } from "@/lib/directory/directory";
import { CITTA_EVENTI, eventiAttivi, type EventoNatale } from "./eventi-natale";
import { EVENTI_REGIONALI } from "./eventi-regionali-dati";
import { PERCORSO_EVENTI } from "./natale";

export const PERCORSO_EVENTI_REGIONE = `${PERCORSO_EVENTI}/regione`;
export const MIN_EVENTI_REGIONE = 3;

export interface EventoInRegione {
  evento: EventoNatale;
  citta: string;
  /** La pagina della città, quando c'è. */
  paginaCitta?: string;
}

export interface RegioneEventi {
  slug: string;
  regione: string;
  eventi: EventoInRegione[];
}

/** «in Veneto», «nel Lazio», «nelle Marche». */
export function inRegione(regione: string): string {
  if (regione === "Lazio") return "nel Lazio";
  if (regione === "Marche") return "nelle Marche";
  return `in ${regione}`;
}

export const percorsoRegione = (r: Pick<RegioneEventi, "slug">) => `${PERCORSO_EVENTI_REGIONE}/${r.slug}`;

/** Le regioni con almeno tre eventi non finiti, in ordine alfabetico. */
export function regioniEventi(oggi = new Date().toISOString().slice(0, 10)): RegioneEventi[] {
  const perRegione = new Map<string, EventoInRegione[]>();
  const aggiungi = (regione: string, voce: EventoInRegione) => {
    perRegione.set(regione, [...(perRegione.get(regione) ?? []), voce]);
  };
  for (const c of CITTA_EVENTI) {
    const regione = REGIONE[c.slug];
    if (!regione) continue;
    for (const e of eventiAttivi(c, oggi)) aggiungi(regione, { evento: e, citta: c.citta, paginaCitta: `${PERCORSO_EVENTI}/${c.slug}` });
  }
  for (const e of EVENTI_REGIONALI) if (e.al >= oggi) aggiungi(e.regione, { evento: e, citta: e.citta });
  return [...perRegione]
    .map(([regione, eventi]) => ({
      slug: slugify(regione),
      regione,
      eventi: eventi.sort((a, b) => a.evento.dal.localeCompare(b.evento.dal) || a.citta.localeCompare(b.citta)),
    }))
    .filter((r) => r.eventi.length >= MIN_EVENTI_REGIONE)
    .sort((a, b) => a.regione.localeCompare(b.regione));
}

export const regioneEventi = (slug: string, oggi?: string) => regioniEventi(oggi).find((r) => r.slug === slug);
