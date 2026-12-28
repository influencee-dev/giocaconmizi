"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GameShell } from "@/components/game-shell/GameShell";
import { COLORI, type NomeColore } from "./arte";
import { mescola } from "./casuale";
import { parla } from "@/lib/giochi/audio";
import { suona } from "@/lib/giochi/suoni";
import type { GameProps } from "./tipi";
import { useRound } from "./nucleo";
import {
  VUOTA,
  LETTERE,
  completo,
  coordinateDi,
  dipingi,
  esitoTocco,
  foglioVuoto,
  modoPerEta,
  nomeCella,
  prossimaCella,
  rigaCompleta,
  rigaCorrente,
  scegliQuadri,
  tratti,
  type Foglio,
  type ModoCodice,
  type Quadro,
} from "./pixel-logica";

/**
 * Pixel art: colorare una griglia seguendo un codice.
 *
 * Rifatto il 28/12/2026 (skill game-designer-mizi) sul nucleo comune. Prima
 * sotto i sette anni il codice diceva «rosso: 4 celle» senza dire quali, chi
 * colorava a caso restava bloccato senza un aiuto, il bianco non si vedeva sul
 * foglio bianco e il codice finiva sotto il bordo dello schermo.
 *
 * - Il codice della riga da fare sta sopra il foglio, una riga alla volta, e
 *   cresce con l'età (pixel-logica.ts): la riga in piccolo da copiare (4-5
 *   anni), quanti quadretti di fila (6), le coordinate tipo B3 (dai 7).
 * - Un quadretto prende solo il colore del codice: un tocco sbagliato dondola,
 *   Mizi dice perché, e niente resta da cancellare.
 * - Dopo tre tocchi sbagliati di fila Mizi illumina il prossimo quadretto e lo
 *   colora lei del colore giusto, fino alla fine della riga.
 * - Ogni tocco risponde: un suono, un movimento, il nome del colore.
 */

export type { Quadro } from "./pixel-logica";

export interface PixelArtProps extends GameProps {
  titolo: string;
  quadri: Quadro[];
  /** I disegni per i più piccoli (4-5 anni), su una griglia con meno quadretti. Senza: gli stessi di tutti. */
  quadriPiccoli?: Quadro[];
  /** Quanti disegni per partita, pescati dal mazzo. Senza: tutti, nell'ordine dato. */
  perPartita?: number;
  perPartitaPiccoli?: number;
}

/** Il nome del colore, detto quando lo si prende dalla tavolozza. */
export const VOCE_COLORE: Record<NomeColore, string> = {
  rosso: "Rosso!",
  arancione: "Arancione!",
  giallo: "Giallo!",
  verde: "Verde!",
  azzurro: "Azzurro!",
  blu: "Blu!",
  viola: "Viola!",
  rosa: "Rosa!",
  marrone: "Marrone!",
  nero: "Nero!",
  bianco: "Bianco!",
  grigio: "Grigio!",
};

/** Le frasi del motore: stanno identiche in content/voce-mizi.json («pixel-art»). */
export const FRASI_PIXEL = {
  istruzione: {
    modello: "Guarda la riga piccola e colora i quadretti uguali.",
    conta: "Leggi il codice: dice quanti quadretti colorare. Si conta da sinistra.",
    coordinate: "Colora le celle indicate dalle coordinate. La lettera è la colonna, il numero è la riga.",
  } satisfies Record<ModoCodice, string>,
  vuota: "Questo quadretto resta vuoto.",
  altroColore: "Qui ci va un altro colore.",
  aiuto: "Ti aiuto io: tocca il quadretto che si illumina.",
  /** `nome` con l'articolo: «un cuore». */
  finito: (nome: string) => `Evviva! È ${nome}.`,
};

/** Dopo quanti tocchi sbagliati di fila Mizi illumina il prossimo quadretto. */
const SBAGLI_PER_AIUTO = 3;

