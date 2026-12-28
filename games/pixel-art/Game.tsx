"use client";

import { PixelArt, type Quadro } from "@/games/_engine/PixelArt";
import type { GameProps } from "@/games/_engine/tipi";

/**
 * Pixel art (4–9 anni).
 * Colorare seguendo un codice: dalla riga da copiare (4-5 anni), a «quanti
 * quadretti di fila» (6), alle coordinate tipo B3 (dai 7). È il primo momento
 * in cui "una posizione si può scrivere", la stessa idea che c'è dietro un
 * foglio di calcolo o un array.
 *
 * Dal 28/12/2026 due mazzi, ognuno dal disegno più semplice al più ricco: i
 * piccoli su un foglio 6×6 (quadretti grandi per dita piccole), gli altri su
 * otto colonne. Ogni partita ne pesca alcuni e «Ancora» porta prima quelli non
 * usciti. Il nome di ogni disegno è una frase del copione («Evviva! È un
 * cuore.»): un disegno nuovo = una frase da registrare.
 */

const PICCOLI: Quadro[] = [
  {
    nome: "un cuore",
    legenda: { r: "rosso" },
    righe: [
      ".r..r.",
      "rrrrrr",
      "rrrrrr",
      "rrrrrr",
      ".rrrr.",
      "..rr..",
    ],
  },
  {
    nome: "un sole",
    legenda: { g: "giallo" },
    righe: [
      "g.gg.g",
      ".gggg.",
      "gggggg",
      "gggggg",
      ".gggg.",
      "g.gg.g",
    ],
  },
  {
    nome: "un pesce",
    legenda: { a: "arancione", n: "nero" },
    righe: [
      "......",
      ".aa..a",
      "anaaaa",
      "aaaaaa",
      ".aa..a",
      "......",
    ],
  },
  {
    nome: "una barca",
    legenda: { a: "azzurro", m: "marrone" },
    righe: [
      "..a...",
      "..aa..",
      "..aaa.",
      "..m...",
      "mmmmmm",
      ".mmmm.",
    ],
  },
  {
    nome: "una mela",
    legenda: { r: "rosso", v: "verde", m: "marrone" },
    righe: [
      "..mv..",
      ".rrrr.",
      "rrrrrr",
      "rrrrrr",
      "rrrrrr",
      ".rrrr.",
    ],
  },
  {
    nome: "una casa",
    legenda: { r: "rosso", g: "giallo", m: "marrone" },
    righe: [
      "..rr..",
      ".rrrr.",
      "rrrrrr",
      ".gggg.",
      ".gmmg.",
      ".gmmg.",
    ],
  },
  {
    nome: "un fiore",
    legenda: { p: "rosa", g: "giallo", v: "verde" },
    righe: [
      "..pp..",
      ".pggp.",
      ".pggp.",
      "..pp..",
      "..v...",
      ".vv...",
    ],
  },
];

const QUADRI: Quadro[] = [
  {
    nome: "un cuore",
    legenda: { r: "rosso" },
    righe: [
      ".rr..rr.",
      "rrrrrrrr",
      "rrrrrrrr",
      ".rrrrrr.",
      "..rrrr..",
      "...rr...",
    ],
  },
  {
    nome: "una stella",
    legenda: { g: "giallo" },
    righe: [
      "...gg...",
      "...gg...",
      "gggggggg",
      ".gggggg.",
      "..gggg..",
      ".gg..gg.",
    ],
  },
  {
    nome: "un albero",
    legenda: { v: "verde", m: "marrone" },
    righe: [
      "...vv...",
      "..vvvv..",
      ".vvvvvv.",
      "vvvvvvvv",
      "...mm...",
      "...mm...",
    ],
  },
  {
    nome: "un pesce",
    legenda: { a: "arancione", n: "nero" },
    righe: [
      "........",
      "..aaa..a",
      ".aaaaaaa",
      "anaaaaaa",
      ".aaaaaaa",
      "..aaa..a",
    ],
  },
  {
    nome: "un fungo",
    legenda: { r: "rosso", b: "bianco", m: "marrone" },
    righe: [
      "..rrrr..",
      ".rrbrrr.",
      "rbrrrrbr",
      "rrrrrrrr",
      "...mm...",
      "..mmmm..",
    ],
  },
  {
    nome: "una farfalla",
    legenda: { v: "viola", p: "rosa", n: "nero" },
    righe: [
      "vv....vv",
      "vvvnnvvv",
      "vpvnnvpv",
      "vvvnnvvv",
      ".ppnnpp.",
      ".pp..pp.",
    ],
  },
  {
    nome: "un razzo",
    legenda: { r: "rosso", g: "grigio", z: "azzurro", o: "arancione" },
    righe: [
      "...rr...",
      "..rrrr..",
      "..gggg..",
      "..gzzg..",
      "..gggg..",
      ".rggggr.",
      ".r.oo.r.",
      "...oo...",
    ],
  },
  {
    nome: "Mizi",
    legenda: { n: "nero", b: "bianco", a: "arancione" },
    righe: [
      "..nnnn..",
      ".nnnnnn.",
      ".nbnnbn.",
      "..naan..",
      ".nbbbbn.",
      ".nbbbbn.",
      "..n..n..",
    ],
  },
];

export default function Game(props: GameProps) {
  return <PixelArt titolo="Pixel art" quadri={QUADRI} perPartita={5} quadriPiccoli={PICCOLI} perPartitaPiccoli={4} {...props} />;
}
