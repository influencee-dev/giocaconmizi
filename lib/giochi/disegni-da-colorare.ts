/**
 * I disegni da colorare da stampare (/disegni-da-colorare), 4/12/2026,
 * docs/piano-seo.md cantiere 9: «disegni da colorare da stampare» 40.500
 * ricerche al mese, difficoltà 15 (Ubersuggest, novembre 2026).
 *
 * Sono i disegni del gioco «Colora con Mizi» (games/colora-con-mizi/disegni.ts),
 * disegnati da noi, a contorni neri su bianco. I file in public/stampabili/ li
 * crea `npx tsx scripts/disegni-da-colorare.ts`: anteprima .webp, PDF A4 per
 * disegno e tutti.pdf. Un disegno nuovo nel gioco = una riga qui e lo script.
 */

export const PERCORSO_DISEGNI_DA_COLORARE = "/disegni-da-colorare";
export const CARTELLA_STAMPABILI = "/stampabili";

export interface DisegnoDaColorare {
  slug: string;
  /** L'id del disegno nel gioco «Colora con Mizi». */
  gioco: string;
  titolo: string;
  /** Testo alternativo dell'anteprima: cosa c'è nel disegno. */
  alt: string;
  /** Per chi è più adatto, a occhio: quante zone piccole ha. */
  eta: string;
}

export const DISEGNI_DA_COLORARE: DisegnoDaColorare[] = [
  { slug: "pinguino-mizi", gioco: "mizi", titolo: "Mizi, il pinguino", alt: "Mizi, il pinguino di Giocamizi, con la sciarpa e un cuore sulla pancia, da colorare", eta: "dai 3 anni" },
  { slug: "torta-di-compleanno", gioco: "torta", titolo: "La torta di compleanno", alt: "Torta di compleanno a due piani con tre candeline e un cuore, sul piatto, da colorare", eta: "dai 3 anni" },
  { slug: "casa", gioco: "casa", titolo: "La casa", alt: "Casa con il tetto a punta, due finestre e la porta, un albero, una nuvola e il sole, da colorare", eta: "dai 3 anni" },
  { slug: "pesce", gioco: "pesce", titolo: "Il pesce", alt: "Pesce a righe con le bolle, un'alga e una stella marina sul fondo del mare, da colorare", eta: "dai 3 anni" },
  { slug: "farfalla", gioco: "farfalla", titolo: "La farfalla", alt: "Farfalla con le antenne e quattro ali a pallini, da colorare", eta: "dai 3 anni" },
  { slug: "razzo", gioco: "razzo", titolo: "Il razzo", alt: "Razzo con l'oblò tra la luna e le stelle, da colorare", eta: "dai 3 anni" },
];
