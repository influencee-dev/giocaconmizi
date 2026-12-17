// `npm run seo:ai`: quanto e come le AI citano Giocamizi. È il metodo di Profound
// (tryprofound.com, studiato il 17/12/2026) rifatto in piccolo: le stesse domande,
// fatte più volte, a ogni motore; si contano i marchi nominati e le fonti citate;
// le metriche si calcolano motore per motore e poi si fa la media a pesi uguali.
// Metodo completo e definizioni: docs/metodo-visibilita-ai.md.
//
//   npm run seo:ai -- giro                      fa tutte le domande a ChatGPT (API OpenAI
//                                               con la ricerca web), 3 volte ciascuna, e
//                                               scrive content/seo/giri-ai/<data>-openai.json
//   npm run seo:ai -- giro --ripetizioni 5 --solo feste-compleanno
//   npm run seo:ai -- rapporto <file.json> [altri…] [--md rapporto.md]
//                                               calcola le metriche da uno o più giri
//                                               (anche di motori diversi, anche scritti a mano)
//
// Variabili:
//   OPENAI_API_KEY      facoltativa nel cloud: la mette il proxy (segreto di rete per
//                       api.openai.com nell'ambiente «Giocamizi»)
//   OPENAI_MODELLO_AI   facoltativa: il modello da usare; se manca si prende il primo
//                       disponibile dell'elenco PREFERITI
//
// Un giro scritto a mano (Gemini, Perplexity, AI Overviews copiati dal telefono) ha la
// stessa forma: un oggetto { motore, modello, data, risposte: [{ tema, domanda, tipo,
// persona, ripetizione, testo, citazioni: [url] }] }. Il testo serve solo a trovare i
// marchi: nel file resta solo la frase in cui compare Giocamizi.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const argomenti = process.argv.slice(2);
const comando = argomenti[0];
const valore = (nome) => {
  const i = argomenti.indexOf(nome);
  return i >= 0 ? argomenti[i + 1] : undefined;
};

const DOMANDE = JSON.parse(readFileSync("content/seo/domande-ai.json", "utf8"));
const PREFERITI = ["gpt-5.5", "gpt-5.2", "gpt-5.1", "gpt-5", "gpt-4.1"];

// ---------------------------------------------------------------- riconoscere

const normale = (t) =>
  (t ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "'");

const MARCHI = [
  { nome: DOMANDE.marchio.nome, alias: DOMANDE.marchio.alias, domini: DOMANDE.marchio.domini, nostro: true },
  ...DOMANDE.concorrenti.elenco.map((c) => ({ ...c, nostro: false })),
];

/** Dove compare per la prima volta un alias nel testo (−1 se mai). */
function primaVolta(testo, alias) {
  const t = normale(testo);
  let meglio = -1;
  for (const a of alias) {
    const re = new RegExp(`(^|[^a-z0-9])${normale(a).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^a-z0-9])`);
    const m = re.exec(t);
    if (m && (meglio < 0 || m.index < meglio)) meglio = m.index;
  }
  return meglio;
}

/** I marchi nominati in una risposta, nell'ordine in cui compaiono. */
export function marchiNominati(testo) {
  return MARCHI.map((m) => ({ nome: m.nome, pos: primaVolta(testo, m.alias) }))
    .filter((x) => x.pos >= 0)
    .sort((a, b) => a.pos - b.pos)
    .map((x) => x.nome);
}

export function dominio(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return null;
  }
}

const finisceCon = (d, voce) => (voce.endsWith(".") ? d.startsWith(voce) || d.includes(`.${voce}`) : d === voce || d.endsWith(`.${voce}`));

/** nostre · concorrenti · istituzioni · social · media · altro (le categorie di Profound). */
export function categoria(d) {
  if (!d) return "altro";
  if (DOMANDE.marchio.domini.some((v) => finisceCon(d, v))) return "nostre";
  if (DOMANDE.concorrenti.elenco.some((c) => c.domini.some((v) => finisceCon(d, v)))) return "concorrenti";
  for (const k of ["istituzioni", "social", "media"]) if (DOMANDE.categorie_fonti[k].some((v) => finisceCon(d, v))) return k;
  return "altro";
}

/** La frase in cui la risposta nomina Giocamizi (per leggere il tono a occhio). */
function fraseNostra(testo) {
  const frasi = (testo ?? "").split(/(?<=[.!?])\s+|\n+/);
  const f = frasi.find((s) => primaVolta(s, DOMANDE.marchio.alias) >= 0);
  return f ? f.trim().slice(0, 300) : undefined;
}

