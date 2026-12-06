/**
 * Il secchiello sui disegni veri (6/12/2026): i disegni di Natale fatti con
 * ChatGPT sono immagini, non forme. Le linee nere diventano «muri» e il tocco
 * riempie tutta la zona chiusa intorno al dito, come in un album da colorare.
 * Logica pura, senza React né canvas: la usano lo schermo, la demo e le prove.
 */

/** Sotto questa luminosità (0-255) un pixel del disegno è linea, cioè muro. */
export const SOGLIA_MURO = 190;

/** Dai pixel RGBA del disegno ai muri: 1 dove c'è la linea, 0 dove si colora. */
export function muriDa(rgba: Uint8ClampedArray, larghezza: number, altezza: number): Uint8Array {
  const muri = new Uint8Array(larghezza * altezza);
  for (let i = 0; i < muri.length; i++) {
    const r = rgba[i * 4];
    const g = rgba[i * 4 + 1];
    const b = rgba[i * 4 + 2];
    const a = rgba[i * 4 + 3];
    const luce = a < 128 ? 255 : 0.299 * r + 0.587 * g + 0.114 * b;
    muri[i] = luce < SOGLIA_MURO ? 1 : 0;
  }
  return muri;
}

/**
 * Riempie la zona intorno a (x, y) con il colore [r, g, b]: scrive nei pixel
 * RGBA `colori` e restituisce quanti pixel ha colorato (0 se si tocca una linea).
 * Riempie anche una cornice di 2 pixel dentro le linee, così tra colore e linea
 * non resta un filo bianco.
 */
export function riempiZona(
  muri: Uint8Array,
  colori: Uint8ClampedArray,
  larghezza: number,
  altezza: number,
  x: number,
  y: number,
  [r, g, b]: [number, number, number],
): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  if (x0 < 0 || y0 < 0 || x0 >= larghezza || y0 >= altezza) return 0;
  const inizio = y0 * larghezza + x0;
  if (muri[inizio]) return 0;
  const visto = new Uint8Array(larghezza * altezza);
  const pila = [inizio];
  visto[inizio] = 1;
  const zona: number[] = [];
  while (pila.length) {
    const i = pila.pop()!;
    zona.push(i);
    const px = i % larghezza;
    const py = (i - px) / larghezza;
    const vicini = [px > 0 ? i - 1 : -1, px < larghezza - 1 ? i + 1 : -1, py > 0 ? i - larghezza : -1, py < altezza - 1 ? i + larghezza : -1];
    for (const v of vicini) {
      if (v < 0 || visto[v] || muri[v]) continue;
      visto[v] = 1;
      pila.push(v);
    }
  }
  const pinta = (i: number) => {
    colori[i * 4] = r;
    colori[i * 4 + 1] = g;
    colori[i * 4 + 2] = b;
    colori[i * 4 + 3] = 255;
  };
  for (const i of zona) pinta(i);
  // La cornice: i pixel di linea a un passo o due dalla zona prendono il colore
  // sotto la linea (il disegno sopra li copre col nero, ma niente aloni bianchi).
  let bordo = zona;
  for (let giro = 0; giro < 2; giro++) {
    const nuovi: number[] = [];
    for (const i of bordo) {
      const px = i % larghezza;
      const vicini = [px > 0 ? i - 1 : -1, px < larghezza - 1 ? i + 1 : -1, i - larghezza, i + larghezza];
      for (const v of vicini) {
        if (v < 0 || v >= visto.length || visto[v]) continue;
        visto[v] = 1;
        pinta(v);
        nuovi.push(v);
      }
    }
    bordo = nuovi;
  }
  return zona.length;
}

/** Punti di partenza per la demo: uno per zona, le zone più grandi prima. */
export function zoneDellaDemo(muri: Uint8Array, larghezza: number, altezza: number, quante: number): [number, number][] {
  const visto = new Uint8Array(larghezza * altezza);
  const zone: { punto: [number, number]; area: number }[] = [];
  const passo = 24;
  for (let y = passo; y < altezza; y += passo) {
    for (let x = passo; x < larghezza; x += passo) {
      const i = y * larghezza + x;
      if (muri[i] || visto[i]) continue;
      let area = 0;
      const pila = [i];
      visto[i] = 1;
      while (pila.length) {
        const j = pila.pop()!;
        area++;
        const jx = j % larghezza;
        for (const v of [jx > 0 ? j - 1 : -1, jx < larghezza - 1 ? j + 1 : -1, j - larghezza, j + larghezza]) {
          if (v < 0 || v >= visto.length || visto[v] || muri[v]) continue;
          visto[v] = 1;
          pila.push(v);
        }
      }
      if (area > 400) zone.push({ punto: [x, y], area });
    }
  }
  return zone.sort((a, b) => b.area - a.area).slice(0, quante).map((z) => z.punto);
}
