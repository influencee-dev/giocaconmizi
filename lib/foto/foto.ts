import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Le foto del sito (template vetrina). Ogni riquadro ha un codice, lo stesso
 * dei prompt per ChatGPT su Drive ("Giocamizi · Prompt immagini"): quando
 * Giorgia consegna lo ZIP, i WebP vanno in public/immagini/ col nome
 * `<file>-<larghezza>.webp` e il riquadro li mostra da solo. Finché il file
 * manca resta l'illustrazione di ripiego: niente immagini rotte.
 * Solo per componenti server: usa il filesystem.
 */

import { FOTO, LARGHEZZE, type CodiceFoto } from "./foto-dati";

export { FOTO, LARGHEZZE, type CodiceFoto, type SchedaFoto } from "./foto-dati";

/** La foto consegnata (la variante più larga), o null se non è ancora arrivata. */
export function fotoSito(codice: CodiceFoto): { src: string; larghezza: number; altezza: number; alt: string } | null {
  const scheda = FOTO[codice];
  for (const l of LARGHEZZE) {
    const nome = `${scheda.file}-${l}.webp`;
    if (existsSync(join(process.cwd(), "public", "immagini", nome))) {
      return { src: `/immagini/${nome}`, larghezza: l, altezza: Math.round(l / scheda.rapporto), alt: scheda.alt };
    }
  }
  return null;
}

/** Larghezze consegnate per le foto delle guide (16:9). */
export const LARGHEZZE_GUIDA = [1440, 960, 640];

/**
 * La foto di testata di una guida (public/immagini/guida-<slug>-<larghezza>.webp),
 * o null se non è ancora arrivata. Il prompt sta nel documento «00 PROMPT GUIDE».
 */
export function fotoGuida(slug: string, alt: string): { src: string; larghezza: number; altezza: number; alt: string } | null {
  for (const l of LARGHEZZE_GUIDA) {
    const nome = `guida-${slug}-${l}.webp`;
    if (existsSync(join(process.cwd(), "public", "immagini", nome))) {
      return { src: `/immagini/${nome}`, larghezza: l, altezza: Math.round((l * 9) / 16), alt };
    }
  }
  return null;
}

/** La stessa foto nella misura più piccola che c'è: per le anteprime (elenco delle guide, home dell'app). */
export function fotoGuidaPiccola(slug: string): string | undefined {
  for (const l of [...LARGHEZZE_GUIDA].reverse()) {
    const nome = `guida-${slug}-${l}.webp`;
    if (existsSync(join(process.cwd(), "public", "immagini", nome))) return `/immagini/${nome}`;
  }
  return undefined;
}

/**
 * Quali foto vere stanno in quale pagina, per la sitemap delle immagini
 * (Google Immagini). Le foto del piè di pagina, uguali ovunque, restano
 * fuori. La batteria SEO controlla che ogni foto in sitemap compaia davvero
 * nella sua pagina: se si sposta un riquadro, va aggiornata questa mappa.
 */
const FOTO_PAGINE: Record<string, CodiceFoto[]> = {
  "/": ["H-01", "H-02", "H-03", "H-04", "H-05", "H-06", "H-07", "H-08"],
  "/chi-siamo": ["H-08"],
  "/giochi": ["G-01"],
  "/feste": ["F-01"],
  "/biglietti": ["F-02"],
  "/guide": ["P-01"],
  "/storie": ["S-01"],
  "/coding": ["S-02"],
  "/metodo": ["I-02"],
  "/perche-lo-facciamo": ["I-03"],
  "/per-insegnanti": ["I-04"],
  "/per-le-mamme": ["I-05"],
};

/** Le foto di Chi siamo, fuori dal registro dei riquadri. */
const FOTO_FISSE: Record<string, string[]> = {
  "/chi-siamo": [
    "/immagini/giorgia-e-domiziana-giocamizi.webp",
    "/immagini/giorgia-palazzo-giocamizi.webp",
    "/immagini/domiziana-giocamizi.webp",
  ],
};

