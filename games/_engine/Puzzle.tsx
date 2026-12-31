"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { GameShell } from "@/components/game-shell/GameShell";
import { mescola } from "./casuale";
import { preparaVoci } from "@/lib/giochi/audio";
import { suona } from "@/lib/giochi/suoni";
import type { GameProps } from "./tipi";
import { useRound } from "./nucleo";
import {
  celle,
  grigliePerEta,
  quantiPezzi,
  scegliDisegni,
  statoIniziale,
  stellePuzzle,
  tocca,
  type Cella,
  type Griglia,
} from "./puzzle-logica";

/**
 * Motore «puzzle a pezzi» (31/12/2026).
 *
 * Si tocca, non si trascina. Il disegno intero resta in trasparenza nel
 * riquadro; il posto che aspetta si illumina e il bambino tocca il pezzo che
 * ci va. La risposta arriva subito, pezzo per pezzo: prima (strisce da toccare
 * in ordine) si scopriva l'errore solo dopo averle messe tutte e il puzzle si
 * disfaceva. Round, punti, suoni e lodi sono del nucleo comune; le regole del
 * puzzle stanno in puzzle-logica.ts.
 */

export interface DisegnoPuzzle {
  id: string;
  /** Il contenuto SVG del disegno, in un quadrato di lato 100 (sfondo compreso). */
  scena: ReactNode;
  /** Detta quando il disegno è ricomposto: dice che cos'è. */
  premio: string;
}

/** Le frasi del motore: stanno identiche in content/voce-mizi.json sotto lo slug del gioco. */
export const FRASI_PUZZLE = {
  istruzione: "Guarda il posto che si illumina e tocca il pezzo giusto.",
  riprova: ["Questo va in un altro posto. Riprova.", "Guarda bene il disegno. Riprova."],
  aiuto: "Ti aiuto io: tocca il pezzo che si muove.",
} as const;

export interface PuzzleProps extends GameProps {
  titolo: string;
  disegni: DisegnoPuzzle[];
}

const ROUND = 5;

export function Puzzle({ titolo, disegni, age, onProgress, onComplete, demo = false }: PuzzleProps) {
  const [griglie] = useState<Griglia[]>(() => grigliePerEta(age));
  const usciti = useRef(new Set<string>());
  const pesca = useCallback(() => {
    const scelti = scegliDisegni(mescola(disegni), ROUND, usciti.current);
    if (scelti.some((d) => usciti.current.has(d.id))) usciti.current = new Set();
    scelti.forEach((d) => usciti.current.add(d.id));
    return scelti;
  }, [disegni]);
  const [partitaDisegni, setPartitaDisegni] = useState<DisegnoPuzzle[]>(pesca);
  /** Cresce a ogni «Ancora»: tavola nuova anche quando il round è di nuovo il primo. */
  const [giro, setGiro] = useState(0);

  const stelleDi = useCallback((c: { errori: number }) => stellePuzzle(c.errori), []);
  // L'aiuto lo decide il puzzle, posto per posto (erroriPerAiuto 0 = il nucleo non lo fa scattare da solo).
  const partita = useRound({ totale: ROUND, onProgress, onComplete, erroriPerAiuto: 0, pausa: 1800, stelleDi });
  const { indice, finito, inPausa } = partita;

  useEffect(() => {
    preparaVoci([FRASI_PUZZLE.istruzione, ...FRASI_PUZZLE.riprova, FRASI_PUZZLE.aiuto, ...disegni.map((d) => d.premio)]);
  }, [disegni]);

  const ricomincia = useCallback(() => {
    partita.ricomincia();
    setPartitaDisegni(pesca());
    setGiro((g) => g + 1);
  }, [partita, pesca]);

  const corrente = Math.min(indice, ROUND - 1);

  return (
    <GameShell
      titolo={titolo}
      istruzione={FRASI_PUZZLE.istruzione}
      round={indice}
      totaleRound={ROUND}
      finito={finito}
      stelle={partita.stelle}
      onAncora={ricomincia}
    >
      <Tavola
        key={`${giro}-${corrente}`}
        disegno={partitaDisegni[corrente]}
        griglia={griglie[corrente]}
        attributi={partita.attributi}
        risolto={inPausa || finito}
        fermo={finito}
        demo={demo}
        onGiusto={partita.giusto}
        onSbagliato={partita.sbagliato}
      />
    </GameShell>
  );
}

/** Un ritaglio del disegno: la cella `cella` del quadrato di lato 100. */
function Ritaglio({ scena, cella }: { scena: ReactNode; cella?: Cella }) {
  const vista = cella ? `${cella.x} ${cella.y} ${cella.larghezza} ${cella.altezza}` : "0 0 100 100";
  return (
    <svg viewBox={vista} className="block h-full w-full" preserveAspectRatio="none" aria-hidden>
      {scena}
    </svg>
  );
}

/** La misura (in px) del disegno dentro il bottone di un pezzo: il bottone resta sempre sopra i 64 px. */
function misuraPezzo(griglia: Griglia): { larghezza: number; altezza: number } {
  const proporzione = griglia.righe / griglia.colonne; // larghezza diviso altezza della cella
  const quanti = quantiPezzi(griglia);
  const altezza = quanti <= 2 ? 72 : proporzione >= 3 ? 50 : quanti <= 4 ? 84 : 56;
  return { larghezza: Math.round(altezza * proporzione), altezza };
}

