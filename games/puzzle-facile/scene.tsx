import type { ReactNode } from "react";
import { Disegno, type NomeFigura } from "@/games/_engine/arte";

/**
 * Gli sfondi dei disegni del puzzle (31/12/2026), in un quadrato di lato 100.
 *
 * Una figura da sola su fondo bianco dava pezzi vuoti o quasi (la punta del
 * razzo, il cielo sopra la barca) e il razzo bianco non si vedeva: un pezzo
 * vuoto non si può mettere ragionando. Ogni sfondo ha una cosa diversa in
 * ognuna delle nove zone (tre per tre), così nessun pezzo è uguale a un altro.
 * Solo tinte piatte: niente sfumature con un id, che nei ritagli si ripeterebbe.
 */

function Stella({ x, y, r = 2.2 }: { x: number; y: number; r?: number }) {
  return <path d={`M${x} ${y - r} L${x + r * 0.35} ${y - r * 0.35} L${x + r} ${y} L${x + r * 0.35} ${y + r * 0.35} L${x} ${y + r} L${x - r * 0.35} ${y + r * 0.35} L${x - r} ${y} L${x - r * 0.35} ${y - r * 0.35} Z`} fill="#FFE27A" />;
}

function Nuvoletta({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#FFFFFF">
      <circle cx="-6" cy="1" r="5" />
      <circle cx="0" cy="-2" r="6.5" />
      <circle cx="7" cy="1" r="4.5" />
      <rect x="-6" y="1" width="13" height="5" />
    </g>
  );
}

const PRATO = (
  <>
    <rect width="100" height="100" fill="#CDEBFA" />
    <path d="M0 80 Q25 72 50 79 Q75 86 100 76 L100 100 L0 100 Z" fill="#8BCB6B" />
    <path d="M0 90 Q30 84 60 91 Q80 95 100 89 L100 100 L0 100 Z" fill="#6FB552" />
    {/* in alto: sole, uccellino, nuvola */}
    <circle cx="13" cy="13" r="8" fill="#F9C846" />
    <path d="M13 1 V4 M13 22 V25 M1 13 H4 M22 13 H25 M4.5 4.5 L6.6 6.6 M19.4 19.4 L21.5 21.5 M21.5 4.5 L19.4 6.6 M4.5 21.5 L6.6 19.4" stroke="#F9C846" strokeWidth="2" strokeLinecap="round" />
    <path d="M44 7 Q47 3 50 7 Q53 3 56 7" stroke="#4A5568" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <Nuvoletta x={85} y={13} />
    {/* in mezzo: farfalla a sinistra, palloncino a destra */}
    <g transform="translate(8 42)">
      <ellipse cx="-3" cy="-2" rx="3" ry="4" fill="#F28AB2" />
      <ellipse cx="3" cy="-2" rx="3" ry="4" fill="#9B6DD6" />
      <rect x="-0.6" y="-5" width="1.2" height="8" rx="0.6" fill="#4A5568" />
    </g>
    <g transform="translate(92 40)">
      <ellipse cx="0" cy="0" rx="4.5" ry="5.5" fill="#EF5350" />
      <path d="M0 5.5 Q2 10 -1 15" stroke="#4A5568" strokeWidth="0.8" fill="none" />
    </g>
    {/* in basso: tulipano, sassi, fungo */}
    <g transform="translate(9 86)">
      <rect x="-0.8" y="0" width="1.6" height="9" fill="#3F8F3A" />
      <path d="M-4 0 Q-4 -7 0 -4 Q4 -7 4 0 Q0 4 -4 0 Z" fill="#F28AB2" />
    </g>
    <ellipse cx="46" cy="95" rx="4" ry="2.2" fill="#B8C1CC" />
    <ellipse cx="53" cy="96" rx="2.6" ry="1.6" fill="#9AA5B1" />
    <g transform="translate(91 88)">
      <rect x="-1.8" y="0" width="3.6" height="6" rx="1.2" fill="#FFF3DC" />
      <path d="M-6 1 Q0 -9 6 1 Z" fill="#EF5350" />
      <circle cx="-2" cy="-2" r="1" fill="#FFFFFF" />
      <circle cx="2" cy="-3" r="0.9" fill="#FFFFFF" />
    </g>
  </>
);

