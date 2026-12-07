"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { GameShell } from "@/components/game-shell/GameShell";
import { parla } from "@/lib/giochi/audio";
import { mescola } from "./casuale";
import type { GameProps } from "./tipi";

/**
 * Unisci i puntini: si tocca in ordine e la linea si disegna.
 * Toccare fuori sequenza non azzera niente: la voce ricorda solo qual è il
 * numero da cercare (checklist: l'errore non punisce).
 *
 * Rivisto il 7/12/2026 (coda della skill dei giochi):
 * - il tocco va al puntino PIÙ VICINO al dito (entro RAGGIO_TOCCO): prima ogni
 *   puntino aveva un cerchio invisibile di raggio 9 e, con i puntini a 14 di
 *   distanza, i cerchi si sovrapponevano: toccando il 4 vicino al 5 vinceva
 *   l'ultimo disegnato e partiva un «Cerca il numero 4» non meritato;
 * - a 5 anni il prossimo puntino è sempre acceso; dai 6 si accende (e pulsa)
 *   solo dopo AIUTO_DOPO errori sulla stessa figura: cercare il numero è il gioco;
 * - le figure sono 4 a 5 anni e 5 dopo, in ordine diverso a ogni partita e a
 *   volte specchiate; «Ancora» le ripesca;
 * - i timer si fermano quando si ricomincia o si esce.
 * Nessuna frase nuova: le figure e i numeri restano quelli registrati.
 */

export interface FiguraPuntini {
  nome: string;
  /** Punti in coordinate 0–100, già nell'ordine da seguire. */
  punti: [number, number][];
  /** Chiude la figura ricongiungendo l'ultimo punto al primo. */
  chiusa?: boolean;
}

export interface PuntiniProps extends GameProps {
  titolo: string;
  figure: FiguraPuntini[];
}

/** Errori sulla stessa figura dopo i quali il prossimo puntino si accende (dai 6 anni). */
export const AIUTO_DOPO = 2;
/** Distanza massima (unità del disegno) fra il dito e il puntino toccato. */
export const RAGGIO_TOCCO = 12;
/** Attesa fra la figura completata e la successiva. */
const PAUSA_FIGURA = 2200;

/** Quante figure per età: partite più corte per i più piccoli. */
export function figurePerEta(eta: number, disponibili: number): number {
  return Math.min(disponibili, eta <= 5 ? 4 : 5);
}

/** Le stelle contano gli errori di tutta la partita: mai zero. */
export function stellePuntini(errori: number): number {
  return errori <= 2 ? 3 : errori <= 6 ? 2 : 1;
}

/** Il puntino più vicino al punto toccato, se è abbastanza vicino. */
export function puntinoVicino(punti: [number, number][], x: number, y: number, raggio = RAGGIO_TOCCO): number | null {
  let migliore: number | null = null;
  let distanza = raggio;
  punti.forEach(([px, py], i) => {
    const d = Math.hypot(px - x, py - y);
    if (d <= distanza) {
      distanza = d;
      migliore = i;
    }
  });
  return migliore;
}

function specchia(f: FiguraPuntini): FiguraPuntini {
  return { ...f, punti: f.punti.map(([x, y]) => [100 - x, y] as [number, number]) };
}

/** Le figure di una partita: scelte e mescolate, metà circa specchiate. */
function pesca(figure: FiguraPuntini[], eta: number): FiguraPuntini[] {
  return mescola(figure)
    .slice(0, figurePerEta(eta, figure.length))
    .map((f) => (Math.random() < 0.5 ? specchia(f) : f));
}

