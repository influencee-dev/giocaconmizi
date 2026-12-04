// I disegni da colorare da stampare (4/12/2026, docs/piano-seo.md cantiere 9):
// npx tsx scripts/disegni-da-colorare.ts
// Prende i disegni del gioco «Colora con Mizi» (games/colora-con-mizi/disegni.ts,
// disegni nostri) e li ridisegna a contorni neri su bianco: le parti nell'ordine
// del gioco, bianche con il bordo nero, così quelle sopra coprono le linee di
// quelle sotto. Scrive in public/stampabili/: <slug>.webp (anteprima, 600 px),
// <slug>.pdf (A4, il disegno in mezzo con il margine) e tutti.pdf.
// Quali disegni e con che nome: lib/giochi/disegni-da-colorare.ts.
import { mkdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";
import { DISEGNI, type Forma } from "../games/colora-con-mizi/disegni";
import {
  CARTELLA_STAMPABILI,
  DISEGNI_DA_COLORARE,
} from "../lib/giochi/disegni-da-colorare";
import { pdfA4 } from "./pdf-a4.mjs";

const USCITA = `public${CARTELLA_STAMPABILI}`;
mkdirSync(USCITA, { recursive: true });

// A4 a 150 dpi: basta per un disegno a linee grosse e tiene il PDF leggero.
const W = 1240,
  H = 1754,
  MARGINE = 90;
const LINEA = "#1F2430";

function forma(f: Forma, attr: string): string {
  switch (f.t) {
    case "rect":
      return `<rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" rx="${f.r ?? 0}" ${attr}/>`;
    case "circle":
      return `<circle cx="${f.cx}" cy="${f.cy}" r="${f.r}" ${attr}/>`;
    case "ellipse":
      return `<ellipse cx="${f.cx}" cy="${f.cy}" rx="${f.rx}" ry="${f.ry}"${f.rot ? ` transform="rotate(${f.rot} ${f.cx} ${f.cy})"` : ""} ${attr}/>`;
    case "path":
      return `<path d="${f.d}" ${attr}/>`;
  }
}

/** Il disegno a contorni, 400 × 400 come nel gioco. */
export function svgDaColorare(id: string): string {
  const d = DISEGNI.find((x) => x.id === id);
  if (!d) throw new Error(`disegno sconosciuto: ${id}`);
  const parti = d.parti.map((p) =>
    forma(
      p.forma,
      `fill="#ffffff" stroke="${LINEA}" stroke-width="5" stroke-linejoin="round"`,
    ),
  );
  const dettagli = (d.dettagli ?? []).map((x) =>
    forma(
      x.forma,
      `fill="${x.pieno ? LINEA : "none"}" stroke="${LINEA}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`,
    ),
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="2000" height="2000">${parti.join("")}${dettagli.join("")}</svg>`;
}

async function main() {
  const tutte: Buffer[] = [];
  for (const d of DISEGNI_DA_COLORARE) {
    const png = await sharp(Buffer.from(svgDaColorare(d.gioco)))
      .flatten({ background: "#ffffff" })
      .png()
      .toBuffer();
    const disegno = await sharp(png)
      .grayscale()
      .resize({
        width: W - 2 * MARGINE,
        height: H - 2 * MARGINE,
        fit: "inside",
      })
      .toBuffer();
    const foglio = await sharp({
      create: { width: W, height: H, channels: 3, background: "#ffffff" },
    })
      .composite([{ input: disegno, gravity: "centre" }])
      .grayscale()
      .jpeg({ quality: 82 })
      .toBuffer();
    const jpeg = await sharp(foglio)
      .toColourspace("b-w")
      .jpeg({ quality: 82 })
      .toBuffer();
    tutte.push(jpeg);
    writeFileSync(`${USCITA}/${d.slug}.pdf`, pdfA4([jpeg], W, H));
    await sharp(png)
      .resize({ width: 600 })
      .webp({ quality: 80 })
      .toFile(`${USCITA}/${d.slug}.webp`);
    console.log(d.slug);
  }
  writeFileSync(`${USCITA}/tutti.pdf`, pdfA4(tutte, W, H));
  console.log(
    `disegni-da-colorare: ${DISEGNI_DA_COLORARE.length} disegni in ${USCITA}`,
  );
}

main();