function Tavola({
  disegno,
  griglia,
  attributi,
  risolto,
  fermo,
  demo,
  onGiusto,
  onSbagliato,
}: {
  disegno: DisegnoPuzzle;
  griglia: Griglia;
  attributi: Record<string, unknown>;
  risolto: boolean;
  fermo: boolean;
  demo: boolean;
  onGiusto: (lode?: string) => boolean;
  onSbagliato: (frase?: string, opzioni?: { aiuto?: boolean }) => void;
}) {
  const [posti] = useState(() => celle(griglia));
  /** I pezzi nell'ordine (mescolato) in cui stanno sotto il riquadro. */
  const [ordine] = useState(() => mescola(posti.map((c) => c.indice)));
  // Lo stato vero, letto subito: due tocchi nello stesso istante non partono dalla stessa fotografia.
  const vero = useRef(statoIniziale(griglia));
  const erroriTavola = useRef(0);
  const [messi, setMessi] = useState(0);
  const [aiuto, setAiuto] = useState(false);
  /** Il pezzo appena toccato a vuoto (fa un dondolio) e un contatore per farlo ripartire. */
  const [scosso, setScosso] = useState<{ pezzo: number; volta: number } | null>(null);

  const prendi = useCallback(
    (pezzo: number) => {
      if (fermo) return;
      const esito = tocca(vero.current, pezzo);
      if (esito.tipo === "niente") return;
      if (esito.tipo === "aspetta") {
        suona("riprova");
        setScosso((s) => ({ pezzo, volta: (s?.volta ?? 0) + 1 }));
        return;
      }
      if (esito.tipo === "sbagliato") {
        erroriTavola.current += 1;
        setAiuto(esito.aiuto);
        setScosso((s) => ({ pezzo, volta: (s?.volta ?? 0) + 1 }));
        onSbagliato(
          esito.aiuto ? FRASI_PUZZLE.aiuto : FRASI_PUZZLE.riprova[(erroriTavola.current - 1) % FRASI_PUZZLE.riprova.length],
          { aiuto: esito.aiuto },
        );
        return;
      }
      setMessi(vero.current.messi);
      setAiuto(false);
      setScosso(null);
      if (esito.completo) onGiusto(disegno.premio);
      else suona("gira");
    },
    [fermo, disegno.premio, onGiusto, onSbagliato],
  );

  // Demo: un pezzo alla volta, ripartendo ogni volta dallo stato vero.
  useEffect(() => {
    if (!demo || risolto || messi >= posti.length) return;
    const t = window.setTimeout(() => prendi(messi), 800);
    return () => window.clearTimeout(t);
  }, [demo, risolto, messi, posti.length, prendi]);

  const misura = misuraPezzo(griglia);
  const liberi = ordine.filter((p) => p >= messi);

  return (
    <div
      data-puzzle
      {...attributi}
      data-aiuto-attivo={aiuto ? "si" : undefined}
      data-disegno={disegno.id}
      data-pezzi={posti.length}
      data-posto={messi}
      className="flex h-full w-full max-w-2xl flex-col items-center justify-center gap-5 basso:gap-3"
    >
      {/* Il riquadro: il disegno intero in trasparenza, sopra i pezzi già al loro posto */}
      <div
        data-soluzione
        className={`relative h-48 w-48 shrink-0 overflow-hidden rounded-morbido border-4 bg-white basso:h-40 basso:w-40 ${
          risolto ? "puzzle-finito border-verde" : "border-crema-scuro"
        }`}
      >
        <div className="absolute inset-0 opacity-25" aria-hidden>
          <Ritaglio scena={disegno.scena} />
        </div>
        {posti.map((cella) => {
          const stato = cella.indice < messi ? "messa" : cella.indice === messi ? "attesa" : "vuota";
          return (
            <div
              key={cella.indice}
              data-cella={cella.indice}
              data-stato={stato}
              className={`absolute ${stato === "messa" ? "puzzle-messo" : ""} ${stato === "attesa" && !risolto ? "puzzle-posto" : ""}`}
              style={{ left: `${cella.x}%`, top: `${cella.y}%`, width: `${cella.larghezza}%`, height: `${cella.altezza}%` }}
            >
              {stato === "messa" && <Ritaglio scena={disegno.scena} cella={cella} />}
            </div>
          );
        })}
      </div>

      {/* I pezzi ancora da mettere */}
      <div className="flex min-h-16 w-full flex-wrap items-center justify-center gap-3 basso:gap-2">
        {liberi.map((pezzo) => {
          const eAiuto = aiuto && pezzo === messi;
          const eScosso = scosso?.pezzo === pezzo;
          return (
            <button
              key={eScosso ? `${pezzo}-${scosso.volta}` : pezzo}
              type="button"
              onClick={() => prendi(pezzo)}
              aria-label="Pezzo del puzzle"
              data-pezzo={`pezzo-${pezzo}`}
              data-aiuto-pezzo={eAiuto ? "si" : undefined}
              className={`tasto flex min-h-16 min-w-16 touch-manipulation items-center justify-center rounded-2xl border-4 p-1 ${
                eAiuto ? "opzione-aiuto border-giallo bg-giallo/20" : "border-crema-scuro bg-white"
              } ${eScosso ? "puzzle-riprova" : ""}`}
            >
              <div className="overflow-hidden rounded-lg" style={{ width: misura.larghezza, height: misura.altezza }}>
                <Ritaglio scena={disegno.scena} cella={posti[pezzo]} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
