/**
 * Unisci i puntini da stampare (/unisci-i-puntini-da-stampare), 16/12/2026,
 * docs/piano-seo.md cantiere 9: «unisci i puntini da stampare pdf», 880 ricerche
 * al mese, difficoltà 19 (Ubersuggest, novembre 2026).
 *
 * Le prime cinque figure sono quelle del gioco «Unisci i puntini»
 * (games/unisci-i-puntini/figure.ts); il cuore e l'albero di Natale sono in più,
 * solo da stampare, con più puntini per i bambini più grandi. Disegni nostri.
 * I file in public/stampabili/ li crea `npx tsx scripts/puntini-da-stampare.ts`:
 * anteprima .webp, PDF A4 per figura e puntini-tutti.pdf. Una figura nuova =
 * una riga qui e lo script.
 */
import { FIGURE } from "@/games/unisci-i-puntini/figure";

export const PERCORSO_PUNTINI_DA_STAMPARE = "/unisci-i-puntini-da-stampare";

export interface PuntiniDaStampare {
  slug: string;
  titolo: string;
  /** Testo alternativo dell'anteprima: cosa viene fuori unendo i puntini. */
  alt: string;
  eta: string;
  punti: [number, number][];
  chiusa: boolean;
}

const delGioco = (nome: string) => {
  const f = FIGURE.find((x) => x.nome === nome);
  if (!f) throw new Error(`figura sconosciuta: ${nome}`);
  return { punti: f.punti, chiusa: Boolean(f.chiusa) };
};

export const PUNTINI_DA_STAMPARE: PuntiniDaStampare[] = [
  { slug: "stella", titolo: "La stella", alt: "Dieci puntini numerati da unire: viene fuori una stella a cinque punte", eta: "dai 4 anni · 10 puntini", ...delGioco("una stella") },
  { slug: "casa", titolo: "La casa", alt: "Nove puntini numerati da unire: viene fuori una casa con il tetto a punta e la porta", eta: "dai 4 anni · 9 puntini", ...delGioco("una casa") },
  { slug: "pesce", titolo: "Il pesce", alt: "Nove puntini numerati da unire: viene fuori un pesce con la coda", eta: "dai 4 anni · 9 puntini", ...delGioco("un pesce") },
  { slug: "barca", titolo: "La barca a vela", alt: "Dieci puntini numerati da unire: viene fuori una barca a vela", eta: "dai 4 anni · 10 puntini", ...delGioco("una barca") },
  { slug: "razzo", titolo: "Il razzo", alt: "Undici puntini numerati da unire: viene fuori un razzo con le alette", eta: "dai 5 anni · 11 puntini", ...delGioco("un razzo") },
  {
    slug: "cuore",
    titolo: "Il cuore",
    alt: "Dodici puntini numerati da unire: viene fuori un cuore",
    eta: "dai 5 anni · 12 puntini",
    chiusa: true,
    punti: [
      [50, 90], [30, 72], [14, 52], [10, 34], [18, 18], [34, 12],
      [50, 26], [66, 12], [82, 18], [90, 34], [86, 52], [70, 72],
    ],
  },
  {
    slug: "albero-di-natale",
    titolo: "L'albero di Natale",
    alt: "Quindici puntini numerati da unire: viene fuori un albero di Natale a tre piani con il tronco",
    eta: "dai 6 anni · 15 puntini",
    chiusa: true,
    punti: [
      [42, 94], [42, 82], [18, 82], [36, 64], [22, 64], [40, 46], [26, 46], [50, 8],
      [74, 46], [60, 46], [78, 64], [64, 64], [82, 82], [58, 82], [58, 94],
    ],
  },
];
