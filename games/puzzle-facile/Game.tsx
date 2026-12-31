"use client";

import { Puzzle, type DisegnoPuzzle } from "@/games/_engine/Puzzle";
import type { NomeFigura } from "@/games/_engine/arte";
import type { GameProps } from "@/games/_engine/tipi";
import { scenaPuzzle, type NomeSfondo } from "./scene";

/**
 * Puzzle facile (3–5 anni).
 * Il disegno è tagliato a pezzi: il posto che aspetta si illumina e si tocca
 * il pezzo che ci va (niente da trascinare). I pezzi passano da due a quattro
 * a tre anni, fino a nove a cinque; il disegno intero resta in trasparenza
 * come guida — a tre anni serve vedere il modello.
 */

const FIGURE: { figura: NomeFigura; sfondo: NomeSfondo; nome: string }[] = [
  { figura: "razzo", sfondo: "spazio", nome: "il razzo" },
  { figura: "casa", sfondo: "prato", nome: "la casa" },
  { figura: "albero", sfondo: "prato", nome: "l'albero" },
  { figura: "fiore", sfondo: "prato", nome: "il fiore" },
  { figura: "macchina", sfondo: "prato", nome: "la macchina" },
  { figura: "barca", sfondo: "mare", nome: "la barca" },
  { figura: "pesce", sfondo: "fondale", nome: "il pesce" },
  { figura: "torta", sfondo: "festa", nome: "la torta" },
];

/** I disegni del puzzle: otto, cinque a partita. Le lodi stanno nel copione della voce. */
export const DISEGNI: DisegnoPuzzle[] = FIGURE.map(({ figura, sfondo, nome }) => ({
  id: figura,
  scena: scenaPuzzle(figura, sfondo),
  premio: `Evviva! È ${nome}.`,
}));

export default function Game(props: GameProps) {
  return <Puzzle titolo="Puzzle facile" disegni={DISEGNI} {...props} />;
}