/**
 * Le foto di testata delle categorie della directory (1/1/2027): scene generate da ChatGPT il
 * 15/11/2026 (Drive, 2 Aree → Prompt immagini → «Categorie · Sfondi fotografici»), con Mizi
 * pupazzo e persone generate, mai foto dei locali. File public/immagini/categoria-<slug>-<L>.webp.
 * Il testo alternativo dice quello che si vede davvero nella foto.
 */
const ALT_CATEGORIE: Record<string, string> = {
  "parchi-avventura": "Bambina con casco e imbrago su un ponte sospeso tra gli alberi di un parco avventura, con Mizi sulla piattaforma",
  "parchi-acquatici": "Bambino con i braccioli gioca sotto gli spruzzi nella piscina bassa di un parco acquatico, con la mamma e Mizi sul bordo",
  "laser-game": "Bambini con le pettorine giocano a laser game in un'arena luminosa, con Mizi in mezzo al gioco",
  "musei-per-bambini": "Due bambini e la mamma osservano ingranaggi e una lampadina in un museo della scienza, con Mizi seduta sul tavolo",
  "fattorie-didattiche": "Bambini con l'educatrice guardano una capretta in una fattoria didattica, con Mizi accanto a un cesto di verdure",
  "parchi-all-aperto": "Bambina esce da un tunnel colorato sul prato di un parco giochi all'aperto, con la mamma, un bambino che corre e Mizi",
  ludoteche: "Bambini costruiscono una torre di blocchi colorati sul tappeto di una ludoteca, con l'educatrice e Mizi",
  "parchi-giochi-al-coperto": "Bambini giocano nella piscina di palline di un parco giochi al coperto, con i genitori e Mizi",
  "associazioni-per-bambini": "Bambini dipingono con l'educatrice a un laboratorio creativo, e anche Mizi tiene un pennello",
  "animatori-per-feste": "Un'animatrice fa le bolle di sapone per i bambini a una festa in casa, con Mizi in mezzo a loro",
  "ristoranti-per-bambini": "Una famiglia con due bambini mangia le pizzette a tavola in una pizzeria, con Mizi seduta tra loro",
  "corsi-per-bambini": "Bambini fanno un percorso con i cerchi in palestra insieme all'istruttrice, e Mizi salta nel primo cerchio",
  "teatro-per-bambini": "Bambini e una mamma guardano uno spettacolo di burattini seduti sui cuscini, con Mizi in prima fila",
  "allestimenti-feste": "Una mamma decora la torta e una bambina prepara una ghirlanda di cuori per la festa, con Mizi sul tavolo",
  "sale-feste": "Bambini giocano con i palloncini in una sala feste decorata, con un'educatrice e Mizi",
};

/** La foto di testata di una categoria (la variante più larga), o null se il file non c'è. */
export function fotoCategoria(slug: string): { src: string; larghezza: number; altezza: number; alt: string } | null {
  const alt = ALT_CATEGORIE[slug];
  if (!alt) return null;
  for (const l of LARGHEZZE) {
    const nome = `categoria-${slug}-${l}.webp`;
    if (existsSync(join(process.cwd(), "public", "immagini", nome))) {
      return { src: `/immagini/${nome}`, larghezza: l, altezza: Math.round((l * 9) / 16), alt };
    }
  }
  return null;
}

/** I percorsi delle foto consegnate di una pagina (la variante più larga). */
export function fotoDellaPagina(percorso: string): string[] {
  const riquadri = (FOTO_PAGINE[percorso] ?? []).map((c) => fotoSito(c)?.src).filter((s): s is string => !!s);
  const fisse = (FOTO_FISSE[percorso] ?? []).filter((s) => existsSync(join(process.cwd(), "public", s)));
  // La testata delle pagine categoria della directory (/ludoteche, /sale-feste…).
  const categoria = /^\/[a-z-]+$/.test(percorso) ? fotoCategoria(percorso.slice(1))?.src : undefined;
  return [...new Set([...riquadri, ...fisse, ...(categoria ? [categoria] : [])])];
}
