// Foglie da colorare (20/12/2026, docs/piano-seo.md cantiere 9):
// npx tsx scripts/foglie-da-colorare.ts
// Le cinque forme del gioco «Le foglie» (games/_engine/arte.tsx) più la quercia,
// ridisegnate a contorni neri su bianco: lamina bianca col bordo nero, nervature
// sottili, picciolo e aghi «a tubo» (riga nera larga con una bianca sopra), così
// anche il picciolo si può colorare. Scrive in public/stampabili/:
// foglie-<slug>.webp (anteprima, 600 px), foglie-<slug>.pdf (A4), foglie-tutte.pdf
// (una foglia per pagina) e foglie-forme.pdf (le sei su un foglio, col nome sotto).
import { mkdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";
import { CARTELLA_STAMPABILI } from "../lib/giochi/disegni-da-colorare";
import { FOGLIE_DA_COLORARE, type FogliaDaColorare } from "../lib/giochi/foglie-da-colorare";
import { pdfA4 } from "./pdf-a4.mjs";

const USCITA = `public${CARTELLA_STAMPABILI}`;
mkdirSync(USCITA, { recursive: true });

// A4 a 150 dpi, come gli altri stampabili.
const W = 1240,
  H = 1754,
  MARGINE = 110;
const NERO = "#1F2430";

const lamina = (d: string) => `<path d="${d}" fill="#ffffff" stroke="${NERO}" stroke-width="1.5" stroke-linejoin="round"/>`;
const nervature = (d: string) => `<path d="${d}" fill="none" stroke="${NERO}" stroke-width="0.7" stroke-linecap="round"/>`;
/** Un tratto «a tubo»: bordo nero e dentro bianco, da colorare. */
const tubo = (d: string, largo = 4.4) =>
  `<path d="${d}" fill="none" stroke="${NERO}" stroke-width="${largo}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="#ffffff" stroke-width="${(largo - 1.8).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`;

/** Il disegno della foglia, in coordinate 0–100 (come nel gioco). */
function foglia(slug: string): string {
  switch (slug) {
    case "ovale":
      return tubo("M50 78v18") + lamina("M50 6c30 14 36 52 0 74C14 58 20 20 50 6z") + nervature("M50 12v66M50 30l-15-7M50 30l15-7M50 46l-20-8M50 46l20-8M50 61l-15-5M50 61l15-5");
    case "palmata":
      return (
        tubo("M50 66v30") +
        lamina("M50 4l8 22 17-10-5 22 22-2-16 18 13 12H62L50 80 38 66H11l13-12L8 36l22 2-5-22 17 10z") +
        nervature("M50 64V12M50 64L72 21M50 64L28 21M50 64L85 38M50 64L15 38M50 64L80 63M50 64L20 63")
      );
    case "cuoriforme":
      return (
        tubo("M50 34c0-8 4-16 2-26") +
        lamina("M50 92C20 68 6 46 14 30c8-14 30-10 36 4 6-14 28-18 36-4 8 16-6 38-36 62z") +
        nervature("M50 34v54M50 46L28 36M50 46l22-10M50 60L32 54M50 60l18-6")
      );
    case "lanceolata":
      return tubo("M50 84v13") + lamina("M50 3c13 26 13 58 0 83C37 61 37 29 50 3z") + nervature("M50 8v76M50 28l-6-5M50 28l6-5M50 44l-8-6M50 44l8-6M50 60l-7-5M50 60l7-5");
    case "aghiforme": {
      // Il rametto e cinque coppie di aghi, ognuno un tubo sottile.
      let aghi = "";
      for (const y of [14, 28, 42, 56, 70]) aghi += tubo(`M50 ${y + 6}L${24} ${y - 4}`, 3.4) + tubo(`M50 ${y + 6}L${76} ${y - 4}`, 3.4);
      return aghi + tubo("M50 8v88", 5.2);
    }
    case "quercia":
      return (
        tubo("M50 82v14") +
        lamina(
          "M50 6Q60 6 58 16Q70 14 66 26Q80 26 72 38Q86 42 74 52Q84 62 70 66Q74 78 56 76L50 82L44 76Q26 78 30 66Q16 62 26 52Q14 42 28 38Q20 26 34 26Q30 14 42 16Q40 6 50 6Z",
        ) +
        nervature("M50 10v72M50 22l9-5M50 22l-9-5M50 34l15-7M50 34l-15-7M50 47l20-5M50 47l-20-5M50 60l17 3M50 60l-17 3")
      );
    default:
      throw new Error(`foglia sconosciuta: ${slug}`);
  }
}

/** Una foglia sola, grande, 400 × 400. */
export function svgFoglia(f: FogliaDaColorare): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="2000" height="2000"><rect width="100" height="100" fill="#ffffff"/>${foglia(f.slug)}</svg>`;
}

/** Il foglio delle forme: titolo, sei foglie in due colonne, il nome sotto ognuna. */
function svgForme(): string {
  const celle = FOGLIE_DA_COLORARE.map((f, i) => {
    const col = i % 2,
      riga = Math.floor(i / 2);
    const x = 110 + col * 530,
      y = 230 + riga * 500;
    const lato = 380;
    return (
      `<g transform="translate(${x + 75} ${y}) scale(${lato / 100})">${foglia(f.slug)}</g>` +
      `<text x="${x + 75 + lato / 2}" y="${y + lato + 60}" font-family="DejaVu Sans, Arial, sans-serif" font-weight="bold" font-size="44" fill="${NERO}" text-anchor="middle">${f.forma}</text>`
    );
  }).join("");
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>` +
    `<text x="${W / 2}" y="140" font-family="DejaVu Sans, Arial, sans-serif" font-weight="bold" font-size="60" fill="${NERO}" text-anchor="middle">Le forme delle foglie</text>` +
    celle +
    `</svg>`
  );
}

