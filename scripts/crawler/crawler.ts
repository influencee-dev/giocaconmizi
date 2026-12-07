/**
 * Il crawler di Giocamizi (dal 7/12/2026, richiesta di Giorgia: «in futuro non usiamo token
 * ma parsing»). Legge i siti ufficiali delle schede e le pagine degli eventi e ne ricava
 * segnali, senza intelligenza artificiale:
 *  - schede: il sito risponde? anni scritti (2025, 2026, 2027), occasioni con la frase che
 *    le dice (compleanno, battesimo, comunione, cresima, cerimonie, serate, laboratori,
 *    Natale), pagine interne utili;
 *  - eventi: la pagina della fonte contiene ancora le date di inizio e fine e l'anno?
 *
 * NON raccoglie email né telefoni: il repo e i risultati di GitHub sono pubblici. Le frasi
 * salvate passano da `maschera`, che nasconde indirizzi e numeri se ci finiscono dentro.
 * Rispetta robots.txt, una richiesta alla volta per sito e una pausa fra le richieste.
 *
 * Uso: npx tsx scripts/crawler/crawler.ts --uscita <cartella> [--solo schede|eventi] [--max N]
 * Gira da solo su GitHub Actions (.github/workflows/crawler.yml): dalla sessione di lavoro
 * di Claude i siti esterni non si aprono.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { CITTA_FESTE } from "../../lib/directory/feste";

const UA = "GiocamiziBot/1.0 (+https://giocamizi.it/chi-siamo)";
const PAUSA_MS = 1500;
const TIMEOUT_MS = 15000;
const SITI_INSIEME = 6;
const PAGINE_IN_PIU = 2;

type Esito = "ok" | "errore" | "bloccato-da-robots";

export interface Pagina {
  url: string;
  stato: number;
  titolo: string;
  testo: string;
  link: { href: string; testo: string }[];
  ultimaModifica?: string;
}

// ---------- testo ----------

const ENTITA: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", egrave: "è", eacute: "é", agrave: "à", ograve: "ò", ugrave: "ù", igrave: "ì", laquo: "«", raquo: "»", rsquo: "’", lsquo: "‘", hellip: "…", ndash: "–", mdash: "—", euro: "€" };

export function decodifica(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITA[n.toLowerCase()] ?? m);
}

export function leggiHtml(html: string, base: string): Omit<Pagina, "url" | "stato" | "ultimaModifica"> {
  const titolo = decodifica((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").replace(/\s+/g, " ").trim());
  const link: Pagina["link"] = [];
  for (const m of html.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    try {
      const href = new URL(decodifica(m[1]), base).href;
      link.push({ href, testo: decodifica(m[2].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim() });
    } catch {
      /* link non valido */
    }
  }
  const testo = decodifica(
    html
      .replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<(br|p|div|li|h[1-6]|tr|section|article)\b[^>]*>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/[ \t ]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim();
  return { titolo, testo, link };
}

/** Nasconde email e numeri di telefono: le frasi salvate finiscono in un repo pubblico. */
export function maschera(s: string): string {
  return s
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, "[email]")
    .replace(/(\+39[\s.]?)?\b(0\d{1,3}|3\d{2})[\s./-]?\d{3,4}[\s./-]?\d{3,5}\b/g, "[telefono]");
}

// ---------- segnali ----------

export const OCCASIONI: Record<string, RegExp> = {
  compleanno: /compleann|feste per bambini|festa per bambini|birthday|\bparty\b/i,
  battesimo: /battesim/i,
  comunione: /comunion/i,
  cresima: /cresim/i,
  cerimonie: /cerimoni/i,
  sera: /serat[ae]\b|apertura serale|aperti la sera|aperto la sera|fino alle (19|2[0-4])([.:]\d\d)?\b|dalle (18|19|2[0-3])([.:]\d\d)?\b/i,
  laboratori: /laborator/i,
  natale: /natale|babbo|villaggio di/i,
};

export function frase(testo: string, indice: number, lunghezza: number): string {
  const da = Math.max(0, indice - 90);
  const a = Math.min(testo.length, indice + lunghezza + 90);
  return maschera(testo.slice(da, a).replace(/\s+/g, " ").trim());
}

export function occasioniIn(pagine: Pagina[]) {
  const trovate: Record<string, { pagina: string; frase: string }[]> = {};
  for (const [nome, re] of Object.entries(OCCASIONI)) {
    for (const p of pagine) {
      const m = re.exec(p.testo);
      if (!m) continue;
      (trovate[nome] ??= []).push({ pagina: p.url, frase: frase(p.testo, m.index, m[0].length) });
      if (trovate[nome].length >= 2) break;
    }
  }
  return trovate;
}

