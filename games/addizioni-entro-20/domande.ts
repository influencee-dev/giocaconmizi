/**
 * Le addizioni di «Addizioni entro 20» (3/12/2026): logica pura, senza React.
 * La usano lo schermo e le prove.
 *
 * Prima le sei addizioni uscivano a caso: potevano ripetersi, il round 6 poteva
 * essere più facile del primo, a volte le risposte erano tre invece di quattro e
 * i pesci da contare non comparivano mai (il gioco li mostrava solo sotto la
 * difficoltà 2, ma nel registro la difficoltà è 2). Ora:
 * - otto addizioni tutte diverse (3 + 5 e 5 + 3 contano come la stessa), in
 *   quattro gradini che salgono: con i pesci, entro 10, entro 20 senza passare
 *   la decina (3 + 12), passando la decina (8 + 5). Quanti per gradino dipende
 *   dall'età: a 6 anni non si passa ancora la decina;
 * - sempre quattro risposte diverse fra 0 e 20; quando si passa la decina c'è
 *   l'errore vero di chi dimentica il 10 (8 + 5 → 3);
 * - dopo un errore compaiono i pesci da contare, e per la decina la strada
 *   «arriva a 10, poi aggiungi il resto». Il risultato non si vede mai.
 *
 * Il primo numero resta da 1 a 9: le frasi «Quanto fa A più B?» registrate per
 * la voce di Mizi (content/voce-mizi.json) sono quelle, tutte, fino a 20.
 */

export type Gradino = "pesci" | "entro10" | "senza-cambio" | "cambio";

export interface Addizione {
  a: number;
  b: number;
  risultato: number;
  gradino: Gradino;
  /** Quattro numeri diversi, risultato compreso, già mescolati. */
  opzioni: number[];
}

export const ADDIZIONI_PER_PARTITA = 8;

type Mescola = <T>(elenco: readonly T[]) => T[];

/** Quante addizioni per gradino, secondo l'età (la fascia del gioco è 6-8 anni). */
export function scalaPerEta(eta: number): Record<Gradino, number> {
  if (eta <= 6) return { pesci: 3, entro10: 3, "senza-cambio": 2, cambio: 0 };
  if (eta === 7) return { pesci: 2, entro10: 2, "senza-cambio": 2, cambio: 2 };
  return { pesci: 1, entro10: 1, "senza-cambio": 2, cambio: 4 };
}

/** Tutte le coppie possibili di un gradino (il primo numero da 1 a 9). */
export function coppieDi(gradino: Gradino): [number, number][] {
  const coppie: [number, number][] = [];
  for (let a = 1; a <= 9; a++) {
    for (let b = 1; b <= 19; b++) {
      const s = a + b;
      if (s > 20) continue;
      const va =
        gradino === "pesci"
          ? s >= 3 && s <= 8 && b <= 5
          : gradino === "entro10"
            ? a >= 2 && b >= 2 && b <= 8 && s >= 6 && s <= 10
            : gradino === "senza-cambio"
              ? b >= 11 && b <= 18 && a + (b - 10) <= 9
              : b >= 2 && b <= 9 && s >= 11;
      if (va) coppie.push([a, b]);
    }
  }
  return coppie;
}

/** Le tre risposte sbagliate: prima gli errori veri, poi i numeri vicini. */
export function sbagliateDi(a: number, b: number, gradino: Gradino, mescola: Mescola): number[] {
  const r = a + b;
  const vere = gradino === "cambio" ? [r - 10] : gradino === "senza-cambio" ? [r - 10, r + 10] : [Math.abs(a - b)];
  const vicine = mescola([r + 1, r - 1, r + 2, r - 2]);
  const scelte: number[] = [];
  for (const n of [...vere, ...vicine, r + 3, r - 3]) {
    if (n >= 0 && n <= 20 && n !== r && !scelte.includes(n)) scelte.push(n);
    if (scelte.length === 3) break;
  }
  return scelte;
}

/** Le otto addizioni di una partita, dalla più facile, tutte diverse. */
export function addizioniPer(eta: number, mescola: Mescola): Addizione[] {
  const scala = scalaPerEta(eta);
  const viste = new Set<string>();
  const fuori: Addizione[] = [];
  for (const gradino of ["pesci", "entro10", "senza-cambio", "cambio"] as Gradino[]) {
    let servono = scala[gradino];
    for (const [a, b] of mescola(coppieDi(gradino))) {
      if (servono === 0) break;
      const chiave = `${Math.min(a, b)}+${Math.max(a, b)}`;
      if (viste.has(chiave)) continue;
      viste.add(chiave);
      fuori.push({ a, b, risultato: a + b, gradino, opzioni: mescola([a + b, ...sbagliateDi(a, b, gradino, mescola)]) });
      servono--;
    }
  }
  return fuori;
}

/** La strada per arrivare a 10, quando si passa la decina: 8 + 5 → 8 + 2, poi + 3. Si passa per primo il numero più grande. */
export function versoIlDieci(a: number, b: number): { finoA10: number; resto: number } {
  const finoA10 = 10 - a;
  return { finoA10, resto: b - finoA10 };
}
