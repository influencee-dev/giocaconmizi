"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { GameShell } from "@/components/game-shell/GameShell";
import { mescola, uno } from "@/games/_engine/casuale";
import { FRASE_AIUTO, useRound } from "@/games/_engine/nucleo";
import type { GameProps } from "@/games/_engine/tipi";

/**
 * La pizza delle frazioni (8–10 anni) — frazioni come parti di un intero.
 *
 * Due tipi di round, 4 + 4:
 * 1. "Leggi": una pizza tagliata in N fette, K col salame. Il bambino sceglie
 *    la frazione giusta fra 3. Le risposte sbagliate sono gli errori tipici
 *    di terza e quarta: contare le fette bianche, o mettere sotto le fette
 *    bianche invece di tutte le fette (K/(N−K)). Nessuna risposta sbagliata
 *    vale quanto quella giusta (niente 2/4 se la giusta è 1/2).
 * 2. "Fai": la pizza è bianca e Mizi chiede "metti il salame su K/N". Si
 *    toccano le fette (un tocco mette, un altro toglie) e si preme Fatto.
 *    Qualsiasi K fette vanno bene: la frazione non dipende da quali.
 * Il punto del round vale solo al primo tentativo, ma si va avanti solo con
 * la risposta giusta: niente "hai perso".
 *
 * Sul nucleo dal 29/11/2026 (useRound): due tocchi nello stesso istante non
 * fanno avanzare due volte, e dopo due errori nello stesso round scatta
 * l'aiuto. In "leggi" dondola la frazione giusta; in "fai" si accendono, con
 * un bordo viola tratteggiato, le fette da toccare adesso (quelle che
 * mancano, o quelle di troppo). Sotto la pizza un contatore dice quante fette
 * hanno il salame. "Ancora" pesca frazioni nuove dalle stesse rose: ogni
 * frase che Mizi può dire resta nel copione (content/voce-mizi.json).
 */

type Frazione = { n: number; d: number };
type Round = { tipo: "leggi" | "fai"; f: Frazione };

const NOMI: Record<number, [string, string]> = {
  2: ["mezzo", "mezzi"],
  3: ["terzo", "terzi"],
  4: ["quarto", "quarti"],
  5: ["quinto", "quinti"],
  6: ["sesto", "sesti"],
  8: ["ottavo", "ottavi"],
};

/** "un quarto", "3 ottavi": come si legge a voce. */
const aParole = ({ n, d }: Frazione) => (n === 1 ? `un ${NOMI[d][0]}` : `${n} ${NOMI[d][1]}`);

const uguali = (a: Frazione, b: Frazione) => a.n * b.d === b.n * a.d;
const chiave = (f: Frazione) => `${f.n}/${f.d}`;

/** Dal più facile al più difficile: ogni posto pesca da una piccola rosa. */
const ROSE_LEGGI: Frazione[][] = [
  [{ n: 1, d: 2 }, { n: 1, d: 4 }, { n: 1, d: 3 }],
  [{ n: 3, d: 4 }, { n: 2, d: 3 }],
  [{ n: 2, d: 5 }, { n: 5, d: 6 }, { n: 3, d: 5 }],
  [{ n: 3, d: 8 }, { n: 5, d: 8 }],
];
const ROSE_FAI: Frazione[][] = [
  [{ n: 1, d: 4 }, { n: 1, d: 3 }],
  [{ n: 2, d: 3 }, { n: 3, d: 4 }],
  [{ n: 4, d: 6 }, { n: 3, d: 5 }],
  [{ n: 7, d: 8 }, { n: 5, d: 8 }],
];

/** La giusta più due sbagliate, mai equivalenti alla giusta né "improprie". */
function opzioniPer(f: Frazione): Frazione[] {
  const candidate: Frazione[] = [
    { n: f.d - f.n, d: f.d }, // ha contato le fette bianche
    { n: f.n, d: f.d - f.n }, // sotto le bianche invece di tutte
    { n: f.n, d: f.d + 1 },
    { n: f.n + 1, d: f.d },
    { n: f.n - 1, d: f.d },
    { n: f.n, d: f.d * 2 },
  ];
  const scelte: Frazione[] = [f];
  for (const c of candidate) {
    if (scelte.length === 3) break;
    // Solo denominatori che sappiamo dire a voce (niente "noni").
    if (c.n < 1 || c.n >= c.d || !NOMI[c.d]) continue;
    if (scelte.some((s) => uguali(s, c))) continue;
    scelte.push(c);
  }
  return mescola(scelte);
}