/** Una risposta grezza → il record che si salva. */
export function registra(r) {
  const citazioni = [...new Set([...(r.citazioni ?? []), ...((r.testo ?? "").match(/https?:\/\/[^\s)\]>"]+/g) ?? [])])];
  return {
    tema: r.tema,
    domanda: r.domanda,
    tipo: r.tipo,
    persona: r.persona,
    ripetizione: r.ripetizione,
    marchi: r.marchi ?? marchiNominati(r.testo),
    citazioni,
    ...(fraseNostra(r.testo) ? { frase: fraseNostra(r.testo) } : {}),
    ...(r.errore ? { errore: r.errore } : {}),
  };
}

// ---------------------------------------------------------------- calcolare

const pct = (a, b) => (b ? a / b : null);
const media = (xs) => {
  const v = xs.filter((x) => x !== null && x !== undefined);
  return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null;
};

/** Le metriche di un insieme di risposte di UN motore. */
function metricheMotore(risposte) {
  const valide = risposte.filter((r) => !r.errore);
  const conMarchi = valide.filter((r) => r.marchi.length > 0);
  const noi = valide.filter((r) => r.marchi.includes(DOMANDE.marchio.nome));
  const menzioni = valide.reduce((s, r) => s + r.marchi.length, 0);
  const posizioni = noi.map((r) => r.marchi.indexOf(DOMANDE.marchio.nome) + 1);
  const citazioni = valide.flatMap((r) => r.citazioni.map(dominio).filter(Boolean));
  const nostre = citazioni.filter((d) => categoria(d) === "nostre").length;
  return {
    risposte: valide.length,
    errori: risposte.length - valide.length,
    visibilita: pct(noi.length, conMarchi.length),
    presenza: pct(noi.length, valide.length),
    quotaVoce: pct(noi.length, menzioni),
    posizione: posizioni.length ? media(posizioni) : null,
    citazioni: citazioni.length,
    quotaCitazioni: pct(nostre, citazioni.length),
    rispostaCitaNoi: valide.some((r) => r.citazioni.some((u) => categoria(dominio(u)) === "nostre")),
    nominati: noi.length > 0,
  };
}

/** Media a pesi uguali tra i motori (regola di Profound: mai sommare le risposte). */
function metricheTra(perMotore) {
  const v = Object.values(perMotore);
  return {
    visibilita: media(v.map((m) => m.visibilita ?? 0)),
    presenza: media(v.map((m) => m.presenza ?? 0)),
    quotaVoce: media(v.map((m) => m.quotaVoce ?? 0)),
    posizione: media(v.map((m) => m.posizione)), // solo dove compariamo
    quotaCitazioni: media(v.map((m) => m.quotaCitazioni ?? 0)),
    risposte: v.reduce((s, m) => s + m.risposte, 0),
    errori: v.reduce((s, m) => s + m.errori, 0),
    nominati: v.some((m) => m.nominati),
    citati: v.some((m) => m.rispostaCitaNoi),
  };
}

function quadrante({ nominati, citati }) {
  if (nominati && citati) return "visibili e citati";
  if (nominati) return "visibili, non citati: serve una pagina che le AI possano citare";
  if (citati) return "citati, non visibili: la pagina citata non dice abbastanza chi siamo";
  return "assenti: serve la pagina giusta e qualcuno che ne parli";
}

function rapporto(giri) {
  const motori = [...new Set(giri.map((g) => g.motore))];
  const tutte = giri.flatMap((g) => g.risposte.map((r) => ({ ...r, motore: g.motore })));
  const perMotore = (filtro) =>
    Object.fromEntries(motori.map((m) => [m, metricheMotore(tutte.filter((r) => r.motore === m && filtro(r)))]));

  const categoriaQ = (r) => r.tipo !== "marchio";
  const totale = metricheTra(perMotore(categoriaQ));
  const totaleMotori = perMotore(categoriaQ);

  const temi = DOMANDE.temi
    .filter((t) => tutte.some((r) => r.tema === t.id && categoriaQ(r)))
    .map((t) => {
      const m = metricheTra(perMotore((r) => r.tema === t.id && categoriaQ(r)));
      const domini = conta(tutte.filter((r) => r.tema === t.id).flatMap((r) => r.citazioni.map(dominio).filter(Boolean)));
      return { ...t, m, domini };
    });

  const tuttiDomini = conta(tutte.filter(categoriaQ).flatMap((r) => r.citazioni.map(dominio).filter(Boolean)));
  const categorie = conta(tutte.filter(categoriaQ).flatMap((r) => r.citazioni.map((u) => categoria(dominio(u)))));
  const marchiVisti = conta(tutte.filter(categoriaQ).flatMap((r) => r.marchi));
  const daGuardare = tuttiDomini.filter(([d]) => categoria(d) === "altro").slice(0, 10);
  const marchio = tutte.filter((r) => r.tipo === "marchio");

  const P = (x) => (x === null || x === undefined ? "—" : `${Math.round(x * 100)}%`);
  const N = (x) => (x === null || x === undefined ? "—" : x.toFixed(1).replace(".", ","));
  const date = [...new Set(giri.map((g) => g.data))].sort().join(", ");
  const r = [];
  r.push(`# Visibilità di Giocamizi nelle risposte AI · ${date}`, "");
  r.push(`Motori: ${motori.map((m) => `${m} (${giri.filter((g) => g.motore === m).map((g) => g.modello).join(", ")})`).join(" · ")}. Risposte: ${totale.risposte}${totale.errori ? ` (più ${totale.errori} andate in errore)` : ""}. Metodo e definizioni in docs/metodo-visibilita-ai.md.`, "");
  r.push("## I numeri", "");
  r.push("| | Visibilità | Presenza | Quota di voce | Posizione media | Quota di citazioni |", "|---|---|---|---|---|---|");
  r.push(`| **Media dei motori** | **${P(totale.visibilita)}** | ${P(totale.presenza)} | ${P(totale.quotaVoce)} | ${N(totale.posizione)} | ${P(totale.quotaCitazioni)} |`);
  for (const [m, x] of Object.entries(totaleMotori)) r.push(`| ${m} | ${P(x.visibilita)} | ${P(x.presenza)} | ${P(x.quotaVoce)} | ${N(x.posizione)} | ${P(x.quotaCitazioni)} |`);
  r.push("", "Visibilità = risposte che nominano Giocamizi su quelle che nominano almeno un marchio. Presenza = su tutte le risposte. Quota di voce = nostre menzioni su tutte le menzioni di marchi. Posizione = il nostro posto tra i marchi nominati (1 = primo), solo dove compariamo. Quota di citazioni = link a giocamizi.it su tutti i link citati.", "");

  r.push("## Tema per tema", "");
  r.push("| Tema | Visibilità | Quota di citazioni | Dove siamo | Le fonti che citano |", "|---|---|---|---|---|");
  for (const t of temi) r.push(`| ${t.titolo} | ${P(t.m.visibilita)} | ${P(t.m.quotaCitazioni)} | ${quadrante(t.m)} | ${t.domini.slice(0, 4).map(([d, n]) => `${d} (${n})`).join(", ") || "—"} |`);

  r.push("", "## Chi citano le AI", "");
  r.push(`Per tipo di fonte: ${categorie.map(([c, n]) => `${c} ${n}`).join(" · ") || "nessuna citazione"}.`, "");
  r.push("| Dominio | Citazioni | Tipo |", "|---|---|---|");
  for (const [d, n] of tuttiDomini.slice(0, 20)) r.push(`| ${d} | ${n} | ${categoria(d)} |`);
  r.push("", `Marchi nominati: ${marchiVisti.map(([m, n]) => `${m} ${n}`).join(" · ") || "nessuno dell'elenco"}.`, "");
  if (daGuardare.length) {
    r.push("### Da guardare", "", "Domini citati spesso che non sono in nessuna categoria: aprirli e decidere se sono concorrenti (vanno in `concorrenti` di content/seo/domande-ai.json), media o siti a cui chiedere un link (cantiere 10).", "");
    for (const [d, n] of daGuardare) r.push(`- ${d} (${n})`);
    r.push("");
  }

  r.push("## Le azioni", "");
  for (const t of temi.filter((t) => !t.m.nominati || !t.m.citati)) {
    const fuori = t.domini.filter(([d]) => !["nostre"].includes(categoria(d))).slice(0, 3).map(([d]) => d);
    r.push(`- **${t.titolo}** (${quadrante(t.m)}). Pagine nostre: ${t.pagine.join(", ")}.${fuori.length ? ` Le AI qui leggono ${fuori.join(", ")}: lì va il nostro nome (link, citazione, scheda).` : ""}`);
  }
  if (!temi.some((t) => !t.m.nominati || !t.m.citati)) r.push("- Nessun tema scoperto in questo giro.");

  r.push("", "## Cosa sanno di Giocamizi", "");
  if (!marchio.length) r.push("Nessuna domanda sul marchio in questo giro.");
  for (const d of [...new Set(marchio.map((x) => x.domanda))]) {
    const rr = marchio.filter((x) => x.domanda === d && !x.errore);
    const sa = rr.filter((x) => x.marchi.includes(DOMANDE.marchio.nome) && x.citazioni.some((u) => categoria(dominio(u)) === "nostre"));
    r.push(`- «${d}»: citano giocamizi.it ${sa.length} su ${rr.length}.${rr.find((x) => x.frase) ? ` Esempio: «${rr.find((x) => x.frase).frase}»` : ""}`);
  }
  return r.join("\n") + "\n";
}

function conta(xs) {
  const m = new Map();
  for (const x of xs) m.set(x, (m.get(x) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])));
}

// ---------------------------------------------------------------- chiedere (OpenAI)

const PROXY = process.env.HTTPS_PROXY || process.env.https_proxy;
const chiave = process.env.OPENAI_API_KEY?.trim() || (PROXY ? "proxy-injected" : undefined);
const intestazioni = () => ({ Authorization: `Bearer ${chiave}`, "Content-Type": "application/json" });

async function sceltaModello() {
  if (process.env.OPENAI_MODELLO_AI?.trim()) return process.env.OPENAI_MODELLO_AI.trim();
  const r = await fetch("https://api.openai.com/v1/models", { headers: intestazioni() });
  if (!r.ok) throw new Error(`api.openai.com risponde ${r.status}: serve la chiave (segreto di rete dell'ambiente «Giocamizi»)`);
  const ci = new Set((await r.json()).data.map((m) => m.id));
  const m = PREFERITI.find((p) => ci.has(p));
  if (!m) throw new Error(`nessuno dei modelli ${PREFERITI.join(", ")} è disponibile: impostare OPENAI_MODELLO_AI`);
  return m;
}

/** Una domanda come la fa una persona su ChatGPT: niente istruzioni, ricerca web se serve. */
async function chiedi(modello, domanda) {
  const r = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: intestazioni(),
    body: JSON.stringify({
      model: modello,
      input: domanda,
      tools: [{ type: "web_search", user_location: { type: "approximate", country: "IT" } }],
    }),
  });
  if (!r.ok) throw new Error(`${r.status} ${(await r.text()).slice(0, 200)}`);
  const j = await r.json();
  const pezzi = (j.output ?? []).filter((o) => o.type === "message").flatMap((o) => o.content ?? []);
  const testo = pezzi.map((p) => p.text ?? "").join("\n");
  const citazioni = pezzi.flatMap((p) => (p.annotations ?? []).filter((a) => a.type === "url_citation").map((a) => a.url));
  return { testo, citazioni };
}