export function Puntini({ titolo, figure, age, onProgress, onComplete, demo = false }: PuntiniProps) {
  const [giro, setGiro] = useState(0);
  // In demo l'ordine resta quello del file: la partita registrata è sempre uguale.
  const partita = useMemo(
    () => (demo ? figure.slice(0, figurePerEta(age, figure.length)) : pesca(figure, age)),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `giro` serve solo a ripescare
    [figure, age, demo, giro],
  );

  const [indice, setIndice] = useState(0);
  const [fatti, setFatti] = useState(0);
  const [errori, setErrori] = useState(0);
  const [erroriFigura, setErroriFigura] = useState(0);
  const [finito, setFinito] = useState(false);
  const timer = useRef<number | null>(null);
  const svg = useRef<SVGSVGElement>(null);

  const ferma = useCallback(() => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
  }, []);
  useEffect(() => ferma, [ferma]);

  const totale = partita.length;
  const figura = partita[Math.min(indice, totale - 1)];
  const completa = fatti >= figura.punti.length;
  const aiuto = age <= 5 || erroriFigura >= AIUTO_DOPO;

  const tocca = useCallback(
    (i: number) => {
      if (finito || completa) return;

      if (i !== fatti) {
        setErrori((n) => n + 1);
        setErroriFigura((n) => n + 1);
        parla(`Cerca il numero ${fatti + 1}.`);
        return;
      }

      const nuoviFatti = fatti + 1;
      setFatti(nuoviFatti);
      parla(String(nuoviFatti));
      if (nuoviFatti < figura.punti.length) return;

      parla(`È ${figura.nome}!`, "it-IT", { accoda: true });
      const prossimo = indice + 1;
      ferma();
      timer.current = window.setTimeout(() => {
        timer.current = null;
        if (prossimo >= totale) {
          setFinito(true);
          onComplete?.({ score: totale, stars: stellePuntini(errori), errori });
          return;
        }
        setIndice(prossimo);
        setFatti(0);
        setErroriFigura(0);
        onProgress?.(prossimo, totale);
      }, PAUSA_FIGURA);
    },
    [completa, errori, fatti, ferma, figura, finito, indice, onComplete, onProgress, totale],
  );

  useEffect(() => {
    if (!demo || finito || completa) return;
    const t = window.setTimeout(() => tocca(fatti), 500);
    return () => window.clearTimeout(t);
  }, [demo, finito, completa, fatti, tocca]);

  const ricomincia = useCallback(() => {
    ferma();
    setGiro((g) => g + 1);
    setIndice(0);
    setFatti(0);
    setErrori(0);
    setErroriFigura(0);
    setFinito(false);
  }, [ferma]);

  /** Un tocco sul disegno va al puntino più vicino al dito. */
  const alTocco = (e: MouseEvent<SVGSVGElement>) => {
    const ctm = svg.current?.getScreenCTM();
    if (!ctm) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    const i = puntinoVicino(figura.punti, p.x, p.y);
    if (i !== null) tocca(i);
  };

  const tracciato = figura.punti
    .slice(0, fatti)
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`)
    .join(" ");

  const chiusura = completa && figura.chiusa ? " Z" : "";

  return (
    <GameShell
      titolo={titolo}
      istruzione={`Tocca i puntini in ordine, dal numero 1 al numero ${figura.punti.length}.`}
      round={indice}
      totaleRound={totale}
      finito={finito}
      stelle={stellePuntini(errori)}
      onAncora={ricomincia}
    >
      <div
        className="flex w-full max-w-lg flex-col items-center gap-4"
        data-figura={figura.nome}
        data-fatti={fatti}
        data-punti={figura.punti.length}
        data-figure={totale}
        data-aiuto-attivo={aiuto && !completa ? "1" : "0"}
      >
        <svg
          ref={svg}
          viewBox="-6 -6 112 112"
          className="w-full touch-manipulation rounded-morbido bg-white"
          onClick={alTocco}
          style={{ cursor: "pointer" }}
          role="img"
          aria-label={`Puntini da 1 a ${figura.punti.length}`}
        >
          <path
            d={tracciato + chiusura}
            fill={completa ? "#9B6DD633" : "none"}
            stroke="#9B6DD6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {figura.punti.map(([x, y], i) => {
            const fatto = i < fatti;
            const prossimo = i === fatti && !completa;
            const acceso = prossimo && aiuto;
            return (
              <g key={i} data-puntino={i + 1} data-prossimo={prossimo ? "1" : undefined}>
                <circle
                  className={acceso && age > 5 ? "puntino-aiuto" : undefined}
                  cx={x}
                  cy={y}
                  r={acceso ? 5 : 3.5}
                  fill={fatto ? "#4CAF6D" : acceso ? "#F28AB2" : "#FFFFFF"}
                  stroke={fatto ? "#4CAF6D" : "#1F2430"}
                  strokeWidth="1.2"
                />
                <text
                  x={x}
                  y={y - 7}
                  textAnchor="middle"
                  fontSize="6"
                  fontWeight="800"
                  fill={fatto ? "#4CAF6D" : "#1F2430"}
                  pointerEvents="none"
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
        </svg>

        {completa && <p className="text-2xl font-extrabold text-viola">È {figura.nome}!</p>}
      </div>
    </GameShell>
  );
}