export function PixelArt({ titolo, quadri, quadriPiccoli, perPartita, perPartitaPiccoli, age, onProgress, onComplete, demo = false }: PixelArtProps) {
  const modo = modoPerEta(age);
  const piccoli = modo === "modello" && quadriPiccoli && quadriPiccoli.length > 0;
  const mazzo = piccoli ? quadriPiccoli : quadri;
  const quanti = piccoli ? perPartitaPiccoli : perPartita;

  // «Ancora» incrementa giro: disegni nuovi a ogni partita, finché il mazzo ne ha.
  const [giro, setGiro] = useState(0);
  const usciti = useRef<Set<string>>(new Set());
  const scelti = useMemo(() => {
    const partita = scegliQuadri(mazzo, quanti, usciti.current, mescola);
    usciti.current = new Set(partita.map((q) => q.nome));
    return partita;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mazzo, quanti, giro]);

  const totale = scelti.length;
  const partita = useRound({
    totale,
    onProgress,
    onComplete,
    erroriPerAiuto: 0, // l'aiuto lo decide il foglio, sui tocchi sbagliati di fila
    pausa: 2200,
    // Un disegno ha decine di quadretti: due sbagli a disegno sono solo dita piccole.
    stelleDi: ({ errori, totale: n }) => (errori <= 2 * n ? 3 : errori <= 6 * n ? 2 : 1),
  });
  const { indice, finito, inPausa, giusto, sbagliato, ricomincia } = partita;
  const quadro = scelti[Math.min(indice, totale - 1)];

  const ancora = useCallback(() => {
    ricomincia();
    setGiro((g) => g + 1);
  }, [ricomincia]);

  return (
    <GameShell
      titolo={titolo}
      istruzione={FRASI_PIXEL.istruzione[modo]}
      round={indice}
      totaleRound={totale}
      finito={finito}
      stelle={partita.stelle}
      onAncora={ancora}
    >
      <div
        {...partita.attributi}
        data-pixel-art
        data-modo={modo}
        data-quadro={quadro.nome}
        data-giro={giro}
        className="flex w-full max-w-md flex-col items-center justify-center gap-3 basso:gap-2"
      >
        <FoglioDaColorare
          // Disegno nuovo (o partita nuova) = foglio nuovo: lo stato riparte da zero da solo.
          key={`${giro}-${indice}`}
          quadro={quadro}
          modo={modo}
          fermo={finito || inPausa}
          demo={demo}
          onFinito={giusto}
          onSbaglio={sbagliato}
        />
      </div>
    </GameShell>
  );
}

interface FoglioProps {
  quadro: Quadro;
  modo: ModoCodice;
  /** Disegno appena finito o partita finita: i tocchi non contano. */
  fermo: boolean;
  demo: boolean;
  onFinito: (lode?: string) => boolean;
  onSbaglio: (frase?: string, opzioni?: { aiuto?: boolean }) => void;
}

