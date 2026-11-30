"use client";

import { useEffect, useState } from "react";
import { CHIAVE_PROFILO, leggiProfilo, type Profilo } from "@/lib/famiglia/profilo";

/**
 * I punti di Mizi (richiesta di Giorgia del 29/11/2026): nei giochi «per tutti»
 * che piacciono di più (il salto di Mizi, la missione sul ghiaccio, Vesti Mizi)
 * ogni partita finita dà dei punti, che si sommano partita dopo partita.
 * Ogni 1000 punti arriva un «buono amore» da usare con mamma o papà (decisione
 * di Giorgia del 29/11/2026: per ora tempo insieme, non soldi né premi): per
 * questo si contano per bambino e non si perdono mai.
 *
 * Regole, le stesse dell'album (lib/giochi/album.ts): i punti non scadono, non
 * c'è una classifica, non ci sono premi a tempo né serie da non perdere. Si
 * guadagnano finendo i livelli; un errore non toglie niente.
 *
 * Restano SOLO sul telefono (localStorage «giocamizi-punti», registrato in
 * lib/contenuti/legal.ts), nel profilo del bambino attivo: al server non arriva
 * niente. Senza profilo vanno in un salvadanaio «ospite», che passa al primo
 * bambino quando si crea il profilo. Per trasformarli in buoni servirà l'account
 * del genitore, che li porterà con sé.
 */

export const CHIAVE_PUNTI = "giocamizi-punti";
const EVENTO = "giocamizi-punti";
const OSPITE = "ospite";

import { BUONI_AMORE, PUNTI_PER_BUONO, alProssimoBuono } from "./giochi-a-punti";
export { conPunti, GIOCHI_A_PUNTI, PUNTI_LIVELLO, PUNTI_STELLA, puntiPartita } from "./giochi-a-punti";

/** Un buono amore vinto: il numero (1, 2, 3…), il tipo, quando, e quando è stato usato. */
export interface Buono {
  n: number;
  tipo: string;
  vinto: string;
  usato?: string;
}

export interface ContoPunti {
  totale: number;
  partite: number;
  /** Per gioco: la partita migliore e quante partite. */
  giochi: Record<string, { migliore: number; partite: number }>;
  /** I buoni amore vinti, uno ogni 1000 punti. */
  buoni: Buono[];
}

interface Salvadanaio {
  versione: 1;
  bimbi: Record<string, ContoPunti>;
}

/** Quello che la festa racconta. */
export interface EsitoPunti {
  guadagnati: number;
  totale: number;
  /** La partita migliore di sempre in questo gioco (non alla prima partita). */
  record: boolean;
  /** Il nome del bambino, se c'è il profilo. */
  nome: string | null;
  /** I buoni amore vinti proprio con questa partita (di solito nessuno o uno). */
  buoniNuovi: Buono[];
  /** Quanti punti mancano al prossimo buono. */
  alProssimo: number;
}

const VUOTO: ContoPunti = { totale: 0, partite: 0, giochi: {}, buoni: [] };

