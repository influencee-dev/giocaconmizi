import type { Disegno } from "@/games/colora-con-mizi/disegni";

/**
 * I disegni di «Colora il Natale». Dal 6/12/2026 sono i disegni veri a linee
 * nere fatti con ChatGPT per Giocamizi (gli stessi di /natale/disegni-da-colorare,
 * in public/disegni-natale/): il secchiello riempie le zone chiuse dalle linee.
 * Scelti i sei con le zone più grandi, adatti anche ai più piccoli; in ordine
 * dal più semplice. Le istruzioni stanno nel copione della voce (content/voce-mizi.json).
 */
export const DISEGNI_NATALE: Disegno[] = [
  {
    id: "albero-di-natale",
    nome: "l'albero di Natale",
    istruzione: "Coloriamo l'albero di Natale, con la stella, le palline e i regali!",
    immagine: "/disegni-natale/albero-di-natale.webp",
    parti: [],
  },
  {
    id: "pupazzo-di-neve",
    nome: "il pupazzo di neve",
    istruzione: "Coloriamo il pupazzo di neve, con il cappello e la sciarpa!",
    immagine: "/disegni-natale/pupazzo-di-neve.webp",
    parti: [],
  },
  {
    id: "renna",
    nome: "la renna",
    istruzione: "Coloriamo la renna, con la sciarpa e il campanellino!",
    immagine: "/disegni-natale/renna.webp",
    parti: [],
  },
  {
    id: "babbo-natale",
    nome: "Babbo Natale",
    istruzione: "Coloriamo Babbo Natale, con il suo sacco pieno di regali!",
    immagine: "/disegni-natale/babbo-natale.webp",
    parti: [],
  },
  {
    id: "slitta",
    nome: "la slitta",
    istruzione: "Coloriamo la slitta carica di regali!",
    immagine: "/disegni-natale/slitta.webp",
    parti: [],
  },
  {
    id: "angioletto",
    nome: "l'angioletto",
    istruzione: "Coloriamo l'angioletto con la stella!",
    immagine: "/disegni-natale/angioletto.webp",
    parti: [],
  },
];
