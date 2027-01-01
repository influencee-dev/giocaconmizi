/**
 * Le occasioni di ogni scheda (1/1/2027): di cosa parla il sito ufficiale del posto
 * (feste di compleanno, laboratori, battesimi, comunioni, cresime), ognuna con la pagina
 * che lo dice, la data in cui Giocamizi l'ha letto e l'anno più recente scritto sul sito
 * (solo come dato: conta anche i «© 2026» dei piè di pagina, quindi non dice che il sito è aggiornato).
 * I dati li prepara scripts/crawler/occasioni.ts dai risultati del crawler: il sito
 * scrive «sul loro sito parlano di…» con il link, mai che il posto offre un servizio.
 * È l'«arricchimento» del piano «Portale feste ed esperienze»: fatti verificabili e
 * diversi per ogni scheda, invece di testi uguali per tutta la categoria.
 */
import dati from "./occasioni.json";

export type Occasione = "compleanno" | "laboratori" | "battesimo" | "comunione" | "cresima";
type Voce = Partial<Record<Occasione, string>> & { anno?: number };

const TUTTE = (dati as { letto: string; schede: Record<string, Voce> }).schede;
/** Giorno dell'ultimo giro del crawler usato per i dati (AAAA-MM-GG). */
export const LETTO = (dati as { letto: string }).letto;

const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
/** «28 dicembre 2026», «1° gennaio 2027». */
export function dataLetta(iso = LETTO): string {
  const [a, m, g] = iso.split("-").map(Number);
  return `${g === 1 ? "1°" : g} ${MESI[m - 1]} ${a}`;
}

export type Arricchimento = {
  /** Il sito ufficiale è stato letto dal crawler ed era raggiungibile. */
  letto: boolean;
  /** L'anno più recente scritto sul sito, se c'è. Non si mostra: conta anche i «© 2026» dei piè di pagina. */
  anno?: number;
  compleanno?: string;
  laboratori?: string;
  cerimonie: { cerimonia: "battesimo" | "comunione" | "cresima"; pagina: string }[];
};

export function arricchimentoDi(cittaSlug: string, slug: string): Arricchimento {
  const v = TUTTE[`${cittaSlug}/${slug}`];
  if (!v) return { letto: false, cerimonie: [] };
  return {
    letto: true,
    anno: v.anno,
    compleanno: v.compleanno,
    laboratori: v.laboratori,
    cerimonie: (["battesimo", "comunione", "cresima"] as const).filter((c) => v[c]).map((c) => ({ cerimonia: c, pagina: v[c]! })),
  };
}
