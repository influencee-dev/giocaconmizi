/**
 * Dai risultati del crawler (schede.json del ramo «dati-crawler») a
 * lib/directory/cerimonie.json: per ogni scheda il cui sito parla di battesimi,
 * comunioni o cresime, la pagina del sito che lo dice (12/12/2026, piano «Portale
 * feste ed esperienze»: le occasioni nelle schede). Solo indirizzi di pagine
 * pubbliche, niente email né telefoni.
 *
 *   git fetch origin dati-crawler && git show FETCH_HEAD:schede.json > /tmp/schede.json
 *   npx tsx scripts/crawler/cerimonie.ts /tmp/schede.json
 *
 * ESCLUSE a mano dopo aver letto la frase trovata: la parola c'è, ma non dice che
 * il posto ospita la cerimonia (menu di un'altra sezione, articolo di frasi
 * d'auguri, racconti di uno spettacolo, una recensione).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { SCHEDE, slugify } from "@/lib/directory/directory";

export const ESCLUSE = new Set([
  "bari/giardino-dei-bimbi",
  "reggio-calabria/funny-club",
  "roma/teatro-san-carlino",
  "modena/ippodromo-ghirlandina",
]);
const OCCASIONI = ["battesimo", "comunione", "cresima"] as const;

type Voce = { slugCitta: string; nome: string; occasioni?: Record<string, { pagina: string; frase: string }[]> };

function main() {
  const file = process.argv[2];
  if (!file) throw new Error("uso: npx tsx scripts/crawler/cerimonie.ts <schede.json>");
  const { schede } = JSON.parse(readFileSync(file, "utf8")) as { schede: Voce[] };
  const esistenti = new Set(SCHEDE.map((s) => `${s.cittaSlug}/${s.slug}`));
  const fuori: Record<string, Partial<Record<(typeof OCCASIONI)[number], string>>> = {};
  for (const v of schede) {
    const chiave = `${v.slugCitta}/${slugify(v.nome)}`;
    if (ESCLUSE.has(chiave) || !esistenti.has(chiave)) continue;
    const trovate = Object.fromEntries(
      OCCASIONI.filter((o) => v.occasioni?.[o]?.length).map((o) => [o, v.occasioni![o][0].pagina]),
    );
    if (Object.keys(trovate).length) fuori[chiave] = trovate;
  }
  const ordinato = Object.fromEntries(Object.entries(fuori).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync("lib/directory/cerimonie.json", JSON.stringify(ordinato, null, 2) + "\n");
  console.log(`cerimonie: ${Object.keys(ordinato).length} schede`);
}

if (/[\\/]cerimonie\.ts$/.test(process.argv[1] ?? "")) main();
