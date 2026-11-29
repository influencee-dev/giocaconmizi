import { IconaGioco } from "@/components/icone";
import { COLORI, Disegno } from "@/games/_engine/arte";
import type { Skill } from "@/games/registry";

/**
 * Illustrazioni della vetrina — Gioca con Mizi.
 *
 * Come per games/_engine/arte.tsx vale la regola "nessuna immagine esterna":
 * tutto è SVG inline, così la home si carica in un colpo solo e i disegni
 * restano nitidi a ogni dimensione. Quando arriveranno le illustrazioni
 * definitive (docs/asset-da-generare.md) basterà sostituire questi componenti.
 */

/**
 * Mizi a figura intera: il disegno ufficiale di Giorgia (public/mizi/, dai
 * loghi del 2/11/2026), al posto del vecchio SVG. Un <img> semplice, così
 * funziona anche nei componenti client. `saluta` resta per compatibilità.
 */
export function MiziIntero({
  className = "h-full w-full",
}: {
  saluta?: boolean;
  className?: string;
}) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/mizi/mizi-intera.webp" alt="" aria-hidden width={442} height={560} className={`object-contain ${className}`} />;
}

/* ------------------------------------------------------------------ */
/* Le tre scenette di "Come funziona"                                  */
/* ------------------------------------------------------------------ */

/**
 * La mini-illustrazione di un gioco per competenza. Le scenette disegnate a
 * mano (SCENE_SKILL, sopra) risultavano poco leggibili: ora si delega alla
 * libreria di icone Twemoji in components/icone.tsx, molto più chiara.
 */
export function IllustrazioneSkill({ skill }: { skill: Skill }) {
  return <IconaGioco skill={skill} />;
}

/* ------------------------------------------------------------------ */
/* Scenette delle sezioni (storie, coding, biglietti, compiti)         */
/* ------------------------------------------------------------------ */

export function ScenaStorie({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 130" className={className} aria-hidden>
      <g transform="translate(58 4) scale(1.1)"><Disegno id="libro" className="" /></g>
      <text x="36" y="60" fontSize="26" fontWeight="800" fill="#9B6DD6" fontFamily="inherit">A</text>
      <text x="26" y="96" fontSize="24" fontWeight="800" fill="#3DB5E6" fontFamily="inherit" fontStyle="italic">a</text>
      <text x="176" y="60" fontSize="26" fontWeight="800" fill="#F28AB2" fontFamily="inherit">a</text>
    </svg>
  );
}

export function ScenaCoding({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 130" className={className} aria-hidden>
      {[0, 1, 2, 3].map((c) => (
        <rect key={c} x={16 + c * 48} y={40} width="42" height="42" rx="10" fill={COLORI.bianco} stroke="#F6E3CF" strokeWidth="3" />
      ))}
      <g transform="translate(20 44) scale(0.36)"><Disegno id="pinguino" className="" /></g>
      <text x="85" y="70" textAnchor="middle" fontSize="28" fontWeight="800" fill="#9B6DD6" fontFamily="inherit">→</text>
      <text x="133" y="70" textAnchor="middle" fontSize="28" fontWeight="800" fill="#9B6DD6" fontFamily="inherit">→</text>
      <g transform="translate(164 44) scale(0.36)"><Disegno id="pesce" className="" /></g>
    </svg>
  );
}

export function ScenaBiglietti({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 130" className={className} aria-hidden>
      <rect x="60" y="10" width="80" height="110" rx="10" fill={COLORI.bianco} stroke="#F6E3CF" strokeWidth="4" />
      <circle cx="100" cy="42" r="14" fill="#F28AB2" />
      <path d="M100 56 L100 74" stroke="#4A5164" strokeWidth="2.5" />
      <circle cx="80" cy="36" r="10" fill="#3DB5E6" />
      <path d="M80 46 L80 74" stroke="#4A5164" strokeWidth="2.5" />
      <circle cx="120" cy="34" r="10" fill="#F9C846" />
      <path d="M120 44 L120 74" stroke="#4A5164" strokeWidth="2.5" />
      <text x="100" y="100" textAnchor="middle" fontSize="17" fontWeight="800" fill="#1F2430" fontFamily="inherit">SOFIA 5</text>
      <g transform="translate(150 68) scale(0.5)"><Disegno id="torta" className="" /></g>
    </svg>
  );
}

export function ScenaCompiti({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 130" className={className} aria-hidden>
      <rect x="64" y="8" width="92" height="114" rx="8" fill={COLORI.bianco} stroke="#F6E3CF" strokeWidth="4" />
      <text x="80" y="42" fontSize="20" fontWeight="800" fill="#1F2430" fontFamily="inherit">3 + 4 =</text>
      <text x="146" y="42" fontSize="20" fontWeight="800" fill="#4CAF6D" fontFamily="inherit">7</text>
      <text x="80" y="74" fontSize="20" fontWeight="800" fill="#1F2430" fontFamily="inherit">5 + 2 =</text>
      <rect x="138" y="58" width="24" height="22" rx="6" fill="none" stroke="#9B6DD6" strokeWidth="3" strokeDasharray="5 4" />
      <path d="M30 108 L54 84" stroke="#F59A23" strokeWidth="9" strokeLinecap="round" />
      <path d="M54 84 L60 78" stroke="#F2B58B" strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}
