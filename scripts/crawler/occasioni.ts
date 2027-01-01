/**
 * Dai risultati del crawler (schede.json del ramo «dati-crawler») a
 * lib/directory/occasioni.json: per ogni scheda, le occasioni di cui parla il suo sito
 * ufficiale, ognuna con la pagina che lo dice, la data del giro e l'anno più recente
 * scritto sul sito (1/1/2027, «arricchimento» del piano «Portale feste ed esperienze»:
 * schede diverse l'una dall'altra, con fatti verificabili). Prende il posto di
 * scripts/crawler/cerimonie.ts, che teneva solo battesimi, comunioni e cresime.
 * Solo indirizzi di pagine pubbliche, niente email né telefoni, niente frasi copiate.
 *
 *   git fetch origin dati-crawler && git show FETCH_HEAD:schede.json > /tmp/schede.json
 *   npx tsx scripts/crawler/occasioni.ts /tmp/schede.json
 *
 * Regole (misurate sul giro del 28/12/2026 leggendo le frasi trovate):
 *  - compleanno: solo se la frase dice davvero «compleanno» o «feste per bambini» («party»
 *    da solo trovava «schiuma party», «buon compleanno Maestro» è escluso perché vale solo
 *    dove le nostre fonti dicono già che il posto fa feste: qui si aggiunge la pagina).
 *  - laboratori: la frase deve parlare anche di bambini, famiglie, scuole o didattica
 *    (altrimenti trovava la sala «Laboratorio» di un laser game o i laboratori per adulti).
 *  - sera e Natale: troppo rumorosi (orari di chiusura, «chiuso a Natale»), non si usano.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { SCHEDE, slugify } from "@/lib/directory/directory";

/** Escluse a mano dopo aver letto la frase: la parola c'è, ma non dice che il posto ospita l'occasione. */
export const ESCLUSE: Record<string, string[]> = {
  // 12/12/2026: menu di un'altra sezione, frasi d'auguri, racconto di uno spettacolo, una recensione.
  "bari/giardino-dei-bimbi": ["battesimo", "comunione", "cresima"],
  "reggio-calabria/funny-club": ["battesimo", "comunione", "cresima"],
  "roma/teatro-san-carlino": ["battesimo", "comunione", "cresima"],
  "modena/ippodromo-ghirlandina": ["battesimo", "comunione", "cresima"],
};

const FILE = "lib/directory/occasioni.json";

export const OCCASIONI = ["compleanno", "laboratori", "battesimo", "comunione", "cresima"] as const;
export type Occasione = (typeof OCCASIONI)[number];

const PROVA: Partial<Record<Occasione, (frase: string) => boolean>> = {
  compleanno: (f) => /compleann|feste? (di compleanno|per bambini)|birthday/i.test(f),
  laboratori: (f) => /laborator/i.test(f) && /bambin|bimb|famigli|ragazz|didattic|scuol|creativ|piccol|kids/i.test(f),
};

type Trovata = { pagina: string; frase: string };
type Voce = {
  slugCitta: string;
  nome: string;
  esito?: string;
  anni?: Record<string, number>;
  occasioni?: Record<string, Trovata[]>;
};

export type VoceOccasioni = Partial<Record<Occasione, string>> & { anno?: number };

export function occasioniDi(v: Voce, chiave: string, faFeste: boolean): VoceOccasioni {
  const fuori: VoceOccasioni = {};
  if (v.esito !== "ok") return fuori;
  for (const o of OCCASIONI) {
    if (ESCLUSE[chiave]?.includes(o)) continue;
    if (o === "compleanno" && !faFeste) continue;
    const prova = PROVA[o];
    const buona = (v.occasioni?.[o] ?? []).find((t) => !prova || prova(t.frase));
    if (buona) fuori[o] = buona.pagina;
  }
  const anni = Object.entries(v.anni ?? {}).filter(([, n]) => n > 0).map(([a]) => Number(a));
  if (anni.length) fuori.anno = Math.max(...anni);
  return fuori;
}

function main() {
  const file = process.argv[2];
  if (!file) throw new Error("uso: npx tsx scripts/crawler/occasioni.ts <schede.json>");
  const { quando, schede } = JSON.parse(readFileSync(file, "utf8")) as { quando: string; schede: Voce[] };
  const perChiave = new Map(SCHEDE.map((s) => [`${s.cittaSlug}/${s.slug}`, s]));
  // Quello che un giro ha già trovato resta: il crawler legge poche pagine per sito e un
  // sito può non rispondere quel giorno (Acquatica Park il 28/12). Si aggiunge, non si toglie.
  const prima = existsSync(FILE) ? (JSON.parse(readFileSync(FILE, "utf8")) as { schede: Record<string, VoceOccasioni> }).schede : {};
  const fuori: Record<string, VoceOccasioni> = {};
  for (const [chiave, voce] of Object.entries(prima)) if (perChiave.has(chiave)) fuori[chiave] = voce;
  for (const v of schede) {
    const chiave = `${v.slugCitta}/${slugify(v.nome)}`;
    const s = perChiave.get(chiave);
    if (!s || v.esito !== "ok") continue;
    const nuova = occasioniDi(v, chiave, s.festa);
    const vecchia = fuori[chiave] ?? {};
    fuori[chiave] = { ...vecchia, ...nuova, ...(vecchia.anno || nuova.anno ? { anno: Math.max(vecchia.anno ?? 0, nuova.anno ?? 0) } : {}) };
  }
  const conteggi: Record<string, number> = {};
  for (const voce of Object.values(fuori)) for (const k of Object.keys(voce)) conteggi[k] = (conteggi[k] ?? 0) + 1;
  const ordinato = Object.fromEntries(Object.entries(fuori).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(FILE, JSON.stringify({ letto: quando.slice(0, 10), schede: ordinato }, null, 1) + "\n");
  console.log(`occasioni: ${Object.keys(ordinato).length} schede lette`, conteggi);
}

if (/[\\/]occasioni\.ts$/.test(process.argv[1] ?? "")) main();
