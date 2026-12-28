import type { NomeColore } from "./arte";

/**
 * La logica pura della pixel art (28/12/2026): niente React, niente schermo.
 * La usano il motore (PixelArt.tsx), la partita dimostrativa e le prove, così
 * non possono andare in disaccordo su quale quadretto è giusto.
 *
 * Un quadro è un disegno a quadretti con il suo codice. Il foglio parte vuoto
 * e un quadretto si colora solo col colore che il codice dice: un tocco
 * sbagliato non lascia segni da cancellare, e il disegno si può sempre finire.
 */

export interface Quadro {
  /** Con l'articolo, come lo dice Mizi alla fine: «un cuore». */
  nome: string;
  /** Una riga per stringa, un carattere per cella: "." = vuota, altrimenti un simbolo della legenda. */
  righe: string[];
  legenda: Record<string, NomeColore>;
}

/** Com'è scritto il codice: cresce con l'età. */
export type ModoCodice = "modello" | "conta" | "coordinate";

/**
 * 4-5 anni: la riga in piccolo, da copiare (non serve leggere né contare oltre).
 * 6 anni: quanti quadretti di fila per colore, da sinistra («2 vuoti, 3 rossi»).
 * Dai 7: le coordinate (B3), cioè una posizione scritta.
 */
export function modoPerEta(eta: number): ModoCodice {
  if (eta <= 5) return "modello";
  if (eta === 6) return "conta";
  return "coordinate";
}

export const VUOTA = ".";
export const LETTERE = "ABCDEFGHIJ";

export type Foglio = string[][];

export function foglioVuoto(quadro: Quadro): Foglio {
  return quadro.righe.map((riga) => riga.split("").map(() => VUOTA));
}

export function rigaCompleta(foglio: Foglio, quadro: Quadro, y: number): boolean {
  return quadro.righe[y].split("").every((atteso, x) => foglio[y]?.[x] === atteso);
}

export function completo(foglio: Foglio, quadro: Quadro): boolean {
  return quadro.righe.every((_, y) => rigaCompleta(foglio, quadro, y));
}

/** La prima riga dall'alto con qualcosa ancora da colorare; -1 se il disegno è finito. */
export function rigaCorrente(foglio: Foglio, quadro: Quadro): number {
  return quadro.righe.findIndex((_, y) => !rigaCompleta(foglio, quadro, y));
}

export interface Cella {
  x: number;
  y: number;
  simbolo: string;
}

/** Il prossimo quadretto da colorare: il primo da sinistra nella riga corrente. */
export function prossimaCella(foglio: Foglio, quadro: Quadro): Cella | null {
  const y = rigaCorrente(foglio, quadro);
  if (y < 0) return null;
  const riga = quadro.righe[y];
  for (let x = 0; x < riga.length; x++) {
    if (riga[x] !== VUOTA && foglio[y][x] !== riga[x]) return { x, y, simbolo: riga[x] };
  }
  return null;
}

/**
 * Cosa succede toccando un quadretto con un colore in mano:
 * - "dipinta": era il colore del codice, il quadretto si colora;
 * - "gia": era già colorato giusto (non è un errore, non succede niente);
 * - "vuota": il codice lo vuole vuoto;
 * - "altro-colore": lì ci va un altro colore.
 */
export type EsitoTocco = "dipinta" | "gia" | "vuota" | "altro-colore";

export function esitoTocco(foglio: Foglio, quadro: Quadro, x: number, y: number, simbolo: string): EsitoTocco {
  const atteso = quadro.righe[y]?.[x] ?? VUOTA;
  if (atteso === VUOTA) return "vuota";
  if (foglio[y][x] === atteso) return "gia";
  return simbolo === atteso ? "dipinta" : "altro-colore";
}

/** Il foglio dopo aver colorato un quadretto (il foglio di prima non si tocca). */
export function dipingi(foglio: Foglio, x: number, y: number, simbolo: string): Foglio {
  return foglio.map((riga, ry) => (ry === y ? riga.map((c, rx) => (rx === x ? simbolo : c)) : riga));
}

export interface Tratto {
  simbolo: string;
  quante: number;
}

/** La riga come la scriverebbe un computer: «1 vuoto, 2 rossi, 2 vuoti…», da sinistra. */
export function tratti(riga: string): Tratto[] {
  const esito: Tratto[] = [];
  for (const simbolo of riga) {
    const ultimo = esito[esito.length - 1];
    if (ultimo && ultimo.simbolo === simbolo) ultimo.quante += 1;
    else esito.push({ simbolo, quante: 1 });
  }
  return esito;
}

/** Il nome di una cella: lettera della colonna, numero della riga («B3»). */
export function nomeCella(x: number, y: number): string {
  return `${LETTERE[x]}${y + 1}`;
}

/** Le coordinate da colorare in una riga, colore per colore, nell'ordine della legenda. */
export function coordinateDi(quadro: Quadro, y: number): { simbolo: string; celle: string[] }[] {
  const riga = quadro.righe[y];
  return Object.keys(quadro.legenda)
    .map((simbolo) => ({
      simbolo,
      celle: riga
        .split("")
        .map((c, x) => (c === simbolo ? nomeCella(x, y) : ""))
        .filter(Boolean),
    }))
    .filter((g) => g.celle.length > 0);
}

/** Quanti quadretti ha da colorare un quadro. */
export function daColorare(quadro: Quadro): number {
  return quadro.righe.join("").split("").filter((c) => c !== VUOTA).length;
}

/**
 * I quadri di una partita: `quanti` dal mazzo, prima quelli che non sono usciti
 * l'ultima volta, e poi rimessi nell'ordine del mazzo (dal più semplice al più
 * ricco). `ordine` mescola: lo passa chi chiama, così qui non c'è il caso.
 */
export function scegliQuadri(
  mazzo: readonly Quadro[],
  quanti: number | undefined,
  usciti: ReadonlySet<string>,
  ordine: <T>(elenco: readonly T[]) => T[],
): Quadro[] {
  if (!quanti || quanti >= mazzo.length) return [...mazzo];
  const nuovi = ordine(mazzo.filter((q) => !usciti.has(q.nome)));
  const gia = ordine(mazzo.filter((q) => usciti.has(q.nome)));
  const scelti = [...nuovi, ...gia].slice(0, quanti);
  return mazzo.filter((q) => scelti.includes(q));
}
