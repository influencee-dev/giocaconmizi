/**
 * Una pagina per tabellina (docs/piano-seo.md, cantiere 4, 30/11/2026): «tabellina del 7»
 * 18.100 ricerche al mese, del 6, del 9 e dell'8 12.100, del 3 e del 4 9.900, del 2 6.600,
 * del 5 2.900, del 10 880 (Ubersuggest, Italia, misurate il 30/11/2026).
 *
 * Ogni pagina ha un motivo vero d'esistere, non è una copia delle altre: la tabella di quel
 * numero, i trucchi che valgono per QUEL numero, quante ne restano da imparare davvero e il
 * gioco che parte già su quella tabellina (/giochi/tabelline/gioca?tabellina=7).
 *
 * L'indirizzo è /tabelline/tabellina-del-7 e non /giochi/tabelline/…: sotto /giochi/tabelline
 * c'è già la pagina del gioco, e /giochi/tabelline/gioca finirebbe nella pagina sbagliata.
 * I trucchi sono regole di aritmetica vere, controllate dalla batteria SEO sui numeri.
 */

export const NUMERI_TABELLINE = [2, 3, 4, 5, 6, 7, 8, 9, 10] as const;
export type NumeroTabellina = (typeof NUMERI_TABELLINE)[number];

/** «del 7», ma «dell'8»: come la gente lo scrive e lo cerca. */
export const delNumero = (n: number) => (n === 8 ? "dell'8" : `del ${n}`);

export const slugTabellina = (n: number) => `tabellina-${n === 8 ? "dell-8" : `del-${n}`}`;
export const percorsoTabellina = (n: number) => `/tabelline/${slugTabellina(n)}`;

export function numeroDaSlug(slug: string): NumeroTabellina | null {
  return NUMERI_TABELLINE.find((n) => slugTabellina(n) === slug) ?? null;
}

/** I risultati, da N × 1 a N × 10. */
export const risultati = (n: number) => Array.from({ length: 10 }, (_, i) => n * (i + 1));

/**
 * Quante ne restano davvero, per chi le impara in ordine: N × 1 … N × (N−1) le sa già dalle
 * tabelline di prima (3 × 7 è 7 × 3). Restano N × N … N × 10.
 */
export const daImparare = (n: number) => Array.from({ length: 11 - n }, (_, i) => n + i);

export interface SchedaTabellina {
  /** Una riga sotto il titolo: com'è fatta questa tabellina. */
  carattere: string;
  /** I trucchi di QUESTO numero, con un esempio fatto. */
  trucchi: string[];
  /** «Come si impara la tabellina del N?»: la risposta delle domande frequenti. */
  comeSiImpara: string;
}

