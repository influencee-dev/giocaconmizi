"use client";

import { Puntini } from "@/games/_engine/Puntini";
import { FIGURE } from "./figure";
import type { GameProps } from "@/games/_engine/tipi";

/**
 * Unisci i puntini (5–7 anni).
 * La sequenza numerica 1–20 diventa un disegno. Ogni numero toccato viene
 * detto a voce: si conta ad alta voce mentre si disegna.
 */

export default function Game(props: GameProps) {
  return <Puntini titolo="Unisci i puntini" figure={FIGURE} {...props} />;
}
