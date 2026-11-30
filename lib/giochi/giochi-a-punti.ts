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

/**
 * I buoni amore (decisione di Giorgia del 29/11/2026): ogni 1000 punti arriva
 * un buono da usare con mamma o papà. Niente soldi e niente premi comprati,
 * per ora: «punti pazienza, punti amore». Tempo insieme, da chiedere quando si
 * vuole. Escono in quest'ordine, poi si ricomincia.
 */
export const PUNTI_PER_BUONO = 1000;

export interface TipoBuono {
  id: string;
  icona: string;
  titolo: string;
  testo: string;
}

export const BUONI_AMORE: readonly TipoBuono[] = [
  { id: "coccole", icona: "🤗", titolo: "Buono coccole", testo: "Dieci minuti di coccole sul divano, quando vuoi tu." },
  { id: "storia", icona: "📖", titolo: "Buono storia", testo: "Una storia in più prima della nanna." },
  { id: "pazienza", icona: "⏳", titolo: "Buono pazienza", testo: "Un «aspetta un attimo» in meno: quando lo usi, mamma o papà arrivano subito." },
  { id: "cucina", icona: "🍪", titolo: "Buono cucina", testo: "Si cucina insieme una cosa buona." },
  { id: "gioco", icona: "🎲", titolo: "Buono gioco", testo: "Mamma o papà giocano con te al gioco che scegli tu." },
  { id: "abbraccio", icona: "💜", titolo: "Buono abbraccio", testo: "Un abbraccio lungo lungo, senza fretta." },
  { id: "musica", icona: "🎶", titolo: "Buono ballo", testo: "Si balla insieme la tua canzone preferita." },
  { id: "scelgo-io", icona: "⭐", titolo: "Buono «scelgo io»", testo: "Scegli tu che cosa si fa insieme sabato pomeriggio." },
];

export const tipoBuono = (id: string): TipoBuono => BUONI_AMORE.find((b) => b.id === id) ?? BUONI_AMORE[0];

/** Quanti punti mancano al prossimo buono. */
export const alProssimoBuono = (totale: number) => PUNTI_PER_BUONO - (Math.max(0, totale) % PUNTI_PER_BUONO);
