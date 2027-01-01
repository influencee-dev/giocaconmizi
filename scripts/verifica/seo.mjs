// La guardia SEO: tutto il sito deve dichiarare UN solo dominio, e ogni URL
// della sitemap deve rispondere 200 col canonical su sé stesso.
// Nata dal 24/10/2026: il sito dichiarava un dominio mai collegato e Google
// scartava ogni pagina. Il server locale risponde su BASE: i percorsi
// dichiarati si riscrivono lì, gli host si confrontano tra loro.
import { conServer, contatore, BASE, sitemapIntera } from "./comune.mjs";
import { validaJsonLd } from "./jsonld.mjs";

const servito = await conServer();
const { ok, chiudi } = contatore();
const testo = (p) => fetch(`${BASE}${p}`).then((r) => r.text());
const locale = (assoluto) => {
  const u = new URL(assoluto);
  return `${u.pathname}${u.search}`;
};

// 1. robots.txt: Host e Sitemap sullo stesso dominio.
const robots = await testo("/robots.txt");
const host = robots.match(/^Host:\s*(\S+)/m)?.[1];
const sitemapUrl = robots.match(/^Sitemap:\s*(\S+)/m)?.[1];
ok("robots: dichiara Host e Sitemap", host && sitemapUrl);
const dominio = new URL(host).origin;
ok("robots: sitemap sullo stesso dominio dell'Host", new URL(sitemapUrl).origin === dominio, dominio);
// Il dominio dev'essere quello COLLEGATO su Vercel: un dominio coerente ma
// non collegato è esattamente il guasto del 24/10. Se cambia il dominio,
// si aggiorna qui insieme a lib/seo/seo.ts.
const COLLEGATO = "https://giocamizi.it";
ok("robots: il dominio è quello collegato su Vercel", dominio === COLLEGATO, `${dominio} (atteso ${COLLEGATO})`);

// 2. sitemap: tutti gli URL sul dominio, nessun doppione, numero plausibile.
// /sitemap.xml è l'indice dei rami (8/12/2026): ogni ramo risponde 200 e ha pagine.
const indice = await testo(locale(sitemapUrl));
const rami = [...indice.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const RAMI = ["pagine", "giochi", "storie", "guide", "feste", "directory", "risorse", "biglietti"];
const ramiPieni = await Promise.all(rami.map(async (u) => { const r = await fetch(`${BASE}${locale(u)}`); return r.ok && (await r.text()).includes("<url>"); }));
ok("sitemap: /sitemap.xml è l'indice di tutti i rami, ognuno risponde con le sue pagine",
  indice.includes("<sitemapindex") && RAMI.every((r) => rami.some((u) => u === `${dominio}/sitemap/${r}.xml`)) && ramiPieni.every(Boolean),
  `${rami.length} rami, vuoti o rotti: ${rami.filter((_, i) => !ramiPieni[i]).join(" ")}`);
const sitemap = await sitemapIntera();
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const fuori = locs.filter((l) => new URL(l).origin !== dominio);
ok("sitemap: tutti gli URL sul dominio", fuori.length === 0, fuori.slice(0, 3).join(" "));
ok("sitemap: nessun URL doppio", new Set(locs).size === locs.length, `${locs.length} URL`);
// 262 pagine il 25/10/2026: sotto 250 vuol dire che una sezione è sparita.
ok("sitemap: almeno 250 pagine", locs.length >= 250, `${locs.length}`);

// 2-bis. lastmod veri (dal 02/11/2026): Google li ignora se dicono "adesso"
// su ogni pagina. Ogni lastmod è un giorno intero dalla storia git
// (lib/seo/date-pagine.json), mai nel futuro; i giochi ce l'hanno tutti; il
// file delle date è allineato ai sorgenti (npm run date-pagine).
const voci = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  loc: m[1].match(/<loc>([^<]+)<\/loc>/)?.[1] ?? "",
  lastmod: m[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
}));
const conData = voci.filter((v) => v.lastmod);
const adesso = conData.filter((v) => !/T00:00:00(\.000)?Z$/.test(v.lastmod));
ok("sitemap: nessun lastmod «adesso», solo giorni veri", adesso.length === 0, adesso.slice(0, 2).map((v) => `${v.loc} ${v.lastmod}`).join(" "));
const domani = Date.now() + 86400000;
const futuri = conData.filter((v) => Date.parse(v.lastmod) > domani);
ok("sitemap: nessun lastmod nel futuro", futuri.length === 0, futuri.slice(0, 2).map((v) => v.loc).join(" "));
const giochiSenza = voci.filter((v) => /\/giochi\/[a-z0-9-]+$/.test(new URL(v.loc).pathname) && !v.lastmod);
ok("sitemap: ogni gioco ha il suo lastmod", giochiSenza.length === 0, giochiSenza.slice(0, 3).map((v) => v.loc).join(" "));
const { spawnSync } = await import("node:child_process");
const controllo = spawnSync("node", ["scripts/date-pagine.mjs", "--controlla"], { encoding: "utf8" });
ok("date-pagine.json allineato ai sorgenti", controllo.status === 0, (controllo.stderr || controllo.stdout).trim());


