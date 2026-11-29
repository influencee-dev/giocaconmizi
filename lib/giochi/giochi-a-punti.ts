/**
 * Quali giochi danno i punti e quanti (lib/giochi/punti.ts). Sta fuori dal
 * modulo del telefono perché serve anche alle pagine fatte sul server (la home).
 */

/** I giochi a punti (richiesta di Giorgia del 29/11/2026). Per aggiungerne uno basta il suo slug qui. */
export const GIOCHI_A_PUNTI: readonly string[] = ["salto-di-mizi", "missione-ghiaccio", "vesti-mizi"];
export const conPunti = (slug: string | undefined) => !!slug && GIOCHI_A_PUNTI.includes(slug);

/** Ogni livello finito vale 10 punti, ogni stella della partita altri 20. */
export const PUNTI_LIVELLO = 10;
export const PUNTI_STELLA = 20;

/** I punti di una partita finita: uguali per tutti i motori, perché «score» non vuol dire la stessa cosa in tutti. */
export function puntiPartita(livelli: number, stelle: number): number {
  const s = Math.max(1, Math.min(3, Math.round(stelle)));
  return Math.max(0, Math.round(livelli)) * PUNTI_LIVELLO + s * PUNTI_STELLA;
}

/** I giochi a punti davanti, poi gli altri nell'ordine dato (il carosello «Giochi per tutti»). */
export function ordinaPerCarosello<T extends { slug: string }>(giochi: T[]): T[] {
  return [...giochi.filter((g) => conPunti(g.slug)), ...giochi.filter((g) => !conPunti(g.slug))];
}
