/**
 * Battesimi, comunioni e cresime nelle schede (12/12/2026): quali posti ne parlano
 * sul proprio sito, con la pagina che lo dice. Dal 1/1/2027 i dati stanno in
 * lib/directory/occasioni.json con le altre occasioni (scripts/crawler/occasioni.ts);
 * il sito scrive solo «sul loro sito parlano anche di…», mai che il posto offre un servizio.
 */
import { arricchimentoDi } from "./occasioni";

export type Cerimonia = "battesimo" | "comunione" | "cresima";
export const NOMI_CERIMONIE: Record<Cerimonia, string> = { battesimo: "battesimi", comunione: "comunioni", cresima: "cresime" };

/** Le cerimonie di una scheda, in ordine, con la pagina del sito che le cita. */
export function cerimonieDi(cittaSlug: string, slug: string): { cerimonia: Cerimonia; pagina: string }[] {
  return arricchimentoDi(cittaSlug, slug).cerimonie;
}

/** «battesimi, comunioni e cresime». */
export function elencoCerimonie(c: Cerimonia[]): string {
  const nomi = c.map((x) => NOMI_CERIMONIE[x]);
  return nomi.length > 1 ? `${nomi.slice(0, -1).join(", ")} e ${nomi.at(-1)}` : (nomi[0] ?? "");
}