// Cantiere 4 (30/11/2026): una pagina per tabellina, dal 2 al 10. Titolo con la ricerca,
// la tabella giusta, i trucchi e le FAQ nel JSON-LD. Il gioco che parte già sulla
// tabellina (?tabellina=7) lo prova la batteria giochi.
{
  const giuste = [];
  for (let n = 2; n <= 10; n++) {
    const del = n === 8 ? "dell'8" : `del ${n}`;
    const html = (await testo(`/tabelline/tabellina-${n === 8 ? "dell-8" : `del-${n}`}`)).replace(/&#x27;|&#39;/g, "'");
    const titolo = (html.match(/<title>([^<]*)<\/title>/) ?? [])[1] ?? "";
    const celle = [...html.matchAll(/<td[^>]*>(\d+)<\/td>/g)].map((m) => Number(m[1]));
    if (
      titolo.toLowerCase().includes(`tabellina ${del}`) &&
      celle.join(",") === Array.from({ length: 10 }, (_, i) => n * (i + 1)).join(",") &&
      html.includes("data-trucchi") &&
      html.includes('"FAQPage"') && html.includes(`Come si impara la tabellina ${del}?`) &&
      html.includes(`/giochi/tabelline/gioca?tabellina=${n}`)
    ) giuste.push(n);
  }
  ok("tabelline: nove pagine con titolo, tabella giusta, trucchi, FAQ e link al gioco", giuste.length === 9, giuste.join(","));
  const r = await fetch(`${BASE}/tabelline`, { redirect: "manual" });
  ok("tabelline: /tabelline porta alla pagina del gioco", [301, 308].includes(r.status) && (r.headers.get("location") ?? "").endsWith("/giochi/tabelline"));
  const mappa = await sitemapIntera();
  ok("tabelline: le nove pagine sono nella sitemap", [2, 3, 4, 5, 6, 7, 8, 9, 10].every((n) => mappa.includes(`/tabelline/tabellina-${n === 8 ? "dell-8" : `del-${n}`}`)));
}

// 2-quater. Directory: gli indirizzi cambiati di categoria (content/directory-spostamenti.json)
// reindirizzano in modo permanente a una pagina viva della sitemap, e non
// sono più in sitemap loro stessi.
const { readFileSync } = await import("node:fs");
const spostati = JSON.parse(readFileSync("content/directory-spostamenti.json", "utf8")).spostamenti.flatMap((g) => g.indirizzi);
const percorsiSitemap = new Set(locs.map((l) => new URL(l).pathname));
const rotti = [];
for (const { da, a } of spostati) {
  const r = await fetch(`${BASE}${da}`, { redirect: "manual" });
  const dove = r.headers.get("location") ?? "";
  if (![301, 308].includes(r.status) || new URL(dove, BASE).pathname !== a) rotti.push(`${da}: ${r.status} → ${dove}`);
  if (!percorsiSitemap.has(a)) rotti.push(`${a}: non è in sitemap`);
  if (percorsiSitemap.has(da)) rotti.push(`${da}: ancora in sitemap`);
}
ok("directory: indirizzi vecchi reindirizzati a pagine vive", spostati.length > 0 && rotti.length === 0, rotti.slice(0, 3).join(" | ") || `${spostati.length} indirizzi`);

// 2-quater-bis. Parchi avventura e parchi acquatici (dal 15/11/2026): sono
// posti «da giornata fuori». Un parco che non risulta fare feste (festa: false
// in lib/directory/feste.ts) ha la sua scheda ma non dice «fa feste» e non compare nella
// pagina delle feste della città; uno che le fa, sì.
const htmlAvventura = await testo("/parchi-avventura");
const htmlAcquatici = await testo("/parchi-acquatici");
ok("parchi: le due categorie nuove hanno la loro pagina", htmlAvventura.includes("Parchi avventura per bambini") && htmlAcquatici.includes("Parchi acquatici per bambini"));
ok("parchi: le pagine sono in sitemap, col listing di Roma e di Firenze",
  ["/parchi-avventura", "/parchi-acquatici", "/parchi-acquatici/roma", "/parchi-avventura/firenze", "/parchi-acquatici/roma/hydromania"].every((x) => percorsiSitemap.has(x)));
const htmlHydro = await testo("/parchi-acquatici/roma/hydromania");
ok("parchi: un parco acquatico non dice «fa feste di compleanno»",
  htmlHydro.includes("Hydromania") && !htmlHydro.includes("data-fa-feste") && !htmlHydro.includes("organizza feste di compleanno"));
const htmlEur = await testo("/parchi-avventura/roma/eurpark-energy-adventure");
ok("parchi: un parco avventura che fa feste lo dice", htmlEur.includes("data-fa-feste"));
const htmlFesteRoma = await testo("/feste/roma");
// Dall'1/1/2027 la pagina ha anche «Tutti i posti per bambini a Roma, per tipo» (data-sorelle-citta), dove
// Hydromania compare come parco acquatico: tra le location delle feste e nei dati strutturati non deve esserci.
const locationRoma = htmlFesteRoma.match(/Le location, zona per zona[\s\S]*?<\/section>/)?.[0] ?? "";
const jsonLdRoma = [...htmlFesteRoma.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]).join(" ");
ok("parchi: nella pagina feste di Roma c'è EurPark ma non Hydromania (tra le location delle feste e nei dati strutturati)",
  locationRoma.includes("EurPark") && jsonLdRoma.includes("EurPark") && !locationRoma.includes("Hydromania") && !jsonLdRoma.includes("Hydromania"));
const htmlListingRoma = await testo("/parchi-acquatici/roma");
ok("parchi: il listing dei parchi acquatici non promette feste",
  htmlListingRoma.includes("Aquafelix") && htmlListingRoma.includes("MagicSplash") && !htmlListingRoma.includes("tutte organizzano anche feste"));

// 2-quinquies. Città vicine (dal 12/11/2026): ogni pagina città linka le 6
// più vicine; Carpi deve avere Modena e Reggio Emilia, e mai sé stessa.
const htmlCarpi = await testo("/feste/carpi");
const vicineCarpi = [...(htmlCarpi.match(/data-citta-vicine="6"[\s\S]*?<\/section>/)?.[0] ?? "").matchAll(/href="\/feste\/([a-z-]+)"/g)].map((m) => m[1]);
ok("città vicine: Carpi linka 6 città vicine, tra cui Modena e Reggio Emilia",
  vicineCarpi.length === 6 && vicineCarpi.includes("modena") && vicineCarpi.includes("reggio-emilia") && !vicineCarpi.includes("carpi"),
  vicineCarpi.join(" "));

// 2-quinquies-bis. Listing categoria + città (dal 28/12/2026): un listing di musei
// non è un «parco che lavora a stagione», non promette feste che non risultano
// (Bolzano: nessun museo le fa; Trento: MUSE e Mart sì) e linka le città vicine.
const htmlMuseiBolzano = await testo("/musei-per-bambini/bolzano");
ok("listing: i musei di Bolzano non sono «parchi a stagione» e il titolo non promette feste",
  htmlMuseiBolzano.includes("Dalle fonti non risulta che organizzino feste") &&
    !htmlMuseiBolzano.includes("sul sito del parco") &&
    !/<title>[^<]*fare la festa/.test(htmlMuseiBolzano));
const htmlMuseiTrento = await testo("/musei-per-bambini/trento");
ok("listing: i musei di Trento dicono chi fa le feste, con la domanda nelle FAQ",
  htmlMuseiTrento.includes("La festa di compleanno si può fare in") && htmlMuseiTrento.includes("In quali di questi posti si può fare la festa di compleanno a Trento?"));
const vicineMuseiBolzano = [...(htmlMuseiBolzano.match(/data-citta-vicine[\s\S]*?<\/div>/)?.[0] ?? "").matchAll(/href="\/musei-per-bambini\/([a-z-]+)"/g)].map((m) => m[1]);
ok("listing: i musei di Bolzano linkano prima quelli di Trento", vicineMuseiBolzano[0] === "trento" && !vicineMuseiBolzano.includes("bolzano"), vicineMuseiBolzano.join(" "));