const MARE = (
  <>
    <rect width="100" height="100" fill="#CDEBFA" />
    <rect y="72" width="100" height="28" fill="#3DB5E6" />
    <path d="M0 72 Q6 68 12 72 T24 72 T36 72 T48 72 T60 72 T72 72 T84 72 T96 72 T108 72 V76 H0 Z" fill="#3DB5E6" />
    <circle cx="14" cy="14" r="8" fill="#F9C846" />
    <Nuvoletta x={84} y={12} />
    <Nuvoletta x={30} y={32} s={0.7} />
    <path d="M6 44 Q9 40 12 44 Q15 40 18 44" stroke="#4A5568" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    {/* un'isola lontana a destra, un pesciolino a sinistra, una boa in basso a destra */}
    <path d="M86 72 Q92 60 100 66 V72 Z" fill="#8BCB6B" />
    <g transform="translate(12 90)">
      <ellipse cx="0" cy="0" rx="5" ry="3" fill="#F9A03F" />
      <path d="M5 0 L9 -3 L9 3 Z" fill="#F9A03F" />
      <circle cx="-2" cy="-0.8" r="0.8" fill="#1F2430" />
    </g>
    <path d="M40 92 Q44 89 48 92 T56 92" stroke="#FFFFFF" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <g transform="translate(90 88)">
      <circle cx="0" cy="0" r="4" fill="#EF5350" />
      <rect x="-4" y="-1" width="8" height="2" fill="#FFFFFF" />
    </g>
  </>
);

const SPAZIO = (
  <>
    <rect width="100" height="100" fill="#2B2F5A" />
    {/* luna in alto a sinistra, pianeta con l'anello in alto a destra */}
    <circle cx="14" cy="15" r="9" fill="#FFE27A" />
    <circle cx="11" cy="12" r="2" fill="#F3CC52" />
    <circle cx="17" cy="18" r="1.4" fill="#F3CC52" />
    <circle cx="86" cy="14" r="7" fill="#F28AB2" />
    <ellipse cx="86" cy="14" rx="12" ry="2.6" fill="none" stroke="#FFD9E8" strokeWidth="1.4" />
    <Stella x={50} y={5} />
    <Stella x={8} y={44} r={3} />
    <Stella x={90} y={50} r={2.4} />
    <Stella x={80} y={38} r={1.5} />
    <circle cx="20" cy="58" r="1" fill="#FFFFFF" />
    {/* in basso: la Terra a sinistra, una cometa a destra */}
    <circle cx="6" cy="100" r="20" fill="#3DB5E6" />
    <path d="M0 86 Q8 84 12 90 Q6 94 0 92 Z" fill="#6FB552" />
    <Stella x={48} y={95} r={1.8} />
    <circle cx="88" cy="88" r="3" fill="#FFFFFF" />
    <path d="M90 86 L99 78 M91 89 L100 84" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
  </>
);