/** Lo spicchio i di d, in coordinate 0–100, a partire dalle ore 12. */
function spicchio(i: number, d: number, r = 44) {
  const a0 = (i / d) * 2 * Math.PI - Math.PI / 2;
  const a1 = ((i + 1) / d) * 2 * Math.PI - Math.PI / 2;
  const x0 = 50 + r * Math.cos(a0);
  const y0 = 50 + r * Math.sin(a0);
  const x1 = 50 + r * Math.cos(a1);
  const y1 = 50 + r * Math.sin(a1);
  const grande = 1 / d > 0.5 ? 1 : 0;
  return `M50 50 L${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${grande} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
}

/** Le fette di salame: tre tondini nel mezzo dello spicchio. */
function salami(i: number, d: number) {
  const centro = ((i + 0.5) / d) * 2 * Math.PI - Math.PI / 2;
  const raggio = d >= 6 ? 4 : 5.5;
  const posti = d >= 6 ? [26] : [18, 32];
  const punti: { x: number; y: number; r: number }[] = [];
  for (const dist of posti) {
    punti.push({ x: 50 + dist * Math.cos(centro), y: 50 + dist * Math.sin(centro), r: raggio });
  }
  if (d <= 4) {
    const lato = centro + (d === 2 ? 0.6 : 0.35);
    punti.push({ x: 50 + 26 * Math.cos(lato), y: 50 + 26 * Math.sin(lato), r: raggio });
  }
  return punti;
}

function Pizza({
  d,
  piene,
  onTocca,
  accese = [],
}: {
  d: number;
  piene: boolean[];
  onTocca?: (i: number) => void;
  /** Le fette dell'aiuto: bordo viola tratteggiato. */
  accese?: boolean[];
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={260}
      height={260}
      className="h-auto w-[260px] max-w-full basso:w-[190px]"
      role={onTocca ? "group" : "img"}
      aria-label={`Pizza tagliata in ${d} fette`}
    >
      {/* Il cornicione */}
      <circle cx="50" cy="50" r="48" fill="#E0A458" stroke="#B9782F" strokeWidth="1.5" />
      {Array.from({ length: d }, (_, i) => (
        <g key={i}>
          <path
            d={spicchio(i, d)}
            fill={piene[i] ? "#E86F4F" : "#F8E3A6"}
            stroke="#B9782F"
            strokeWidth="1.2"
            data-aiuto-fetta={accese[i] ? "si" : undefined}
            {...(onTocca
              ? {
                  role: "button",
                  tabIndex: 0,
                  "aria-label": `Fetta ${i + 1}`,
                  "aria-pressed": piene[i],
                  onClick: () => onTocca(i),
                  onKeyDown: (e: React.KeyboardEvent) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onTocca(i);
                    }
                  },
                  style: { cursor: "pointer" },
                }
              : {})}
          />
          {piene[i] &&
            salami(i, d).map((p, j) => (
              <circle key={j} cx={p.x} cy={p.y} r={p.r} fill="#B8323A" stroke="#8E2229" strokeWidth="0.6" pointerEvents="none" />
            ))}
        </g>
      ))}
      {/* L'aiuto sopra tutte le fette, così il bordo non resta coperto dalla vicina.
          Viola su bianco: colori che nella pizza non ci sono. */}
      {accese.map((acc, i) =>
        acc ? (
          <path
            key={`a${i}`}
            d={spicchio(i, d, 42)}
            fill="none"
            stroke="#7C4DCC"
            strokeWidth="2.6"
            strokeDasharray="4 3"
            strokeLinejoin="round"
            pointerEvents="none"
            className="fetta-aiuto"
          />
        ) : null,
      )}
    </svg>
  );
}

/** La frazione scritta come a scuola: numeratore, linea, denominatore. */
function Scritta({ f, grande = false }: { f: Frazione; grande?: boolean }) {
  return (
    <span className={`inline-flex flex-col items-center font-black leading-none text-notte ${grande ? "text-4xl" : "text-3xl"}`}>
      <span>{f.n}</span>
      <span className="my-1 h-1 w-8 rounded bg-notte" aria-hidden />
      <span>{f.d}</span>
    </span>
  );
}

/** Le lodi della pizza, una per round: ogni coppia lode + frazione è registrata. */
const LODI_PIZZA = ["Giusto!", "Esatto!", "Evviva!", "Perfetto!"];

/** Quattro "leggi" e quattro "fai", dal più facile al più difficile. */
const generaRound = (): Round[] => [
  ...ROSE_LEGGI.map((rosa) => ({ tipo: "leggi" as const, f: uno(rosa) })),
  ...ROSE_FAI.map((rosa) => ({ tipo: "fai" as const, f: uno(rosa) })),
];

export default function Game({ onProgress, onComplete, demo = false }: GameProps) {
  const [round, setRound] = useState<Round[]>(generaRound);
  const totale = round.length;
  const partita = useRound({ totale, onProgress, onComplete, erroriPerAiuto: 2, pausa: 1400 });
  const { indice, finito, inPausa, aiuto, erroriRound, giusto, sbagliato } = partita;
  const ricominciaPartita = partita.ricomincia;

  const corrente = round[Math.min(indice, totale - 1)];
  const { f } = corrente;

  // Fette toccate e avviso valgono solo per il round in cui sono nati.
  const [tocchi, setTocchi] = useState<{ indice: number; piene: boolean[] }>({ indice: 0, piene: [] });
  const [nota, setNota] = useState<{ indice: number; testo: string } | null>(null);
  const fette = tocchi.indice === indice && tocchi.piene.length === f.d ? tocchi.piene : Array<boolean>(f.d).fill(false);
  const avviso = nota && nota.indice === indice ? nota.testo : null;

  // Le fette col salame: nei round "leggi" sono le prime K, a partire da un
  // punto a caso, così non sono sempre in alto a destra.
  const partenza = useMemo(() => Math.floor(Math.random() * f.d), [f.d, indice, round]); // eslint-disable-line react-hooks/exhaustive-deps
  const pieneLeggi = useMemo(
    () => Array.from({ length: f.d }, (_, i) => (i - partenza + f.d) % f.d < f.n),
    [f, partenza],
  );
  const opzioni = useMemo(() => opzioniPer(f), [f]);

  const vinci = useCallback(() => {
    const nome = aParole(f);
    if (giusto(`${LODI_PIZZA[indice % LODI_PIZZA.length]} ${nome.charAt(0).toUpperCase()}${nome.slice(1)}.`)) setNota(null);
  }, [f, indice, giusto]);

  /** Il primo errore dice il trucco; al secondo parla il nucleo e scatta l'aiuto. */
  const sbaglia = useCallback(
    (frase: string) => {
      if (inPausa || finito) return;
      const scatta = !aiuto && erroriRound + 1 >= 2;
      sbagliato(scatta ? undefined : frase);
      setNota({ indice, testo: scatta ? FRASE_AIUTO : frase });
    },
    [aiuto, erroriRound, finito, inPausa, indice, sbagliato],
  );

  const scegli = useCallback(
    (o: Frazione) => {
      if (inPausa || finito) return;
      if (o.n === f.n && o.d === f.d) return vinci();
      const bianche = f.d - f.n;
      sbaglia(
        o.d !== f.d
          ? `Quante fette ci sono in tutto? Sono ${f.d}: il numero sotto la linea conta tutte le fette.`
          : o.n === bianche
            ? `Quella conta le fette senza salame. Conta quelle col salame.`
            : `Conta di nuovo le fette col salame.`,
      );
    },
    [f, finito, inPausa, sbaglia, vinci],
  );

  const tocca = useCallback(
    (i: number) => {
      if (inPausa || finito) return;
      setNota(null);
      setTocchi((prima) => {
        const base = prima.indice === indice && prima.piene.length === f.d ? prima.piene : Array<boolean>(f.d).fill(false);
        return { indice, piene: base.map((v, j) => (j === i ? !v : v)) };
      });
    },
    [f.d, finito, inPausa, indice],
  );

  const controlla = useCallback(
    (scelte?: boolean[]) => {
      if (inPausa || finito) return;
      const piene = (scelte ?? fette).filter(Boolean).length;
      if (piene === f.n) return vinci();
      sbaglia(
        piene < f.n
          ? `Ne mancano: il salame va su ${f.n} ${f.n === 1 ? "fetta" : "fette"} su ${f.d}.`
          : `Sono troppe: tocca una fetta per togliere il salame. ${f.n === 1 ? "Ne serve 1" : `Ne servono ${f.n}`}.`,
      );
    },
    [f, fette, finito, inPausa, sbaglia, vinci],
  );

  // L'aiuto del round "fai": le fette da toccare adesso. Se ne mancano, le
  // prime vuote che servono; se sono troppe, quelle col salame in più.
  const quantePiene = fette.filter(Boolean).length;
  const accese = useMemo(() => {
    if (corrente.tipo !== "fai" || !aiuto || inPausa) return [];
    const differenza = f.n - quantePiene;
    let restano = Math.abs(differenza);
    return fette.map((piena) => {
      if (restano === 0) return false;
      const serve = differenza > 0 ? !piena : piena;
      if (serve) restano--;
      return serve;
    });
  }, [aiuto, corrente.tipo, f.n, fette, inPausa, quantePiene]);

  // Demo per i reel: risponde giusto da sola.
  useEffect(() => {
    if (!demo || finito || inPausa) return;
    const t = window.setTimeout(() => {
      if (corrente.tipo === "leggi") {
        scegli(f);
      } else {
        const giuste = Array.from({ length: f.d }, (_, i) => i < f.n);
        setTocchi({ indice, piene: giuste });
        controlla(giuste);
      }
    }, 1500);
    return () => window.clearTimeout(t);
  }, [demo, finito, inPausa, corrente.tipo, f, indice, scegli, controlla]);

  const ricomincia = useCallback(() => {
    setRound(generaRound());
    setTocchi({ indice: 0, piene: [] });
    setNota(null);
    ricominciaPartita();
  }, [ricominciaPartita]);

  const istruzione =
    corrente.tipo === "leggi"
      ? "Mizi ha messo il salame su alcune fette. Che frazione della pizza è col salame?"
      : `Metti il salame su ${aParole(f)} della pizza: tocca le fette, poi premi Fatto.`;

  return (
    <GameShell
      titolo="La pizza delle frazioni"
      istruzione={istruzione}
      round={indice}
      totaleRound={totale}
      finito={finito}
      stelle={partita.stelle}
      onAncora={ricomincia}
    >
      {/* data-* servono alla verifica e2e: tipo di round e frazione giusta. */}
      <div
        {...partita.attributi}
        data-pizza
        data-tipo={corrente.tipo}
        data-frazione={chiave(f)}
        className="flex h-full w-full max-w-xl flex-col items-center justify-center gap-4 basso:gap-2"
      >
        {corrente.tipo === "fai" && (
          <div className={`flex items-center gap-3 rounded-2xl border-4 bg-white px-5 py-2 basso:py-1 ${inPausa ? "border-verde" : "border-crema-scuro"}`}>
            <span className="text-lg font-extrabold text-notte">Salame su</span>
            <Scritta f={f} grande />
            <span className="text-lg font-extrabold text-notte">della pizza</span>
          </div>
        )}

        <Pizza
          d={f.d}
          piene={corrente.tipo === "leggi" ? pieneLeggi : fette}
          onTocca={corrente.tipo === "fai" ? tocca : undefined}
          accese={accese}
        />

        {corrente.tipo === "fai" && (
          // Contare 7 fette su 8 a occhio è facile sbagliare: il contatore aiuta
          // a controllare prima di premere Fatto (si legge, non si dice).
          <p data-contatore className="text-base font-bold text-notte-tenue">
            Col salame: {quantePiene} {quantePiene === 1 ? "fetta" : "fette"} su {f.d}
          </p>
        )}

        <p className="min-h-7 text-center text-lg font-bold text-notte basso:min-h-6 basso:text-base" aria-live="polite">
          {avviso}
        </p>

        {corrente.tipo === "leggi" ? (
          <div className="flex items-center justify-center gap-4">
            {opzioni.map((o) => {
              const giusta = o.n === f.n && o.d === f.d;
              const dondola = aiuto && giusta && !inPausa;
              return (
                <button
                  key={chiave(o)}
                  type="button"
                  onClick={() => scegli(o)}
                  disabled={inPausa}
                  aria-label={aParole(o)}
                  data-aiuto-opzione={dondola ? "si" : undefined}
                  className={`flex h-24 w-20 touch-manipulation items-center justify-center rounded-2xl border-4 active:scale-95 basso:h-20 ${
                    inPausa && giusta ? "border-verde bg-white" : dondola ? "opzione-aiuto border-giallo bg-giallo/20" : "border-crema-scuro bg-white"
                  }`}
                >
                  <Scritta f={o} />
                </button>
              );
            })}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => controlla()}
            disabled={inPausa}
            className="touch-manipulation rounded-2xl bg-viola px-10 py-4 text-xl font-extrabold text-white active:scale-95 disabled:opacity-60 basso:py-3"
          >
            Fatto
          </button>
        )}
      </div>
    </GameShell>
  );
}