export function anniIn(testo: string) {
  const conta = (a: string) => (testo.match(new RegExp(`\\b${a}\\b`, "g")) ?? []).length;
  return { "2025": conta("2025"), "2026": conta("2026"), "2027": conta("2027") };
}

const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];

/** I modi in cui una data AAAA-MM-GG può comparire in una pagina italiana. */
export function formeData(iso: string): RegExp[] {
  const [, m, g] = iso.split("-").map(Number);
  const mese = MESI.at(m - 1) ?? "";
  const gg = String(g).padStart(2, "0"), mm = String(m).padStart(2, "0");
  return [
    new RegExp(`\\b0?${g}(°|º)?\\s+${mese}\\b`, "i"),
    new RegExp(`\\b(${g}|${gg})[/.-](${m}|${mm})\\b`),
    new RegExp(`\\b${mese.slice(0, 3)}\\.?\\s+0?${g}\\b`, "i"),
  ];
}

export function controllaEvento(pagine: Pagina[], dal: string, al?: string) {
  const testo = pagine.map((p) => p.testo).join("\n");
  const c = (iso: string) => formeData(iso).some((re) => re.test(testo));
  const dalOk = c(dal);
  const alOk = al ? c(al) : false;
  const anno = /\b2026\b|\b2027\b|2026[/-]2?7\b/.test(testo);
  const esito = dalOk && (alOk || !al) && anno ? "confermato" : anno && (dalOk || alOk) ? "parziale" : "non trovato";
  return { dal: dalOk, al: alOk, anno, esito };
}

// ---------- rete ----------

const robotsCache = new Map<string, string[]>();
const pausa = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function scarica(url: string): Promise<{ stato: number; tipo: string; corpo: string; finale: string; ultimaModifica?: string }> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const r = await fetch(url, { headers: { "user-agent": UA, accept: "text/html,*/*;q=0.5", "accept-language": "it-IT,it;q=0.9" }, redirect: "follow", signal: ctrl.signal });
    const tipo = r.headers.get("content-type") ?? "";
    const corpo = /html|text/.test(tipo) ? (await r.text()).slice(0, 2_000_000) : "";
    return { stato: r.status, tipo, corpo, finale: r.url, ultimaModifica: r.headers.get("last-modified") ?? undefined };
  } finally {
    clearTimeout(t);
  }
}

export function vietatiDaRobots(txt: string): string[] {
  const vietati: string[] = [];
  let perNoi = false;
  let inGruppo = false;
  for (const riga of txt.split(/\r?\n/)) {
    const [k, ...v] = riga.split("#")[0].split(":");
    const chiave = k.trim().toLowerCase(), valore = v.join(":").trim();
    if (chiave === "user-agent") {
      if (!inGruppo) perNoi = false;
      inGruppo = true;
      if (valore === "*" || /giocamizi/i.test(valore)) perNoi = true;
    } else if (chiave) {
      inGruppo = false;
      if (perNoi && chiave === "disallow" && valore) vietati.push(valore);
    }
  }
  return vietati;
}

async function permesso(url: string): Promise<boolean> {
  const u = new URL(url);
  if (!robotsCache.has(u.origin)) {
    try {
      const r = await scarica(`${u.origin}/robots.txt`);
      robotsCache.set(u.origin, r.stato === 200 ? vietatiDaRobots(r.corpo) : []);
    } catch {
      robotsCache.set(u.origin, []);
    }
  }
  return !(robotsCache.get(u.origin) ?? []).some((p) => u.pathname.startsWith(p));
}

async function leggi(url: string): Promise<Pagina | { errore: string; esito: Esito }> {
  if (!(await permesso(url))) return { errore: "robots.txt non permette questa pagina", esito: "bloccato-da-robots" };
  try {
    const r = await scarica(url);
    if (!r.corpo) return { errore: `risposta ${r.stato}, ${r.tipo || "senza contenuto"}`, esito: "errore" };
    return { url: r.finale, stato: r.stato, ultimaModifica: r.ultimaModifica, ...leggiHtml(r.corpo, r.finale) };
  } catch (e) {
    return { errore: (e as Error).name === "AbortError" ? "nessuna risposta in 15 secondi" : (e as Error).message, esito: "errore" };
  }
}

const UTILI = /feste|compleann|party|event|battesim|comunion|cresim|cerimoni|serat|natale|laborator|calendario|programma/i;

/** La pagina indicata più fino a PAGINE_IN_PIU pagine interne utili, una dopo l'altra. */
async function leggiSito(url: string, inPiu = PAGINE_IN_PIU) {
  const prima = await leggi(url);
  if ("errore" in prima) return { pagine: [] as Pagina[], errore: prima.errore, esito: prima.esito };
  const pagine: Pagina[] = [prima];
  const origine = new URL(prima.url).origin;
  const viste = new Set([prima.url]);
  const candidati = prima.link.filter((l) => l.href.startsWith(origine) && !viste.has(l.href) && UTILI.test(`${l.href} ${l.testo}`) && !/\.(pdf|jpe?g|png|zip)$/i.test(l.href));
  for (const l of candidati) {
    if (pagine.length > inPiu || viste.has(l.href)) continue;
    viste.add(l.href);
    await pausa(PAUSA_MS);
    const p = await leggi(l.href);
    if (!("errore" in p) && p.stato < 400) pagine.push(p);
  }
  return { pagine, errore: undefined, esito: (prima.stato < 400 ? "ok" : "errore") as Esito };
}

