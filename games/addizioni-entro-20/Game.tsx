"use client";

import { useMemo, useState } from "react";
import { SceltaMultipla, type Round } from "@/games/_engine/SceltaMultipla";
import { Disegno } from "@/games/_engine/arte";
import { mescola } from "@/games/_engine/casuale";
import type { GameProps } from "@/games/_engine/tipi";
import { addizioniPer, versoIlDieci, type Addizione } from "./domande";

/**
 * Addizioni entro 20 (6–8 anni), rifatto il 3/12/2026 (.claude/skills/game-designer-mizi).
 * Otto addizioni tutte diverse che salgono a gradini: con i pesci da contare,
 * entro 10, entro 20 senza passare la decina, passando la decina. La logica sta
 * in domande.ts. Dopo un errore compaiono i pesci, e per la decina la strada
 * «arriva a 10, poi aggiungi il resto»: si guarda, non si dice (nessuna frase
 * nuova da registrare). «Ancora» pesca addizioni nuove.
 */

function Pesci({ quanti, piccoli = false }: { quanti: number; piccoli?: boolean }) {
  const lato = piccoli ? "h-7 w-7" : "h-9 w-9";
  return (
    <>
      {Array.from({ length: quanti }, (_, k) => (
        <span key={k} className={`${lato} inline-block`} aria-hidden>
          <Disegno id="pesce" />
        </span>
      ))}
    </>
  );
}

const Piu = () => <span className="px-1 text-2xl font-extrabold text-viola">+</span>;

/** L'aiuto da guardare dopo un errore. Mai il risultato. */
function Aiuto({ d }: { d: Addizione }) {
  if (d.gradino === "cambio") {
    // Si parte dal numero più grande: 3 + 9 → 9 + 1 fa 10, poi + 2.
    const grande = Math.max(d.a, d.b);
    const { finoA10, resto } = versoIlDieci(grande, Math.min(d.a, d.b));
    return (
      <div className="flex flex-col items-center gap-1" data-aiuto-dieci={`${grande}+${finoA10}+${resto}`}>
        <div className="flex max-w-sm flex-wrap items-center justify-center gap-0.5">
          <span className="inline-flex flex-wrap items-center justify-center rounded-xl border-2 border-dashed border-viola px-1">
            <Pesci quanti={grande} piccoli />
            <Piu />
            <Pesci quanti={finoA10} piccoli />
          </span>
          <Piu />
          <Pesci quanti={resto} piccoli />
        </div>
        <p className="text-center text-base font-bold text-notte">
          {grande} + {finoA10} fa 10. Poi aggiungi {resto}.
        </p>
      </div>
    );
  }
  if (d.gradino === "senza-cambio") {
    const unita = d.b - 10;
    return (
      <div className="flex flex-col items-center gap-1" data-aiuto-decina={`${d.a}+${unita}`}>
        <div className="flex max-w-sm flex-wrap items-center justify-center gap-0.5">
          <Pesci quanti={d.a} piccoli />
          <Piu />
          <Pesci quanti={unita} piccoli />
        </div>
        <p className="text-center text-base font-bold text-notte">
          {d.b} è 10 + {unita}. Prima fai {d.a} + {unita}, poi aggiungi 10.
        </p>
      </div>
    );
  }
  return (
    <div className="flex max-w-sm flex-wrap items-center justify-center gap-0.5" data-aiuto-pesci={`${d.a}+${d.b}`}>
      <Pesci quanti={d.a} piccoli />
      <Piu />
      <Pesci quanti={d.b} piccoli />
    </div>
  );
}

export default function Game(props: GameProps) {
  // Cambia a ogni «Ancora»: le addizioni si ripescano.
  const [giro, setGiro] = useState(0);

  const round = useMemo<Round[]>(
    () =>
      addizioniPer(props.age, mescola).map((d) => ({
        istruzione: `Quanto fa ${d.a} più ${d.b}?`,
        opzioni: d.opzioni.map((n) => ({ id: String(n), etichetta: String(n), descrizione: `Numero ${n}` })),
        correttaId: String(d.risultato),
        centro: (
          <div className="flex flex-col items-center gap-3" data-domanda={`${d.a}+${d.b}`} data-gradino={d.gradino}>
            <span className="text-4xl font-extrabold text-notte">
              {d.a} + {d.b} = ?
            </span>
            {d.gradino === "pesci" && (
              <div className="flex max-w-sm flex-wrap items-center justify-center gap-1" data-pesci>
                <Pesci quanti={d.a} />
                <Piu />
                <Pesci quanti={d.b} />
              </div>
            )}
          </div>
        ),
        // Con i pesci già davanti non serve altro: dopo due errori la risposta dondola.
        centroAiuto: d.gradino === "pesci" ? undefined : <Aiuto d={d} />,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `giro` serve solo a ripescare
    [props.age, giro],
  );

  return (
    <SceltaMultipla
      titolo="Addizioni entro 20"
      round={round}
      colonne={4}
      onRicomincia={props.demo ? undefined : () => setGiro((g) => g + 1)}
      {...props}
    />
  );
}