export const TABELLINE: Record<NumeroTabellina, SchedaTabellina> = {
  2: {
    carattere: "È la prima che si impara: moltiplicare per 2 vuol dire fare il doppio.",
    trucchi: [
      "È il doppio: 2 × 7 è 7 + 7 = 14.",
      "I risultati sono tutti pari e finiscono sempre con 0, 2, 4, 6 oppure 8.",
      "Si può contare di due in due, anche sulle dita: 2, 4, 6, 8, 10…",
    ],
    comeSiImpara: "Pensando al doppio: 2 × 6 è 6 + 6 = 12. Poi si conta di due in due ad alta voce, e si controlla che ogni risultato sia un numero pari.",
  },
  3: {
    carattere: "Si conta di tre in tre: 3, 6, 9, 12…",
    trucchi: [
      "Si conta di tre in tre, battendo le mani a ogni numero: 3, 6, 9, 12, 15…",
      "È il doppio più una volta: 3 × 6 è 6 + 6 + 6 = 18.",
      "Se sommi le cifre di un risultato ottieni sempre 3, 6 o 9: 27 → 2 + 7 = 9, 24 → 2 + 4 = 6.",
    ],
    comeSiImpara: "Contando di tre in tre con un ritmo (le mani, i passi) e pensando a «il doppio più una volta»: 3 × 7 è 14 + 7 = 21. La prova delle cifre (2 + 1 = 3) dice se il risultato può essere giusto.",
  },
  4: {
    carattere: "È il doppio del doppio: chi sa la tabellina del 2 ha già fatto metà strada.",
    trucchi: [
      "È il doppio del doppio: 4 × 7 → il doppio di 7 è 14, il doppio di 14 è 28.",
      "I risultati sono tutti pari.",
      "Ogni risultato è il doppio di quello della tabellina del 2: 2 × 6 = 12, quindi 4 × 6 = 24.",
    ],
    comeSiImpara: "Facendo il doppio due volte: 4 × 8 → 16 → 32. Funziona con tutti i numeri della tabellina, ed è più facile che impararla a memoria.",
  },
  5: {
    carattere: "La più regolare di tutte: i risultati finiscono sempre per 5 o per 0.",
    trucchi: [
      "I risultati finiscono sempre per 5 (numeri dispari) o per 0 (numeri pari).",
      "È la metà della tabellina del 10: 5 × 8 → 8 × 10 = 80, la metà è 40.",
      "Si conta come l'orologio: ogni numero sul quadrante vale 5 minuti, e alle 4 sono passati 5 × 4 = 20 minuti.",
    ],
    comeSiImpara: "Contando di cinque in cinque, come i minuti dell'orologio, e ricordando che il risultato finisce sempre con 5 o con 0. Per i numeri grandi si fa per 10 e poi la metà: 5 × 6 = 60 : 2 = 30.",
  },
  6: {
    carattere: "È il doppio della tabellina del 3, e con i numeri pari ha un trucco tutto suo.",
    trucchi: [
      "È il doppio della tabellina del 3: 3 × 7 = 21, quindi 6 × 7 = 42.",
      "Con i numeri pari il risultato finisce con lo stesso numero: 6 × 2 = 12, 6 × 4 = 24, 6 × 6 = 36, 6 × 8 = 48.",
      "È 5 volte più una volta: 6 × 7 → 5 × 7 = 35, più 7 fa 42.",
    ],
    comeSiImpara: "Partendo dalla tabellina del 5, che è facile, e aggiungendo una volta il numero: 6 × 8 → 40 + 8 = 48. Con i pari si controlla l'ultima cifra: 6 × 8 deve finire con 8.",
  },
  7: {
    carattere: "Per molti è la più difficile da ricordare, ma ne restano da imparare solo quattro.",
    trucchi: [
      "È 5 volte più 2 volte: 7 × 6 → 5 × 6 = 30 e 2 × 6 = 12, insieme fanno 42.",
      "Quella che si dimentica di più si ricorda in fila: 5, 6, 7, 8 → 56 = 7 × 8.",
      "Le altre si sanno già: 7 × 3 è 3 × 7 = 21, dalla tabellina del 3.",
    ],
    comeSiImpara: "Usando quello che si sa già: 7 × 1, 2, 3, 4, 5 e 6 si conoscono dalle tabelline di prima (7 × 4 è 4 × 7). Restano 7 × 7 = 49, 7 × 8 = 56, 7 × 9 = 63 e 7 × 10 = 70; per queste aiuta il trucco «5 volte più 2 volte».",
  },
  8: {
    carattere: "È il doppio, del doppio, del doppio: tre volte la tabellina del 2.",
    trucchi: [
      "È il doppio del doppio del doppio: 8 × 6 → 12 → 24 → 48.",
      "È 10 volte meno 2 volte: 8 × 7 → 70 − 14 = 56.",
      "I risultati sono tutti pari, e scendono di 2 nelle unità: 8, 16, 24, 32, 40 (8, 6, 4, 2, 0).",
    ],
    comeSiImpara: "Facendo il doppio tre volte, oppure «per 10 meno 2 volte»: 8 × 9 → 90 − 18 = 72. Della tabellina dell'8 ne restano da imparare solo tre: 8 × 8, 8 × 9 e 8 × 10.",
  },
  9: {
    carattere: "Ha il trucco più famoso di tutti: si fa con le dita delle mani.",
    trucchi: [
      "Con le dita: apri le mani e abbassa il dito del numero (per 9 × 4 il quarto). Le dita a sinistra sono le decine, quelle a destra le unità: 3 e 6, cioè 36.",
      "È 10 volte meno una volta: 9 × 7 → 70 − 7 = 63.",
      "Se sommi le cifre del risultato ottieni sempre 9: 63 → 6 + 3 = 9.",
    ],
    comeSiImpara: "Con il trucco delle dita, che funziona da 9 × 1 a 9 × 10, oppure «per 10 meno una volta»: 9 × 6 → 60 − 6 = 54. La prova delle cifre (5 + 4 = 9) dice se è giusto.",
  },
  10: {
    carattere: "La più facile: basta aggiungere uno zero.",
    trucchi: [
      "Si aggiunge uno zero in fondo: 10 × 7 = 70.",
      "È la tabellina dell'1 con lo zero: 1, 2, 3 → 10, 20, 30.",
      "Serve per le altre: la tabellina del 5 è la sua metà, quella del 9 è «per 10 meno una volta».",
    ],
    comeSiImpara: "Aggiungendo uno zero al numero: 10 × 6 = 60. È la più facile, ed è anche quella che aiuta a fare le altre (il 5 e il 9).",
  },
};

/** Lo stesso testo nella pagina e nel JSON-LD, parola per parola. */
export function faqTabellina(n: NumeroTabellina): { domanda: string; risposta: string }[] {
  const del = delNumero(n);
  return [
    {
      domanda: `Quali sono i risultati della tabellina ${del}?`,
      risposta: `La tabellina ${del} è: ${risultati(n).join(", ")}. Sono i risultati di ${n} × 1, ${n} × 2 e così via fino a ${n} × 10.`,
    },
    { domanda: `Come si impara la tabellina ${del}?`, risposta: TABELLINE[n].comeSiImpara },
    {
      domanda: `A che età si impara la tabellina ${del}?`,
      risposta:
        "Di solito tra la seconda e la terza elementare, cioè tra i 7 e gli 8 anni. Le Indicazioni Nazionali per la scuola primaria chiedono di conoscere con sicurezza le tabelline fino a 10 entro la fine della classe terza.",
    },
  ];
}
