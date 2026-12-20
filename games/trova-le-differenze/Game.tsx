"use client";

import { Differenze, type Scena } from "@/games/_engine/Differenze";
import type { GameProps } from "@/games/_engine/tipi";

/**
 * Trova le differenze (5–8 anni).
 * Due scene quasi uguali, disegnate in SVG. Le differenze sono aggiunte o
 * sostituzioni ben visibili: l'obiettivo è l'attenzione, non l'acutezza visiva.
 *
 * 19/12/2026: otto scene, quattro per partita (pescate a caso; «Ancora» dà le
 * altre quattro). Le quattro nuove hanno anche le sostituzioni: la stessa cosa
 * c'è in tutte e due le immagini, ma cambia colore o forma.
 */

const SCENE: Scena[] = [
  {
    // Un prato con l'albero
    nome: "prato",
    sfondo: (
      <>
        <rect x="0" y="0" width="100" height="60" fill="#DFF1FB" />
        <rect x="0" y="44" width="100" height="16" fill="#B9E3B0" />
        <rect x="30" y="28" width="5" height="18" fill="#7A5238" />
        <circle cx="32.5" cy="24" r="12" fill="#4CAF6D" />
        <rect x="62" y="30" width="20" height="16" fill="#F9C846" />
        <path d="M60 30 L72 20 L84 30 Z" fill="#E8474B" />
      </>
    ),
    differenze: [
      { id: "sole", x: 88, y: 12, disegno: <circle cx="88" cy="12" r="7" fill="#F9C846" /> },
      { id: "porta", x: 72, y: 40, disegno: <rect x="68" y="36" width="8" height="10" fill="#7A5238" /> },
      { id: "fiore", x: 15, y: 48, disegno: <circle cx="15" cy="48" r="3" fill="#F28AB2" /> },
      { id: "nuvola", x: 22, y: 12, disegno: <ellipse cx="22" cy="12" rx="10" ry="5" fill="#FFFFFF" /> },
      { id: "uccello", x: 52, y: 14, disegno: <path d="M48 14 Q52 10 56 14" stroke="#1F2430" strokeWidth="1.5" fill="none" /> },
    ],
  },
  {
    // Il mare
    nome: "mare",
    sfondo: (
      <>
        <rect x="0" y="0" width="100" height="30" fill="#DFF1FB" />
        <rect x="0" y="30" width="100" height="30" fill="#8FD3F0" />
        <path d="M42 8 L42 30 L62 30 L62 22 Z" fill="#FFFFFF" stroke="#B9C0CC" strokeWidth="1" />
        <rect x="40" y="6" width="2" height="26" fill="#7A5238" />
      </>
    ),
    differenze: [
      { id: "pesce", x: 20, y: 44, disegno: <ellipse cx="20" cy="44" rx="6" ry="4" fill="#F59A23" /> },
      { id: "gabbiano", x: 76, y: 12, disegno: <path d="M70 12 Q76 7 82 12" stroke="#1F2430" strokeWidth="1.5" fill="none" /> },
      { id: "isola", x: 88, y: 32, disegno: <ellipse cx="88" cy="32" rx="9" ry="3.5" fill="#F0DDA0" /> },
      { id: "onda", x: 34, y: 50, disegno: <path d="M26 50 Q30 46 34 50 Q38 54 42 50" stroke="#FFFFFF" strokeWidth="1.5" fill="none" /> },
      { id: "nuvoletta", x: 14, y: 10, disegno: <ellipse cx="14" cy="10" rx="8" ry="4" fill="#FFFFFF" /> },
    ],
  },
  {
    // La cameretta
    nome: "cameretta",
    sfondo: (
      <>
        <rect x="0" y="0" width="100" height="60" fill="#FDF3E2" />
        <rect x="0" y="46" width="100" height="14" fill="#E4CBA8" />
        <rect x="10" y="24" width="30" height="22" rx="2" fill="#9B6DD6" />
        <rect x="14" y="28" width="22" height="6" fill="#FFFFFF" />
        <rect x="62" y="18" width="26" height="28" rx="2" fill="#3DB5E6" />
      </>
    ),
    differenze: [
      { id: "lampada", x: 52, y: 12, disegno: <path d="M46 16 L58 16 L52 8 Z" fill="#F9C846" /> },
      { id: "palla", x: 50, y: 42, disegno: <circle cx="50" cy="42" r="5" fill="#F28AB2" /> },
      { id: "quadro", x: 50, y: 22, disegno: <rect x="44" y="18" width="12" height="9" fill="#4CAF6D" /> },
      { id: "tappeto", x: 26, y: 52, disegno: <ellipse cx="26" cy="52" rx="14" ry="4" fill="#E8474B" /> },
      { id: "libro", x: 74, y: 40, disegno: <rect x="70" y="37" width="9" height="6" fill="#F59A23" /> },
    ],
  },
  {
    // Il cielo di notte
    nome: "notte",
    sfondo: (
      <>
        <rect x="0" y="0" width="100" height="60" fill="#2A3352" />
        <rect x="0" y="48" width="100" height="12" fill="#1F2430" />
        <circle cx="78" cy="14" r="8" fill="#F9C846" />
        <path d="M20 48 L32 30 L44 48 Z" fill="#3C4664" />
      </>
    ),
    differenze: [
      { id: "stella1", x: 14, y: 14, disegno: <circle cx="14" cy="14" r="1.8" fill="#FFFFFF" /> },
      { id: "stella2", x: 48, y: 10, disegno: <circle cx="48" cy="10" r="1.8" fill="#FFFFFF" /> },
      { id: "stella3", x: 60, y: 28, disegno: <circle cx="60" cy="28" r="1.8" fill="#FFFFFF" /> },
      { id: "razzo", x: 88, y: 40, disegno: <path d="M88 34 Q92 40 88 46 Q84 40 88 34 Z" fill="#E8474B" /> },
      { id: "montagna", x: 66, y: 46, disegno: <path d="M56 48 L66 34 L76 48 Z" fill="#3C4664" /> },
    ],
  },
  {
    // Il parco giochi
    nome: "parco",
    sfondo: (
      <>
        <rect x="0" y="0" width="100" height="60" fill="#DFF1FB" />
        <rect x="0" y="46" width="100" height="14" fill="#B9E3B0" />
        <rect x="18" y="20" width="2" height="28" fill="#7A5238" />
        <rect x="40" y="20" width="2" height="28" fill="#7A5238" />
        <rect x="18" y="19" width="24" height="2" fill="#7A5238" />
        <line x1="26" y1="21" x2="26" y2="38" stroke="#1F2430" strokeWidth="0.8" />
        <line x1="34" y1="21" x2="34" y2="38" stroke="#1F2430" strokeWidth="0.8" />
        <path d="M56 46 L56 24 L62 24 L76 46 Z" fill="#3DB5E6" />
        <rect x="54" y="22" width="10" height="3" fill="#F59A23" />
      </>
    ),
    differenze: [
      { id: "palloncino", x: 84, y: 14, disegno: <><ellipse cx="84" cy="12" rx="4" ry="5" fill="#E8474B" /><line x1="84" y1="17" x2="84" y2="26" stroke="#1F2430" strokeWidth="0.6" /></> },
      {
        id: "altalena",
        x: 30,
        y: 39,
        disegno: <rect x="24" y="37" width="12" height="3" rx="1" fill="#3DB5E6" />,
        disegnoOriginale: <rect x="24" y="37" width="12" height="3" rx="1" fill="#E8474B" />,
      },
      { id: "secchiello", x: 50, y: 52, disegno: <path d="M46 49 L54 49 L52.5 56 L47.5 56 Z" fill="#F9C846" /> },
      { id: "nuvola", x: 12, y: 9, disegno: <ellipse cx="12" cy="9" rx="8" ry="4" fill="#FFFFFF" /> },
      {
        id: "fiore",
        x: 88,
        y: 50,
        disegno: <><line x1="88" y1="50" x2="88" y2="56" stroke="#4CAF6D" strokeWidth="1" /><circle cx="88" cy="49" r="3" fill="#F9C846" /></>,
        disegnoOriginale: <><line x1="88" y1="50" x2="88" y2="56" stroke="#4CAF6D" strokeWidth="1" /><circle cx="88" cy="49" r="3" fill="#F28AB2" /></>,
      },
    ],
  },
  {
    // La cucina
    nome: "cucina",
    sfondo: (
      <>
        <rect x="0" y="0" width="100" height="60" fill="#FDF3E2" />
        <rect x="0" y="42" width="100" height="18" fill="#C9A27E" />
        <rect x="0" y="40" width="100" height="3" fill="#A87F5C" />
        <rect x="72" y="6" width="20" height="16" fill="#DFF1FB" stroke="#FFFFFF" strokeWidth="1.5" />
      </>
    ),
    differenze: [
      {
        id: "mela",
        x: 14,
        y: 36,
        disegno: <circle cx="14" cy="36" r="4" fill="#4CAF6D" />,
        disegnoOriginale: <circle cx="14" cy="36" r="4" fill="#E8474B" />,
      },
      { id: "tazza", x: 32, y: 36, disegno: <><rect x="29" y="33" width="6" height="7" rx="1" fill="#3DB5E6" /><path d="M35 35 Q38 36.5 35 38" stroke="#3DB5E6" strokeWidth="1" fill="none" /></> },
      { id: "orologio", x: 46, y: 14, disegno: <><circle cx="46" cy="14" r="6" fill="#FFFFFF" stroke="#1F2430" strokeWidth="1" /><path d="M46 10 L46 14 L49 14" stroke="#1F2430" strokeWidth="0.8" fill="none" /></> },
      { id: "pane", x: 62, y: 37, disegno: <ellipse cx="62" cy="37" rx="7" ry="3.5" fill="#E0A45A" /> },
      {
        id: "vaso",
        x: 84,
        y: 33,
        disegno: <><rect x="81" y="32" width="6" height="8" rx="1" fill="#F59A23" /><circle cx="84" cy="28" r="3" fill="#F28AB2" /></>,
        disegnoOriginale: <><rect x="81" y="32" width="6" height="8" rx="1" fill="#9B6DD6" /><circle cx="84" cy="28" r="3" fill="#F28AB2" /></>,
      },
    ],
  },
  {
    // Il fondale del mare
    nome: "fondale",
    sfondo: (
      <>
        <rect x="0" y="0" width="100" height="60" fill="#5BBEE8" />
        <rect x="0" y="50" width="100" height="10" fill="#F0DDA0" />
        <path d="M40 50 Q38 42 41 36 Q44 42 42 50 Z" fill="#4CAF6D" />
      </>
    ),
    differenze: [
      {
        id: "pesce",
        x: 22,
        y: 22,
        disegno: <><ellipse cx="22" cy="22" rx="7" ry="4" fill="#9B6DD6" /><path d="M29 22 L34 18 L34 26 Z" fill="#9B6DD6" /></>,
        disegnoOriginale: <><ellipse cx="22" cy="22" rx="7" ry="4" fill="#F59A23" /><path d="M29 22 L34 18 L34 26 Z" fill="#F59A23" /></>,
      },
      { id: "stella-marina", x: 68, y: 53, disegno: <path d="M68 48 L69.5 52 L73.5 52 L70.3 54.5 L71.5 58.5 L68 56 L64.5 58.5 L65.7 54.5 L62.5 52 L66.5 52 Z" fill="#E8474B" /> },
      { id: "bolle", x: 52, y: 14, disegno: <><circle cx="51" cy="18" r="2" fill="none" stroke="#FFFFFF" strokeWidth="0.8" /><circle cx="53" cy="12" r="1.5" fill="none" stroke="#FFFFFF" strokeWidth="0.8" /><circle cx="51" cy="8" r="1" fill="none" stroke="#FFFFFF" strokeWidth="0.8" /></> },
      { id: "conchiglia", x: 18, y: 53, disegno: <path d="M14 55 Q18 47 22 55 Z" fill="#F28AB2" /> },
      {
        id: "alga",
        x: 86,
        y: 40,
        disegno: <path d="M85 50 Q82 40 86 30 Q90 40 87 50 Z" fill="#4CAF6D" />,
        disegnoOriginale: <path d="M85 50 Q83 46 86 42 Q89 46 87 50 Z" fill="#4CAF6D" />,
      },
    ],
  },
  {
    // La neve
    nome: "neve",
    sfondo: (
      <>
        <rect x="0" y="0" width="100" height="60" fill="#CFE6F5" />
        <rect x="0" y="44" width="100" height="16" fill="#FFFFFF" />
        <circle cx="30" cy="40" r="9" fill="#FFFFFF" stroke="#B9C0CC" strokeWidth="0.6" />
        <circle cx="30" cy="27" r="6" fill="#FFFFFF" stroke="#B9C0CC" strokeWidth="0.6" />
        <path d="M30 27 L35 28 L30 29 Z" fill="#F59A23" />
      </>
    ),
    differenze: [
      {
        id: "sciarpa",
        x: 30,
        y: 34,
        disegno: <rect x="24" y="32" width="12" height="3" rx="1.5" fill="#3DB5E6" />,
        disegnoOriginale: <rect x="24" y="32" width="12" height="3" rx="1.5" fill="#E8474B" />,
      },
      { id: "cappello", x: 30, y: 16, disegno: <><rect x="26" y="20" width="8" height="1.5" fill="#1F2430" /><rect x="27.5" y="14" width="5" height="6" fill="#1F2430" /></> },
      { id: "abete", x: 70, y: 36, disegno: <><path d="M70 24 L77 40 L63 40 Z" fill="#2F8F57" /><rect x="69" y="40" width="2" height="4" fill="#7A5238" /></> },
      { id: "fiocco", x: 52, y: 12, disegno: <path d="M52 7 L52 17 M47.7 9.5 L56.3 14.5 M47.7 14.5 L56.3 9.5" stroke="#5B8DB8" strokeWidth="1.2" /> },
      {
        id: "regalo",
        x: 88,
        y: 50,
        disegno: <><rect x="84" y="46" width="8" height="8" fill="#9B6DD6" /><rect x="87.3" y="46" width="1.4" height="8" fill="#F9C846" /></>,
        disegnoOriginale: <><rect x="84" y="46" width="8" height="8" fill="#4CAF6D" /><rect x="87.3" y="46" width="1.4" height="8" fill="#F9C846" /></>,
      },
    ],
  },
];

export default function Game(props: GameProps) {
  return <Differenze titolo="Trova le differenze" scene={SCENE} perPartita={4} {...props} />;
}