async function foglioA4(png: Buffer): Promise<Buffer> {
  const disegno = await sharp(png)
    .grayscale()
    .resize({ width: W - 2 * MARGINE, height: H - 2 * MARGINE, fit: "inside" })
    .toBuffer();
  const foglio = await sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } })
    .composite([{ input: disegno, gravity: "centre" }])
    .grayscale()
    .jpeg({ quality: 82 })
    .toBuffer();
  return sharp(foglio).toColourspace("b-w").jpeg({ quality: 82 }).toBuffer();
}

async function main() {
  const tutte: Buffer[] = [];
  for (const f of FOGLIE_DA_COLORARE) {
    const png = await sharp(Buffer.from(svgFoglia(f))).flatten({ background: "#ffffff" }).png().toBuffer();
    const jpeg = await foglioA4(png);
    tutte.push(jpeg);
    writeFileSync(`${USCITA}/foglie-${f.slug}.pdf`, pdfA4([jpeg], W, H));
    await sharp(png).resize({ width: 600 }).webp({ quality: 80 }).toFile(`${USCITA}/foglie-${f.slug}.webp`);
    console.log(f.slug);
  }
  writeFileSync(`${USCITA}/foglie-tutte.pdf`, pdfA4(tutte, W, H));
  const forme = await sharp(Buffer.from(svgForme())).flatten({ background: "#ffffff" }).grayscale().toColourspace("b-w").jpeg({ quality: 82 }).toBuffer();
  writeFileSync(`${USCITA}/foglie-forme.pdf`, pdfA4([forme], W, H));
  await sharp(Buffer.from(svgForme())).resize({ width: 600 }).webp({ quality: 80 }).toFile(`${USCITA}/foglie-forme.webp`);
  console.log(`foglie-da-colorare: ${FOGLIE_DA_COLORARE.length} foglie e il foglio delle forme in ${USCITA}`);
}

main();