/** Lavora a gruppi: siti diversi insieme, mai due richieste di fila allo stesso sito. */
async function aGruppi<T, R>(cose: T[], fai: (x: T) => Promise<R>): Promise<R[]> {
  const fuori: R[] = [];
  for (let i = 0; i < cose.length; i += SITI_INSIEME) {
    fuori.push(...(await Promise.all(cose.slice(i, i + SITI_INSIEME).map(fai))));
    console.log(`  ${Math.min(i + SITI_INSIEME, cose.length)}/${cose.length}`);
  }
  return fuori;
}

// ---------- i due giri ----------

async function giroSchede(max: number) {
  const schede = CITTA_FESTE.flatMap((c) => c.locali.filter((l) => l.sito).map((l) => ({ citta: c.citta, slugCitta: c.slug, nome: l.nome, tipo: l.tipo, sito: l.sito! }))).slice(0, max);
  console.log(`Schede con sito: ${schede.length}`);
  return aGruppi(schede, async (s) => {
    const { pagine, errore, esito } = await leggiSito(s.sito);
    const testo = pagine.map((p) => p.testo).join("\n");
    return {
      ...s,
      esito,
      errore,
      stato: pagine[0]?.stato,
      titolo: pagine[0]?.titolo,
      ultimaModifica: pagine[0]?.ultimaModifica,
      pagineLette: pagine.map((p) => p.url),
      anni: anniIn(testo),
      occasioni: occasioniIn(pagine),
    };
  });
}

interface EventoDaControllare { citta: string; nome: string; fonte: string; dal: string; al?: string }

async function giroEventi(max: number) {
  const eventi: EventoDaControllare[] = JSON.parse(readFileSync("content/crawler/eventi-da-controllare.json", "utf8")).slice(0, max);
  console.log(`Eventi da controllare: ${eventi.length}`);
  return aGruppi(eventi, async (e) => {
    const { pagine, errore, esito } = await leggiSito(e.fonte, 0);
    const controllo = pagine.length ? controllaEvento(pagine, e.dal, e.al) : { dal: false, al: false, anno: false, esito: "non letto" };
    const testo = pagine.map((p) => p.testo).join("\n");
    return { ...e, esito, errore, stato: pagine[0]?.stato, titolo: pagine[0]?.titolo, controllo, sera: occasioniIn(pagine).sera ?? [], anni: anniIn(testo) };
  });
}

async function main() {
  const arg = (k: string) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : undefined; };
  const uscita = arg("uscita") ?? "/tmp/dati-crawler";
  const solo = arg("solo");
  const max = Number(arg("max") ?? Infinity);
  mkdirSync(uscita, { recursive: true });
  const quando = new Date().toISOString();
  const righe = [`# Crawler di Giocamizi`, ``, `Giro del ${quando.slice(0, 16).replace("T", " ")} UTC.`, ``];

  if (solo !== "schede") {
    const eventi = await giroEventi(max);
    writeFileSync(`${uscita}/eventi.json`, JSON.stringify({ quando, eventi }, null, 1));
    const conta = (x: string) => eventi.filter((e) => e.controllo.esito === x).length;
    righe.push(`## Eventi (${eventi.length})`, ``, `- confermati: ${conta("confermato")}`, `- parziali: ${conta("parziale")}`, `- date non trovate: ${conta("non trovato")}`, `- pagina non letta: ${conta("non letto")}`, ``);
  }
  if (solo !== "eventi") {
    const schede = await giroSchede(max);
    writeFileSync(`${uscita}/schede.json`, JSON.stringify({ quando, schede }, null, 1));
    const vive = schede.filter((s) => s.esito === "ok");
    const con = (o: string) => schede.filter((s) => s.occasioni[o]?.length).length;
    righe.push(`## Schede (${schede.length})`, ``, `- sito che risponde: ${vive.length}`, `- con il 2026 scritto: ${schede.filter((s) => s.anni["2026"] > 0).length}`);
    for (const o of Object.keys(OCCASIONI)) righe.push(`- ${o}: ${con(o)}`);
    righe.push(``);
  }
  writeFileSync(`${uscita}/RIEPILOGO.md`, righe.join("\n"));
  console.log(righe.join("\n"));
}

if (/[\\/]crawler\.ts$/.test(process.argv[1] ?? "")) main();