function FoglioDaColorare({ quadro, modo, fermo, demo, onFinito, onSbaglio }: FoglioProps) {
  const simboli = Object.keys(quadro.legenda);
  const [foglio, setFoglio] = useState<Foglio>(() => foglioVuoto(quadro));
  const [colore, setColore] = useState(simboli[0] ?? "");
  const [aiuto, setAiuto] = useState(false);
  /** Il quadretto che dondola dopo un tocco sbagliato, e quello appena colorato. */
  const [scossa, setScossa] = useState("");
  const [appena, setAppena] = useState("");

  // Lo stato vero, letto subito: due dita nello stesso istante non devono
  // partire tutte e due dalla stessa fotografia vecchia del foglio.
  const vero = useRef({ foglio, colore, aiuto: false, sbagli: 0 });
  const timerScossa = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (timerScossa.current) window.clearTimeout(timerScossa.current);
    },
    [],
  );

  const prendi = useCallback(
    (simbolo: string) => {
      if (fermo) return;
      vero.current.colore = simbolo;
      setColore(simbolo);
      suona("gira");
      parla(VOCE_COLORE[quadro.legenda[simbolo]]);
    },
    [fermo, quadro.legenda],
  );

  const tocca = useCallback(
    (x: number, y: number, conSimbolo?: string) => {
      if (fermo) return;
      const v = vero.current;
      // Con l'aiuto acceso il quadretto illuminato si colora del colore giusto
      // qualunque colore si abbia in mano: Mizi dà anche quello.
      const prossima = prossimaCella(v.foglio, quadro);
      const illuminata = v.aiuto && prossima?.x === x && prossima?.y === y;
      const simbolo = conSimbolo ?? (illuminata && prossima ? prossima.simbolo : v.colore);
      const esito = esitoTocco(v.foglio, quadro, x, y, simbolo);
      if (esito === "gia") return;

      if (esito === "dipinta") {
        v.foglio = dipingi(v.foglio, x, y, simbolo);
        v.sbagli = 0;
        if (simbolo !== v.colore) {
          v.colore = simbolo;
          setColore(simbolo);
        }
        setFoglio(v.foglio);
        setAppena(nomeCella(x, y));
        const rigaFatta = rigaCompleta(v.foglio, quadro, y);
        if (rigaFatta && v.aiuto) {
          v.aiuto = false;
          setAiuto(false);
        }
        if (completo(v.foglio, quadro)) onFinito(FRASI_PIXEL.finito(quadro.nome));
        else suona(rigaFatta ? "salto" : "gemma");
        return;
      }

      v.sbagli += 1;
      setScossa(nomeCella(x, y));
      if (timerScossa.current) window.clearTimeout(timerScossa.current);
      timerScossa.current = window.setTimeout(() => setScossa(""), 420);
      if (v.sbagli === SBAGLI_PER_AIUTO && !v.aiuto) {
        v.aiuto = true;
        setAiuto(true);
        onSbaglio(FRASI_PIXEL.aiuto, { aiuto: true });
      } else {
        onSbaglio(esito === "vuota" ? FRASI_PIXEL.vuota : FRASI_PIXEL.altroColore, { aiuto: false });
      }
    },
    [fermo, quadro, onFinito, onSbaglio],
  );

  // Partita dimostrativa: un quadretto per passo, ripartendo ogni volta dal foglio vero.
  useEffect(() => {
    if (!demo || fermo) return;
    const prossima = prossimaCella(foglio, quadro);
    if (!prossima) return;
    const t = window.setTimeout(() => tocca(prossima.x, prossima.y, prossima.simbolo), 160);
    return () => window.clearTimeout(t);
  }, [demo, fermo, foglio, quadro, tocca]);

  const lato = quadro.righe[0]?.length ?? 6;
  const corrente = rigaCorrente(foglio, quadro);
  const prossima = fermo ? null : prossimaCella(foglio, quadro);
  const fatto = corrente < 0;

  return (
    <>
      {/* Tavolozza */}
      <div className="flex flex-wrap items-center justify-center gap-3 basso:gap-2" data-tavolozza>
        {simboli.map((simbolo) => {
          const nome = quadro.legenda[simbolo];
          const preso = colore === simbolo;
          return (
            <button
              key={simbolo}
              type="button"
              onClick={() => prendi(simbolo)}
              aria-label={nome}
              aria-pressed={preso}
              data-colore={simbolo}
              data-aiuto-colore={aiuto && prossima?.simbolo === simbolo ? "si" : undefined}
              className={`h-14 w-14 rounded-full border-4 shadow-sm transition-transform duration-150 motion-reduce:transition-none ${
                preso ? "scale-110 border-white ring-4 ring-viola-forte" : "border-white ring-2 ring-crema-scuro"
              }`}
              style={{ backgroundColor: COLORI[nome] }}
            />
          );
        })}
      </div>

      {/* Il codice della riga da fare */}
      <div
        className="flex min-h-12 w-full items-center gap-2 rounded-morbido bg-white px-3 py-1.5 text-notte shadow-sm"
        data-codice
        data-riga={fatto ? undefined : corrente + 1}
        aria-live="polite"
      >
        {fatto ? (
          <strong className="w-full text-center text-lg">{FRASI_PIXEL.finito(quadro.nome)}</strong>
        ) : (
          <>
            <span className="shrink-0 rounded-full bg-viola-forte px-2.5 py-1 text-sm font-extrabold text-white">Riga {corrente + 1}</span>
            <CodiceRiga quadro={quadro} y={corrente} modo={modo} />
          </>
        )}
      </div>

      {/* Il foglio a quadretti */}
      <div className="w-full rounded-morbido bg-white p-2 shadow-sm">
        <div className="grid gap-0.5" style={{ gridTemplateColumns: `1.25rem repeat(${lato}, minmax(0, 1fr))` }} data-foglio>
          {modo === "coordinate" && (
            <>
              <span aria-hidden />
              {Array.from({ length: lato }, (_, x) => (
                <span key={x} aria-hidden className="text-center text-xs font-extrabold leading-4 text-notte/70">
                  {LETTERE[x]}
                </span>
              ))}
            </>
          )}
          {foglio.map((riga, y) => [
            <span
              key={`riga-${y}`}
              aria-hidden
              className={`flex items-center justify-center rounded-full text-xs font-extrabold ${
                y === corrente ? "bg-viola-forte text-white" : "text-notte/60"
              }`}
            >
              {y + 1}
            </span>,
            ...riga.map((cella, x) => {
              const nome = nomeCella(x, y);
              const dipinta = cella !== VUOTA;
              const daAiutare = aiuto && prossima?.x === x && prossima?.y === y;
              return (
                <button
                  key={nome}
                  type="button"
                  onClick={() => tocca(x, y)}
                  aria-label={`Cella ${nome}${dipinta ? `, ${quadro.legenda[cella]}` : ""}`}
                  data-cella={nome}
                  data-stato={dipinta ? "dipinta" : "vuota"}
                  data-prossimo={prossima?.x === x && prossima?.y === y ? prossima.simbolo : undefined}
                  data-aiuto-cella={daAiutare ? "si" : undefined}
                  className={`relative aspect-square rounded-[5px] border ${dipinta ? "" : "pixel-vuoto"} ${
                    dipinta ? "border-notte/15" : y === corrente ? "border-viola/70" : "border-crema-scuro"
                  } ${appena === nome ? "pixel-dipinto" : ""} ${scossa === nome ? "opzione-riprova" : ""} ${daAiutare ? "pixel-aiuto" : ""}`}
                  style={{
                    backgroundColor: dipinta ? COLORI[quadro.legenda[cella]] : undefined,
                    minHeight: 0,
                    minWidth: 0,
                  }}
                />
              );
            }),
          ])}
        </div>
      </div>
    </>
  );
}

