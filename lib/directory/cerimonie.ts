/**
 * Battesimi, comunioni e cresime nelle schede (12/12/2026): quali posti ne parlano
 * sul proprio sito, con la pagina che lo dice. I dati li prepara
 * scripts/crawler/cerimonie.ts dai risultati del crawler; il sito scrive solo
 * «sul loro sito parlano anche di…», mai che il posto offre un servizio.
 */
import dati from "./cerimonie.json";

export type Cerimonia = "battesimo" | "comunione" | "cresima";
export const NOMI_CERIMONIE: Record<Cerimonia, string> = { battesimo: "battesimi", comunione: "comunioni", cresima: "cresime" };
const ORDINE: Cerimonia[] = ["battesimo", "comunione", "cresima"];

const TUTTE = dati as Record<string, Partial<Record<Cerimonia, string>>>;

/** Le cerimonie di una scheda, in ordine, con la pagina del sito che le cita. */
export function cerimonieDi(cittaSlug: string, slug: string): { cerimonia: Cerimonia; pagina: string }[] {
  const voce = TUTTE[`${cittaSlug}/${slug}`];
  if (!voce) return [];
  return ORDINE.filter((c) => voce[c]).map((c) => ({ cerimonia: c, pagina: voce[c]! }));
}

/** «battesimi, comunioni e cresime». */
export function elencoCerimonie(c: Cerimonia[]): string {
  const nomi = c.map((x) => NOMI_CERIMONIE[x]);
  return nomi.length > 1 ? `${nomi.slice(0, -1).join(", ")} e ${nomi.at(-1)}` : (nomi[0] ?? "");
}