// 2-ter. Sitemap delle immagini (dal 08/11/2026): le foto vere legate alla
// loro pagina. Ogni immagine sul dominio, risponde come immagine e compare
// davvero nella pagina che la dichiara (anche dentro /_next/image).
const conImmagini = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  loc: m[1].match(/<loc>([^<]+)<\/loc>/)?.[1] ?? "",
  immagini: [...m[1].matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((x) => x[1]),
})).filter((v) => v.immagini.length);
const tutteImmagini = conImmagini.flatMap((v) => v.immagini);
ok("sitemap immagini: dichiarata e con le foto del sito", /xmlns:image=/.test(sitemap) && tutteImmagini.length >= 10, `${tutteImmagini.length} foto`);
const immaginiStorte = [];
for (const v of conImmagini) {
  const html = (await testo(locale(v.loc))).replace(/%2F/gi, "/");
  for (const img of v.immagini) {
    const u = new URL(img);
    if (u.origin !== dominio) { immaginiStorte.push(`${img}: fuori dominio`); continue; }
    const r = await fetch(`${BASE}${u.pathname}`);
    if (!r.ok || !r.headers.get("content-type")?.startsWith("image/")) immaginiStorte.push(`${u.pathname}: ${r.status}`);
    if (!html.includes(u.pathname)) immaginiStorte.push(`${u.pathname}: non è in ${new URL(v.loc).pathname}`);
  }
}
ok("sitemap immagini: ogni foto risponde e sta nella sua pagina", immaginiStorte.length === 0, immaginiStorte.slice(0, 3).join(" | "));

// 2-quater. Le foto si servono dai nostri file già pronti nelle varie misure
// (lib/foto/caricatore-immagini.ts), mai da /_next/image: dal 15/11/2026, quando
// su iPhone le foto passate da quel servizio non si vedevano. Ogni indirizzo
// di immagine scritto nelle pagine deve rispondere con un'immagine.
{
  const pagineConFoto = ["/", "/giochi", "/feste", "/guide", "/guide/tabelline-senza-lacrime", "/chi-siamo", "/storie", "/biglietti", "/coding"];
  const daServizio = [];
  const indirizzi = new Set();
  for (const percorso of pagineConFoto) {
    const html = (await testo(percorso)).replace(/&amp;/g, "&");
    if (html.includes("/_next/image")) daServizio.push(percorso);
    for (const m of html.matchAll(/<img\b[^>]*>/g)) {
      const src = m[0].match(/\ssrc="([^"]+)"/)?.[1];
      const srcset = m[0].match(/\ssrcSet="([^"]+)"/i)?.[1] ?? "";
      for (const u of [src, ...srcset.split(",").map((x) => x.trim().split(/\s+/)[0])]) if (u?.startsWith("/")) indirizzi.add(u);
    }
  }
  ok("foto: nessuna pagina passa da /_next/image", daServizio.length === 0, daServizio.join(", "));
  const rotte = [];
  for (const u of indirizzi) {
    const r = await fetch(`${BASE}${u}`);
    if (!r.ok || !r.headers.get("content-type")?.startsWith("image/")) rotte.push(`${u}: ${r.status}`);
  }
  ok("foto: ogni immagine scritta nelle pagine risponde", indirizzi.size > 40 && rotte.length === 0, `${indirizzi.size} indirizzi; ${rotte.slice(0, 3).join(" | ")}`);
  const hero = (await testo("/feste")).match(/<img[^>]*festa-di-compleanno-per-bambini-ludoteca[^>]*>/)?.[0] ?? "";
  ok("foto: sul telefono arriva la misura giusta, non sempre la più grande",
    /ludoteca-480\.webp 256w/.test(hero) && /ludoteca-640\.webp 640w/.test(hero) && /ludoteca-1440\.webp 1200w/.test(hero), hero.slice(0, 200));
}

