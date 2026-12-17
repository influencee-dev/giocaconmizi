// Le icone 3D in versione leggera (17/12/2026, controllo della velocità):
// public/icone/<nome>.png sono 256×256 e pesano 25-45 kB l'una, ma si vedono
// al massimo a 56 px. Il sito mostra public/icone/<nome>.webp, 160×160 (basta
// anche per gli schermi a densità tripla): circa un quinto del peso.
// I PNG restano: li usano i video (scripts/video) e il manifest dell'app.
// Gira da solo prima di ogni build («prebuild»): un'icona nuova copiata in
// public/icone/ prende la sua versione WebP senza doverci pensare.
import { readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const CARTELLA = "public/icone";
const LATO = 160;
let fatte = 0;
for (const nome of readdirSync(CARTELLA)) {
  if (!nome.endsWith(".png")) continue;
  const png = join(CARTELLA, nome);
  const webp = png.replace(/\.png$/, ".webp");
  if (existsSync(webp) && statSync(webp).mtimeMs >= statSync(png).mtimeMs) continue;
  await sharp(png).resize(LATO, LATO, { fit: "contain", withoutEnlargement: true, background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 85, alphaQuality: 90 }).toFile(webp);
  fatte++;
}
console.log(`icone-webp: ${fatte} icone convertite in ${CARTELLA}`);