/** Un quadretto in piccolo, per scrivere il codice: colorato o vuoto. */
function Quadretto({ colore, lato = "h-5 w-5" }: { colore?: NomeColore; lato?: string }) {
  return (
    <span
      aria-hidden
      data-quadretto={colore ?? "vuoto"}
      className={`inline-block shrink-0 rounded-[3px] border ${lato} ${colore ? "" : "pixel-vuoto"} ${colore ? "border-notte/20" : "border-crema-scuro"}`}
      style={{ backgroundColor: colore ? COLORI[colore] : undefined }}
    />
  );
}

/** Il codice di una riga, scritto nel modo dell'età. */
function CodiceRiga({ quadro, y, modo }: { quadro: Quadro; y: number; modo: ModoCodice }) {
  const riga = quadro.righe[y];

  if (modo === "modello") {
    return (
      <span className="flex flex-1 items-center justify-center gap-0.5" role="img" aria-label={descrivi(quadro, y)}>
        {riga.split("").map((c, x) => (
          <Quadretto key={x} colore={c === VUOTA ? undefined : quadro.legenda[c]} lato="h-6 w-6" />
        ))}
      </span>
    );
  }

  if (modo === "conta") {
    return (
      <span className="flex flex-1 flex-wrap items-center gap-x-2 gap-y-1" role="img" aria-label={descrivi(quadro, y)}>
        {tratti(riga).map((t, i) => (
          <span key={i} className="flex items-center gap-0.5 text-lg font-extrabold leading-none">
            {t.quante}
            <Quadretto colore={t.simbolo === VUOTA ? undefined : quadro.legenda[t.simbolo]} />
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className="flex flex-1 flex-wrap items-center gap-x-3 gap-y-1 text-sm font-extrabold leading-tight">
      {coordinateDi(quadro, y).map((g) => (
        <span key={g.simbolo} className="flex items-center gap-1" data-codice-colore={g.simbolo} data-codice-celle={g.celle.join(" ")}>
          <Quadretto colore={quadro.legenda[g.simbolo]} lato="h-4 w-4" />
          <span className="sr-only">{quadro.legenda[g.simbolo]}:</span>
          {g.celle.join(" ")}
        </span>
      ))}
    </span>
  );
}

/** La riga a parole, per chi usa un lettore di schermo: «1 vuoto, 2 rosso…». */
function descrivi(quadro: Quadro, y: number): string {
  return tratti(quadro.righe[y])
    .map((t) => `${t.quante} ${t.simbolo === VUOTA ? (t.quante === 1 ? "vuoto" : "vuoti") : quadro.legenda[t.simbolo]}`)
    .join(", ");
}
