/**
 * Foglie da colorare (/foglie-da-colorare), 20/12/2026, docs/piano-seo.md cantiere 9:
 * «foglie da colorare», 2.400 ricerche al mese, difficoltà 17 (Ubersuggest, novembre 2026).
 *
 * Le cinque forme sono quelle del gioco «Le foglie» (games/_engine/arte.tsx,
 * «foglia-ovale» e le altre), ridisegnate a contorni neri; la quercia è in più,
 * solo da stampare. Disegni nostri. I file in public/stampabili/ li crea
 * `npx tsx scripts/foglie-da-colorare.ts`: anteprima .webp e PDF A4 per foglia,
 * foglie-tutte.pdf (una foglia per pagina) e foglie-forme.pdf (le sei su un
 * foglio, con il nome sotto). Una foglia nuova = una riga qui e il disegno nello script.
 */

export const PERCORSO_FOGLIE_DA_COLORARE = "/foglie-da-colorare";

export interface FogliaDaColorare {
  slug: string;
  /** Il nome della forma, come si dice a scuola. */
  forma: string;
  titolo: string;
  /** Un albero che ha foglie così. */
  albero: string;
  alt: string;
}

export const FOGLIE_DA_COLORARE: FogliaDaColorare[] = [
  { slug: "ovale", forma: "ovale", titolo: "La foglia ovale", albero: "come quelle del faggio", alt: "Foglia ovale da colorare, a contorni neri, con il picciolo e le nervature" },
  { slug: "palmata", forma: "palmata", titolo: "La foglia palmata", albero: "come quelle dell'acero", alt: "Foglia palmata da colorare, con le punte come le dita di una mano aperta" },
  { slug: "cuoriforme", forma: "cuoriforme", titolo: "La foglia a cuore", albero: "come quelle del tiglio", alt: "Foglia cuoriforme da colorare, a forma di cuore, con le nervature" },
  { slug: "lanceolata", forma: "lanceolata", titolo: "La foglia lanceolata", albero: "come quelle del salice", alt: "Foglia lanceolata da colorare, lunga e stretta come la punta di una lancia" },
  { slug: "aghiforme", forma: "aghiforme", titolo: "Il rametto di aghi", albero: "come quelli del pino", alt: "Rametto con le foglie aghiformi da colorare, sottili come aghi" },
  { slug: "quercia", forma: "lobata", titolo: "La foglia di quercia", albero: "la quercia", alt: "Foglia di quercia da colorare, con il bordo a lobi arrotondati" },
];