const FONDALE = (
  <>
    <rect width="100" height="100" fill="#7FD3F0" />
    <path d="M0 0 H100 V8 Q75 14 50 8 Q25 2 0 8 Z" fill="#BDEBFA" />
    <path d="M0 88 Q25 82 50 88 Q75 94 100 86 V100 H0 Z" fill="#F4D9A0" />
    {/* bolle in alto a sinistra, pesciolino in alto a destra */}
    <circle cx="10" cy="22" r="3" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
    <circle cx="16" cy="14" r="2" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
    <circle cx="50" cy="6" r="1.6" fill="none" stroke="#FFFFFF" strokeWidth="1" />
    <g transform="translate(86 18)">
      <ellipse cx="0" cy="0" rx="5" ry="3" fill="#F28AB2" />
      <path d="M5 0 L9 -3 L9 3 Z" fill="#F28AB2" />
      <circle cx="-2" cy="-0.8" r="0.8" fill="#1F2430" />
    </g>
    {/* alga a sinistra, medusa a destra */}
    <path d="M6 88 Q0 76 6 66 Q12 56 6 46" stroke="#3F8F3A" strokeWidth="3" fill="none" strokeLinecap="round" />
    <g transform="translate(92 76)">
      <path d="M-5 0 Q0 -9 5 0 Z" fill="#C9A6F0" />
      <path d="M-3 0 V5 M0 0 V6 M3 0 V5" stroke="#C9A6F0" strokeWidth="1.2" strokeLinecap="round" />
    </g>
    {/* sul fondo: stella marina, conchiglia, corallo */}
    <path d="M14 90 L15.6 93.4 L19.4 93.8 L16.6 96.4 L17.4 100 L14 98.2 L10.6 100 L11.4 96.4 L8.6 93.8 L12.4 93.4 Z" fill="#F9A03F" />
    <path d="M45 97 Q50 87 55 97 Z" fill="#FFFFFF" stroke="#E8B9C9" strokeWidth="0.8" />
    <path d="M88 98 V90 M88 94 L84 90 M88 93 L92 89" stroke="#EF5350" strokeWidth="2" strokeLinecap="round" />
  </>
);

const FESTA = (
  <>
    <rect width="100" height="100" fill="#FFF1D6" />
    <rect y="80" width="100" height="20" fill="#C98A5A" />
    <rect y="80" width="100" height="3" fill="#B4764A" />
    {/* festoni in alto */}
    <path d="M0 4 Q25 16 50 6 Q75 -2 100 8" stroke="#4A5568" strokeWidth="0.8" fill="none" />
    <path d="M8 7 L14 9 L10 15 Z" fill="#EF5350" />
    <path d="M44 7 L51 6 L48 13 Z" fill="#3DB5E6" />
    <path d="M84 3 L91 5 L87 11 Z" fill="#6FB552" />
    {/* palloncino a sinistra, regalo a destra */}
    <g transform="translate(10 44)">
      <ellipse cx="0" cy="0" rx="6" ry="7.5" fill="#9B6DD6" />
      <path d="M0 7.5 Q3 16 -1 26" stroke="#4A5568" strokeWidth="0.8" fill="none" />
    </g>
    <g transform="translate(91 44)">
      <ellipse cx="0" cy="0" rx="5.5" ry="7" fill="#F9C846" />
      <path d="M0 7 Q-3 16 1 26" stroke="#4A5568" strokeWidth="0.8" fill="none" />
    </g>
    <g transform="translate(89 86)">
      <rect x="-6" y="-6" width="12" height="12" rx="1.5" fill="#3DB5E6" />
      <rect x="-1.2" y="-6" width="2.4" height="12" fill="#FFFFFF" />
      <path d="M0 -6 Q-5 -11 -3 -6 Z M0 -6 Q5 -11 3 -6 Z" fill="#FFFFFF" />
    </g>
    <g transform="translate(10 90)">
      <path d="M-5 -5 H5 L3 5 H-3 Z" fill="#F28AB2" />
      <rect x="1" y="-11" width="1.2" height="8" fill="#6FB552" transform="rotate(14 1 -5)" />
    </g>
    <circle cx="50" cy="94" r="2" fill="#EF5350" />
    <circle cx="56" cy="96" r="1.6" fill="#F9C846" />
  </>
);

const SFONDI = { prato: PRATO, mare: MARE, spazio: SPAZIO, fondale: FONDALE, festa: FESTA } as const;
export type NomeSfondo = keyof typeof SFONDI;

/** Il disegno completo: lo sfondo e, sopra, la figura (`lato` obbligatorio dentro un altro SVG). */
export function scenaPuzzle(figura: NomeFigura, sfondo: NomeSfondo): ReactNode {
  return (
    <>
      {SFONDI[sfondo]}
      <Disegno id={figura} lato={100} className="" />
    </>
  );
}