// 3. Ogni pagina della sitemap: 200, un solo canonical, su sé stessa e sul
// dominio; og:url coerente; i JSON-LD non citano altri domini del sito.
const problemi = [];
const strutturati = [];
const teste = [];
const coda = [...locs];
async function controlla(loc) {
  const percorso = locale(loc);
  const r = await fetch(`${BASE}${percorso}`, { redirect: "manual" });
  if (r.status !== 200) return problemi.push(`${percorso}: HTTP ${r.status}`);
  const html = await r.text();
  const canonici = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
  if (canonici.length !== 1) return problemi.push(`${percorso}: ${canonici.length} canonical`);
  const can = new URL(canonici[0]);
  if (can.origin !== dominio) problemi.push(`${percorso}: canonical su ${can.origin}`);
  if (decodeURIComponent(can.pathname) !== decodeURIComponent(new URL(loc).pathname))
    problemi.push(`${percorso}: canonical punta a ${can.pathname}`);
  const ogUrl = html.match(/property="og:url" content="([^"]+)"/)?.[1];
  if (ogUrl && new URL(ogUrl).origin !== dominio) problemi.push(`${percorso}: og:url su ${new URL(ogUrl).origin}`);
  for (const blocco of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const altri = [...blocco[1].matchAll(/https?:\/\/(?:www\.)?gioca[a-z]*mizi[^"/\s]*/gi)]
      .map((m) => new URL(m[0]).origin)
      .filter((o) => o !== dominio);
    if (altri.length) problemi.push(`${percorso}: JSON-LD cita ${altri[0]}`);
  }
  strutturati.push(...validaJsonLd(html, percorso).problemi);
  // Per il punto 3-ter: titolo, descrizione e intestazioni di ogni pagina.
  const pulito = (t) => t.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
  teste.push({
    percorso,
    titolo: pulito(html.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] ?? ""),
    descrizione: pulito(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ""),
    h1: [...html.matchAll(/<h1[\s>]/g)].length,
  });
}
// Cinque richieste alla volta: abbastanza veloce, senza affogare il server.
await Promise.all(Array.from({ length: 5 }, async () => {
  while (coda.length) await controlla(coda.shift());
}));
ok(
  "ogni pagina della sitemap: 200 e canonical su sé stessa",
  problemi.length === 0,
  problemi.length ? `${problemi.length} problemi, es. ${problemi.slice(0, 3).join(" | ")}` : `${locs.length} pagine`,
);

// 3-ter. Titolo, descrizione e intestazione di ogni pagina (dal 18/11/2026).
// Un giro su tutta la sitemap aveva trovato 38 pagine dei giochi con due h1 e descrizioni delle schede lunghe fino a 550 caratteri,
// che Google taglia a metà parola.
{
  const doppi = (campo) => {
    const gruppi = new Map();
    for (const t of teste) gruppi.set(t[campo], [...(gruppi.get(t[campo]) ?? []), t.percorso]);
    return [...gruppi].filter(([valore, dove]) => valore && dove.length > 1).map(([, dove]) => dove.slice(0, 2).join(" = "));
  };
  // La home ne ha due uguali, uno per il telefono (la home «come un'app») e uno per
  // il computer: se ne vede sempre uno solo, e lo controlla la batteria dell'app.
  const h1Storti = teste.filter((t) => t.h1 !== (t.percorso === "/" ? 2 : 1)).map((t) => `${t.percorso} (${t.h1})`);
  ok("ogni pagina della sitemap ha un solo h1", teste.length === locs.length && h1Storti.length === 0, `${h1Storti.length} pagine, es. ${h1Storti.slice(0, 3).join(" ")}`);
  const titoliDoppi = doppi("titolo");
  const descrizioniDoppie = doppi("descrizione");
  ok("nessun titolo e nessuna descrizione uguali su due pagine", titoliDoppi.length === 0 && descrizioniDoppie.length === 0, [...titoliDoppi, ...descrizioniDoppie].slice(0, 3).join(" | "));
  const povere = teste.filter((t) => !t.titolo || t.descrizione.length < 70).map((t) => `${t.percorso} (${t.descrizione.length})`);
  ok("ogni pagina ha un titolo e una descrizione di almeno 70 caratteri", povere.length === 0, povere.slice(0, 4).join(" "));
  // Le schede delle attività: /categoria/città/scheda. La descrizione deve stare intera nei risultati.
  const schede = teste.filter((t) => /^\/[a-z-]+\/[a-z-]+\/[a-z0-9-]+$/.test(t.percorso) && !/^\/(giochi|guide|natale|biglietti|storie|tutorial|risorse-educative-bambini|admin|feste)\//.test(t.percorso));
  const lunghe = schede.filter((t) => t.descrizione.length > 160).map((t) => `${t.percorso} (${t.descrizione.length})`);
  ok("schede delle attività: la descrizione sta nei 160 caratteri", schede.length > 200 && lunghe.length === 0, `${schede.length} schede; ${lunghe.slice(0, 3).join(" ")}`);

  // Titoli (dal 22/11/2026). Google mostra circa 60 caratteri: 318 pagine su 761 ne avevano più di 70,
  // e le schede arrivavano a 150-200 («Nome, tipo lungo a Città (zona) — Giocamizi»).
  const TITOLO_MAX = 65;
  const titoliLunghi = schede.filter((t) => t.titolo.length > TITOLO_MAX).map((t) => `${t.percorso} (${t.titolo.length})`);
  ok("schede delle attività: il titolo sta in 65 caratteri", titoliLunghi.length === 0, titoliLunghi.slice(0, 3).join(" "));
  const elenchi = teste.filter((t) => /^\/[a-z-]+\/[a-z-]+$/.test(t.percorso) && !/^\/(giochi|guide|natale|biglietti|storie|tutorial|risorse-educative-bambini|admin|feste|genitori)\//.test(t.percorso));
  const elenchiLunghi = elenchi.filter((t) => t.titolo.length > TITOLO_MAX).map((t) => `${t.percorso} (${t.titolo.length})`);
  ok("elenchi per città: il titolo sta in 65 caratteri", elenchi.length > 40 && elenchiLunghi.length === 0, `${elenchi.length} elenchi; ${elenchiLunghi.slice(0, 3).join(" ")}`);
  // Chi supera i 65 col nome del sito in coda esce senza: il nome del sito non deve allungare un titolo già lungo.
  const conCoda = teste.filter((t) => t.titolo.length > TITOLO_MAX && / — Giocamizi$/.test(t.titolo) && !t.percorso.startsWith("/natale")).map((t) => `${t.percorso} (${t.titolo.length})`);
  ok("titoli: nelle pagine con la regola nuova il nome del sito non allunga un titolo già lungo", conCoda.length <= 12, `${conCoda.length} pagine, es. ${conCoda.slice(0, 3).join(" ")}`);
  const oltre70 = teste.filter((t) => t.titolo.length > 70);
  ok("titoli: oltre i 70 caratteri resta meno del 6% delle pagine", oltre70.length < teste.length * 0.06, `${oltre70.length} su ${teste.length}`);

  // Analisi SEO della directory (1/1/2027). Hub, elenchi per città e pagine feste: la descrizione
  // sta intera nei risultati (90 pagine feste su 110 e 10 hub su 14 superavano i 155 caratteri).
  const directory = teste.filter((t) => /^\/feste(\/|$)/.test(t.percorso) || elenchi.includes(t) || schede.includes(t));
  const descLunghe = directory.filter((t) => t.descrizione.length > 155).map((t) => `${t.percorso} (${t.descrizione.length})`);
  ok("directory e feste: la descrizione sta nei 155 caratteri", directory.length > 700 && descLunghe.length === 0, `${directory.length} pagine; ${descLunghe.slice(0, 3).join(" ")}`);
  const titoliFeste = teste.filter((t) => /^\/feste\/[a-z-]+$/.test(t.percorso) && t.titolo.length > TITOLO_MAX).map((t) => `${t.percorso} (${t.titolo.length})`);
  ok("feste per città: il titolo sta in 65 caratteri", titoliFeste.length === 0, titoliFeste.slice(0, 3).join(" "));
}

// 3-quinquies. Schede della directory: il tipo è la parola cercata («parco avventura torino»), e
// nei dati strutturati la regione è una regione (1/1/2027: prima il titolo perdeva il tipo per
// tenere « — Giocamizi», e in addressRegion finiva la zona, «via Bistolfi»).
{
  const avventura = await testo("/parchi-avventura/milano/tree-experience-milano-corvetto");
  const titolo = avventura.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  ok("scheda: il tipo resta nel titolo anche quando il nome è lungo", /parco avventura/i.test(titolo), titolo);
  const ld = [...avventura.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const posto = ld.find((d) => d.address);
  ok("scheda: addressRegion è la regione", posto?.address?.addressRegion === "Lombardia", JSON.stringify(posto?.address ?? {}));
  const domande = ld.find((d) => d["@type"] === "FAQPage")?.mainEntity?.map((q) => q.name) ?? [];
  ok("scheda: le prime domande frequenti parlano di quel posto", domande.slice(0, 2).every((d) => d.includes("Tree Experience Milano Corvetto")), domande.slice(0, 2).join(" | "));
}

// 3-quater. «Leggi anche»: le guide gemelle si linkano tra loro (dal 20/11/2026).
{
  const { readFileSync } = await import("node:fs");
  const sorgente = readFileSync("lib/contenuti/guide.ts", "utf8");
  const mappa = sorgente.split("const LEGGI_ANCHE")[1].split("};")[0];
  const coppie = [...mappa.matchAll(/"([a-z0-9-]+)": \[([^\]]*)\]/g)].flatMap((m) => [...m[2].matchAll(/"([a-z0-9-]+)"/g)].map((x) => [m[1], x[1]]));
  const inSitemap = new Set(locs.map((l) => new URL(l).pathname));
  const sconosciute = coppie.flat().filter((slug) => !inSitemap.has(`/guide/${slug}`));
  const mancanti = [];
  for (const [da, a] of coppie) {
    const html = await testo(`/guide/${da}`);
    const leggiAnche = html.split("Leggi anche")[1] ?? "";
    if (!leggiAnche.includes(`href="/guide/${a}"`)) mancanti.push(`${da} → ${a}`);
  }
  ok("guide: quelle sullo stesso tema si linkano in «Leggi anche»", coppie.length >= 10 && sconosciute.length === 0 && mancanti.length === 0,
    `${coppie.length} coppie; sconosciute: ${[...new Set(sconosciute)].join(", ")}; mancanti: ${mancanti.slice(0, 4).join(" | ")}`);
}

// 3-sexies. I disegni da colorare da stampare (4/12/2026, cantiere 9): la pagina ha
// i sei PDF del gioco (veri PDF), il PDF con tutti, il riquadro verso quelli di Natale,
// è nella sitemap e ci portano il gioco «Colora con Mizi» e la pagina di Natale.
{
  const html = await testo("/disegni-da-colorare");
  const pdf = [...html.matchAll(/href="(\/stampabili\/[a-z-]+\.pdf)"/g)].map((m) => m[1]);
  const veri = await Promise.all(pdf.map(async (u) => { const r = await fetch(`${BASE}${u}`); const b = Buffer.from(await r.arrayBuffer()); return r.ok && b.subarray(0, 5).toString() === "%PDF-"; }));
  const anteprime = [...html.matchAll(/src="(\/stampabili\/[a-z-]+\.webp)"/g)].map((m) => m[1]);
  const viste = await Promise.all(anteprime.map(async (u) => (await fetch(`${BASE}${u}`)).ok));
  ok("disegni da colorare: titolo, sei PDF veri più quello con tutti, sei anteprime",
    /<title>Disegni da colorare da stampare/.test(html) && pdf.length === 7 && pdf.includes("/stampabili/tutti.pdf") && veri.every(Boolean) && anteprime.length === 6 && viste.every(Boolean) && html.includes('"FAQPage"'),
    `${pdf.length} PDF (${veri.filter((v) => !v).length} rotti), ${anteprime.length} anteprime`);
  const mappa = await sitemapIntera();
  const gioco = await testo("/giochi/colora-con-mizi");
  const natale = await testo("/natale/disegni-da-colorare");
  ok("disegni da colorare: nella sitemap, col riquadro di Natale, e ci portano il gioco e la pagina di Natale",
    mappa.includes("/disegni-da-colorare</loc>") && html.includes('href="/natale/disegni-da-colorare"') && gioco.includes('href="/disegni-da-colorare"') && natale.includes('href="/disegni-da-colorare"'));
}

// 3-septies. Unisci i puntini da stampare (16/12/2026, cantiere 9): sette PDF veri più
// quello con tutte, sette anteprime, FAQ, nella sitemap; ci portano la scheda del gioco
// e la pagina dei disegni da colorare.
{
  const html = await testo("/unisci-i-puntini-da-stampare");
  const pdf = [...html.matchAll(/href="(\/stampabili\/puntini-[a-z-]+\.pdf)"/g)].map((m) => m[1]);
  const veri = await Promise.all(pdf.map(async (u) => { const r = await fetch(`${BASE}${u}`); const b = Buffer.from(await r.arrayBuffer()); return r.ok && b.subarray(0, 5).toString() === "%PDF-"; }));
  const anteprime = [...html.matchAll(/src="(\/stampabili\/puntini-[a-z-]+\.webp)"/g)].map((m) => m[1]);
  const viste = await Promise.all(anteprime.map(async (u) => (await fetch(`${BASE}${u}`)).ok));
  ok("puntini da stampare: titolo, sette PDF veri più quello con tutte, sette anteprime, FAQ",
    /<title>Unisci i puntini da stampare/.test(html) && pdf.length === 8 && pdf.includes("/stampabili/puntini-tutti.pdf") && veri.every(Boolean) && anteprime.length === 7 && viste.every(Boolean) && html.includes('"FAQPage"'),
    `${pdf.length} PDF (${veri.filter((v) => !v).length} rotti), ${anteprime.length} anteprime`);
  const mappa = await sitemapIntera();
  const gioco = await testo("/giochi/unisci-i-puntini");
  const disegni = await testo("/disegni-da-colorare");
  ok("puntini da stampare: nella sitemap, ci portano il gioco e i disegni da colorare",
    mappa.includes("/unisci-i-puntini-da-stampare</loc>") && gioco.includes('href="/unisci-i-puntini-da-stampare"') && disegni.includes('href="/unisci-i-puntini-da-stampare"'));
}

// 3-octies. Foglie da colorare (20/12/2026, cantiere 9): sei PDF veri più quello con tutte e
// il foglio delle forme, sette anteprime, FAQ, nella sitemap; ci portano la scheda del gioco
// «Le foglie» e la pagina dei disegni da colorare.
{
  const html = await testo("/foglie-da-colorare");
  const pdf = [...html.matchAll(/href="(\/stampabili\/foglie-[a-z-]+\.pdf)"/g)].map((m) => m[1]);
  const veri = await Promise.all(pdf.map(async (u) => { const r = await fetch(`${BASE}${u}`); const b = Buffer.from(await r.arrayBuffer()); return r.ok && b.subarray(0, 5).toString() === "%PDF-"; }));
  const anteprime = [...html.matchAll(/src="(\/stampabili\/foglie-[a-z-]+\.webp)"/g)].map((m) => m[1]);
  const viste = await Promise.all(anteprime.map(async (u) => (await fetch(`${BASE}${u}`)).ok));
  ok("foglie da colorare: titolo, sei PDF veri più tutte e le forme, sette anteprime, FAQ",
    /<title>Foglie da colorare/.test(html) && pdf.length === 8 && pdf.includes("/stampabili/foglie-tutte.pdf") && pdf.includes("/stampabili/foglie-forme.pdf") && veri.every(Boolean) && anteprime.length === 7 && viste.every(Boolean) && html.includes('"FAQPage"'),
    `${pdf.length} PDF (${veri.filter((v) => !v).length} rotti), ${anteprime.length} anteprime`);
  const mappa = await sitemapIntera();
  const gioco = await testo("/giochi/le-foglie");
  const disegni = await testo("/disegni-da-colorare");
  ok("foglie da colorare: nella sitemap, ci portano il gioco «Le foglie» e i disegni da colorare",
    mappa.includes("/foglie-da-colorare</loc>") && gioco.includes('href="/foglie-da-colorare"') && disegni.includes('href="/foglie-da-colorare"'));
}

// Analisi SEO e GEO dell'1/1/2027. Ogni scheda di gioco porta ad altri quattro giochi e si
// presenta col nome Giocamizi; nessun gioco resta senza link da un'altra scheda; /per-insegnanti
// non ha link morti (ne aveva sei, verso competenze senza pagina); llms.txt dice Giocamizi.
{
  const schedeGiochi = locs.map((l) => new URL(l).pathname).filter((x) => /^\/giochi\/[a-z0-9-]+$/.test(x) && x !== "/giochi/album");
  const storte = [];
  const ricevuti = new Set();
  for (const scheda of schedeGiochi) {
    const html = await testo(scheda);
    const sezione = (html.split("data-giochi-vicini")[1] ?? "").split("</section>")[0];
    const link = [...new Set([...sezione.matchAll(/href="(\/giochi\/[a-z0-9-]+)"/g)].map((m) => m[1]))];
    const vicini = link.filter((l) => l !== scheda);
    vicini.forEach((l) => ricevuti.add(l));
    const inBreve = (html.split("data-in-breve-gioco")[1] ?? "").slice(0, 1200);
    // I giochi del Natale si propongono solo tra loro: possono essere meno di quattro.
    const minimo = scheda.includes("natale") ? 1 : 4;
    if (vicini.length < minimo || link.length !== vicini.length || !inBreve.includes("Giocamizi")) storte.push(`${scheda} (${vicini.length})`);
  }
  ok("schede dei giochi: altri giochi simili e la risposta «In breve» col nome Giocamizi", schedeGiochi.length > 40 && storte.length === 0, storte.slice(0, 4).join(" "));
  const soli = schedeGiochi.filter((g) => !ricevuti.has(g));
  ok("schede dei giochi: ognuna riceve un link da almeno un'altra scheda", soli.length === 0, soli.join(" "));
  const insegnanti = (await testo("/per-insegnanti")).match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
  const morti = [];
  for (const l of new Set([...insegnanti.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]))) if ((await fetch(`${BASE}${l}`)).status !== 200) morti.push(l);
  ok("per insegnanti: tutti i link della pagina rispondono", insegnanti.length > 0 && morti.length === 0, morti.join(" "));
  ok("llms.txt: il sito si chiama Giocamizi", (await testo("/llms.txt")).startsWith("# Giocamizi\n"));
}

// Pagine sorelle (1/1/2027): la pagina feste di una città porta ai listing e alle schede
// della stessa città, per tipo di posto; ogni link deve rispondere 200.
{
  const milano = await testo("/feste/milano");
  const sezione = (milano.split("data-sorelle-citta")[1] ?? "").split("</section>")[0];
  const link = [...new Set([...sezione.matchAll(/href="(\/[a-z-]+\/milano(?:\/[a-z0-9-]+)?)"/g)].map((m) => m[1]))];
  const nonVanno = [];
  for (const l of link) if ((await fetch(`${BASE}${l}`)).status !== 200) nonVanno.push(l);
  ok("pagine sorelle: la pagina feste porta ai posti della stessa città, per tipo", link.length >= 3 && nonVanno.length === 0,
    `${link.length} link${nonVanno.length ? `, rotti: ${nonVanno.join(", ")}` : ""}`);
}
// Battesimi, comunioni e cresime (12/12/2026): le schede il cui sito ne parla lo dicono, col link
// alla pagina del sito; la pagina feste della città le raccoglie. Le escluse a mano non compaiono.
{
  const milano = await testo("/feste/milano");
  const sezione = milano.split("data-cerimonie-citta")[1] ?? "";
  const linkScheda = sezione.match(/href="(\/[a-z-]+\/milano\/minimeg[a-z-]*)"/)?.[1];
  const scheda = linkScheda ? await testo(linkScheda) : "";
  const reggio = await testo("/feste/reggio-calabria");
  const reggioSezione = reggio.includes("data-cerimonie-citta") ? reggio.split("data-cerimonie-citta")[1].split("</section>")[0] : "";
  ok("cerimonie: la pagina feste elenca i posti che ne parlano, la scheda lo dice col link, le escluse restano fuori",
    milano.includes("Battesimi, comunioni e cresime a") && !!linkScheda && scheda.includes("data-cerimonie") && /battesimi, comunioni e cresime/.test(scheda) && !/funny-club/.test(reggioSezione),
    `scheda: ${linkScheda}`);
}

// Arricchimento dal crawler (1/1/2027, lib/directory/occasioni.ts): la scheda dice di cosa parla
// il sito ufficiale (compleanno, laboratori, cerimonie), ogni voce col link alla pagina che lo
// dice, e la data della lettura; le domande frequenti lo riprendono. Una scheda il cui sito non
// è stato letto (Kikolle Lab: il sito blocca i lettori automatici) non mostra il riquadro.
{
  const magia = await testo("/sale-feste/milano/effetto-magia");
  const riquadro = (magia.split("data-occasioni")[1] ?? "").split("</section>")[0];
  const kikolle = await testo("/ludoteche/milano/kikolle-lab");
  ok("arricchimento: la scheda dice cosa c'è sul sito ufficiale, col link e la data della lettura",
    /data-occasione="compleanno"/.test(riquadro) && /data-occasione="laboratori"/.test(riquadro)
      && /href="https:\/\/www\.effettomagia\.it\/eventi-a-tema-milano\/"/.test(riquadro) && /letto da Giocamizi il \d+°? [a-z]+ 20\d\d/.test(riquadro)
      && magia.includes("Effetto Magia fa laboratori per bambini?") && !kikolle.includes("data-occasioni"),
    `riquadro di ${riquadro.length} caratteri`);
}

// Pagine categoria (1/1/2027, studio di Booking, matrimonio.com e GialloZafferano): ogni hub ha
// la sua foto vera con il testo alternativo (anche nell'anteprima social e nella sitemap delle
// immagini), i numeri della categoria, l'indice di tutti i posti con il link a ogni scheda e una
// CollectionPage; l'elenco categoria + città dice i suoi numeri in testa e ha la CollectionPage
// con tanti ListItem quante sono le card.
{
  const hub = await testo("/ludoteche");
  const figura = (hub.split("data-foto-categoria")[1] ?? "").split("</figure>")[0];
  const indice = (hub.split("data-tutti-i-posti")[1] ?? "").split("</section>")[0];
  const schedeIndice = new Set([...indice.matchAll(/href="(\/ludoteche\/[a-z0-9-]+\/[a-z0-9-]+)"/g)].map((m) => m[1]));
  const jsonHub = [...hub.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const raccolta = jsonHub.find((j) => j["@type"] === "CollectionPage");
  ok("pagine categoria: foto con testo alternativo, anteprima social, numeri, indice dei posti, CollectionPage",
    /categoria-ludoteche-\d+\.webp/.test(figura) && /alt="[^"]{30,}"/.test(figura)
      && /property="og:image" content="https:\/\/giocamizi\.it\/immagini\/categoria-ludoteche-1440\.webp"/.test(hub)
      && /data-in-numeri/.test(hub) && /data-conteggio/.test(hub) && schedeIndice.size >= 20
      && raccolta?.primaryImageOfPage?.contentUrl === "https://giocamizi.it/immagini/categoria-ludoteche-1440.webp"
      && raccolta?.mainEntity?.numberOfItems >= 10,
    `${schedeIndice.size} schede nell'indice`);
  const elenco = await testo("/ludoteche/milano");
  const card = new Set([...elenco.matchAll(/href="(\/ludoteche\/milano\/[a-z0-9-]+)"/g)].map((m) => m[1]));
  const jsonElenco = [...elenco.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const raccoltaElenco = jsonElenco.find((j) => j["@type"] === "CollectionPage");
  ok("elenco categoria + città: numeri in testa, CollectionPage con una voce per posto",
    /data-in-numeri/.test(elenco) && raccoltaElenco?.mainEntity?.numberOfItems === card.size && card.size >= 2,
    `${card.size} posti, ${raccoltaElenco?.mainEntity?.numberOfItems} voci`);
}

// Pagine categoria + regione (1/1/2027, cantiere 15): esistono solo con posti in almeno tre città
// della regione; l'hub e gli elenchi delle città ci portano; la pagina ha una sezione per città,
// una CollectionPage con tanti ListItem quante sono le card, e sta nella sitemap. Una regione
// sotto la soglia (ludoteche in Sardegna: nessuna città) e una che non esiste danno 404.
{
  const reg = await testo("/ludoteche/regione/lombardia");
  const card = new Set([...reg.matchAll(/href="(\/ludoteche\/[a-z0-9-]+\/[a-z0-9-]+)"/g)].map((m) => m[1]).filter((h) => !h.startsWith("/ludoteche/regione/")));
  const citta = [...reg.matchAll(/data-citta="([a-z-]+)"/g)].length;
  const json = [...reg.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const raccolta = json.find((j) => j["@type"] === "CollectionPage");
  const hub = await testo("/ludoteche");
  const elenco = await testo("/ludoteche/milano");
  const mappa = await testo("/sitemap/directory.xml");
  const assente = await fetch(`${BASE}/ludoteche/regione/sardegna`).then((r) => r.status);
  const finta = await fetch(`${BASE}/ludoteche/regione/atlantide`).then((r) => r.status);
  ok("categoria + regione: sezioni per città, CollectionPage, link da hub ed elenco, sitemap, 404 sotto soglia",
    /<title>Ludoteche in Lombardia/.test(reg) && citta >= 3 && raccolta?.mainEntity?.numberOfItems >= citta
      && /href="\/ludoteche\/regione\/lombardia"/.test(hub) && /href="\/ludoteche\/regione\/lombardia"/.test(elenco)
      && mappa.includes("https://giocamizi.it/ludoteche/regione/lombardia") && assente === 404 && finta === 404,
    `${citta} città, ${card.size} link a schede, ${raccolta?.mainEntity?.numberOfItems} voci, sardegna ${assente}, atlantide ${finta}`);
}

// Eventi di Natale per regione (10/12/2026, scelta di Giorgia): la pagina eventi porta alle
// regioni, ogni regione ha almeno tre eventi, un Event per evento, i link alle pagine città,
// ed è nella sitemap. Una regione che non esiste dà 404.
{
  const hub = await testo("/natale/eventi");
  const regioni = [...new Set([...hub.matchAll(/href="(\/natale\/eventi\/regione\/[a-z-]+)"/g)].map((m) => m[1]))];
  const veneto = await testo("/natale/eventi/regione/veneto");
  const quanti = +(veneto.match(/data-eventi-regione="(\d+)"/)?.[1] ?? 0);
  const event = (veneto.match(/"@type":"Event"/g) ?? []).length;
  const mappa = await sitemapIntera();
  const finta = await fetch(`${BASE}/natale/eventi/regione/atlantide`);
  ok("eventi di Natale per regione: pagina eventi → regioni, almeno tre eventi con Event, link alla città, in sitemap, 404 sulle regioni finte",
    regioni.length >= 5 && hub.includes("data-regioni-eventi") && /<h1[^>]*>Eventi di Natale per bambini (<!-- -->)?in Veneto<\/h1>/.test(veneto) &&
    quanti >= 3 && event === quanti && veneto.includes('href="/natale/eventi/verona"') && regioni.every((r) => mappa.includes(`${r}</loc>`)) && finta.status === 404,
    `${regioni.length} regioni; Veneto: ${quanti} eventi, ${event} Event; finta: ${finta.status}`);
}

// Le biblioteche non finiscono tra le sale feste (5/12/2026): non fanno feste, e la
// categoria di riserva «sale feste» le prendeva tutte. I loro indirizzi vecchi rimandano ai nuovi.
{
  const mappa = await sitemapIntera();
  const locs = [...mappa.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const biblioSaleFeste = locs.filter((u) => u.includes("/sale-feste/") && u.includes("bibliotec"));
  const vecchio = await fetch(`${BASE}/sale-feste/udine/biblioteca-joppi-sezione-ragazzi`, { redirect: "manual" });
  const dove = vecchio.headers.get("location") ?? "";
  ok("le biblioteche stanno tra associazioni e laboratori, non tra le sale feste",
    biblioSaleFeste.length === 0 && locs.some((u) => u.endsWith("/associazioni-per-bambini/udine/biblioteca-joppi-sezione-ragazzi")) && [301, 308].includes(vecchio.status) && dove.endsWith("/associazioni-per-bambini/udine/biblioteca-joppi-sezione-ragazzi"),
    `${biblioSaleFeste.length} biblioteche tra le sale feste; vecchio indirizzo: ${vecchio.status} ${dove}`);
}

// La guida sul tempo di schermo (rivista il 6/12/2026): i numeri della SIP confermati il
// 27/1/2026 e dell'OMS 2019, il nome giusto del sito e il riquadro verso le guide pratiche
// per impostare i limiti (Tempo di utilizzo, Family Link, Android, tablet che non si spegne).
{
  const html = await testo("/guide/tempo-davanti-allo-schermo");
  const riquadro = html.split("data-strumenti-guida")[1]?.split("</section>")[0] ?? "";
  const attesi = ["/guide/tempo-di-utilizzo-iphone-ipad", "/guide/google-family-link", "/guide/come-limitare-il-tempo-sul-tablet-android", "/guide/figlio-che-non-vuole-spegnere-il-tablet-cosa"];
  const mancano = attesi.filter((h) => !riquadro.includes(`href="${h}"`));
  ok("guida del tempo di schermo: porta alle guide per impostare i limiti", riquadro.length > 0 && mancano.length === 0, `mancano: ${mancano.join(", ")}`);
  const corpo = html.split("<main")[1] ?? html;
  // «Gioca con Mizi» resta solo come alternateName nei dati strutturati: nel testo si dice Giocamizi.
  ok("guida del tempo di schermo: numeri della SIP con la data, smartphone a 13 anni, il nome Giocamizi",
    corpo.includes("27 gennaio 2026") && /meno di un.ora al giorno tra i 2 e i 5 anni/.test(corpo) && corpo.includes("13 anni") && corpo.includes("Come lo applichiamo noi su Giocamizi"));
}

// 3-quinquies. Gli strumenti di una guida (dal 24/11/2026): la guida della festa
// porta all'invito, al kit, ai posti per città e al biglietto di ringraziamento.
{
  const html = await testo("/guide/festa-di-compleanno-semplice");
  const riquadro = html.split("data-strumenti-guida")[1]?.split("</section>")[0] ?? "";
  const attesi = ["/biglietti/crea?tipo=invito", "/biglietti/kit-festa", "/feste", "/biglietti/crea?tipo=ringraziamento"];
  const mancano = attesi.filter((h) => !riquadro.includes(`href="${h.replace(/&/g, "&amp;")}"`));
  ok("guida della festa: il riquadro porta agli strumenti gratis", riquadro.length > 0 && mancano.length === 0, `mancano: ${mancano.join(", ")}`);
  ok("guida della festa: niente «bimbo» e il nome giusto del sito", !/\bbimb[oi]\b/i.test(html.split("<main")[1] ?? html) && !html.includes("Gioca con Mizi gli inviti"));
}

// La guida delle tabelline (rivista il 2/12/2026) porta alle pagine di ogni
// tabellina e al gioco, e i suoi conti (100 → 64 → 36 → 21) sono veri.
{
  const html = await testo("/guide/tabelline-senza-lacrime");
  const riquadro = html.split("data-strumenti-guida")[1]?.split("</section>")[0] ?? "";
  const attesi = ["/tabelline/tabellina-del-7", "/tabelline/tabellina-dell-8", "/tabelline/tabellina-del-6", "/tabelline/tabellina-del-9", "/giochi/tabelline"];
  const mancano = attesi.filter((h) => !riquadro.includes(`href="${h}"`));
  const r = [...Array(8)].flatMap((_, i) => [...Array(8)].map((__, j) => [i + 2, j + 2]));
  const diversi = r.filter(([a, b]) => a <= b);
  const nuovi = diversi.filter(([a, b]) => ![a, b].includes(2) && ![a, b].includes(5));
  ok("guida delle tabelline: porta alle pagine delle tabelline e al gioco", riquadro.length > 0 && mancano.length === 0, `mancano: ${mancano.join(", ")}`);
  ok("guida delle tabelline: i conti 64, 36 e 21 sono giusti e scritti", r.length === 64 && diversi.length === 36 && nuovi.length === 21 && /ne restano 21/.test(html) && !/magic/i.test(html.split("<main")[1] ?? ""));
}

// 3-bis. I dati strutturati di ogni pagina (dal 04/11/2026, scripts/verifica/jsonld.mjs):
// JSON leggibile, tipi schema.org veri, FAQ complete e VISIBILI nella pagina,
// una sola FAQPage, briciole dalla Home con indirizzi sul dominio, Article
// con titolo, data, autrice e immagine.
ok("dati strutturati validi su ogni pagina", strutturati.length === 0,
  strutturati.length ? `${strutturati.length} problemi, es. ${strutturati.slice(0, 3).join(" | ")}` : `${locs.length} pagine`);
// La guardia stessa: su una pagina finta piena di errori deve trovarli tutti.
const finta = `<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Domanda che non c'è nella pagina?","acceptedAnswer":{"@type":"Answer","text":"x"}}]}</script>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[]}</script>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Giochi","item":"https://altro.it/giochi"}]}</script>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Articolo"}</script><p>niente</p>`;
const trovati = validaJsonLd(finta, "/prova").problemi.join(" | ");
ok("la guardia dei dati strutturati scatta sugli errori",
  ["FAQ non visibile", "FAQPage senza domande", "2 FAQPage", "meno di 2 voci", "fuori dominio", "tipo sconosciuto «Articolo»"].every((t) => trovati.includes(t)), trovati.slice(0, 120));
const copertina = await fetch(`${BASE}/guide/tabelline-senza-lacrime/copertina.png`);
ok("guida: la copertina dell'Article risponde (PNG)", copertina.ok && copertina.headers.get("content-type")?.includes("image/png"));

// 4. Le pagine private restano fuori da Google: l'accesso e gli inviti dei
// bambini (/biglietti/vedi porta nome, data e indirizzo della festa), il
// link personale dei locali e il pannello di approvazione.
for (const percorso of ["/accedi", "/biglietti/vedi", "/la-tua-scheda/link-di-prova-non-valido-000", "/admin/codice-di-prova-non-valido-0000"]) {
  const html = await testo(percorso);
  ok(`${percorso}: noindex e fuori dalla sitemap`,
    /<meta name="robots" content="[^"]*noindex/.test(html) && !locs.some((l) => new URL(l).pathname === percorso));
}

// 4-bis. llms-full.txt: testo intero (guide, città, giochi), link sul dominio,
// e i locali citati sono gli stessi delle pagine città (nessun locale tolto).
const pieno = await testo("/llms-full.txt");
const linkPieno = [...pieno.matchAll(/https?:\/\/[^\s)]+/g)].map((m) => m[0].replace(/[.,;:]+$/, ""));
ok("llms-full.txt: guide intere, città e giochi",
  pieno.length > 50000 && pieno.includes("### Domande frequenti") && pieno.includes("Il salvadanaio di Mizi") && pieno.includes("Festa di compleanno per bambini a Milano"),
  `${Math.round(pieno.length / 1000)} kB`);
ok("llms-full.txt: link sul dominio", linkPieno.length > 100 && linkPieno.every((l) => new URL(l).origin === dominio), `${linkPieno.length} link`);
ok("llms.txt rimanda a llms-full.txt", (await testo("/llms.txt")).includes("/llms-full.txt"));

// 5. llms.txt: i link citati stanno sul dominio.
const llms = await testo("/llms.txt");
const linkLlms = [...llms.matchAll(/https?:\/\/[^\s)]+/g)].map((m) => m[0])
  .filter((l) => /gioca[a-z]*mizi/i.test(l));
const llmsFuori = linkLlms.filter((l) => new URL(l).origin !== dominio);
ok("llms.txt: link sul dominio", linkLlms.length > 0 && llmsFuori.length === 0, `${linkLlms.length} link`);

// 6. Le ricerche già lavorate dal SEO manager (content/seo/parole-chiave.json,
// stato «fatto») hanno ancora le loro parole nel titolo o nell'H1 della pagina:
// un titolo riscritto per sbaglio non deve buttare via il lavoro (23/11/2026).
// «Vicino a me» negli hub (piano SEO, cantiere 6, 26/11/2026): la frase con le
// città come link e la FAQ, anche nei dati strutturati.
{
  const h = await testo("/ludoteche");
  const frase = h.match(/data-vicino-a-te[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? "";
  ok("hub: «Cerchi una ludoteca vicino a te?» con almeno tre città come link e la FAQ «vicino a me»",
    frase.includes("Cerchi una ludoteca vicino a te?") && (frase.match(/href="\/[a-z-]+\/[a-z-]+/g) ?? []).length >= 3 &&
      h.includes("Come trovo una ludoteca vicino a me?"),
    frase.slice(0, 160));
}

const copertura = spawnSync("node", ["scripts/seo-copertura.mjs", "--controlla"], { encoding: "utf8" });
// 28/11/2026 (routine delle 7:00): la guida dei compiti ha il pezzo sulle vacanze
// di Natale, la FAQ in JSON-LD e i link agli esercizi per classe.
{
  const html = await testo("/guide/compiti-senza-litigare");
  ok("guida compiti: sezione e FAQ sulle vacanze di Natale, link agli esercizi per classe",
    html.includes("I compiti delle vacanze di Natale") && html.includes("Come organizzare i compiti delle vacanze di Natale?") &&
    html.includes('href="/compiti-vacanze/seconda-elementare"'));
}
ok("parole chiave fatte ancora al loro posto", copertura.status === 0, (copertura.stdout + copertura.stderr).trim().split("\n").slice(-3).join(" · "));

if (servito) process.kill(-servito.pid);
process.exit(chiudi("seo") ? 0 : 1);