/** Il giorno del telefono, AAAA-MM-GG. */
function oggi(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Il buono numero n: i tipi escono in ordine e poi si ricomincia. */
const buonoNumero = (n: number, vinto: string): Buono => ({ n, tipo: BUONI_AMORE[(n - 1) % BUONI_AMORE.length].id, vinto });

/** Il salvadanaio del bambino attivo: il suo nome, o «ospite» senza profilo. */
export function chiaveBimbo(profilo: Profilo | null): string {
  const b = profilo?.bimbi[profilo.attivo];
  const nome = b?.nome.trim().toLowerCase();
  return nome ? `bimbo:${nome}` : OSPITE;
}

function conto(x: unknown): ContoPunti {
  if (!x || typeof x !== "object") return VUOTO;
  const c = x as Partial<ContoPunti>;
  const totale = Number(c.totale);
  return {
    totale: Number.isFinite(totale) && totale > 0 ? Math.floor(totale) : 0,
    partite: Number(c.partite) > 0 ? Math.floor(Number(c.partite)) : 0,
    giochi: c.giochi && typeof c.giochi === "object" ? c.giochi : {},
    buoni: Array.isArray(c.buoni) ? c.buoni.filter((b) => b && typeof b.n === "number" && typeof b.tipo === "string") : [],
  };
}

function leggiSalvadanaio(): Salvadanaio {
  try {
    const s = JSON.parse(window.localStorage.getItem(CHIAVE_PUNTI) ?? "null") as Partial<Salvadanaio> | null;
    if (!s || typeof s !== "object" || !s.bimbi || typeof s.bimbi !== "object") return { versione: 1, bimbi: {} };
    return { versione: 1, bimbi: Object.fromEntries(Object.entries(s.bimbi).map(([k, v]) => [k, conto(v)])) };
  } catch {
    return { versione: 1, bimbi: {} };
  }
}

function salva(s: Salvadanaio) {
  try {
    window.localStorage.setItem(CHIAVE_PUNTI, JSON.stringify(s));
  } catch {
    // Navigazione privata o memoria piena: i punti valgono per questa visita.
  }
  window.dispatchEvent(new Event(EVENTO));
}

/**
 * Il salvadanaio con i punti dell'ospite già passati al bambino attivo: chi
 * gioca prima di creare il profilo non perde niente. Succede una volta sola,
 * al primo bambino che ha un profilo e ancora nessun punto.
 */
function conOspiteSistemato(profilo: Profilo | null): { s: Salvadanaio; chiave: string } {
  const s = leggiSalvadanaio();
  const chiave = chiaveBimbo(profilo);
  const ospite = s.bimbi[OSPITE];
  if (chiave !== OSPITE && ospite && ospite.totale > 0 && !s.bimbi[chiave]) {
    s.bimbi[chiave] = ospite;
    delete s.bimbi[OSPITE];
    salva(s);
  }
  return { s, chiave };
}

/** I punti del bambino attivo. */
export function leggiPunti(): ContoPunti {
  if (typeof window === "undefined") return VUOTO;
  const { s, chiave } = conOspiteSistemato(leggiProfilo());
  return s.bimbi[chiave] ?? VUOTO;
}

/** Aggiunge i punti di una partita finita al bambino attivo. */
export function registraPunti(slug: string, guadagnati: number): EsitoPunti {
  const profilo = leggiProfilo();
  const { s, chiave } = conOspiteSistemato(profilo);
  const prima = s.bimbi[chiave] ?? VUOTO;
  const g = prima.giochi[slug];
  const punti = Math.max(0, Math.floor(guadagnati));
  const totale = prima.totale + punti;
  // Un buono per ogni migliaio superato (contando quelli già dati: mai due volte lo stesso).
  const dovuti = Math.floor(totale / PUNTI_PER_BUONO);
  const giorno = oggi();
  const buoniNuovi = Array.from({ length: Math.max(0, dovuti - prima.buoni.length) }, (_, i) => buonoNumero(prima.buoni.length + i + 1, giorno));
  const dopo: ContoPunti = {
    totale,
    partite: prima.partite + 1,
    giochi: { ...prima.giochi, [slug]: { migliore: Math.max(g?.migliore ?? 0, punti), partite: (g?.partite ?? 0) + 1 } },
    buoni: [...prima.buoni, ...buoniNuovi],
  };
  salva({ ...s, bimbi: { ...s.bimbi, [chiave]: dopo } });
  const b = profilo?.bimbi[profilo.attivo];
  return {
    guadagnati: punti,
    totale,
    record: Boolean(g) && punti > g!.migliore,
    nome: b?.nome.trim() || null,
    buoniNuovi,
    alProssimo: alProssimoBuono(totale),
  };
}

/** Mamma o papà segnano un buono come usato (o, per sbaglio, di nuovo da usare). */
export function segnaBuono(n: number, usato: boolean) {
  const { s, chiave } = conOspiteSistemato(leggiProfilo());
  const c = s.bimbi[chiave];
  if (!c) return;
  const buoni = c.buoni.map((b) => (b.n === n ? { ...b, usato: usato ? oggi() : undefined } : b));
  salva({ ...s, bimbi: { ...s.bimbi, [chiave]: { ...c, buoni } } });
}

/** I punti del bambino attivo, aggiornati quando cambiano (o cambia il bambino). */
export function usePunti(): { conto: ContoPunti; pronto: boolean } {
  const [stato, setStato] = useState<{ conto: ContoPunti; pronto: boolean }>({ conto: VUOTO, pronto: false });
  useEffect(() => {
    const aggiorna = () => setStato({ conto: leggiPunti(), pronto: true });
    aggiorna();
    const daAltraScheda = (e: StorageEvent) => {
      if (e.key === null || e.key === CHIAVE_PUNTI || e.key === CHIAVE_PROFILO) aggiorna();
    };
    window.addEventListener(EVENTO, aggiorna);
    window.addEventListener("giocamizi-profilo", aggiorna);
    window.addEventListener("storage", daAltraScheda);
    return () => {
      window.removeEventListener(EVENTO, aggiorna);
      window.removeEventListener("giocamizi-profilo", aggiorna);
      window.removeEventListener("storage", daAltraScheda);
    };
  }, []);
  return stato;
}

/**
 * «Cancella i miei dati» (pagina Profilo): i nomi dei bambini spariscono dal
 * salvadanaio, i punti no. Si sommano tutti nel salvadanaio senza nome, che
 * passerà al primo bambino del prossimo profilo.
 */
export function togliNomiDaiPunti() {
  const s = leggiSalvadanaio();
  const tutti = Object.values(s.bimbi);
  if (!tutti.length) return;
  const giochi: ContoPunti["giochi"] = {};
  for (const c of tutti)
    for (const [slug, g] of Object.entries(c.giochi))
      giochi[slug] = { migliore: Math.max(giochi[slug]?.migliore ?? 0, g.migliore), partite: (giochi[slug]?.partite ?? 0) + g.partite };
  const ospite: ContoPunti = {
    totale: tutti.reduce((n, c) => n + c.totale, 0),
    partite: tutti.reduce((n, c) => n + c.partite, 0),
    giochi,
    // I buoni di tutti, rinumerati in fila.
    buoni: tutti.flatMap((c) => c.buoni).map((b, i) => ({ ...b, n: i + 1 })),
  };
  salva({ versione: 1, bimbi: { [OSPITE]: ospite } });
}
