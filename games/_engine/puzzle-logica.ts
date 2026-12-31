/**
 * La logica pura del puzzle a pezzi (31/12/2026), senza interfaccia: la usano
 * lo schermo, la demo e le prove, così non possono andare in disaccordo.
 *
 * Il disegno è un quadrato di lato 100 tagliato in una griglia. I posti si
 * riempiono uno alla volta, in ordine di lettura: il posto che aspetta si
 * illumina e il bambino sceglie il pezzo che ci va. Un pezzo sbagliato non si
 * posa (si resta sul posto, senza punizioni); dopo `ERRORI_PER_AIUTO` errori
 * sullo stesso posto il pezzo giusto dondola e, finché dondola, gli altri non
 * si prendono: si arriva sempre in fondo.
 */

export interface Griglia {
  colonne: number;
  righe: number;
}

/** Errori sullo stesso posto prima che Mizi mostri il pezzo giusto. */
export const ERRORI_PER_AIUTO = 2;

/**
 * Le cinque griglie di una partita: crescono per numero di pezzi, mai per
 * fretta. A tre anni si parte da due metà e si arriva a quattro pezzi; a
 * cinque si arriva a nove.
 */
export function grigliePerEta(eta: number): Griglia[] {
  const g = (colonne: number, righe: number): Griglia => ({ colonne, righe });
  if (eta <= 3) return [g(1, 2), g(1, 3), g(2, 2), g(2, 2), g(2, 2)];
  if (eta === 4) return [g(1, 3), g(2, 2), g(2, 2), g(2, 3), g(2, 3)];
  return [g(2, 2), g(2, 3), g(2, 3), g(3, 3), g(3, 3)];
}

export function quantiPezzi(griglia: Griglia): number {
  return griglia.colonne * griglia.righe;
}

export interface Cella {
  /** Il posto, in ordine di lettura da 0. */
  indice: number;
  x: number;
  y: number;
  larghezza: number;
  altezza: number;
}

/** Le celle della griglia nel quadrato di lato 100, in ordine di lettura. */
export function celle(griglia: Griglia): Cella[] {
  const larghezza = 100 / griglia.colonne;
  const altezza = 100 / griglia.righe;
  return Array.from({ length: quantiPezzi(griglia) }, (_, indice) => ({
    indice,
    x: (indice % griglia.colonne) * larghezza,
    y: Math.floor(indice / griglia.colonne) * altezza,
    larghezza,
    altezza,
  }));
}

export interface StatoPuzzle {
  /** Quanti pezzi sono già al loro posto: è anche il posto che aspetta. */
  messi: number;
  totale: number;
  /** Errori sul posto che aspetta. */
  erroriPosto: number;
  /** Vero quando il pezzo giusto dondola. */
  aiuto: boolean;
}

export function statoIniziale(griglia: Griglia): StatoPuzzle {
  return { messi: 0, totale: quantiPezzi(griglia), erroriPosto: 0, aiuto: false };
}

export type EsitoTocco =
  /** Il pezzo va al suo posto; `completo` se era l'ultimo. */
  | { tipo: "messo"; completo: boolean }
  /** Non è il pezzo del posto che aspetta; `aiuto` se adesso scatta l'aiuto. */
  | { tipo: "sbagliato"; aiuto: boolean }
  /** L'aiuto è acceso e il pezzo non è quello che dondola: non conta come errore. */
  | { tipo: "aspetta" }
  /** Pezzo già posato o puzzle finito (un secondo tocco nello stesso istante). */
  | { tipo: "niente" };

/** Un tocco sul pezzo `pezzo` (il numero del suo posto). Cambia `stato` e dice com'è andata. */
export function tocca(stato: StatoPuzzle, pezzo: number): EsitoTocco {
  if (stato.messi >= stato.totale || pezzo < stato.messi || pezzo >= stato.totale) return { tipo: "niente" };
  if (pezzo === stato.messi) {
    stato.messi += 1;
    stato.erroriPosto = 0;
    stato.aiuto = false;
    return { tipo: "messo", completo: stato.messi === stato.totale };
  }
  if (stato.aiuto) return { tipo: "aspetta" };
  stato.erroriPosto += 1;
  stato.aiuto = stato.erroriPosto >= ERRORI_PER_AIUTO;
  return { tipo: "sbagliato", aiuto: stato.aiuto };
}

/**
 * Le stelle contano gli errori evitabili di tutta la partita: qualche prova a
 * vuoto fa parte del puzzle, per questo fino a tre errori restano tre stelle.
 */
export function stellePuzzle(errori: number): number {
  if (errori <= 3) return 3;
  if (errori <= 8) return 2;
  return 1;
}

/**
 * I disegni di una partita: prima quelli non ancora usciti (così «Ancora» ne
 * porta di nuovi), poi gli altri. `ordine` arriva già mescolato.
 */
export function scegliDisegni<T extends { id: string }>(ordine: readonly T[], quanti: number, giaUsciti: ReadonlySet<string>): T[] {
  const nuovi = ordine.filter((d) => !giaUsciti.has(d.id));
  const visti = ordine.filter((d) => giaUsciti.has(d.id));
  return [...nuovi, ...visti].slice(0, quanti);
}
