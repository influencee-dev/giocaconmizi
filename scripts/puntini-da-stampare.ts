// Unisci i puntini da stampare (16/12/2026, docs/piano-seo.md cantiere 9):
// npx tsx scripts/puntini-da-stampare.ts
// Prende le figure di lib/giochi/puntini-da-stampare.ts (quelle del gioco «Unisci
// i puntini» più il cuore e l'albero di Natale) e le disegna come puntini neri
// numerati su bianco, senza le linee: il numero sta fuori dalla figura, sulla
// retta dal centro al puntino, così non si accavalla. Il puntino 1 ha anche un
// anello, per sapere da dove partire. Scrive in public/stampabili/:
// puntini-<slug>.webp (anteprima, 600 px), puntini-<slug>.pdf (A4) e
// puntini-tutti.pdf.
import { mkdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";
import { CARTELLA_STAMPABILI } from "../lib/giochi/disegni-da-colorare";
import { PUNTINI_DA_STAMPARE, type PuntiniDaStampare } from "../lib/giochi/puntini-da-stampare";
import { pdfA4 } from "./pdf-a4.mjs";

const USCITA = `public${CARTELLA_STAMPABILI}`;
mkdirSync(USCITA, { recursive: true });

// A4 a 150 dpi, come i disegni da colorare.
const W = 1240,
  H = 1754,
  MARGINE = 110;
const NERO = "#1F2430";

/** La figura a puntini, 400 × 400: le coordinate 0–100 vanno in 40–360. */
export function svgPuntini(f: PuntiniDaStampare): string {
  const p = f.punti.map(([x, y]) => [40 + x * 3.2, 40 + y * 3.2] as const);
  const cx = p.reduce((s, q) => s + q[0], 0) / p.length;
  const cy = p.reduce((s, q) => s + q[1], 0) / p.length;
  const pezzi: string[] = [];
  const unit = (ax: number, ay: number) => {
    const d = Math.hypot(ax, ay) || 1;
    return [ax / d, ay / d] as const;
  };
  p.forEach(([x, y], i) => {
    // Il numero va fuori dall'angolo che il puntino fa con i due vicini (la
    // bisettrice, dalla parte opposta): così non finisce sul puntino accanto.
    // Su un tratto quasi dritto si va di lato, dalla parte lontana dal centro.
    const prima = p[(i - 1 + p.length) % p.length],
      dopo = p[(i + 1) % p.length];
    const [ax, ay] = unit(prima[0] - x, prima[1] - y);
    const [bx, by] = unit(dopo[0] - x, dopo[1] - y);
    let [dx, dy] = [-(ax + bx), -(ay + by)];
    if (Math.hypot(dx, dy) < 0.3) {
      [dx, dy] = [-ay, ax];
      if (dx * (x - cx) + dy * (y - cy) < 0) [dx, dy] = [-dx, -dy];
    }
    [dx, dy] = unit(dx, dy);
    const tx = x + dx * 20,
      ty = y + dy * 20 + 7;
    if (i === 0) pezzi.push(`<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="${NERO}" stroke-width="3"/>`);
    pezzi.push(`<circle cx="${x}" cy="${y}" r="6" fill="${NERO}"/>`);
    pezzi.push(`<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" font-family="DejaVu Sans, Arial, sans-serif" font-weight="bold" font-size="20" fill="${NERO}" text-anchor="middle">${i + 1}</text>`);
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="2000" height="2000"><rect width="400" height="400" fill="#ffffff"/>${pezzi.join("")}</svg>`;
}

async function main() {
  const tutte: Buffer[] = [];
  for (const f of PUNTINI_DA_STAMPARE) {
    const png = await sharp(Buffer.from(svgPuntini(f))).flatten({ background: "#ffffff" }).png().toBuffer();
    const disegno = await sharp(png)
      .grayscale()
      .resize({ width: W - 2 * MARGINE, height: H - 2 * MARGINE, fit: "inside" })
      .toBuffer();
    const foglio = await sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } })
      .composite([{ input: disegno, gravity: "centre" }])
      .grayscale()
      .jpeg({ quality: 82 })
      .toBuffer();
    const jpeg = await sharp(foglio).toColourspace("b-w").jpeg({ quality: 82 }).toBuffer();
    tutte.push(jpeg);
    writeFileSync(`${USCITA}/puntini-${f.slug}.pdf`, pdfA4([jpeg], W, H));
    await sharp(png).resize({ width: 600 }).webp({ quality: 80 }).toFile(`${USCITA}/puntini-${f.slug}.webp`);
    console.log(f.slug);
  }
  writeFileSync(`${USCITA}/puntini-tutti.pdf`, pdfA4(tutte, W, H));
  console.log(`puntini-da-stampare: ${PUNTINI_DA_STAMPARE.length} figure in ${USCITA}`);
}

main();
