// `npm run seo:indexnow`: avvisa Bing, Yandex, Seznam e gli altri motori di IndexNow che le
// pagine della sitemap ci sono (o sono cambiate). Bing è anche l'indice di ChatGPT, Copilot e
// DuckDuckGo. La chiave è pubblica per costruzione: sta in public/<chiave>.txt e i motori la
// leggono per controllare che l'avviso venga davvero da giocamizi.it.
// Si lancia dopo un deploy READY. Opzioni: --solo <percorso> (una pagina), --prova (non manda).
// Google non usa IndexNow: per Google valgono la sitemap e Search Console.
// Dalla sessione cloud: NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt (il proxy).
import { readdirSync } from "node:fs";

const SITO = "https://giocamizi.it";
const chiave = readdirSync("public").find((f) => /^[a-f0-9]{32}\.txt$/.test(f))?.replace(".txt", "");
if (!chiave) throw new Error("manca la chiave in public/<32 caratteri esadecimali>.txt");

const arg = (n) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] ?? true : null; };

async function indirizzi() {
  if (arg("solo")) return [SITO + arg("solo")];
  // /sitemap.xml è l'indice dei rami (8/12/2026): si leggono tutti.
  const indice = await (await fetch(`${SITO}/sitemap.xml`)).text();
  const rami = indice.includes("<sitemapindex") ? [...indice.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]) : [];
  const xml = rami.length ? (await Promise.all(rami.map(async (u) => (await fetch(u)).text()))).join("\n") : indice;
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(SITO));
}

const urlList = [...new Set(await indirizzi())];
console.log(`indexnow: ${urlList.length} indirizzi`);
if (arg("prova")) process.exit(0);

// La chiave deve rispondere dal sito vero, altrimenti i motori scartano l'avviso.
const controllo = await fetch(`${SITO}/${chiave}.txt`);
if (!controllo.ok || (await controllo.text()).trim() !== chiave) throw new Error("la chiave non è ancora online: aspetta il deploy");

for (let i = 0; i < urlList.length; i += 10000) {
  const r = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: "giocamizi.it", key: chiave, keyLocation: `${SITO}/${chiave}.txt`, urlList: urlList.slice(i, i + 10000) }),
  });
  console.log(`indexnow: risposta ${r.status} ${r.statusText}`);
  if (r.status >= 400) process.exit(1);
}