async function giro() {
  if (!chiave) throw new Error("manca OPENAI_API_KEY (nel cloud la mette il proxy dell'ambiente «Giocamizi»)");
  const ripetizioni = Number(valore("--ripetizioni") ?? 3);
  const solo = valore("--solo");
  const modello = await sceltaModello();
  const data = new Date().toISOString().slice(0, 10);
  const domande = DOMANDE.temi
    .filter((t) => !solo || t.id === solo)
    .flatMap((t) => t.domande.filter((d) => !d.tolta).map((d) => ({ ...d, tema: t.id })));
  const risposte = [];
  for (const d of domande) {
    for (let i = 1; i <= ripetizioni; i++) {
      let grezza;
      try {
        grezza = await chiedi(modello, d.testo);
      } catch (e) {
        grezza = { testo: "", citazioni: [], errore: String(e.message ?? e) };
      }
      const rec = registra({ ...grezza, tema: d.tema, domanda: d.testo, tipo: d.tipo, persona: d.persona, ripetizione: i });
      risposte.push(rec);
      console.log(`${rec.errore ? "✗" : rec.marchi.includes(DOMANDE.marchio.nome) ? "●" : "○"} ${d.tema} · ${i}/${ripetizioni} · ${d.testo.slice(0, 60)}${rec.errore ? ` · ${rec.errore}` : ""}`);
    }
  }
  mkdirSync("content/seo/giri-ai", { recursive: true });
  const file = `content/seo/giri-ai/${data}-openai${solo ? `-${solo}` : ""}.json`;
  writeFileSync(file, JSON.stringify({ motore: "openai", modello, data, ripetizioni, risposte }, null, 1) + "\n");
  console.log(`\nScritto ${file}. Ora: npm run seo:ai -- rapporto ${file}`);
}

// ---------------------------------------------------------------- main

if (comando === "giro") {
  await giro();
} else if (comando === "rapporto") {
  const file = argomenti.slice(1).filter((a, i, xs) => !a.startsWith("--") && xs[i - 1] !== "--md");
  if (!file.length) throw new Error("dare almeno un file di giro: npm run seo:ai -- rapporto content/seo/giri-ai/<data>-openai.json");
  // I giri scritti a mano possono avere il testo intero: si passano da registra().
  const giri = file.map((f) => {
    const g = JSON.parse(readFileSync(f, "utf8"));
    return { ...g, risposte: g.risposte.map((r) => (r.marchi ? r : registra(r))) };
  });
  const md = rapporto(giri);
  if (valore("--md")) writeFileSync(valore("--md"), md);
  console.log(md);
} else if (import.meta.url === `file://${process.argv[1]}`) {
  console.log("Uso: npm run seo:ai -- giro [--ripetizioni 3] [--solo <tema>]  |  npm run seo:ai -- rapporto <file.json…> [--md file.md]");
}
