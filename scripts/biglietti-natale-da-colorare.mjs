// I biglietti di Natale da colorare in PDF (5/12/2026):
//   node scripts/biglietti-natale-da-colorare.mjs [indirizzo del sito, di base http://localhost:3100]
// Con il sito acceso (npm run build && npx next start -p 3100), apre
// /natale/biglietti-di-natale-da-colorare, fotografa i quattro biglietti veri
// (variante «da colorare» del creatore) e li mette quattro per foglio A4, uno per
// quarto (A6), con le linee di taglio tratteggiate. Scrive
// public/stampabili/biglietti-di-natale-da-colorare.pdf.
import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "playwright-core";
import { CHROMIUM } from "./verifica/comune.mjs";
import sharp from "sharp";
import { pdfA4 } from "./pdf-a4.mjs";

const BASE = process.argv[2] ?? "http://localhost:3100";
const USCITA = "public/stampabili/biglietti-di-natale-da-colorare.pdf";
// A4 a 200 dpi: le scritte dei biglietti restano nitide anche stampate.
const W = 1654, H = 2339, MARGINE = 40;

const browser = await chromium.launch({ executablePath: CHROMIUM });
const pagina = await browser.newPage({ viewport: { width: 1400, height: 1200 }, deviceScaleFactor: 3 });
await pagina.goto(`${BASE}/natale/biglietti-di-natale-da-colorare`, { waitUntil: "networkidle" });
await pagina.evaluate(() => document.fonts.ready);
const biglietti = pagina.locator("[data-biglietto-stampa] svg");
const quanti = await biglietti.count();
if (quanti !== 4) throw new Error(`attesi 4 biglietti, trovati ${quanti}`);
const foto = [];
for (let i = 0; i < quanti; i++) foto.push(await biglietti.nth(i).screenshot({ omitBackground: false }));
await browser.close();

const quartoW = W / 2, quartoH = H / 2;
const pezzi = [];
for (let i = 0; i < 4; i++) {
  const b = await sharp(foto[i]).flatten({ background: "#ffffff" })
    .resize({ width: Math.floor(quartoW - 2 * MARGINE), height: Math.floor(quartoH - 2 * MARGINE), fit: "inside" }).png().toBuffer();
  const m = await sharp(b).metadata();
  const x = (i % 2) * quartoW + Math.round((quartoW - m.width) / 2);
  const y = Math.floor(i / 2) * quartoH + Math.round((quartoH - m.height) / 2);
  pezzi.push({ input: b, left: Math.round(x), top: Math.round(y) });
}
// Linee di taglio a metà foglio, tratteggiate e grigie.
const taglio = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><g stroke="#9aa0a8" stroke-width="3" stroke-dasharray="18 14"><line x1="${W / 2}" y1="0" x2="${W / 2}" y2="${H}"/><line x1="0" y1="${H / 2}" x2="${W}" y2="${H / 2}"/></g></svg>`,
);
const foglio = await sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } })
  .composite([...pezzi, { input: taglio, left: 0, top: 0 }]).grayscale().jpeg({ quality: 85 }).toBuffer();
const jpeg = await sharp(foglio).toColourspace("b-w").jpeg({ quality: 85 }).toBuffer();
mkdirSync("public/stampabili", { recursive: true });
writeFileSync(USCITA, pdfA4([jpeg], W, H));
await sharp(foglio).resize({ width: 600 }).webp({ quality: 80 }).toFile("public/stampabili/biglietti-di-natale-da-colorare.webp");
console.log(`biglietti-natale-da-colorare: ${USCITA}`);
