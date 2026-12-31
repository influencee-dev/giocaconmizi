// I giochi: una partita completa di inglese + apertura senza errori dei più delicati.
import { apriBrowser, conServer, contatore, BASE } from "./comune.mjs";

const servito = await conServer();
const b = await apriBrowser();
const { ok, chiudi } = contatore();

// Partita completa a "Prime parole in inglese": 10 round, risposte lette
// dall'istruzione — "Where is the cat?" (parole e cerchi colorati) oppure
// "Where are three fish?" (numeri, aria-label "three fish").
const page = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
let erroriJs = 0;
page.on("pageerror", () => erroriJs++);
// L'invito alle novità compare sopra la festa dopo il secondo gioco: qui si
// finiscono molti giochi di fila, quindi lo si dà per già visto (ha la sua prova in fondo).
await page.addInitScript(() => { try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
await page.goto(`${BASE}/giochi/prime-parole-inglese/gioca`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
let round = 0;
for (let i = 0; i < 10; i++) {
  const istruzione = await page.locator("text=/Where (is|are)/").first().textContent({ timeout: 5000 }).catch(() => null);
  if (!istruzione) break;
  const parola = istruzione.match(/Where is the (\w+)/)?.[1];
  const numero = istruzione.match(/Where (?:is|are) (\w+ \w+)\?/)?.[1];
  const attese = parola ? [parola, `${parola} circle`] : [numero];
  const giusta = page.locator(attese.map((a) => `button[aria-label='${a}']`).join(", ")).first();
  if (!(await giusta.count())) break;
  await giusta.tap();
  round++;
  await page.waitForTimeout(1400);
}
ok("inglese: partita completa 10/10", round === 10, `${round}/10`);

// Partita completa a "Che ore sono?" (8 round, due finali con l'ora a parole).
// La risposta giusta non si legge dall'istruzione, quindi si prova finché il
// round avanza: gli errori spengono il bottone, max 4 tocchi per round.
const primaOrologio = erroriJs;
await page.goto(`${BASE}/giochi/l-orologio/gioca`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
let vinta = false;
for (let tocchi = 0; tocchi < 40 && !vinta; tocchi++) {
  const libero = page.locator("main div.grid > button:enabled").first();
  if (!(await libero.count().catch(() => 0))) break;
  await libero.tap().catch(() => {});
  await page.waitForTimeout(1300);
  vinta = await page.locator("[data-festa]").isVisible().catch(() => false);
}
ok("orologio: partita completa fino alla festa", vinta && erroriJs === primaOrologio);

// Le pagine /gioca dei giochi più complessi si aprono senza errori JS
for (const slug of ["labirinto-a-blocchi", "tartaruga", "crea-il-tuo-gioco", "missione-ghiaccio"]) {
  const prima = erroriJs;
  await page.goto(`${BASE}/giochi/${slug}/gioca`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  ok(`${slug} apre pulito`, erroriJs === prima);
}

// C o CH?: partita completa. Il buco può stare in mezzo alla parola
// (FO___A): la risposta si ricava da istruzione + pezzi visibili, e un
// buco mostrato nel punto sbagliato farebbe fallire il conto.
await page.goto(`${BASE}/giochi/ortografia-c-ch-g-gh/gioca`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
let buchi = 0;
for (let r = 0; r < 8; r++) {
  const istruzione = await page
    .locator("text=/Come si scrive\\?/")
    .first()
    .textContent({ timeout: 5000 })
    .catch(() => null);
  if (!istruzione) break;
  const parola = istruzione.split(".")[0].trim().toUpperCase();
  const centro = (await page.locator("main span.tracking-widest").first().textContent()).trim();
  const [prima, dopo] = centro.split("___");
  const buco = parola.slice(prima.length, parola.length - dopo.length);
  await page.locator(`button[aria-label='${buco}']`).first().tap();
  buchi++;
  await page.waitForTimeout(1400);
}
ok("ortografia: partita completa 8/8", buchi === 8, `${buchi}/8`);

// Con l'H o senza?: la risposta si ricava dalla frase letta (istruzione) e
// dal buco mostrato. Al primo round si sbaglia apposta: deve comparire il trucco.
const COPPIA = { ho: "o", o: "ho", ha: "a", a: "ha", hanno: "anno", anno: "hanno", hai: "ai", ai: "hai", "è": "e", e: "è" };
await page.goto(`${BASE}/giochi/con-l-h-o-senza/gioca`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
let frasiH = 0;
let truccoVisto = false;
for (let r = 0; r < 10; r++) {
  const istruzione = await page.locator("text=/Come si scrive\\?/").first().textContent({ timeout: 5000 }).catch(() => null);
  if (!istruzione) break;
  const frase = istruzione.replace(/\s*Come si scrive\?\s*$/, "").trim();
  const centro = (await page.locator("main [data-frase]").first().textContent()).trim();
  const [prima, dopo] = centro.split("___");
  const giusta = frase.slice(prima.length, frase.length - dopo.length);
  if (r === 0) {
    await page.locator(`button[aria-label='${COPPIA[giusta]}']`).first().tap();
    await page.waitForTimeout(300);
    truccoVisto = /Trucco/.test((await page.locator("[data-aiuto]").textContent().catch(() => "")) ?? "");
  }
  await page.locator(`button[aria-label='${giusta}']`).first().tap();
  frasiH++;
  await page.waitForTimeout(1400);
}
ok("con l'H o senza: dopo un errore Mizi mostra il trucco", truccoVisto);
ok("con l'H o senza: partita completa 10/10", frasiH === 10, `${frasiH}/10`);

// Le doppie: si tocca la prima parola; se Mizi mostra la spiegazione era
// sbagliata e si tocca l'altra. Le due parole differiscono solo per una
// consonante raddoppiata, e il fumetto non contiene la risposta prima della scelta.
await page.goto(`${BASE}/giochi/le-doppie/gioca`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
let roundDoppie = 0;
let spiegazioneVista = false;
let coppieBuone = true;
for (let r = 0; r < 10; r++) {
  const bottoni = page.locator("main button[aria-label]").filter({ hasText: /^[a-zàèéìòù]+$/ });
  if ((await page.locator("main [data-frase]").count()) === 0) break;
  const parole = (await bottoni.allTextContents()).map((t) => t.trim()).filter(Boolean).slice(0, 2);
  const [a, b] = [...parole].sort((x, y) => x.length - y.length);
  if (!(a && b && b.length === a.length + 1 && [...b].some((_, i) => b.slice(0, i) + b.slice(i + 1) === a && b[i] === b[i - 1]))) coppieBuone = false;
  await page.locator(`main button[aria-label='${parole[0]}']`).first().tap();
  await page.waitForTimeout(300);
  if (await page.locator("[data-aiuto]").isVisible().catch(() => false)) {
    spiegazioneVista = true;
    await page.locator(`main button[aria-label='${parole[1]}']`).first().tap();
  }
  roundDoppie++;
  await page.waitForTimeout(1400);
}
ok("le doppie: ogni round è una coppia semplice/doppia", coppieBuone);
ok("le doppie: partita completa 10/10, con la spiegazione dopo un errore", roundDoppie === 10 && spiegazioneVista, `${roundDoppie}/10, spiegazione ${spiegazioneVista}`);

// Il robot ballerino: 6 coreografie lette dall'istruzione, toccando sempre
// la PRIMA tessera con quel nome. Con le mosse doppie (due "batti le mani")
// è il caso che scoprì il bug dei gemelli: la mossa giusta rifiutata
// perché toccata sull'altra tessera identica.
await page.goto(`${BASE}/giochi/robot-ballerino/gioca`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
let coreografie = 0;
for (let r = 0; r < 6; r++) {
  const istruzione = await page
    .locator("text=/Guarda la coreografia/")
    .first()
    .textContent({ timeout: 5000 })
    .catch(() => null);
  if (!istruzione) break;
  const mosse = istruzione.replace(/^.*rifalla: /, "").replace(/\.$/, "").split(", poi ");
  for (const mossa of mosse) {
    await page.locator(`button[aria-label='${mossa}']`).first().tap();
    await page.waitForTimeout(150);
  }
  coreografie++;
  await page.waitForTimeout(2400);
}
ok("robot: sei coreografie, gemelli compresi", coreografie === 6, `${coreografie}/6`);

// Unisci i puntini (rivisto il 7/12/2026): il tocco va al puntino più vicino,
// dai 6 anni il prossimo si accende solo dopo due errori, 4 figure a 5 anni e
// 5 dopo. Si tocca sulle coordinate vere, come un dito.
async function centroPuntino(n) {
  return page.evaluate((n) => {
    const c = document.querySelector(`[data-puntino="${n}"] circle`);
    if (!c) return null;
    const r = c.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }, n);
}
const statoPuntini = () =>
  page.evaluate(() => {
    const el = document.querySelector("[data-figura]");
    return el ? { fatti: +el.dataset.fatti, punti: +el.dataset.punti, figure: +el.dataset.figure, aiuto: el.dataset.aiutoAttivo } : null;
  });
await page.goto(`${BASE}/giochi/unisci-i-puntini/gioca?eta=7`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
{
  const prima = await statoPuntini();
  ok("puntini: a 7 anni cinque figure e il prossimo puntino spento all'inizio", prima?.figure === 5 && prima?.aiuto === "0", JSON.stringify(prima));
  // Due tocchi sbagliati (sul 3 invece che sull'1): il prossimo si accende.
  for (let k = 0; k < 2; k++) {
    const p3 = await centroPuntino(3);
    await page.touchscreen.tap(p3.x, p3.y);
    await page.waitForTimeout(150);
  }
  const dopo = await statoPuntini();
  ok("puntini: dopo due errori il prossimo puntino si accende", dopo?.aiuto === "1" && dopo?.fatti === 0, JSON.stringify(dopo));
  // Un tocco fuori centro, spostato verso il puntino 2: conta l'1. Lo spostamento
  // resta entro metà del raggio del tocco (12 unità su 112 del disegno) e entro un
  // terzo della distanza 1-2: con un terzo e basta, sulle figure coi puntini lontani
  // il tocco usciva dal raggio e la prova falliva a caso (8/12/2026).
  const a = await centroPuntino(1);
  const b2 = await centroPuntino(2);
  const scala = await page.evaluate(() => document.querySelector("[data-figura] svg, svg[viewBox='-6 -6 112 112']").getBoundingClientRect().width / 112);
  const dist = Math.hypot(b2.x - a.x, b2.y - a.y);
  const passo = Math.min(dist / 3, 6 * scala) / dist;
  await page.touchscreen.tap(a.x + (b2.x - a.x) * passo, a.y + (b2.y - a.y) * passo);
  await page.waitForTimeout(150);
  ok("puntini: un tocco impreciso va al puntino più vicino", (await statoPuntini())?.fatti === 1);
  // Si finisce la partita toccando ogni volta il prossimo puntino.
  for (let giri = 0; giri < 80; giri++) {
    if (await page.locator("[data-festa]").isVisible().catch(() => false)) break;
    const s = await statoPuntini();
    if (s && s.fatti < s.punti) {
      const p = await centroPuntino(s.fatti + 1);
      if (p) await page.touchscreen.tap(p.x, p.y);
      await page.waitForTimeout(120);
    } else await page.waitForTimeout(400);
  }
  ok("puntini: cinque figure completate fino alla festa", await page.locator("[data-festa]").isVisible().catch(() => false));
}
await page.goto(`${BASE}/giochi/unisci-i-puntini/gioca?eta=5`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
{
  const s = await statoPuntini();
  ok("puntini: a 5 anni quattro figure e il prossimo puntino sempre acceso", s?.figure === 4 && s?.aiuto === "1", JSON.stringify(s));
}

// Cosa manca?: partita completa. Il mancante non è scritto da nessuna parte:
// si deduce confrontando il vassoio prima e dopo "Ho guardato!", che è
// esattamente quello che deve fare il bambino.
await page.goto(`${BASE}/giochi/cosa-manca/gioca`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
let vassoi = 0;
for (let r = 0; r < 8; r++) {
  const bottone = page.getByRole("button", { name: "Ho guardato!" });
  await bottone.waitFor({ timeout: 5000 }).catch(() => null);
  if (!(await bottone.count())) break;
  const prima = await page
    .locator("[data-vassoio] [data-oggetto]")
    .evaluateAll((els) => els.map((e) => e.getAttribute("data-oggetto")));
  await bottone.tap();
  await page.waitForTimeout(400);
  const dopo = await page
    .locator("[data-vassoio] [data-oggetto]")
    .evaluateAll((els) => els.map((e) => e.getAttribute("data-oggetto")));
  const mancante = prima.find((n) => !dopo.includes(n));
  if (!mancante) break;
  await page.locator(`button[aria-label='${mancante}']`).tap();
  vassoi++;
  await page.waitForTimeout(1400);
}
ok("cosa manca: otto vassoi risolti", vassoi === 8, `${vassoi}/8`);
ok(
  "cosa manca: festa finale",
  await page.locator("[data-festa]").isVisible().catch(() => false),
);

// Il salvadanaio: partita completa. Il prezzo sta in data-prezzo (centesimi);
// nel primo round si sbaglia apposta (troppo), si toglie una moneta e si paga:
// è il percorso di autocorrezione che il gioco deve permettere.
await page.goto(`${BASE}/giochi/salvadanaio/gioca`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
const NOMI_MONETA = { 200: "2 euro", 100: "1 euro", 50: "50 centesimi" };
let pagamenti = 0;
let autocorretto = false;
for (let r = 0; r < 8; r++) {
  const banco = page.locator("[data-prezzo]");
  await banco.waitFor({ timeout: 5000 }).catch(() => null);
  if (!(await banco.count())) break;
  let resto = Number(await banco.getAttribute("data-prezzo"));
  if (r === 0) {
    await page.getByRole("button", { name: "Aggiungi 2 euro" }).tap();
    await page.getByRole("button", { name: "Aggiungi 1 euro" }).tap();
    await page.getByRole("button", { name: "Paga" }).tap();
    await page.waitForTimeout(300);
    const troppo = await page.locator("text=È troppo!").isVisible().catch(() => false);
    await page.getByRole("button", { name: "Togli 1 euro" }).first().tap();
    resto -= 200;
    autocorretto = troppo;
  }
  for (const m of [200, 100, 50]) {
    while (resto >= m) {
      await page.getByRole("button", { name: `Aggiungi ${NOMI_MONETA[m]}` }).tap();
      resto -= m;
    }
  }
  await page.getByRole("button", { name: "Paga" }).tap();
  pagamenti++;
  await page.waitForTimeout(1700);
}
ok("salvadanaio: troppo → togli una moneta → paga", autocorretto);
ok("salvadanaio: otto acquisti fino alla festa",
  pagamenti === 8 && (await page.locator("[data-festa]").isVisible().catch(() => false)), `${pagamenti}/8`);

// Il salvadanaio rivisto (11/12/2026): a 6 anni solo euro interi; dopo due errori
// sullo stesso acquisto compare, scritto, quanto c'è nel borsellino; «Ancora» pesca
// una partita nuova (data-giro). Si gioca toccando i bottoni, come un dito.
async function pagaGiusto(prezzo) {
  let resto = prezzo;
  for (const m of [200, 100, 50]) {
    while (resto >= m) {
      await page.getByRole("button", { name: `Aggiungi ${NOMI_MONETA[m]}` }).tap();
      resto -= m;
    }
  }
  await page.getByRole("button", { name: "Paga" }).tap();
  await page.waitForTimeout(1700);
}
{
  await page.goto(`${BASE}/giochi/salvadanaio/gioca?eta=6`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const prezzi6 = [];
  for (let r = 0; r < 8; r++) {
    const banco = page.locator("[data-prezzo]");
    if (!(await banco.waitFor({ timeout: 5000 }).then(() => true).catch(() => false))) break;
    const prezzo = Number(await banco.getAttribute("data-prezzo"));
    prezzi6.push(prezzo);
    await pagaGiusto(prezzo);
  }
  ok("salvadanaio: a 6 anni otto acquisti, solo euro interi e senza la moneta da 50 centesimi",
    prezzi6.length === 8 && prezzi6.every((p) => p % 100 === 0), prezzi6.join(" "));
  const festa6 = await page.locator("[data-festa]").isVisible().catch(() => false);
  await page.locator("[data-ancora]").first().tap().catch(() => null);
  await page.waitForTimeout(800);
  const giro = await page.locator("[data-prezzo]").getAttribute("data-giro").catch(() => null);
  ok("salvadanaio: «Ancora» ricomincia con una partita nuova", festa6 && giro === "1", `festa ${festa6}, giro ${giro}`);

  await page.goto(`${BASE}/giochi/salvadanaio/gioca?eta=8`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const primo = Number(await page.locator("[data-prezzo]").getAttribute("data-prezzo"));
  // Due volte poco: solo 1 euro, se il prezzo è più alto (lo è sempre: il più basso è 1,50 €).
  await page.getByRole("button", { name: "Aggiungi 1 euro" }).tap();
  await page.getByRole("button", { name: "Paga" }).tap();
  await page.waitForTimeout(300);
  const primaDelleDue = await page.locator("[data-aiuto-borsellino]").count();
  await page.getByRole("button", { name: "Paga" }).tap();
  await page.waitForTimeout(300);
  const aiuto = await page.locator("[data-aiuto-borsellino]").getAttribute("data-aiuto-borsellino").catch(() => null);
  ok("salvadanaio: dopo due errori compare quanto c'è nel borsellino, non prima",
    primo > 100 && primaDelleDue === 0 && aiuto === "100", `prezzo ${primo}, aiuto ${aiuto}`);
}

// La pizza delle frazioni: partita completa. La frazione giusta sta in
// data-frazione. Nel primo round "leggi" si sceglie apposta una sbagliata
// (deve comparire l'aiuto e il round non deve chiudersi); nel primo round
// "fai" si mette una fetta in più, si legge "Sono troppe" e la si toglie.
await page.goto(`${BASE}/giochi/pizza-delle-frazioni/gioca`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
const NOMI_D = { 2: ["mezzo", "mezzi"], 3: ["terzo", "terzi"], 4: ["quarto", "quarti"], 5: ["quinto", "quinti"], 6: ["sesto", "sesti"], 8: ["ottavo", "ottavi"] };
const aVoce = (n, d) => (n === 1 ? `un ${NOMI_D[d][0]}` : `${n} ${NOMI_D[d][1]}`);
let pizzeFatte = 0;
let aiutoLeggi = false;
let aiutoFai = false;
for (let r = 0; r < 8; r++) {
  const banco = page.locator("[data-frazione]");
  await banco.waitFor({ timeout: 5000 }).catch(() => null);
  if (!(await banco.count())) break;
  const [n, d] = (await banco.getAttribute("data-frazione")).split("/").map(Number);
  const tipo = await banco.getAttribute("data-tipo");
  if (tipo === "leggi") {
    if (!aiutoLeggi) {
      const bottoni = banco.locator("button");
      for (let i = 0; i < (await bottoni.count()); i++) {
        const nome = await bottoni.nth(i).getAttribute("aria-label");
        if (nome !== aVoce(n, d)) {
          await bottoni.nth(i).tap();
          break;
        }
      }
      await page.waitForTimeout(300);
      const testo = (await banco.locator("[aria-live='polite']").textContent()) ?? "";
      aiutoLeggi = testo.length > 10 && (await banco.getAttribute("data-frazione")) === `${n}/${d}`;
    }
    await page.getByRole("button", { name: aVoce(n, d), exact: true }).tap();
  } else {
    const quante = aiutoFai ? n : n + 1;
    for (let i = 0; i < quante; i++) await page.getByRole("button", { name: `Fetta ${i + 1}`, exact: true }).dispatchEvent("click");
    if (!aiutoFai) {
      await page.getByRole("button", { name: "Fatto" }).tap();
      await page.waitForTimeout(300);
      aiutoFai = await page.locator("text=Sono troppe").isVisible().catch(() => false);
      await page.getByRole("button", { name: `Fetta ${n + 1}`, exact: true }).dispatchEvent("click");
    }
    await page.getByRole("button", { name: "Fatto" }).tap();
  }
  pizzeFatte++;
  await page.waitForTimeout(1800);
}
ok("pizza delle frazioni: risposta sbagliata → aiuto, il round resta", aiutoLeggi);
ok("pizza delle frazioni: una fetta di troppo → «Sono troppe» → togli", aiutoFai);
ok("pizza delle frazioni: otto pizze fino alla festa",
  pizzeFatte === 8 && (await page.locator("[data-festa]").isVisible().catch(() => false)), `${pizzeFatte}/8`);

// La pizza sul nucleo (29/11/2026): lo smemorato sbaglia due volte per round,
// poi segue l'aiuto (in "leggi" dondola la giusta, in "fai" si accendono le
// fette da toccare); ogni risposta giusta arriva con due tocchi nello stesso
// istante, e il round deve avanzare di uno solo.
await page.goto(`${BASE}/giochi/pizza-delle-frazioni/gioca`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
let aiutiPizza = 0;
let saltiPizza = 0;
let roundPizza = 0;
for (let r = 1; r <= 8; r++) {
  const banco = page.locator("[data-pizza]");
  const pronto = await page.waitForFunction((k) => { const c = document.querySelector("[data-pizza]"); return c?.getAttribute("data-round") === String(k) && c?.getAttribute("data-partita") === "gioca"; }, r, { timeout: 8000 }).then(() => true, () => false);
  if (!pronto) { saltiPizza++; break; }
  const [n, d] = (await banco.getAttribute("data-frazione")).split("/").map(Number);
  const tipo = await banco.getAttribute("data-tipo");
  for (let e = 0; e < 2; e++) {
    if (tipo === "leggi") {
      const bottoni = banco.locator("button");
      for (let i = 0; i < (await bottoni.count()); i++) {
        if ((await bottoni.nth(i).getAttribute("aria-label")) !== aVoce(n, d)) { await bottoni.nth(i).tap(); break; }
      }
    } else {
      await page.getByRole("button", { name: "Fatto" }).tap();
    }
    await page.waitForTimeout(250);
  }
  if (tipo === "leggi") {
    const giusta = page.locator("[data-aiuto-opzione='si']");
    if ((await giusta.count()) === 1 && (await giusta.getAttribute("aria-label")) === aVoce(n, d)) aiutiPizza++;
    await giusta.evaluate((el) => { el.click(); el.click(); }).catch(() => {});
  } else {
    if ((await page.locator("[data-aiuto-fetta='si']").count()) === n) aiutiPizza++;
    for (let k = 0; k < 10; k++) {
      const accesa = page.locator("[data-aiuto-fetta='si']").first();
      if (!(await accesa.count())) break;
      await accesa.dispatchEvent("click");
      await page.waitForTimeout(80);
    }
    await page.getByRole("button", { name: "Fatto" }).evaluate((el) => { el.click(); el.click(); });
  }
  await page.waitForTimeout(500);
  const dopo = Number((await banco.getAttribute("data-round").catch(() => null)) ?? 0);
  if (r < 8 && dopo > r + 1) saltiPizza++;
  roundPizza++;
}
await page.waitForTimeout(1600);
ok("pizza delle frazioni: dopo due errori l'aiuto indica la giusta (dondola, o fette accese)", aiutiPizza === 8, `${aiutiPizza}/8`);
ok("pizza delle frazioni: lo smemorato arriva alla festa, due tocchi insieme non saltano round",
  roundPizza === 8 && saltiPizza === 0 && (await page.locator("[data-festa]").isVisible().catch(() => false)), `${roundPizza}/8, salti ${saltiPizza}`);

// I punti di Mizi (29/11/2026, richiesta di Giorgia): nei giochi a punti il
// contatore sale di 10 a ogni livello, la festa dice i punti guadagnati
// (10 per livello + 20 per stella) e il totale si somma partita dopo partita,
// sul telefono. Senza profilo stanno nel salvadanaio «ospite», che passa al
// bambino quando si crea il profilo. Niente punti nella demo e negli altri giochi.
{
  const ctxP = await b.newContext({ viewport: { width: 390, height: 664 }, isMobile: true, hasTouch: true });
  await ctxP.addInitScript(() => { try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const pp = await ctxP.newPage();
  const partitaSalto = async () => {
    await pp.goto(`${BASE}/giochi/salto-di-mizi/gioca`, { waitUntil: "networkidle" });
    await pp.waitForTimeout(600);
    const viste = [];
    for (let r = 1; r <= 6; r++) {
      await pp.waitForFunction((k) => { const c = document.querySelector("[data-partita]"); return c?.getAttribute("data-round") === String(k) && c?.getAttribute("data-partita") === "gioca"; }, r, { timeout: 8000 }).catch(() => {});
      viste.push(Number(await pp.locator("[data-punti-live]").getAttribute("data-punti-live").catch(() => -1)));
      const opzioni = pp.locator("[data-opzione]");
      for (let i = 0; i < (await opzioni.count()); i++) {
        await opzioni.nth(i).tap();
        await pp.waitForTimeout(350);
        if ((await pp.locator("[data-partita]").getAttribute("data-partita").catch(() => "finito")) !== "gioca") break;
      }
    }
    await pp.locator("[data-festa]").waitFor({ timeout: 8000 }).catch(() => {});
    const esito = pp.locator("[data-esito-punti]");
    return {
      viste,
      guadagnati: Number(await esito.getAttribute("data-esito-punti").catch(() => -1)),
      totale: Number(await esito.getAttribute("data-punti-totale").catch(() => -1)),
      stelle: Number(await pp.locator("[data-stelle]").getAttribute("data-stelle").catch(() => 0)),
    };
  };
  const p1 = await partitaSalto();
  ok("punti: il contatore sale di 10 a ogni livello", p1.viste.join(",") === "0,10,20,30,40,50", p1.viste.join(","));
  ok("punti: alla festa 10 per livello e 20 per stella", p1.guadagnati === 60 + 20 * p1.stelle && p1.totale === p1.guadagnati, JSON.stringify(p1));
  const p2 = await partitaSalto();
  ok("punti: la seconda partita si somma alla prima", p2.viste[0] === p1.totale && p2.totale === p1.totale + p2.guadagnati, `${p1.totale} + ${p2.guadagnati} = ${p2.totale}`);
  await pp.evaluate(() => localStorage.setItem("giocamizi-profilo", JSON.stringify({ mamma: "Prova", bimbi: [{ nome: "Lia", eta: 8 }], attivo: 0, email: "", posta: false, creato: "2026-11-29" })));
  await pp.goto(`${BASE}/giochi/missione-ghiaccio/gioca`, { waitUntil: "networkidle" });
  await pp.waitForTimeout(800);
  const salvadanaio = await pp.evaluate(() => JSON.parse(localStorage.getItem("giocamizi-punti") || "{}"));
  ok("punti: col profilo nuovo i punti dell'ospite passano al bambino",
    Number(await pp.locator("[data-punti-live]").getAttribute("data-punti-live").catch(() => -1)) === p2.totale && salvadanaio.bimbi?.["bimbo:lia"]?.totale === p2.totale && !salvadanaio.bimbi?.ospite);
  await pp.goto(`${BASE}/profilo`, { waitUntil: "networkidle" });
  pp.once("dialog", (d) => d.accept());
  await pp.locator("[data-cancella]").tap().catch(() => {});
  await pp.waitForTimeout(400);
  const dopoCancella = await pp.evaluate(() => localStorage.getItem("giocamizi-punti") || "");
  ok("punti: «Cancella i miei dati» toglie i nomi ma non i punti", !dopoCancella.includes("lia") && JSON.parse(dopoCancella).bimbi?.ospite?.totale === p2.totale);
  await pp.goto(`${BASE}/giochi/pizza-delle-frazioni/gioca`, { waitUntil: "networkidle" });
  const inPizza = await pp.locator("[data-punti-live]").count();
  await pp.goto(`${BASE}/giochi/vesti-mizi/gioca?demo=1`, { waitUntil: "networkidle" });
  ok("punti: niente punti negli altri giochi e nella demo", inPizza === 0 && (await pp.locator("[data-punti-live]").count()) === 0);
  // I buoni amore: ogni 1000 punti un buono da usare con mamma o papà. A 950
  // punti una partita fa superare i 1000: la festa mostra il buono n. 1, l'album
  // lo tiene «da usare» finché il genitore non lo segna come usato.
  await pp.evaluate(() => localStorage.setItem("giocamizi-punti", JSON.stringify({ versione: 1, bimbi: { ospite: { totale: 950, partite: 9, giochi: {}, buoni: [] } } })));
  const p3 = await partitaSalto();
  const buonoVinto = await pp.locator("[data-buono-vinto] [data-buono]").getAttribute("data-buono").catch(() => null);
  const versoIlProssimo = Number(await pp.locator("[data-esito-punti] [data-verso-buono]").getAttribute("data-verso-buono").catch(() => -1));
  ok("buoni: superati i 1000 punti la festa dà il buono amore n. 1", buonoVinto === "1" && versoIlProssimo === 1000 - (p3.totale % 1000), `${p3.totale} punti, buono ${buonoVinto}, mancano ${versoIlProssimo}`);
  await pp.goto(`${BASE}/giochi/album`, { waitUntil: "networkidle" });
  const daUsare = await pp.locator("[data-buoni-amore] [data-usa-buono]").count();
  await pp.locator("[data-usa-buono='1']").tap().catch(() => {});
  await pp.waitForTimeout(300);
  const usato = await pp.locator("[data-buoni-amore] [data-buono='1'][data-buono-usato='si']").count();
  const salvato = await pp.evaluate(() => JSON.parse(localStorage.getItem("giocamizi-punti") || "{}").bimbi?.ospite?.buoni?.[0]?.usato);
  ok("buoni: nell'album il genitore lo segna come usato", daUsare === 1 && usato === 1 && /^\d{4}-\d{2}-\d{2}$/.test(salvato ?? ""), `da usare ${daUsare}, usato ${usato}, ${salvato}`);
  const p4 = await partitaSalto();
  ok("buoni: la partita dopo non ridà lo stesso buono", (await pp.locator("[data-buono-vinto]").count()) === 0 && p4.totale < 2000);

  // La home: dopo il riquadro viola del gioco di oggi, tutti i giochi che scorrono da soli.
  await pp.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const caro = pp.locator("[data-home-app] [data-giochi-per-tutti]");
  const dopoIlViola = await pp.evaluate(() => {
    const oggi = document.querySelector("[data-home-app] [data-gioca-oggi]");
    const c = document.querySelector("[data-home-app] [data-giochi-per-tutti]");
    return Boolean(oggi && c && oggi.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  const nelCarosello = await caro.locator("[data-gioco-carosello]").evaluateAll((els) => els.map((e) => ({ slug: e.getAttribute("data-gioco-carosello"), punti: e.getAttribute("data-a-punti") })));
  ok("home: «Giochi per tutti» dopo il gioco di oggi, con tutti i giochi e quelli a punti davanti",
    dopoIlViola && nelCarosello.length >= 50 && nelCarosello.slice(0, 3).every((g) => g.punti === "si"), `${nelCarosello.length} giochi`);
  const x0 = await caro.locator("ul").evaluate((u) => u.scrollLeft);
  await pp.waitForTimeout(7000);
  ok("home: il carosello scorre da solo", (await caro.locator("ul").evaluate((u) => u.scrollLeft)) > x0);
  await ctxP.close();
}

// Tabelline (30/11/2026, cantiere SEO 4): dalla pagina /tabelline/tabellina-del-7 il
// gioco parte già sulla tabellina del 7, senza la schermata di scelta.
await page.goto(`${BASE}/giochi/tabelline/gioca?tabellina=7`, { waitUntil: "networkidle" });
const primaDel7 = await page.locator("[data-domanda]").first().getAttribute("data-domanda", { timeout: 8000 }).catch(() => null);
ok("tabelline: ?tabellina=7 fa partire il gioco già sulla tabellina del 7", Boolean(primaDel7?.startsWith("7x")) && (await page.locator("[data-scelta-tabellina]").count()) === 0, primaDel7 ?? "");

// Il catalogo dei giochi: il filtro per competenza restringe la griglia
await page.goto(`${BASE}/giochi`, { waitUntil: "networkidle" });
await page.waitForTimeout(400);
const tutteLeCard = await page.locator("main a[href^='/giochi/']").count();
await page.getByRole("button", { name: "coding", exact: true }).tap();
await page.waitForTimeout(400);
const soloCoding = await page.locator("main a[href^='/giochi/']").count();
ok(
  "catalogo giochi: filtro competenza",
  soloCoding > 0 && soloCoding < tutteLeCard,
  `${soloCoding}/${tutteLeCard}`,
);

// Dati strutturati: la scheda gioco dichiara cosa insegna, gli hub l'elenco
async function jsonLdDi(percorso) {
  await page.goto(`${BASE}${percorso}`, { waitUntil: "domcontentloaded" });
  const blocchi = await page.locator("script[type='application/ld+json']").allTextContents();
  return blocchi.join("\n");
}
const schedaGioco = await jsonLdDi("/giochi/l-orologio");
ok(
  "scheda gioco: JSON-LD LearningResource con teaches",
  schedaGioco.includes("LearningResource") && schedaGioco.includes("teaches"),
);
ok("hub età: JSON-LD ItemList", (await jsonLdDi("/giochi/eta/5-anni")).includes("ItemList"));
ok(
  "hub competenza: JSON-LD ItemList",
  (await jsonLdDi("/giochi/competenza/matematica")).includes("ItemList"),
);
ok("hub storie: JSON-LD ItemList", (await jsonLdDi("/storie")).includes("ItemList"));
const festeMilano = await jsonLdDi("/feste/milano");
ok(
  "pagina feste: LocalBusiness e FAQ",
  festeMilano.includes("LocalBusiness") && festeMilano.includes("FAQPage"),
);
const listingDir = await jsonLdDi("/ludoteche/milano");
ok("directory: listing con ItemList, breadcrumb e FAQ",
  listingDir.includes("ItemList") && listingDir.includes("BreadcrumbList") && listingDir.includes("FAQPage"));
const schedaDir = await jsonLdDi("/ludoteche/milano/il-nano-gigante");
ok("directory: scheda col tipo di attività e indirizzo", schedaDir.includes('"ChildCare"') && schedaDir.includes("PostalAddress"));
const hubCorsivo = await jsonLdDi("/storie/corsivo");
ok(
  "hub corsivo: ItemList e breadcrumb",
  hubCorsivo.includes("ItemList") && hubCorsivo.includes("BreadcrumbList"),
);

// Open Graph: la pagina dichiara l'anteprima e l'immagine viene servita
// davvero (il metadataBase punta al dominio di produzione: si riscrive
// il percorso sul server locale).
async function ogServita(percorso) {
  const html = await (await page.request.get(`${BASE}${percorso}`)).text();
  const m = html.match(/property="og:image"[^>]*content="([^"]+)"/) || html.match(/content="([^"]+)"[^>]*property="og:image"/);
  if (!m) return false;
  const u = new URL(m[1], BASE);
  const img = await page.request.get(`${BASE}${u.pathname}${u.search}`);
  return img.ok() && (img.headers()["content-type"] || "").includes("image");
}
ok("og:image della home", await ogServita("/"));
ok("og:image di una guida", await ogServita("/guide/tabelline-senza-lacrime"));
ok("og:image di una città", await ogServita("/feste/milano"));

// Vesti Mizi: Fatto senza i capi → aiuto e il livello resta; sei uscite
// vestite giuste, il gioco libero con la foto, poi la festa.
{
  const prima = erroriJs;
  await page.goto(`${BASE}/giochi/vesti-mizi/gioca`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.locator("[data-fatto]").tap();
  const aiuto = await page.locator("[data-messaggio=aiuto]").textContent().catch(() => "");
  ok("vesti Mizi: senza vestiti → aiuto, il livello resta", aiuto.includes("cappello di paglia") && (await page.locator("text=Livello 1 di 7").isVisible()));
  const SERVE = [["paglia", "sole"], ["festa", "palloncino"], ["ombrello", "stivali"], ["lana"], ["sub", "pinne"], ["corona", "bacchetta"]];
  const ZONA = { paglia: "testa", sole: "occhi", festa: "testa", palloncino: "ali", ombrello: "ali", stivali: "piedi", lana: "testa", sub: "occhi", pinne: "piedi", corona: "testa", bacchetta: "ali" };
  let vestite = 0;
  for (const capi of SERVE) {
    for (const id of capi) { await page.locator(`[data-zona=${ZONA[id]}]`).tap(); await page.locator(`[data-capo=${id}]`).tap(); }
    const addosso = await page.locator("[data-palco] [data-addosso]").count();
    await page.locator("[data-fatto]").tap();
    if ((await page.locator("[data-messaggio=brava]").count()) && addosso === capi.length) vestite++;
    await page.waitForTimeout(1700);
  }
  ok("vesti Mizi: sei uscite vestite giuste", vestite === 6, `${vestite}/6`);
  await page.locator("[data-zona=trucchi]").tap();
  for (const id of ["guance", "stelline", "brillantini"]) await page.locator(`[data-capo=${id}]`).tap();
  ok("vesti Mizi: i trucchi si sommano", (await page.locator("[data-palco] [data-addosso]").count()) === 3);
  const scarico = page.waitForEvent("download", { timeout: 8000 }).catch(() => null);
  await page.locator("[data-salva-foto]").tap();
  const foto = await scarico;
  ok("vesti Mizi: «Salva la foto» scarica un PNG", foto?.suggestedFilename() === "mizi-vestita-giocamizi.png");
  await page.locator("[data-fatto]").tap();
  await page.waitForTimeout(1900);
  ok("vesti Mizi: fino alla festa, senza errori", (await page.locator("[data-festa]").isVisible().catch(() => false)) && erroriJs === prima);
}

// Colora il Natale: dal 6/12/2026 i disegni veri fatti con ChatGPT. Il primo è
// l'albero: il secchiello riempie la zona toccata (il pixel diventa verde),
// «Annulla» la toglie, «Fatto» porta al pupazzo di neve.
{
  const prima = erroriJs;
  await page.goto(`${BASE}/giochi/colora-il-natale/gioca`, { waitUntil: "networkidle" });
  await page.locator('[data-disegno="albero-di-natale"][data-pronto="si"]').waitFor({ timeout: 8000 }).catch(() => null);
  await page.locator('[data-colore="verde"]').tap();
  const foglio = page.locator("[data-disegno]");
  const box = await foglio.boundingBox();
  // Prova qualche punto nella chioma finché uno cade in una zona (non su una linea).
  let punto = null;
  for (const [fx, fy] of [[0.5, 0.3], [0.42, 0.45], [0.6, 0.45], [0.35, 0.55], [0.65, 0.55], [0.5, 0.6]]) {
    const n = Number(await foglio.getAttribute("data-riempiti"));
    await page.mouse.click(box.x + box.width * fx, box.y + box.height * fy);
    await page.waitForTimeout(150);
    if (Number(await foglio.getAttribute("data-riempiti")) > n) { punto = [fx, fy]; break; }
  }
  const colorePunto = () => foglio.evaluate((c, [fx, fy]) => Array.from(c.getContext("2d").getImageData(Math.floor(c.width * fx), Math.floor(c.height * fy), 1, 1).data).slice(0, 3).join(","), punto ?? [0.5, 0.3]);
  const dopo = punto ? await colorePunto() : "";
  await page.locator("[data-annulla]").tap();
  await page.waitForTimeout(150);
  const annullato = punto ? await colorePunto() : "";
  await page.locator("[data-fatto]").tap();
  await page.locator('[data-disegno="pupazzo-di-neve"]').waitFor({ timeout: 5000 }).catch(() => null);
  ok("colora il Natale: il disegno vero si riempie, «Annulla» lo toglie, «Fatto» porta al pupazzo di neve",
    dopo === "67,160,71" && annullato === "255,255,255" && (await page.locator('[data-disegno="pupazzo-di-neve"]').count()) === 1 && erroriJs === prima,
    `punto ${punto} colore ${dopo} dopo annulla ${annullato}`);
}

// Colora con Mizi: secchiello, pennello col dito, annulla, salva, sei disegni.
{
  const prima = erroriJs;
  await page.goto(`${BASE}/giochi/colora-con-mizi/gioca`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.locator('[data-colore="rosso"]').tap();
  await page.locator('[data-parte="pancia"]').dispatchEvent("click");
  ok("colora: il secchiello riempie la parte toccata", (await page.locator('[data-parte="pancia"]').getAttribute("fill")) === "#EF5350");
  await page.locator("[data-annulla]").tap();
  ok("colora: «Annulla» toglie il colore", (await page.locator('[data-parte="pancia"]').getAttribute("fill")) === "#FFFFFF");
  const pieni = () => page.locator("[data-tela]").evaluate((c) => { const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 3; k < d.length; k += 4) if (d[k]) n++; return n; });
  await page.locator("[data-strumento=pennello]").tap();
  const box = await page.locator("[data-tela]").boundingBox();
  await page.mouse.move(box.x + 40, box.y + 60); await page.mouse.down();
  for (let k = 0; k < 12; k++) await page.mouse.move(box.x + 40 + k * 10, box.y + 60 + k * 4);
  await page.mouse.up();
  const dopoTratto = await pieni();
  ok("colora: il pennello disegna col dito", dopoTratto > 500, `${dopoTratto} pixel`);
  await page.locator("[data-annulla]").tap();
  ok("colora: «Annulla» cancella il tratto", (await pieni()) === 0);
  const scarico = page.waitForEvent("download", { timeout: 8000 }).catch(() => null);
  await page.locator("[data-salva]").tap();
  ok("colora: «Salva» scarica il disegno in PNG", (await scarico)?.suggestedFilename() === "mizi-colorato-giocamizi.png");
  // 15/12/2026: sul foglio ancora bianco il primo «Fatto» non passa al disegno
  // dopo: Mizi ripete cosa fare e il foglio si illumina; il secondo passa.
  // (Il primo foglio qui ha avuto colore e tratto, poi annullati: conta come provato.)
  const livelloOra = () => page.locator("[data-fatto]").getAttribute("data-livello");
  await page.locator("[data-fatto]").tap();
  await page.waitForTimeout(300);
  const l1 = await livelloOra();
  await page.locator("[data-fatto]").tap();
  await page.waitForTimeout(300);
  const invito = await page.locator('[data-invito="si"]').count();
  const l1b = await livelloOra();
  await page.waitForTimeout(600); // un tocco attaccato all'invito non conta
  await page.locator("[data-fatto]").tap();
  await page.waitForTimeout(300);
  ok("colora: sul foglio bianco il primo «Fatto» invita a colorare, il secondo passa al disegno dopo",
    l1 === "1" && invito === 1 && l1b === "1" && (await livelloOra()) === "2", `${l1} ${invito} ${l1b} ${await livelloOra()}`);
  // Doppio tocco nello stesso istante: un disegno solo (prima saltava da 3 a 5).
  await page.locator("[data-strumento=secchiello]").tap();
  await page.locator("[data-parte]").nth(1).dispatchEvent("click");
  await page.evaluate(() => { const f = document.querySelector("[data-fatto]"); f.click(); f.click(); });
  await page.waitForTimeout(400);
  ok("colora: due tocchi insieme su «Fatto» passano un disegno solo", (await livelloOra()) === "3", await livelloOra());
  for (let k = 3; k < 6; k++) {
    await page.locator("[data-parte]").nth(1).dispatchEvent("click");
    await page.locator("[data-fatto]").tap();
    await page.waitForTimeout(400);
  }
  await page.waitForTimeout(600);
  ok("colora: sei disegni fino alla festa, senza errori", (await page.locator("[data-festa]").isVisible().catch(() => false)) && erroriJs === prima);
}

// Colora con Mizi su uno schermo piccolo (320×568): «Fatto» si tocca senza scorrere.
{
  const ctx = await b.newContext({ viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true });
  await ctx.addInitScript(() => { try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const pg = await ctx.newPage();
  await pg.goto(`${BASE}/giochi/colora-con-mizi/gioca`, { waitUntil: "networkidle" });
  await pg.waitForTimeout(800);
  const r = await pg.locator("[data-fatto]").boundingBox();
  ok("colora: a 320×568 «Fatto» e «Salva» stanno nello schermo", r !== null && r.y + r.height <= 568, r ? `fondo ${Math.round(r.y + r.height)}` : "non trovato");
  await ctx.close();
}

// ── Memory degli animali (upgrade del 15/11/2026) + album di Mizi ──
// Tre livelli che crescono, la sbirciata a 3 anni, ogni frase detta è nel
// copione della voce registrata, la festa dà la figurina e il prossimo gioco.
{
  const { readFileSync, existsSync } = await import("node:fs");
  const copione = JSON.parse(readFileSync("content/voce-mizi.json", "utf8"));
  const nelCopione = new Set(Object.values(copione.frasi).flat().map((f) => (typeof f === "string" ? f : f.testo)));
  const registrate = JSON.parse(readFileSync("lib/giochi/voce-registrata.json", "utf8"));
  ok("voce: ogni frase segnata come registrata ha il suo file",
    registrate.frasi.every((id) => existsSync(`public/voce/v${registrate.versione}/${id}.mp3`)), `${registrate.frasi.length} frasi`);

  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await ctx.addInitScript(() => { window.__voceMizi = []; });
  const m = await ctx.newPage();
  let erroriM = 0;
  m.on("pageerror", () => erroriM++);

  /** Gioca un livello ricordando ogni carta vista; `smemorato` gira sempre le prime due coperte (o quelle che ballano). */
  const giocaLivello = async (smemorato = false) => {
    const campo = m.locator("[data-memory]");
    await m.locator("[data-memory][data-fase='gioca']").waitFor({ timeout: 10000 });
    const livello = await campo.getAttribute("data-livello");
    const carte = m.locator("[data-carta]");
    const n = await carte.count();
    const visti = {};
    let aiuti = 0;
    for (let giro = 0; giro < 80; giro++) {
      if ((await campo.getAttribute("data-livello")) !== livello || (await campo.getAttribute("data-fase")) === "finito") break;
      if ((await campo.getAttribute("data-fase")) !== "gioca") { await m.waitForTimeout(200); continue; }
      const coperte = [];
      for (let i = 0; i < n; i++) if ((await carte.nth(i).getAttribute("data-stato")) === "coperta") coperte.push(i);
      if (coperte.length < 2) { await m.waitForTimeout(200); continue; }
      let a, due;
      if (smemorato) {
        const ballano = [];
        for (const i of coperte) if (await carte.nth(i).getAttribute("data-aiuto")) ballano.push(i);
        if (ballano.length === 2) aiuti++;
        [a, due] = ballano.length === 2 ? ballano : coperte;
      } else {
        const perNome = {};
        for (const i of coperte) if (visti[i]) (perNome[visti[i]] ??= []).push(i);
        const coppia = Object.values(perNome).find((v) => v.length === 2);
        if (coppia) [a, due] = coppia; else a = coperte.find((i) => !visti[i]) ?? coperte[0];
      }
      await carte.nth(a).tap(); await m.waitForTimeout(120);
      visti[a] = await carte.nth(a).getAttribute("aria-label");
      due ??= coperte.find((i) => i !== a && visti[i] === visti[a]) ?? coperte.find((i) => i !== a && !visti[i]) ?? coperte.find((i) => i !== a);
      await carte.nth(due).tap(); await m.waitForTimeout(120);
      visti[due] = await carte.nth(due).getAttribute("aria-label");
      await m.waitForTimeout(1400);
    }
    return { n, aiuti };
  };

  await m.goto(`${BASE}/giochi/memory-animali/gioca?eta=3`, { waitUntil: "networkidle" });
  ok("memory: a 3 anni si comincia guardando le carte scoperte",
    (await m.locator("[data-memory]").getAttribute("data-fase")) === "guarda" && (await m.locator("[data-carta][data-stato='coperta']").count()) === 0);
  const misure = [];
  for (let l = 0; l < 3; l++) misure.push((await giocaLivello()).n);
  const festa = await m.locator("[data-festa]").waitFor({ timeout: 8000 }).then(() => true, () => false);
  await m.waitForTimeout(900);
  ok("memory: tre livelli che crescono (4, 6, 8 carte) fino alla festa", festa && misure.join() === "4,6,8" && erroriM === 0, misure.join());
  const detto = await m.evaluate(() => window.__voceMizi.map((v) => v.testo));
  const fuori = [...new Set(detto.filter((t) => !nelCopione.has(t)))];
  ok("memory: tutto quello che Mizi dice è nel copione della voce registrata", detto.length > 15 && fuori.length === 0, fuori.join(" | "));
  ok("memory: ogni carta girata dice il suo animale", detto.some((t) => /^(Il|La|L')[ a-z']+$/.test(t)) && detto.some((t) => t.endsWith("Coppia trovata.")));
  const prossimo = m.locator("[data-prossimo-gioco]");
  ok("festa: figurina nuova, 1 nell'album, tre stelle per chi ricorda tutto",
    (await m.locator("[data-figurina]").getAttribute("data-figurina")) === "nuova" &&
    (await m.locator("[data-figurine]").getAttribute("data-figurine")) === "1" &&
    (await m.locator("[data-stelle]").getAttribute("data-stelle")) === "3" &&
    (await m.locator("[data-oggi]").getAttribute("data-oggi")) === "1");
  const hrefProssimo = await prossimo.getAttribute("href");
  ok("festa: propone un altro gioco adatto ai 3 anni, e «Ancora» resta",
    /^\/giochi\/(?!memory-animali)[a-z0-9-]+\/gioca\?eta=3$/.test(hrefProssimo ?? "") && (await m.locator("[data-ancora]").count()) === 1, hrefProssimo);
  ok("festa: la frase finale parla della figurina nuova", detto.at(-1)?.includes("figurina nuova") || (await m.evaluate(() => window.__voceMizi.at(-1).testo)).includes("figurina nuova"));

  await m.locator("[data-ancora]").tap();
  await m.waitForTimeout(500);
  ok("memory: «Ancora» riparte dal livello 1 e la festa sparisce",
    (await m.locator("[data-memory]").getAttribute("data-livello")) === "1" && (await m.locator("[data-festa]").count()) === 0);

  // Lo smemorato: dopo tre tentativi a vuoto due carte ballano, e si arriva in fondo lo stesso.
  let aiuti = 0;
  for (let l = 0; l < 3; l++) aiuti += (await giocaLivello(true)).aiuti;
  await m.locator("[data-festa]").waitFor({ timeout: 8000 }).catch(() => {});
  await m.waitForTimeout(700);
  ok("memory: dopo tre errori di fila Mizi aiuta, e chi sbaglia finisce comunque (con meno stelle)",
    aiuti > 0 && Number(await m.locator("[data-stelle]").getAttribute("data-stelle").catch(() => 0)) < 3 &&
    (await m.locator("[data-figurina]").getAttribute("data-figurina")) === "gia", `${aiuti} aiuti`);

  // Coccarda del giorno: altri due giochi già finiti oggi, il Memory è il terzo.
  await m.evaluate(() => {
    const a = JSON.parse(localStorage.getItem("giocamizi-album"));
    const d = new Date();
    const g = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    a.giochi["conta-fino-a-10"] = { stelle: 2, volte: 1, ultimo: g };
    a.giochi["abbina-i-colori"] = { stelle: 3, volte: 1, ultimo: g };
    a.oggi = { giorno: g, slug: ["conta-fino-a-10", "abbina-i-colori"] };
    a.coccarde = 0;
    localStorage.setItem("giocamizi-album", JSON.stringify(a));
  });
  await m.goto(`${BASE}/giochi/memory-animali/gioca?eta=3`, { waitUntil: "networkidle" });
  for (let l = 0; l < 3; l++) await giocaLivello();
  await m.locator("[data-festa]").waitFor({ timeout: 8000 }).catch(() => {});
  await m.waitForTimeout(900);
  ok("album: il terzo gioco diverso del giorno regala la coccarda",
    (await m.locator("[data-oggi]").getAttribute("data-oggi")) === "3" && (await m.locator("[data-oggi]").textContent()).includes("Coccarda di oggi conquistata") &&
    (await m.evaluate(() => window.__voceMizi.at(-1).testo)).includes("coccarda"));
  const versoIlProssimo = await m.locator("[data-prossimo-gioco]").getAttribute("href");
  await Promise.all([m.waitForURL((u) => !u.pathname.includes("memory-animali"), { timeout: 10000 }).catch(() => {}), m.locator("[data-prossimo-gioco]").tap()]);
  ok("festa: «Prossimo gioco» porta dritto a giocare", `${new URL(m.url()).pathname}${new URL(m.url()).search}` === versoIlProssimo, m.url());

  await m.goto(`${BASE}/giochi/album`, { waitUntil: "networkidle" });
  await m.locator("[data-album='pronto']").waitFor({ timeout: 5000 }).catch(() => {});
  const album = await m.evaluate(() => ({
    prese: document.querySelectorAll("[data-figurina='presa']").length,
    tutte: document.querySelectorAll("[data-figurina]").length,
    oggi: document.querySelector("[data-oggi]")?.getAttribute("data-oggi"),
    coccarde: document.querySelector("[data-conto='coccarde'] dd")?.textContent,
    proposte: [...document.querySelectorAll("[data-proposta]")].map((x) => x.getAttribute("data-proposta")),
    sbordo: document.documentElement.scrollWidth - window.innerWidth,
  }));
  // Le figurine sono una per gioco vivo: il numero si legge dal registro (prima era scritto a mano).
  const giochiVivi = [...readFileSync("games/registry.ts", "utf8").matchAll(/status: "live"/g)].length;
  ok(`album: 3 figurine prese su ${giochiVivi}, coccarda contata, tre giochi nuovi da provare`,
    album.prese === 3 && album.tutte === giochiVivi && album.oggi === "3" && album.coccarde === "1" && album.proposte.length === 3 &&
    !album.proposte.some((s) => ["memory-animali", "conta-fino-a-10", "abbina-i-colori"].includes(s)) && album.sbordo <= 0, JSON.stringify(album));
  await m.goto(`${BASE}/giochi`, { waitUntil: "networkidle" });
  await m.waitForTimeout(400);
  ok("catalogo: la fascia dell'album e le stelle sui giochi già finiti",
    (await m.locator("[data-fascia-album]").getAttribute("data-fascia-album")) === "3" && // Un gioco finito può comparire due volte (in «Gli ultimi arrivati» e nella sua fascia d'età): si contano i giochi, non le card.
    new Set(await m.locator("[data-stelle-gioco]").evaluateAll((els) => els.map((el) => el.closest("a")?.getAttribute("href")))).size === 3);

  // Demo (per i reel): prima si bloccava alla seconda carta. E non riempie l'album.
  const d = await ctx.newPage();
  await d.goto(`${BASE}/giochi/memory-animali/gioca?eta=3&demo=1`, { waitUntil: "networkidle" });
  await d.evaluate(() => localStorage.removeItem("giocamizi-album"));
  await d.reload({ waitUntil: "networkidle" });
  const demoFinita = await d.locator("[data-festa]").waitFor({ timeout: 90000 }).then(() => true, () => false);
  ok("memory: la demo arriva in fondo da sola e non tocca l'album",
    demoFinita && (await d.locator("[data-esito-album]").count()) === 0 && (await d.evaluate(() => localStorage.getItem("giocamizi-album"))) === null);
  await d.close();

  // Tre tocchi nello stesso istante: restano scoperte due carte, mai tre.
  await m.goto(`${BASE}/giochi/memory-animali/gioca?eta=5`, { waitUntil: "networkidle" });
  await m.locator("[data-memory][data-fase='gioca']").waitFor({ timeout: 5000 });
  await m.evaluate(() => { const c = [...document.querySelectorAll("[data-carta]")]; c[0].click(); c[1].click(); c[2].click(); });
  await m.waitForTimeout(150);
  ok("memory: tre tocchi insieme scoprono due carte, non tre", (await m.locator("[data-carta]:not([data-stato='coperta'])").count()) === 2);
  await ctx.close();

  // L'invito alle novità dopo il secondo gioco: deve stare SOPRA la festa (prima finiva sotto e nessuno lo vedeva).
  const ctxForm = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const f = await ctxForm.newPage();
  await f.goto(`${BASE}/giochi/memory-animali/gioca?eta=3&demo=1`, { waitUntil: "networkidle" });
  await f.evaluate(() => localStorage.setItem("mizi.partite", JSON.stringify(["un-gioco"])));
  await f.locator("[data-festa]").waitFor({ timeout: 90000 }).catch(() => {});
  const invito = f.locator("[data-dopo-il-gioco]");
  const comparso = await invito.waitFor({ timeout: 8000 }).then(() => true, () => false);
  const inCima = comparso && (await f.evaluate(() => {
    const titolo = [...document.querySelectorAll("[data-dopo-il-gioco] *")].find((e) => e.textContent?.trim() === "Vi mandiamo i giochi nuovi?");
    if (!titolo) return false;
    const r = titolo.getBoundingClientRect();
    return titolo.contains(document.elementFromPoint(r.x + 4, r.y + r.height / 2));
  }));
  ok("dopo il secondo gioco l'invito alle novità si vede davvero, sopra la festa", comparso && inCima);
  await ctxForm.close();
}

// ── Nucleo comune dei giochi (16/11/2026) ──
// 1) OGNI gioco del registro arriva da solo alla festa (?demo=1): è la prova
//    che nessuno resta bloccato a metà. Il 16/11 erano 31 su 38: «La tartaruga»
//    non si poteva finire nemmeno giocando davvero.
// 2) Una partita da sbadati a un gioco «tocca la risposta giusta»: dopo due
//    errori la risposta giusta dondola, la festa dà una stella sola, la
//    figurina entra nell'album, e ogni lode detta è nel copione.
// 3) «Crea il tuo gioco»: «Ho finito» porta alla festa e alla figurina.
{
  const { readFileSync } = await import("node:fs");
  const registro = readFileSync("games/registry.ts", "utf8");
  const vivi = [...registro.matchAll(/slug: "([^"]+)"[^}]*?ageMin: (\d+)[^}]*?status: "live"/g)].map((x) => ({ slug: x[1], eta: Number(x[2]) }));
  const fermi = [];
  // Voce robot (27/11/2026, Giorgia: «controlla soprattutto i giochi ancora con
  // voci robot»): ogni frase detta in partita deve avere la sua registrazione.
  const robot = [];
  const coda = [...vivi];
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (coda.length) {
      const g = coda.shift();
      const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
      await ctx.addInitScript(() => { window.__voceMizi = []; try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
      const pg = await ctx.newPage();
      let rotto = 0;
      pg.on("pageerror", () => rotto++);
      await pg.goto(`${BASE}/giochi/${g.slug}/gioca?eta=${g.eta}&demo=1`, { waitUntil: "domcontentloaded" });
      const festa = await pg.locator("[data-festa]").waitFor({ timeout: 120000 }).then(() => true, () => false);
      if (!festa || rotto) fermi.push(`${g.slug}${rotto ? " (errore JS)" : ""}`);
      const senzaFile = await pg.evaluate(() => (window.__voceMizi || []).filter((v) => !v.registrata).map((v) => v.testo)).catch(() => []);
      for (const t of new Set(senzaFile)) robot.push(`${g.slug}: «${t}»`);
      await ctx.close();
    }
  }));
  ok(`tutti i ${vivi.length} giochi del registro arrivano da soli alla festa`, vivi.length >= 38 && fermi.length === 0, fermi.join(", "));
  ok("voce: in partita nessun gioco parla con la sintesi del telefono (ogni frase è nel copione e registrata)", robot.length === 0, robot.slice(0, 8).join(" | "));

  const copione = JSON.parse(readFileSync("content/voce-mizi.json", "utf8"));
  const nucleo = new Set(copione.frasi.nucleo ?? []);
  const sorgente = readFileSync("games/_engine/nucleo.ts", "utf8");
  const nelCodice = [...sorgente.matchAll(/"([^"\n]+[.!])"/g)].map((x) => x[1]).filter((f) => /^(Evviva|Esatto|Sì|Che occhio|Giusto|Quasi|Non è|Riprova|Ti aiuto)/.test(f));
  ok("nucleo: le frasi comuni del codice sono identiche a quelle del copione", nelCodice.length === nucleo.size && nelCodice.every((f) => nucleo.has(f)), nelCodice.filter((f) => !nucleo.has(f)).join(" | "));
  ok("nucleo: nessuna lode al maschile nei giochi", !/Brav[oa][!.]|Bravissim/.test(["games/_engine/SceltaMultipla.tsx", "games/_engine/Ordina.tsx", "games/_engine/PixelArt.tsx", "games/_engine/Tartaruga.tsx", "games/cosa-manca/Game.tsx", "games/salvadanaio/Game.tsx", "games/pizza-delle-frazioni/Game.tsx", "games/puzzle-facile/Game.tsx", "games/unisci-le-sillabe/Game.tsx"].map((f) => readFileSync(f, "utf8")).join("\n")));

  // La partita da sbadati: «Abbina i colori» a 3 anni.
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await ctx.addInitScript(() => { window.__voceMizi = []; try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const s = await ctx.newPage();
  let erroriS = 0;
  s.on("pageerror", () => erroriS++);
  await s.goto(`${BASE}/giochi/abbina-i-colori/gioca?eta=3`, { waitUntil: "networkidle" });
  const campo = s.locator("[data-scelta-multipla]");
  await campo.waitFor({ timeout: 10000 });
  const totali = Number(await campo.getAttribute("data-round-totali"));
  // Il colore giusto è quello dell'oggetto al centro («Oggetto viola»): a ogni round
  // si toccano apposta due secchielli sbagliati, poi deve dondolare proprio quello giusto.
  let aiutiGiusti = 0, doppioTocco = true, rounds = 0;
  for (let r = 1; r <= totali; r++) {
    await s.waitForFunction((n) => document.querySelector("[data-scelta-multipla]")?.getAttribute("data-round") === String(n) && document.querySelector("[data-scelta-multipla]")?.getAttribute("data-partita") === "gioca", r, { timeout: 8000 }).catch(() => {});
    const colore = (await campo.locator('[aria-label^="Oggetto "]').first().getAttribute("aria-label", { timeout: 5000 }).catch(() => ""))?.replace("Oggetto ", "");
    const sbagliati = s.locator(`[data-opzione][data-stato=libera]:not([aria-label="Secchiello ${colore}"])`);
    for (let colpo = 0; colpo < 2; colpo++) {
      await sbagliati.first().tap();
      await s.waitForTimeout(250);
    }
    const aiuto = s.locator("[data-aiuto-opzione]");
    if ((await aiuto.count()) === 1 && (await aiuto.getAttribute("aria-label")) === `Secchiello ${colore}`) aiutiGiusti++;
    // Due tocchi nello stesso istante sulla giusta: il round avanza una volta sola.
    await s.locator(`[data-opzione][aria-label="Secchiello ${colore}"]`).evaluate((el) => { el.click(); el.click(); });
    rounds++;
    await s.waitForTimeout(1300);
    const adesso = await campo.getAttribute("data-round").catch(() => null);
    if (r < totali && Number(adesso) !== r + 1) doppioTocco = false;
  }
  const stelleAttese = 1;
  const festaS = await s.locator("[data-festa]").waitFor({ timeout: 8000 }).then(() => true, () => false);
  const stelleS = festaS ? await s.locator("[data-festa] [data-stelle]").first().getAttribute("data-stelle") : null;
  const album = await s.evaluate(() => JSON.parse(localStorage.getItem("giocamizi-album") || "{}"));
  const detto = await s.evaluate(() => (window.__voceMizi || []).map((v) => v.testo));
  ok("nucleo: la partita da sbadati finisce senza errori JS", festaS && erroriS === 0 && rounds === totali, `round ${rounds}/${totali}`);
  ok("nucleo: dopo due errori dondola proprio la risposta giusta, a ogni round", aiutiGiusti === totali, `${aiutiGiusti} su ${totali}`);
  ok("nucleo: due tocchi nello stesso istante non saltano un round", doppioTocco);
  ok("nucleo: chi sbaglia a ogni round prende una stella, mai zero", stelleS === String(stelleAttese), `stelle ${stelleS}`);
  ok("nucleo: la partita finita mette la figurina nell'album", album.giochi?.["abbina-i-colori"]?.stelle === stelleAttese && album.giochi["abbina-i-colori"].volte === 1, JSON.stringify(album.giochi ?? {}));
  ok("nucleo: lodi e incoraggiamenti detti sono quelli del copione", detto.some((t) => nucleo.has(t)) && !detto.some((t) => /Brav[oa]/.test(t)), detto.slice(0, 6).join(" | "));
  // «Abbina i colori» (22/11/2026): istruzioni e nomi dei colori sono nel copione, quindi registrati.
  const tuttoIlCopioneA = new Set(Object.values(copione.frasi).flat().map((f) => (typeof f === "string" ? f : f.testo)));
  ok("abbina i colori: tutto quello che Mizi dice è nel copione, e alla risposta giusta dice il colore", detto.every((t) => tuttoIlCopioneA.has(t)) && detto.some((t) => (copione.frasi["abbina-i-colori"] ?? []).slice(7).includes(t)), detto.filter((t) => !tuttoIlCopioneA.has(t)).join(" | "));
  // La pagina del gioco mostra la sua figurina: presa (con le stelle) dopo la partita, da prendere prima.
  await s.goto(`${BASE}/giochi/abbina-i-colori`, { waitUntil: "networkidle" });
  const presa = s.locator("[data-figurina-gioco=presa]");
  const vistaPresa = await presa.waitFor({ timeout: 5000 }).then(() => true, () => false);
  await s.goto(`${BASE}/giochi/tabelline`, { waitUntil: "networkidle" });
  const daPrendere = await s.locator("[data-figurina-gioco=da-prendere]").waitFor({ timeout: 5000 }).then(() => true, () => false);
  ok("album: la pagina di ogni gioco dice se la figurina è presa o da prendere", vistaPresa && daPrendere);
  await ctx.close();

  // «Crea il tuo gioco»: prima «Ho finito» non mostrava né festa né figurina.
  const ctxC = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await ctxC.addInitScript(() => { try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const c = await ctxC.newPage();
  await c.goto(`${BASE}/giochi/crea-il-tuo-gioco/gioca?eta=10`, { waitUntil: "networkidle" });
  await c.locator("[data-ho-finito]").tap();
  const festaC = await c.locator("[data-festa]").waitFor({ timeout: 6000 }).then(() => true, () => false);
  const albumC = await c.evaluate(() => JSON.parse(localStorage.getItem("giocamizi-album") || "{}"));
  ok("crea il tuo gioco: «Ho finito» porta alla festa e alla figurina", festaC && albumC.giochi?.["crea-il-tuo-gioco"]?.stelle === 3);
  await ctxC.close();

  // «Trova le differenze» sul nucleo (17/11/2026). Una partita da curiosi a 7 anni:
  // a ogni scena tre tocchi a vuoto, poi la differenza indicata, poi le altre,
  // l'ultima con due tocchi nello stesso istante (prima saltava una scena).
  const frasiD = copione.frasi["trova-le-differenze"] ?? [];
  const sorgenteD = readFileSync("games/_engine/Differenze.tsx", "utf8");
  const nelCodiceD = [...sorgenteD.matchAll(/(?:trovata|tutte|aiuto|vuoto): "([^"]+)"/g)].map((x) => x[1]);
  ok("differenze: le frasi del motore sono identiche a quelle del copione", nelCodiceD.length === 4 && nelCodiceD.every((f) => frasiD.includes(f)), nelCodiceD.filter((f) => !frasiD.includes(f)).join(" | "));
  const ctxD = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await ctxD.addInitScript(() => { window.__voceMizi = []; try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const d = await ctxD.newPage();
  let erroriD = 0;
  d.on("pageerror", () => erroriD++);
  await d.goto(`${BASE}/giochi/trova-le-differenze/gioca?eta=7`, { waitUntil: "networkidle" });
  const campoD = d.locator("[data-differenze]");
  await campoD.waitFor({ timeout: 10000 });
  const sceneD = Number(await campoD.getAttribute("data-round-totali"));
  let aiutiD = 0, aiutoPresto = 0, aiutoResta = 0, scenePulite = 0, saltate = 0;
  for (let r = 1; r <= sceneD; r++) {
    await d.waitForFunction((n) => { const c = document.querySelector("[data-differenze]"); return c?.getAttribute("data-round") === String(n) && c?.getAttribute("data-partita") === "gioca"; }, r, { timeout: 8000 }).catch(() => {});
    const box = await d.locator("[data-scena-da-toccare]").boundingBox();
    const centri = await d.locator("[data-differenza]").evaluateAll((els) => els.map((e) => ({ x: Number(e.getAttribute("cx")), y: Number(e.getAttribute("cy")) })));
    // Un punto della scena lontano da ogni differenza.
    let libero = { x: 50, y: 55 };
    cerca: for (let x = 5; x < 100; x += 5) for (let y = 5; y < 60; y += 5) if (centri.every((c) => Math.hypot(c.x - x, c.y - y) > 12)) { libero = { x, y }; break cerca; }
    for (let colpo = 1; colpo <= 3; colpo++) {
      if (colpo === 3 && (await d.locator("[data-aiuto-differenza]").count())) aiutoPresto++;
      await d.touchscreen.tap(box.x + (libero.x / 100) * box.width, box.y + (libero.y / 60) * box.height);
      await d.waitForTimeout(200);
    }
    const aiutoD = d.locator("[data-aiuto-differenza]");
    const indicata = (await aiutoD.count()) === 1 ? await aiutoD.getAttribute("data-aiuto-differenza") : null;
    if (indicata && (await d.locator(`[data-differenza="${indicata}"]:not([data-trovata])`).count()) === 1) aiutiD++;
    if (indicata) await d.locator(`[data-differenza="${indicata}"]`).tap({ force: true });
    await d.waitForTimeout(200);
    if (await d.locator("[data-aiuto-differenza]").count()) aiutoResta++;
    const resto = await d.locator("[data-differenza]:not([data-trovata])").evaluateAll((els) => els.map((e) => e.getAttribute("data-differenza")));
    for (let i = 0; i < resto.length; i++) {
      const el = d.locator(`[data-differenza="${resto[i]}"]`);
      if (i === resto.length - 1) await el.evaluate((e) => { for (let k = 0; k < 2; k++) e.dispatchEvent(new MouseEvent("click", { bubbles: true })); });
      else { await el.tap({ force: true }); await d.waitForTimeout(150); }
    }
    await d.waitForTimeout(300);
    if ((await campoD.getAttribute("data-trovate")) === (await campoD.getAttribute("data-da-trovare"))) scenePulite++;
    await d.waitForTimeout(1500);
    if (r < sceneD && Number(await campoD.getAttribute("data-round").catch(() => 0)) !== r + 1) saltate++;
  }
  const festaD = await d.locator("[data-festa]").waitFor({ timeout: 8000 }).then(() => true, () => false);
  const stelleD = festaD ? await d.locator("[data-festa] [data-stelle]").first().getAttribute("data-stelle") : null;
  const albumD = await d.evaluate(() => JSON.parse(localStorage.getItem("giocamizi-album") || "{}"));
  const dettoD = await d.evaluate(() => (window.__voceMizi || []).map((v) => v.testo));
  ok("differenze: la partita da curiosi finisce senza errori JS", festaD && erroriD === 0 && scenePulite === sceneD, `scene ${scenePulite}/${sceneD}`);
  ok("differenze: dopo tre tocchi a vuoto (non prima) un cerchio indica una differenza che manca", aiutiD === sceneD && aiutoPresto === 0, `${aiutiD} su ${sceneD}, in anticipo ${aiutoPresto}`);
  ok("differenze: trovata la differenza indicata, il cerchio dell'aiuto sparisce", aiutoResta === 0);
  ok("differenze: due tocchi nello stesso istante sull'ultima non saltano una scena", saltate === 0);
  ok("differenze: tanti tocchi a vuoto danno una stella, mai zero, e la figurina", stelleD === "1" && albumD.giochi?.["trova-le-differenze"]?.stelle === 1, `stelle ${stelleD}`);
  ok("differenze: Mizi dice solo frasi del copione, senza «sbagliato»", ["Trovata!", "Trovate tutte!", "Ti aiuto io: guarda il cerchio viola.", "Lì è uguale. Guarda meglio."].every((f) => dettoD.includes(f)) && !dettoD.some((t) => /sbagliat|Brav[oa]/i.test(t)), [...new Set(dettoD)].join(" | "));
  await ctxD.close();

  // Chi non tocca mai a vuoto prende tre stelle (a 5 anni: tre differenze per scena).
  const ctxE = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await ctxE.addInitScript(() => { try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const e = await ctxE.newPage();
  await e.goto(`${BASE}/giochi/trova-le-differenze/gioca?eta=5`, { waitUntil: "networkidle" });
  const campoE = e.locator("[data-differenze]");
  await campoE.waitFor({ timeout: 10000 });
  const treAScena = (await campoE.getAttribute("data-da-trovare")) === "3";
  const scenePrimaE = [];
  for (let r = 1; r <= sceneD; r++) {
    await e.waitForFunction((n) => { const c = document.querySelector("[data-differenze]"); return c?.getAttribute("data-round") === String(n) && c?.getAttribute("data-partita") === "gioca"; }, r, { timeout: 8000 }).catch(() => {});
    scenePrimaE.push(await campoE.getAttribute("data-scena"));
    const ids = await e.locator("[data-differenza]").evaluateAll((els) => els.map((x) => x.getAttribute("data-differenza")));
    for (const id of ids) { await e.locator(`[data-differenza="${id}"]`).tap({ force: true }); await e.waitForTimeout(120); }
  }
  const festaE = await e.locator("[data-festa]").waitFor({ timeout: 8000 }).then(() => true, () => false);
  const stelleE = festaE ? await e.locator("[data-festa] [data-stelle]").first().getAttribute("data-stelle") : null;
  ok("differenze: a 5 anni tre differenze per scena, e senza tocchi a vuoto tre stelle", treAScena && stelleE === "3", `stelle ${stelleE}`);
  // Otto scene, quattro per partita (19/12/2026): «Ancora» porta le altre quattro.
  const giocaE = async () => {
    const nomi = [];
    for (let r = 1; r <= 4; r++) {
      await e.waitForFunction((n) => { const c = document.querySelector("[data-differenze]"); return c?.getAttribute("data-round") === String(n) && c?.getAttribute("data-partita") === "gioca"; }, r, { timeout: 8000 }).catch(() => {});
      nomi.push(await campoE.getAttribute("data-scena"));
      const ids = await e.locator("[data-differenza]").evaluateAll((els) => els.map((x) => x.getAttribute("data-differenza")));
      for (const id of ids) { await e.locator(`[data-differenza="${id}"]`).tap({ force: true }); await e.waitForTimeout(120); }
    }
    return nomi;
  };
  let dopoE = [];
  if (festaE) {
    await e.locator("[data-ancora]").first().tap();
    await e.waitForTimeout(500);
    dopoE = await giocaE();
  }
  const sorgenteT = readFileSync("games/trova-le-differenze/Game.tsx", "utf8");
  const tutteT = [...sorgenteT.matchAll(/nome: "([a-z-]+)"/g)].map((x) => x[1]);
  const tutteLeOtto = new Set([...scenePrimaE, ...dopoE]);
  ok("differenze: otto scene, ogni partita ne pesca quattro diverse e «Ancora» porta le altre", tutteT.length === 8 && scenePrimaE.length === 4 && dopoE.length === 4 && tutteLeOtto.size === 8 && [...tutteLeOtto].every((n) => tutteT.includes(n)), `prima: ${scenePrimaE.join(", ")} · dopo: ${dopoE.join(", ")}`);
  await ctxE.close();

  // «Il labirinto dei tesori» (17/11/2026): esplorazione a sale. Mizi va dove si
  // tocca; ogni sala ha una missione che apre la porta; nell'ultima c'è il tesoro.
  const frasiL = new Set(copione.frasi["labirinto-dei-tesori"] ?? []);
  const tuttoIlCopione = new Set(Object.values(copione.frasi).flat().map((f) => (typeof f === "string" ? f : f.testo)));
  const sorgenteL = readFileSync("games/labirinto-dei-tesori/Game.tsx", "utf8") + readFileSync("games/_engine/Esplora.tsx", "utf8").split("const ERRORI_PER_AIUTO")[0];
  const nelCodiceL = [...sorgenteL.matchAll(/"([^"\n]{2,}[.!])"/g)].map((x) => x[1]).filter((f) => !f.startsWith("@/"));
  ok("labirinto: le frasi del gioco sono identiche a quelle del copione", nelCodiceL.length >= 40 && nelCodiceL.every((f) => frasiL.has(f)), nelCodiceL.filter((f) => !frasiL.has(f)).join(" | "));

  const fermoL = (pg) => pg.waitForFunction(() => !document.querySelector("[data-esplora]")?.hasAttribute("data-in-cammino"), null, { timeout: 8000 }).catch(() => {});
  const salaL = (pg, n) => pg.waitForFunction((k) => { const c = document.querySelector("[data-esplora]"); return c?.getAttribute("data-round") === String(k) && c?.getAttribute("data-partita") === "gioca"; }, n, { timeout: 8000 }).catch(() => {});
  // Prende la prossima cosa giusta: se era nella nebbia il primo tocco la scopre soltanto.
  const prendiL = async (pg) => {
    const campo = pg.locator("[data-esplora]");
    const prima = await campo.getAttribute("data-prese");
    for (let v = 0; v < 3 && (await campo.getAttribute("data-prese")) === prima; v++) {
      await pg.locator("[data-prossimo]").tap();
      await fermoL(pg);
      await pg.waitForTimeout(150);
    }
  };

  // Partita onesta a 5 anni: quattro sale, la prima senza nuvole.
  const ctxL = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await ctxL.addInitScript(() => { window.__voceMizi = []; try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const l = await ctxL.newPage();
  let erroriL = 0;
  l.on("pageerror", () => erroriL++);
  await l.goto(`${BASE}/giochi/labirinto-dei-tesori/gioca?eta=5`, { waitUntil: "networkidle" });
  const campoL = l.locator("[data-esplora]");
  await campoL.waitFor({ timeout: 10000 });
  const saleL = Number(await campoL.getAttribute("data-round-totali"));
  const nuvole = [];
  let latoMinimo = 999, portaPresto = 0;
  for (let r = 1; r <= saleL; r++) {
    await salaL(l, r);
    nuvole.push(await l.locator("[data-nebbia]").count());
    latoMinimo = Math.min(latoMinimo, await l.locator("[data-cella]").first().evaluate((el) => Math.round(el.getBoundingClientRect().width)));
    while ((await campoL.getAttribute("data-porta")) === "chiusa") {
      if ((await l.locator("[data-disegno-porta=aperta]").count()) > 0) portaPresto++;
      await prendiL(l);
    }
    await l.locator("[data-porta-qui]").tap();
    await fermoL(l);
    await l.waitForTimeout(1500);
  }
  const festaL = await l.locator("[data-festa]").waitFor({ timeout: 8000 }).then(() => true, () => false);
  const stelleL = festaL ? await l.locator("[data-festa] [data-stelle]").first().getAttribute("data-stelle") : null;
  const dettoL = await l.evaluate(() => (window.__voceMizi || []).map((v) => v.testo));
  ok("labirinto: a 5 anni quattro sale fino al tesoro, senza errori JS e con tre stelle", festaL && erroriL === 0 && saleL === 4 && stelleL === "3", `sale ${saleL}, stelle ${stelleL}`);
  ok("labirinto: la prima sala è tutta scoperta, le altre hanno le nuvole", nuvole[0] === 0 && nuvole.slice(1).every((n) => n > 0), nuvole.join(","));
  ok("labirinto: le caselle da toccare sono larghe almeno 64 px sul telefono", latoMinimo >= 64, `${latoMinimo}px`);
  ok("labirinto: la porta si apre solo a missione compiuta", portaPresto === 0);
  ok("labirinto: tutto quello che Mizi dice è nel copione, e conta ad alta voce", dettoL.every((t) => tuttoIlCopione.has(t)) && ["Uno!", "Due!", "Tre!", "Hai trovato il tesoro!"].every((f) => dettoL.includes(f)), dettoL.filter((t) => !tuttoIlCopione.has(t)).join(" | "));
  await ctxL.close();

  // Partita da curiosi e sbadati a 8 anni: nebbia, porta chiusa, cose sbagliate, la spesa.
  const ctxM = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await ctxM.addInitScript(() => { window.__voceMizi = []; try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const m = await ctxM.newPage();
  let erroriM = 0;
  m.on("pageerror", () => erroriM++);
  await m.goto(`${BASE}/giochi/labirinto-dei-tesori/gioca?eta=8`, { waitUntil: "networkidle" });
  const campoM = m.locator("[data-esplora]");
  await campoM.waitFor({ timeout: 10000 });
  const saleM = Number(await campoM.getAttribute("data-round-totali"));
  let nebbiaOk = null, portaChiusaOk = 0, aiutiGiustiM = 0, restano = 0, saltateM = 0, borsa = [];
  for (let r = 1; r <= saleM; r++) {
    await salaL(m, r);
    if (r === 1) {
      // Una cosa nascosta dalle nuvole: toccarla la scopre, non la prende, e Mizi non ci sale sopra.
      const nascosta = await m.locator("[data-oggetto][data-nebbia]").first().getAttribute("data-cella").catch(() => null);
      if (nascosta) {
        const nuvolePrima = await m.locator("[data-nebbia]").count();
        await m.locator(`[data-cella="${nascosta}"]`).tap();
        await fermoL(m);
        await m.waitForTimeout(200);
        nebbiaOk = (await campoM.getAttribute("data-prese")) === "0" && (await campoM.getAttribute("data-errori-round")) === "0" && (await campoM.getAttribute("data-mizi")) !== nascosta &&
          (await m.locator(`[data-cella="${nascosta}"][data-nebbia]`).count()) === 0 && (await m.locator("[data-nebbia]").count()) < nuvolePrima;
      }
    }
    // La porta chiusa: nessun errore, si resta nella sala, Mizi fa vedere una cosa da cercare.
    await m.locator("[data-porta-qui]").tap();
    await fermoL(m);
    await m.waitForTimeout(250);
    if ((await campoM.getAttribute("data-round")) === String(r) && (await campoM.getAttribute("data-errori-round")) === "0" && (await m.locator("[data-aiuto-oggetto]").count()) === 1 &&
      (await campoM.getAttribute("data-mizi")) !== (await m.locator("[data-porta-qui]").getAttribute("data-cella"))) portaChiusaOk++;
    // Due cose prese per sbaglio (da lasciare, o fuori ordine): restano dove sono e poi si muove quella giusta.
    const daLasciare = await m.locator('[data-giusto="no"]').evaluateAll((els) => els.map((el) => el.getAttribute("data-cella")));
    const fuoriOrdine = await m.locator('[data-giusto="si"]:not([data-prossimo])').evaluateAll((els) => els.map((el) => el.getAttribute("data-cella")));
    const cosePrima = await m.locator("[data-oggetto]").count();
    for (const k of [...daLasciare, ...fuoriOrdine].slice(0, 2)) {
      const sbagli = Number(await campoM.getAttribute("data-errori-round"));
      for (let v = 0; v < 3 && Number(await campoM.getAttribute("data-errori-round")) === sbagli; v++) {
        await m.locator(`[data-cella="${k}"]`).tap();
        await fermoL(m);
        await m.waitForTimeout(200);
      }
    }
    if ((await m.locator("[data-oggetto]").count()) === cosePrima) restano++;
    const mossa = m.locator("[data-aiuto-oggetto]");
    if ((await campoM.getAttribute("data-aiuto-attivo")) === "si" && (await mossa.count()) === 1 &&
      (await mossa.getAttribute("data-aiuto-oggetto")) === (await m.locator("[data-prossimo]").getAttribute("data-oggetto"))) aiutiGiustiM++;
    if ((await m.locator("[data-cruscotto]").getAttribute("data-cruscotto")) === "lista") borsa.push(await m.locator("[data-borsa]").getAttribute("data-borsa"));
    while ((await campoM.getAttribute("data-porta")) === "chiusa") await prendiL(m);
    if ((await m.locator("[data-cruscotto]").getAttribute("data-cruscotto")) === "lista") borsa.push(await m.locator("[data-borsa]").getAttribute("data-borsa"));
    // Due tocchi nello stesso istante sulla porta aperta: una sala sola.
    await m.locator("[data-porta-qui]").evaluate((el) => { for (let k = 0; k < 2; k++) el.dispatchEvent(new MouseEvent("click", { bubbles: true })); });
    await fermoL(m);
    await m.waitForTimeout(1600);
    if (r < saleM && Number(await campoM.getAttribute("data-round").catch(() => 0)) !== r + 1) saltateM++;
  }
  const festaM = await m.locator("[data-festa]").waitFor({ timeout: 8000 }).then(() => true, () => false);
  const stelleM = festaM ? await m.locator("[data-festa] [data-stelle]").first().getAttribute("data-stelle") : null;
  const albumM = await m.evaluate(() => JSON.parse(localStorage.getItem("giocamizi-album") || "{}"));
  const dettoM = await m.evaluate(() => (window.__voceMizi || []).map((v) => v.testo));
  ok("labirinto: a 8 anni cinque sale, anche sbagliando sempre si arriva al tesoro", festaM && erroriM === 0 && saleM === 5);
  ok("labirinto: una cosa nelle nuvole si scopre, non si prende per caso", nebbiaOk !== false, String(nebbiaOk));
  ok("labirinto: la porta chiusa non è un errore e Mizi mostra cosa cercare, in ogni sala", portaChiusaOk === saleM, `${portaChiusaOk} su ${saleM}`);
  ok("labirinto: le cose prese per sbaglio restano al loro posto", restano === saleM, `${restano} su ${saleM}`);
  ok("labirinto: dopo due sbagli si muove proprio la cosa giusta, in ogni sala", aiutiGiustiM === saleM, `${aiutiGiustiM} su ${saleM}`);
  ok("labirinto: la spesa parte da 10 monete e ne resta una", borsa.join(",") === "10,1", borsa.join(","));
  ok("labirinto: due tocchi sulla porta non saltano una sala", saltateM === 0);
  ok("labirinto: chi sbaglia in ogni sala prende una stella, mai zero, e la figurina", stelleM === "1" && albumM.giochi?.["labirinto-dei-tesori"]?.stelle === 1, `stelle ${stelleM}`);
  ok("labirinto: anche da sbadati Mizi dice solo frasi del copione, senza «sbagliato»", dettoM.every((t) => tuttoIlCopione.has(t)) && !dettoM.some((t) => /sbagliat|Brav[oa]/i.test(t)), dettoM.filter((t) => !tuttoIlCopione.has(t)).join(" | "));
  await ctxM.close();

  // Da computer si gioca anche con le frecce della tastiera.
  const ctxT = await b.newContext({ viewport: { width: 1280, height: 800 } });
  await ctxT.addInitScript(() => { try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const t = await ctxT.newPage();
  await t.goto(`${BASE}/giochi/labirinto-dei-tesori/gioca?eta=5`, { waitUntil: "networkidle" });
  const campoT = t.locator("[data-esplora]");
  await campoT.waitFor({ timeout: 10000 });
  const partenzaT = await campoT.getAttribute("data-mizi");
  let mossaT = false;
  for (const freccia of ["ArrowUp", "ArrowRight", "ArrowLeft", "ArrowDown"]) {
    await t.keyboard.press(freccia);
    await t.waitForTimeout(350);
    if ((await campoT.getAttribute("data-mizi")) !== partenzaT || Number(await campoT.getAttribute("data-prese")) > 0) { mossaT = true; break; }
  }
  ok("labirinto: da computer Mizi si muove con le frecce", mossaT);
  await ctxT.close();
}

// «Gli ultimi arrivati» (21/11/2026): home e catalogo mostrano da soli i giochi
// nuovi o appena migliorati, dal più recente (lib/giochi/novita.ts).
{
  const { readFileSync } = await import("node:fs");
  const date = JSON.parse(readFileSync("lib/seo/date-pagine.json", "utf8"));
  const registroN = readFileSync("games/registry.ts", "utf8");
  const viviN = [...registroN.matchAll(/slug: "([^"]+)"[^}]*?status: "live"/g)].map((x) => x[1]);
  const giornoN = (s) => [date[`games/${s}`], date[`content/games/${s}.md`]].filter(Boolean).sort().at(-1) ?? "";
  const attesi = viviN.map((s, i) => ({ s, i })).sort((a, b) => giornoN(b.s).localeCompare(giornoN(a.s)) || b.i - a.i).slice(0, 4).map((v) => v.s);
  const ctxN = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const n = await ctxN.newPage();
  await n.goto(`${BASE}/giochi`, { waitUntil: "networkidle" });
  const inCatalogo = await n.locator("[data-ultimi-arrivati] a").evaluateAll((els) => els.map((el) => el.getAttribute("href")?.replace("/giochi/", "")));
  ok("ultimi arrivati: in cima al catalogo i quattro giochi modificati più di recente, in ordine", inCatalogo.join() === attesi.join(), `${inCatalogo.join(" ")} (attesi ${attesi.join(" ")})`);
  await n.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const inHome = await n.locator("[data-ultimi-arrivati-app] [data-ultimo-arrivato]").evaluateAll((els) => els.map((el) => el.getAttribute("data-ultimo-arrivato")));
  ok("ultimi arrivati: sul telefono la home ne mostra due, tra i più recenti", inHome.length === 2 && inHome.every((s) => attesi.includes(s)), inHome.join(" "));
  await ctxN.close();
}

// «Trova la forma» (22/11/2026): istruzioni e nomi delle forme nel copione; alla risposta giusta Mizi dice la forma.
{
  const { readFileSync } = await import("node:fs");
  const copioneF = JSON.parse(readFileSync("content/voce-mizi.json", "utf8"));
  const tuttoF = new Set(Object.values(copioneF.frasi).flat().map((f) => (typeof f === "string" ? f : f.testo)));
  const nomiF = (copioneF.frasi["trova-la-forma"] ?? []).slice(7);
  const ctxF = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await ctxF.addInitScript(() => { window.__voceMizi = []; try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const f = await ctxF.newPage();
  await f.goto(`${BASE}/giochi/trova-la-forma/gioca?eta=3&demo=1`, { waitUntil: "networkidle" });
  const festaF = await f.locator("[data-festa]").waitFor({ timeout: 60000 }).then(() => true, () => false);
  const dettoF = await f.evaluate(() => (window.__voceMizi || []).map((v) => v.testo));
  ok("trova la forma: tutto quello che Mizi dice è nel copione, e alla risposta giusta dice la forma", festaF && dettoF.length >= 12 && dettoF.every((t) => tuttoF.has(t)) && dettoF.filter((t) => nomiF.includes(t)).length === 6, dettoF.filter((t) => !tuttoF.has(t)).join(" | "));
  await ctxF.close();
}

// «Conta fino a 10» (22/11/2026): i pesci si contano toccandoli, uno alla volta, e Mizi dice il numero.
{
  const { readFileSync } = await import("node:fs");
  const copioneN = JSON.parse(readFileSync("content/voce-mizi.json", "utf8"));
  const tuttoN = new Set(Object.values(copioneN.frasi).flat().map((f) => (typeof f === "string" ? f : f.testo)));
  const ctxN = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await ctxN.addInitScript(() => { window.__voceMizi = []; try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const n = await ctxN.newPage();
  let erroriN = 0;
  n.on("pageerror", () => erroriN++);
  await n.goto(`${BASE}/giochi/conta-fino-a-10/gioca?eta=3`, { waitUntil: "networkidle" });
  const campoN = n.locator("[data-scelta-multipla]");
  await campoN.waitFor({ timeout: 10000 });
  let contatiBene = 0, latoPesce = 999;
  const totaliN = Number(await campoN.getAttribute("data-round-totali"));
  for (let r = 1; r <= totaliN; r++) {
    await n.waitForFunction((k) => { const c = document.querySelector("[data-scelta-multipla]"); return c?.getAttribute("data-round") === String(k) && c?.getAttribute("data-partita") === "gioca"; }, r, { timeout: 8000 }).catch(() => {});
    const pesci = n.locator("[data-pesce]");
    const quanti = await pesci.count();
    // La misura vera del bottone (offsetWidth): il riquadro a schermo, mentre il centro entra in scena, è più piccolo.
    latoPesce = Math.min(latoPesce, await pesci.first().evaluate((el) => el.offsetWidth));
    for (let i = 0; i < quanti; i++) await pesci.nth(i).tap();
    // Un secondo tocco sullo stesso pesce non lo conta due volte.
    await pesci.first().tap();
    if ((await n.locator("[data-banco]").getAttribute("data-contati")) === String(quanti) && (await pesci.last().getAttribute("data-pesce")) === String(quanti)) contatiBene++;
    await n.locator(`[data-opzione="${quanti}"]`).tap();
  }
  const festaN = await n.locator("[data-festa]").waitFor({ timeout: 8000 }).then(() => true, () => false);
  const dettoN = await n.evaluate(() => (window.__voceMizi || []).map((v) => v.testo));
  ok("conta fino a 10: ogni pesce toccato prende il suo numero, una volta sola, in tutti i round", festaN && contatiBene === totaliN && erroriN === 0 && latoPesce >= 56, `${contatiBene} su ${totaliN}, pesce ${latoPesce}px`);
  ok("conta fino a 10: Mizi conta a voce e dice solo frasi del copione", dettoN.includes("Uno!") && dettoN.includes("Dieci pesci!") && dettoN.every((t) => tuttoN.has(t)), dettoN.filter((t) => !tuttoN.has(t)).join(" | "));
  await ctxN.close();
}

// «La corsa nella piramide» (20/11/2026): corsa a tre strade, motore Corsa.tsx.
// Niente vite e niente tempo: chi sbatte dappertutto arriva in cima lo stesso.
{
  const { readFileSync } = await import("node:fs");
  const copioneC = JSON.parse(readFileSync("content/voce-mizi.json", "utf8"));
  const frasiC = new Set(copioneC.frasi["corsa-nella-piramide"] ?? []);
  const tuttoC = new Set(Object.values(copioneC.frasi).flat().map((f) => (typeof f === "string" ? f : f.testo)));
  const sorgenteC = readFileSync("games/corsa-nella-piramide/Game.tsx", "utf8") + readFileSync("games/_engine/Corsa.tsx", "utf8").split("const ERRORI_PER_AIUTO")[0];
  const nelCodiceC = [...sorgenteC.matchAll(/"([^"\n]{2,}[.!])"/g)].map((x) => x[1]).filter((f) => !f.startsWith("@/"));
  ok("corsa: le frasi del gioco sono identiche a quelle del copione", nelCodiceC.length >= 13 && nelCodiceC.every((f) => frasiC.has(f)), nelCodiceC.filter((f) => !frasiC.has(f)).join(" | "));

  // I comandi: bottoni grandi, frecce della tastiera, il salto.
  const ctxC = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await ctxC.addInitScript(() => { window.__voceMizi = []; try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const c = await ctxC.newPage();
  let erroriC = 0;
  c.on("pageerror", () => erroriC++);
  await c.goto(`${BASE}/giochi/corsa-nella-piramide/gioca?eta=6`, { waitUntil: "networkidle" });
  const campoC = c.locator("[data-corsa]");
  await campoC.waitFor({ timeout: 10000 });
  const stradaC = (n) => c.waitForFunction((k) => document.querySelector("[data-corsa]")?.getAttribute("data-strada") === k, String(n), { timeout: 3000 }).then(() => true, () => false);
  await stradaC(0);
  const latiC = await c.locator("[data-comando]").evaluateAll((els) => els.map((el) => Math.round(Math.min(el.getBoundingClientRect().width, el.getBoundingClientRect().height))));
  ok("corsa: tre bottoni di almeno 64 px, tutti dentro lo schermo senza scorrere", latiC.length === 3 && Math.min(...latiC) >= 64 &&
    (await c.locator("[data-comando]").evaluateAll((els) => els.every((el) => el.getBoundingClientRect().bottom <= window.innerHeight))), latiC.join(" "));
  await c.locator("[data-comando=destra]").tap();
  const aDestra = await stradaC(1);
  await c.keyboard.press("ArrowLeft");
  await c.keyboard.press("ArrowLeft");
  const aSinistra = await stradaC(-1);
  await c.locator("[data-comando=salta]").tap();
  const inAria = await c.waitForFunction(() => document.querySelector("[data-corsa]")?.getAttribute("data-in-aria") === "si", null, { timeout: 2000 }).then(() => true, () => false);
  ok("corsa: bottoni e frecce cambiano strada, «Salta» fa saltare", aDestra && aSinistra && inAria, `destra ${aDestra} sinistra ${aSinistra} salto ${inAria}`);

  // Da qui non si tocca più niente: Mizi sbatte, riparte, e al terzo urto di un piano scatta l'aiuto.
  let aiutoVisto = false;
  const inizioC = Date.now();
  while (Date.now() - inizioC < 240000 && (await c.locator("[data-festa]").count()) === 0) {
    if ((await campoC.getAttribute("data-aiuto-attivo")) === "si") aiutoVisto = true;
    await c.waitForTimeout(500);
  }
  const festaC = (await c.locator("[data-festa]").count()) > 0;
  const stelleC = festaC ? await c.locator("[data-festa] [data-stelle]").first().getAttribute("data-stelle") : null;
  ok("corsa: senza toccare niente si arriva in cima lo stesso, con l'aiuto e una stella, mai zero", festaC && aiutoVisto && stelleC === "1" && erroriC === 0, `festa ${festaC} aiuto ${aiutoVisto} stelle ${stelleC}`);
  const dettoC = await c.evaluate(() => (window.__voceMizi || []).map((v) => v.testo));
  ok("corsa: anche sbattendo Mizi dice solo frasi del copione, senza «sbagliato»", dettoC.length > 10 && dettoC.every((t) => tuttoC.has(t)) && !dettoC.some((t) => /sbagliat|Brav[oa]|perso/i.test(t)), dettoC.filter((t) => !tuttoC.has(t)).join(" | "));
  await ctxC.close();
}

{
  // «Tabelline con Mizi» (21/11/2026). Prima in otto domande sulla tabellina del 7
  // usciva tre volte «7 × 10»: ora sono dieci, tutte diverse, dalle facili alle
  // difficili, con quattro risposte e un trucco dopo l'errore.
  const ctxB = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await ctxB.addInitScript(() => { window.__voceMizi = []; try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const t = await ctxB.newPage();
  let erroriT = 0;
  t.on("pageerror", () => erroriT++);
  const campoT = t.locator("[data-scelta-multipla]");
  const inGioco = (n) => t.waitForFunction((r) => { const e = document.querySelector("[data-scelta-multipla]"); return e?.getAttribute("data-round") === String(r) && e.getAttribute("data-partita") === "gioca"; }, n, { timeout: 8000 }).catch(() => {});
  /** Gioca una partita intera; `sbadato` = a ogni domanda prima una risposta sbagliata. */
  const partita = async (sbadato) => {
    await campoT.waitFor({ timeout: 10000 });
    const totali = Number(await campoT.getAttribute("data-round-totali"));
    const viste = [];
    for (let r = 1; r <= totali; r++) {
      await inGioco(r);
      const [tab, per] = ((await t.locator("[data-domanda]").getAttribute("data-domanda")) ?? "0x0").split("x").map(Number);
      const opzioni = (await t.locator("[data-opzione]").evaluateAll((e) => e.map((x) => x.textContent.trim()))).map(Number);
      let trucco = "";
      if (sbadato) {
        await t.locator(`[data-opzione][data-stato=libera]:not([aria-label="Numero ${tab * per}"])`).first().tap();
        trucco = ((await t.locator("[data-aiuto]").textContent({ timeout: 3000 }).catch(() => "")) ?? "").trim();
        await t.waitForTimeout(200);
      }
      viste.push({ tab, per, opzioni, trucco });
      await t.locator(`[data-opzione][aria-label="Numero ${tab * per}"]`).tap();
    }
    const festa = await t.locator("[data-festa]").waitFor({ timeout: 8000 }).then(() => true, () => false);
    return { totali, viste, festa };
  };

  await t.goto(`${BASE}/giochi/tabelline/gioca?eta=8`, { waitUntil: "networkidle" });
  const scelte = await t.locator("[data-tabellina]").evaluateAll((e) => e.map((x) => ({ quale: x.dataset.tabellina, alto: x.getBoundingClientRect().height })));
  ok("tabelline: si sceglie fra 2…10 e «tutte insieme», con bottoni grandi", scelte.map((x) => x.quale).join(",") === "2,3,4,5,6,7,8,9,10,mix" && scelte.every((x) => x.alto >= 64));
  await t.locator('[data-tabellina="7"]').tap();
  const sette = await partita(true);
  ok("tabelline del 7: dieci domande, tutte del 7 e tutte diverse", sette.totali === 10 && sette.viste.every((d) => d.tab === 7) && new Set(sette.viste.map((d) => d.per)).size === 10, sette.viste.map((d) => d.per).join(","));
  const posto = (per) => sette.viste.findIndex((d) => d.per === per);
  ok("tabelline: prima le facili (per 1, 2, 5, 10), in fondo le difficili (per 6, 7, 8)", [1, 2, 5, 10].every((f) => posto(f) < 4) && [6, 7, 8].every((f) => posto(f) >= 7));
  ok("tabelline: sempre quattro risposte diverse, con quella giusta", sette.viste.every((d) => d.opzioni.length === 4 && new Set(d.opzioni).size === 4 && d.opzioni.includes(d.tab * d.per) && d.opzioni.every((n) => n > 0)), sette.viste.filter((d) => new Set(d.opzioni).size !== 4).map((d) => `${d.tab}x${d.per}:${d.opzioni}`).join(" "));
  const nove = sette.viste.find((d) => d.per === 9);
  ok("tabelline: dopo un errore Mizi mostra un trucco, non il risultato", sette.viste.every((d) => d.trucco.length > 8) && nove?.trucco === "7 per 10 fa 70. Togli un 7." && sette.viste.filter((d) => d.per > 1).every((d) => !new RegExp(`\\b${d.tab * d.per}\\b`).test(d.trucco)), nove?.trucco);
  const dettoT = (await t.evaluate(() => window.__voceMizi ?? [])).map((x) => x.testo);
  ok("tabelline: il trucco lo dice anche a voce", dettoT.includes("7 per 10 fa 70. Togli un 7.") && dettoT.includes("Quanto fa 7 per 9?"));
  ok("tabelline: anche sbagliando a ogni domanda si arriva alla festa, senza errori JS", sette.festa && erroriT === 0);

  // «Ancora» non ripete le stesse domande: riporta alla scelta, col segno sulla tabellina fatta.
  await t.locator("[data-festa] [data-ancora]").tap();
  const tornata = await t.locator("[data-scelta-tabellina]").waitFor({ timeout: 5000 }).then(() => true, () => false);
  ok("tabelline: «Ancora» riporta alla scelta e segna la tabellina fatta", tornata && (await t.locator('[data-tabellina="7"]').getAttribute("data-fatta")) === "si" && (await t.locator('[data-tabellina="8"]').getAttribute("data-fatta")) === null);
  await ctxB.close();

  // «Tutte insieme» a 7 anni: solo le prime tabelline, dieci coppie diverse, dalla più piccola.
  const ctxM = await b.newContext({ viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true });
  await ctxM.addInitScript(() => { try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const m = await ctxM.newPage();
  await m.goto(`${BASE}/giochi/tabelline/gioca?eta=7`, { waitUntil: "networkidle" });
  await m.locator('[data-tabellina="mix"]').tap();
  await m.locator("[data-scelta-multipla]").waitFor({ timeout: 10000 });
  const misteViste = [];
  for (let r = 1; r <= 10; r++) {
    await m.waitForFunction((n) => { const e = document.querySelector("[data-scelta-multipla]"); return e?.getAttribute("data-round") === String(n) && e.getAttribute("data-partita") === "gioca"; }, r, { timeout: 8000 }).catch(() => {});
    const [tab, per] = ((await m.locator("[data-domanda]").getAttribute("data-domanda")) ?? "0x0").split("x").map(Number);
    misteViste.push({ tab, per });
    if (r === 1) {
      const misure = await m.locator("[data-opzione]").evaluateAll((e) => e.map((x) => Math.round(Math.min(x.getBoundingClientRect().width, x.getBoundingClientRect().height))));
      ok("tabelline: a 320 px le risposte restano grandi e niente sborda", misure.every((x) => x >= 64) && (await m.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)), misure.join(","));
    }
    await m.locator(`[data-opzione][aria-label="Numero ${tab * per}"]`).tap();
  }
  const coppie = new Set(misteViste.map((d) => `${Math.min(d.tab, d.per)}x${Math.max(d.tab, d.per)}`));
  const prodotti = misteViste.map((d) => d.tab * d.per);
  ok("tutte insieme a 7 anni: solo le tabelline del 2, 3, 4, 5 e 10", misteViste.every((d) => [2, 3, 4, 5, 10].includes(d.tab)), misteViste.map((d) => d.tab).join(","));
  ok("tutte insieme: dieci coppie diverse, dalla più piccola alla più grande", coppie.size === 10 && prodotti.every((n, i) => i === 0 || n >= prodotti[i - 1]), prodotti.join(","));
  await ctxM.close();
}

// Addizioni entro 20 (3/12/2026, skill game-designer-mizi): otto addizioni
// tutte diverse che salgono a gradini, sempre quattro risposte, l'errore vero
// di chi dimentica il 10, dopo un errore i pesci o la strada per il 10 (mai il
// risultato), i pesci da contare per i più piccoli e «Ancora» con addizioni nuove.
{
  const ctxA = await b.newContext({ viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true });
  await ctxA.addInitScript(() => { window.__voceMizi = []; try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const pa = await ctxA.newPage();
  let erroriA = 0;
  pa.on("pageerror", () => erroriA++);
  const campoA = pa.locator("[data-scelta-multipla]");
  const ordine = ["pesci", "entro10", "senza-cambio", "cambio"];
  /** Una partita intera; `sbadato` = a ogni addizione prima una risposta sbagliata. */
  const partitaA = async (sbadato) => {
    await campoA.waitFor({ timeout: 10000 });
    const totali = Number(await campoA.getAttribute("data-round-totali"));
    const viste = [];
    for (let r = 1; r <= totali; r++) {
      await pa.waitForFunction((n) => { const e = document.querySelector("[data-scelta-multipla]"); return e?.getAttribute("data-round") === String(n) && e.getAttribute("data-partita") === "gioca"; }, r, { timeout: 8000 }).catch(() => {});
      const [x, y] = ((await pa.locator("[data-domanda]").getAttribute("data-domanda")) ?? "0+0").split("+").map(Number);
      const gradino = await pa.locator("[data-domanda]").getAttribute("data-gradino");
      const opzioni = (await pa.locator("[data-opzione]").evaluateAll((e) => e.map((o) => o.textContent.trim()))).map(Number);
      const pesci = await pa.locator("[data-pesci]").count();
      let aiuto = null;
      let sborda = false;
      if (sbadato) {
        await pa.locator(`[data-opzione][data-stato=libera]:not([aria-label="Numero ${x + y}"])`).first().tap();
        await pa.waitForTimeout(250);
        aiuto = gradino === "pesci" ? "" : ((await pa.locator("[data-aiuto-visivo]").textContent({ timeout: 3000 }).catch(() => null)) ?? null);
        sborda = await pa.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
      }
      viste.push({ x, y, gradino, opzioni, pesci, aiuto, sborda });
      await pa.locator(`[data-opzione][aria-label="Numero ${x + y}"]`).tap();
    }
    const festa = await pa.locator("[data-festa]").waitFor({ timeout: 8000 }).then(() => true, () => false);
    return { totali, viste, festa };
  };

  await pa.goto(`${BASE}/giochi/addizioni-entro-20/gioca?eta=8`, { waitUntil: "networkidle" });
  const otto = await partitaA(true);
  const chiavi = new Set(otto.viste.map((d) => `${Math.min(d.x, d.y)}+${Math.max(d.x, d.y)}`));
  ok("addizioni: otto addizioni tutte diverse, a gradini dalla più facile", otto.totali === 8 && chiavi.size === 8 && otto.viste.every((d, i) => i === 0 || ordine.indexOf(d.gradino) >= ordine.indexOf(otto.viste[i - 1].gradino)), otto.viste.map((d) => `${d.x}+${d.y}`).join(" "));
  ok("addizioni: a 8 anni si passa la decina (8 + 5) e c'è l'errore di chi dimentica il 10", otto.viste.filter((d) => d.gradino === "cambio").length >= 3 && otto.viste.filter((d) => d.gradino === "cambio").every((d) => d.x + d.y > 10 && d.opzioni.includes(d.x + d.y - 10)));
  ok("addizioni: sempre quattro risposte diverse fra 0 e 20, con quella giusta", otto.viste.every((d) => d.opzioni.length === 4 && new Set(d.opzioni).size === 4 && d.opzioni.includes(d.x + d.y) && d.opzioni.every((n) => n >= 0 && n <= 20)));
  const conAiuto = otto.viste.filter((d) => d.gradino !== "pesci");
  ok("addizioni: dopo un errore compare l'aiuto da guardare, senza il risultato", conAiuto.length > 0 && conAiuto.every((d) => d.aiuto !== null && !new RegExp(`\\b${d.x + d.y}\\b`).test(d.aiuto)), conAiuto.map((d) => `${d.x}+${d.y}: ${d.aiuto}`).join(" | "));
  ok("addizioni: a 320 px l'aiuto non fa sbordare la pagina", otto.viste.every((d) => !d.sborda));
  const dettoA = (await pa.evaluate(() => window.__voceMizi ?? [])).map((v) => v.testo);
  ok("addizioni: Mizi legge le addizioni del copione", otto.viste.every((d) => dettoA.includes(`Quanto fa ${d.x} più ${d.y}?`)));
  ok("addizioni: sbagliando a ogni addizione si arriva alla festa, senza errori JS", otto.festa && erroriA === 0);

  // «Ancora» ripesca: la partita dopo non è la stessa.
  await pa.locator("[data-festa] [data-ancora]").tap();
  const dopo = await partitaA(false);
  ok("addizioni: «Ancora» pesca addizioni nuove", dopo.festa && dopo.viste.map((d) => `${d.x}+${d.y}`).join() !== otto.viste.map((d) => `${d.x}+${d.y}`).join());

  // A 6 anni: i pesci da contare nelle prime tre e niente decina da passare.
  await pa.goto(`${BASE}/giochi/addizioni-entro-20/gioca?eta=6`, { waitUntil: "networkidle" });
  const sei = await partitaA(false);
  ok("addizioni a 6 anni: i pesci da contare nelle prime tre, nessuna decina da passare", sei.viste.slice(0, 3).every((d) => d.gradino === "pesci" && d.pesci === 1) && sei.viste.every((d) => d.gradino !== "cambio"), sei.viste.map((d) => `${d.x}+${d.y}:${d.gradino}`).join(" "));
  await ctxA.close();
}

// Gli undici giochi della seconda elementare (22/11/2026): ognuno gioca da solo
// fino alla festa. Tutto quello che Mizi dice è registrato (non le sillabe e i
// numeri toccati, che restano alla sintesi), i disegni di public/figure si
// caricano davvero, e nessun bottone è più piccolo di 56 px.
{
  const { readFileSync } = await import("node:fs");
  const copione = new Set(Object.values(JSON.parse(readFileSync("content/voce-mizi.json", "utf8")).frasi).flat().map((f) => (typeof f === "string" ? f : f.testo)));
  const scuola = ["i-suoni-difficili", "mb-o-mp", "maggiore-minore-uguale", "numeri-in-ordine", "causa-ed-effetto", "le-parti-della-pianta", "le-foglie", "problemi-con-mizi", "decine-e-unita", "il-numero-prima-e-dopo", "piu-e-meno"];
  const esiti = await Promise.all(scuola.map(async (slug) => {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await ctx.addInitScript(() => { try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} window.__voceMizi = []; });
    const pg = await ctx.newPage();
    await pg.goto(`${BASE}/giochi/${slug}/gioca?eta=7&demo=1`, { waitUntil: "domcontentloaded" });
    let figureRotte = 0, figureViste = 0, piccoli = 0;
    const festa = pg.locator("[data-festa]");
    for (let giro = 0; giro < 400 && !(await festa.count()); giro++) {
      const stato = await pg.evaluate(() => ({
        // Rotto = finito di caricare e vuoto. Un disegno ancora in arrivo non è rotto.
        figure: [...document.querySelectorAll("[data-figura]")].map((i) => !(i.complete && i.naturalWidth === 0)),
        bottoni: [...document.querySelectorAll("main [data-opzione], main [data-ascolta]")].map((e) => Math.min(e.offsetWidth, e.offsetHeight)),
      }));
      figureViste += stato.figure.length;
      figureRotte += stato.figure.filter((v) => !v).length;
      piccoli += stato.bottoni.filter((l) => l > 0 && l < 56).length;
      await pg.waitForTimeout(300);
    }
    const finito = (await festa.count()) > 0;
    const dette = await pg.evaluate(() => window.__voceMizi);
    await ctx.close();
    const frasi = dette.filter((d) => !/^[A-ZÀ-Ù]{1,6}$/.test(d.testo) && !/^\d+$/.test(d.testo));
    return { slug, finito, figureViste, figureRotte, piccoli, mute: [...new Set(frasi.filter((d) => !d.registrata || !copione.has(d.testo)).map((d) => d.testo))], frasi: frasi.length };
  }));
  const male = esiti.filter((e) => !e.finito || e.mute.length || e.frasi < 6);
  ok("seconda elementare: gli undici giochi arrivano alla festa e ogni frase di Mizi è registrata e nel copione", male.length === 0, male.map((e) => `${e.slug}: ${e.finito ? "" : "non finisce "}${e.mute.slice(0, 3).join(" | ")}`).join(" · "));
  const conFigure = esiti.filter((e) => ["i-suoni-difficili", "mb-o-mp", "causa-ed-effetto"].includes(e.slug));
  ok("seconda elementare: i disegni dei giochi si caricano", conFigure.every((e) => e.figureViste > 0 && e.figureRotte === 0), conFigure.map((e) => `${e.slug} ${e.figureViste}/${e.figureRotte}`).join(", "));
  ok("seconda elementare: nessun bottone sotto i 56 px", esiti.every((e) => e.piccoli === 0), esiti.filter((e) => e.piccoli).map((e) => e.slug).join(", "));
}


// Giro di tutti i giochi del 27/11/2026.
// 1) Il motore «metti in ordine» (puzzle, sillabe, numeri, robot, sequenze, suoni):
//    due dita nello stesso istante su due pezzi ne facevano sparire uno e la
//    partita non si finiva più; chi sbagliava sempre non riceveva mai aiuto.
//    Il bambino sbadato tocca a caso (ogni tanto due pezzi insieme) e segue il
//    pezzo che dondola quando arriva: deve arrivare alla festa.
{
  // (Il puzzle ha il suo motore dal 31/12/2026: al suo posto qui gioca «Unisci le sillabe».)
  for (const slug of ["unisci-le-sillabe", "numeri-in-ordine"]) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 664 }, isMobile: true, hasTouch: true });
    await ctx.addInitScript(() => { try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
    const pg = await ctx.newPage();
    const prima = erroriJs;
    pg.on("pageerror", () => erroriJs++);
    await pg.goto(`${BASE}/giochi/${slug}/gioca?eta=6`, { waitUntil: "networkidle" });
    let tocchi = 0, aiutiVisti = 0;
    const t0 = Date.now();
    while (Date.now() - t0 < 150000 && !(await pg.locator("[data-festa]").isVisible().catch(() => false))) {
      const aiuto = pg.locator('[data-aiuto-pezzo="si"]');
      if (await aiuto.count()) { aiutiVisti++; await aiuto.first().tap(); }
      else if (tocchi % 5 === 2) await pg.evaluate(() => { const e = [...document.querySelectorAll("[data-pezzo]")]; e[0]?.click(); e[1]?.click(); });
      else { const pezzi = await pg.locator("[data-pezzo]").all(); if (pezzi.length) await pezzi[Math.floor(Math.random() * pezzi.length)].tap(); }
      tocchi++;
      await pg.waitForTimeout(250);
    }
    ok(`${slug}: lo sbadato con due dita arriva alla festa, con l'aiuto del pezzo che dondola`,
      (await pg.locator("[data-festa]").isVisible().catch(() => false)) && aiutiVisti > 0 && erroriJs === prima, `${tocchi} tocchi, ${aiutiVisti} aiuti`);
    await ctx.close();
  }
}

// 2) Sul telefono con le barre del browser aperte (390×664) le risposte dei
//    giochi a risposta stanno in vista senza scorrere: prima le ultime due
//    finivano sotto il bordo e a tre anni non si sa che si può scorrere.
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 664 }, isMobile: true, hasTouch: true });
  await ctx.addInitScript(() => { try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
  const pg = await ctx.newPage();
  const fuori = [];
  for (const slug of ["abbina-i-colori", "trova-la-forma", "le-parti-della-pianta", "l-orologio", "salvadanaio", "puzzle-facile", "labirinto-a-blocchi", "colora-con-mizi", "pizza-delle-frazioni"]) {
    await pg.goto(`${BASE}/giochi/${slug}/gioca?eta=6`, { waitUntil: "networkidle" });
    await pg.waitForTimeout(900);
    const sotto = await pg.evaluate(() => [...document.querySelectorAll("[data-campo-di-gioco] button")]
      .filter((e) => e.offsetWidth > 0 && e.getBoundingClientRect().bottom > innerHeight + 1 && !e.disabled).length);
    if (sotto) fuori.push(`${slug} (${sotto})`);
  }
  ok("telefono 390×664: nei giochi a risposta e nei laboratori principali tutti i tasti sono in vista", fuori.length === 0, fuori.join(", "));
  await ctx.close();
}

// ── Pixel art (28/12/2026, skill game-designer-mizi) ──
// Il codice della riga sta sopra il foglio e cresce con l'età: riga da copiare
// (4-5 anni, foglio 6×6), quanti quadretti di fila (6), coordinate (dai 7). Un
// quadretto prende solo il colore del codice; dopo tre tocchi sbagliati di fila
// Mizi illumina il prossimo e lo colora lei; «Ancora» porta disegni nuovi.
{
  const { readFileSync } = await import("node:fs");
  const copioneP = JSON.parse(readFileSync("content/voce-mizi.json", "utf8"));
  const frasiP = new Set(copioneP.frasi["pixel-art"] ?? []);
  const apriPixel = async (vp, eta) => {
    const ctx = await b.newContext({ viewport: vp, isMobile: true, hasTouch: true });
    await ctx.addInitScript(() => { window.__voceMizi = []; try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
    const pg = await ctx.newPage();
    let rotto = 0;
    pg.on("pageerror", () => rotto++);
    await pg.goto(`${BASE}/giochi/pixel-art/gioca?eta=${eta}`, { waitUntil: "networkidle" });
    await pg.locator("[data-pixel-art]").waitFor({ timeout: 10000 });
    return { ctx, pg, errori: () => rotto };
  };
  const stato = (pg) => pg.evaluate(() => {
    const g = document.querySelector("[data-pixel-art]");
    return {
      festa: !!document.querySelector("[data-festa]"),
      partita: g?.getAttribute("data-partita"), round: Number(g?.getAttribute("data-round")), quadro: g?.getAttribute("data-quadro"),
      dipinte: document.querySelectorAll('[data-cella][data-stato="dipinta"]').length,
    };
  });
  const sottoIlBordo = (pg) => pg.evaluate(() => [...document.querySelectorAll("[data-campo-di-gioco] button")].filter((e) => e.offsetWidth > 0 && e.getBoundingClientRect().bottom > innerHeight + 1).length);

  // 1) Otto anni, telefono vero (390×664): si gioca LEGGENDO le coordinate scritte
  //    nel codice («C1 D1»), non la soluzione: se il codice dimenticasse una cella
  //    il disegno non si chiuderebbe. Zero errori = tre stelle.
  {
    const { ctx, pg, errori } = await apriPixel({ width: 390, height: 664 }, 8);
    const modo = await pg.locator("[data-pixel-art]").getAttribute("data-modo");
    const fuori = await sottoIlBordo(pg);
    const quadri = [];
    let sbagli = 0;
    for (let passi = 0; passi < 400; passi++) {
      const s = await stato(pg);
      if (s.festa) break;
      if (s.partita !== "gioca") { await pg.waitForTimeout(150); continue; }
      if (quadri[quadri.length - 1] !== s.quadro) quadri.push(s.quadro);
      // Una riga intera: per ogni colore del codice, si prende il colore e si toccano le sue celle.
      sbagli += await pg.evaluate(() => {
        const gruppi = [...document.querySelectorAll("[data-codice] [data-codice-colore]")].map((g) => ({ colore: g.getAttribute("data-codice-colore"), celle: g.getAttribute("data-codice-celle").split(" ") }));
        for (const g of gruppi) {
          document.querySelector(`[data-colore="${g.colore}"]`).click();
          for (const c of g.celle) document.querySelector(`[data-cella="${c}"]`).click();
        }
        return Number(document.querySelector("[data-pixel-art]").getAttribute("data-errori-round"));
      });
      await pg.waitForTimeout(40);
    }
    const festa = await pg.locator("[data-festa]").waitFor({ timeout: 8000 }).then(() => true, () => false);
    const stelle = await pg.locator("[data-stelle]").getAttribute("data-stelle").catch(() => null);
    const detto = await pg.evaluate(() => window.__voceMizi);
    ok("pixel art a 8 anni: seguendo le coordinate del codice si finiscono cinque disegni diversi, senza errori, con tre stelle", modo === "coordinate" && festa && quadri.length === 5 && new Set(quadri).size === 5 && sbagli === 0 && stelle === "3" && errori() === 0, `modo ${modo}, festa ${festa}, disegni ${quadri.join(", ")}, errori ${sbagli}, stelle ${stelle}`);
    ok("pixel art: tutto quello che Mizi dice è nel copione ed è registrato (colori e nome del disegno compresi)", detto.length > 8 && detto.every((v) => frasiP.has(v.testo) && v.registrata) && detto.some((v) => /^Evviva! È /.test(v.testo)) && detto.some((v) => /^[A-Z][a-z]+!$/.test(v.testo)), detto.filter((v) => !frasiP.has(v.testo) || !v.registrata).map((v) => v.testo).join(" | "));
    ok("pixel art sul telefono 390×664: tavolozza, codice e foglio stanno in vista senza scorrere", fuori === 0, `${fuori} tasti sotto il bordo`);
    await ctx.close();
  }

  // 2) Quattro anni, schermo piccolo (320×568): lo sbadato. Tocca tre volte un
  //    quadretto sbagliato (non si colora niente), poi segue il quadretto che si
  //    illumina, anche con il colore sbagliato in mano. Ogni disegno si chiude con
  //    tre tocchi nello stesso istante sull'ultimo quadretto. Poi «Ancora».
  {
    const { ctx, pg, errori } = await apriPixel({ width: 320, height: 568 }, 4);
    const modo = await pg.locator("[data-pixel-art]").getAttribute("data-modo");
    const colonne = await pg.evaluate(() => new Set([...document.querySelectorAll("[data-cella]")].map((c) => c.getAttribute("data-cella")[0])).size);
    const fuori = await sottoIlBordo(pg);
    const lato = await pg.locator("[data-cella]").first().evaluate((e) => e.offsetWidth);
    const prima = [];
    let sporcato = false, aiutoGiusto = true, aiuti = 0, unoSolo = true;
    for (let passi = 0; passi < 1500; passi++) {
      const s = await stato(pg);
      if (s.festa) break;
      if (s.partita !== "gioca") { await pg.waitForTimeout(150); continue; }
      if (prima[prima.length - 1] !== s.quadro) prima.push(s.quadro);
      const esito = await pg.evaluate(() => {
        const prossimo = document.querySelector("[data-prossimo]");
        if (!prossimo) return { niente: true };
        const aiuto = document.querySelector("[data-aiuto-cella]");
        if (aiuto) {
          // Il colore in mano è un altro apposta: il quadretto illuminato prende comunque quello giusto.
          const altri = [...document.querySelectorAll("[data-colore]")].filter((c) => c.getAttribute("data-colore") !== prossimo.getAttribute("data-prossimo"));
          if (altri[0]) altri[0].click();
          const giusto = aiuto === prossimo;
          aiuto.click();
          return { aiuto: true, giusto };
        }
        // Un quadretto che deve restare vuoto: lo dice la riga piccola del codice
        // (o, se la riga è tutta colorata, una riga già finita più in alto).
        const riga = Number(document.querySelector("[data-codice]").getAttribute("data-riga"));
        const x = [...document.querySelectorAll("[data-codice] [data-quadretto]")].findIndex((q) => q.getAttribute("data-quadretto") === "vuoto");
        const sbagliato = x >= 0
          ? document.querySelector(`[data-cella="${"ABCDEFGHIJ"[x]}${riga}"]`)
          : [...document.querySelectorAll('[data-cella][data-stato="vuota"]')].find((c) => Number(c.getAttribute("data-cella").slice(1)) < riga);
        if (!sbagliato) { prossimo.click(); return { niente: true }; }
        sbagliato.click();
        return { sbaglio: true };
      });
      await pg.waitForTimeout(25);
      // Si riguarda il foglio dopo il tocco: lo sbaglio non lascia segni, l'aiuto colora un quadretto.
      const poi = await stato(pg);
      if (esito.sbaglio && (poi.dipinte !== s.dipinte || poi.quadro !== s.quadro)) sporcato = true;
      if (esito.aiuto) { aiuti++; if (!esito.giusto || (poi.partita === "gioca" && poi.quadro === s.quadro && poi.dipinte !== s.dipinte + 1)) aiutoGiusto = false; }
    }
    const festa = await pg.locator("[data-festa]").waitFor({ timeout: 8000 }).then(() => true, () => false);
    const stelle = await pg.locator("[data-stelle]").getAttribute("data-stelle").catch(() => null);
    const detto = (await pg.evaluate(() => window.__voceMizi)).map((v) => v.testo);
    ok("pixel art a 4 anni: foglio 6×6 con la riga da copiare, quadretti da almeno 40 px anche a 320×568 e tutto in vista", modo === "modello" && colonne === 6 && lato >= 40 && fuori === 0, `modo ${modo}, ${colonne} colonne, quadretto ${lato} px, ${fuori} sotto il bordo`);
    ok("pixel art, lo sbadato: un tocco sbagliato non colora niente, dopo tre si illumina proprio il prossimo quadretto, e seguendo l'aiuto si arriva alla festa con una stella", festa && !sporcato && aiutoGiusto && aiuti > 20 && stelle === "1" && prima.length === 4 && errori() === 0, `festa ${festa}, sporcato ${sporcato}, aiuto giusto ${aiutoGiusto}, aiuti ${aiuti}, stelle ${stelle}, disegni ${prima.join(", ")}`);
    ok("pixel art, lo sbadato: Mizi dice perché («resta vuoto», «un altro colore») e poi offre l'aiuto, sempre con frasi del copione", detto.includes("Ti aiuto io: tocca il quadretto che si illumina.") && (detto.includes("Questo quadretto resta vuoto.") || detto.includes("Qui ci va un altro colore.")) && detto.every((t) => frasiP.has(t)), detto.filter((t) => !frasiP.has(t)).join(" | "));

    // «Ancora»: foglio vuoto e i tre disegni non ancora usciti (sette nel mazzo, quattro a partita).
    await pg.locator("[data-ancora]").first().tap();
    await pg.locator("[data-festa]").waitFor({ state: "detached", timeout: 5000 }).catch(() => {});
    const ripartito = await stato(pg);
    const dopo = [];
    let roundPrima = 0;
    for (let passi = 0; passi < 600; passi++) {
      const s = await stato(pg);
      if (s.festa) break;
      if (s.partita !== "gioca") { await pg.waitForTimeout(150); continue; }
      if (dopo[dopo.length - 1] !== s.quadro) {
        dopo.push(s.quadro);
        if (s.round !== roundPrima + 1) unoSolo = false;
        roundPrima = s.round;
      }
      // Partita onesta e svelta: il colore giusto e il quadretto giusto, ogni volta con tre tocchi insieme.
      await pg.evaluate(() => {
        const p = document.querySelector("[data-prossimo]");
        if (!p) return;
        document.querySelector(`[data-colore="${p.getAttribute("data-prossimo")}"]`).click();
        p.click(); p.click(); p.click();
      });
      await pg.waitForTimeout(20);
    }
    const nuovi = dopo.filter((q) => !prima.includes(q));
    ok("pixel art: «Ancora» riparte dal foglio vuoto e porta i tre disegni non ancora usciti", ripartito.round === 1 && ripartito.dipinte === 0 && dopo.length === 4 && nuovi.length === 3, `prima: ${prima.join(", ")} · dopo: ${dopo.join(", ")}`);
    ok("pixel art: tre tocchi nello stesso istante su ogni quadretto non saltano un disegno", unoSolo && roundPrima === 4 && errori() === 0, `ultimo disegno: ${roundPrima} di 4`);
    await ctx.close();
  }

  // 3) Sei anni: il codice dice quanti quadretti di fila, da sinistra, e i numeri
  //    di ogni riga fanno sempre la larghezza del foglio. Il bianco, una volta
  //    messo, si distingue dal quadretto vuoto.
  {
    const { ctx, pg } = await apriPixel({ width: 390, height: 664 }, 6);
    const modo = await pg.locator("[data-pixel-art]").getAttribute("data-modo");
    const conto = await pg.evaluate(() => {
      const numeri = (document.querySelector("[data-codice] [role=img]")?.getAttribute("aria-label") ?? "").match(/\d+/g) ?? [];
      const colonne = new Set([...document.querySelectorAll("[data-cella]")].map((c) => c.getAttribute("data-cella")[0])).size;
      const vuoto = getComputedStyle(document.querySelector('[data-cella][data-stato="vuota"]')).backgroundColor;
      return { somma: numeri.reduce((a, n) => a + Number(n), 0), colonne, vuoto };
    });
    ok("pixel art a 6 anni: il codice conta i quadretti di fila e la somma fa la riga intera; il quadretto vuoto non è bianco", modo === "conta" && conto.somma === conto.colonne && conto.colonne === 8 && conto.vuoto !== "rgb(255, 255, 255)" && conto.vuoto !== "rgba(0, 0, 0, 0)", `modo ${modo}, somma ${conto.somma} su ${conto.colonne}, vuoto ${conto.vuoto}`);
    await ctx.close();
  }
}

// ── Puzzle facile (31/12/2026, skill game-designer-mizi) ──
// Motore nuovo `Puzzle` sul nucleo: il posto che aspetta si illumina e si tocca
// il pezzo che ci va; la risposta arriva subito, pezzo per pezzo. I pezzi
// crescono con l'età (2→4 a tre anni, 4→9 a cinque); dopo due prove a vuoto
// sullo stesso posto il pezzo giusto dondola; «Ancora» porta disegni nuovi.
{
  const { readFileSync } = await import("node:fs");
  const copioneZ = JSON.parse(readFileSync("content/voce-mizi.json", "utf8"));
  const frasiZ = new Set([...(copioneZ.frasi["puzzle-facile"] ?? []), ...(copioneZ.frasi.comuni ?? []), ...(copioneZ.frasi.nucleo ?? [])].map((f) => (typeof f === "string" ? f : f.testo)));
  const apriPuzzle = async (vp, domanda) => {
    const ctx = await b.newContext({ viewport: vp, isMobile: true, hasTouch: true });
    await ctx.addInitScript(() => { window.__voceMizi = []; try { localStorage.setItem("mizi.form-proposto-2", "1"); } catch {} });
    const pg = await ctx.newPage();
    let rotto = 0;
    pg.on("pageerror", () => rotto++);
    await pg.goto(`${BASE}/giochi/puzzle-facile/gioca?${domanda}`, { waitUntil: "networkidle" });
    await pg.locator("[data-puzzle]").waitFor({ timeout: 10000 });
    return { ctx, pg, errori: () => rotto };
  };
  const statoZ = (pg) => pg.evaluate(() => {
    const g = document.querySelector("[data-puzzle]");
    const bottoni = [...document.querySelectorAll("[data-pezzo]")];
    return {
      festa: !!document.querySelector("[data-festa]"),
      partita: g?.getAttribute("data-partita"), round: Number(g?.getAttribute("data-round")), disegno: g?.getAttribute("data-disegno"),
      pezzi: Number(g?.getAttribute("data-pezzi")), posto: Number(g?.getAttribute("data-posto")), erroriRound: Number(g?.getAttribute("data-errori-round")),
      liberi: bottoni.map((e) => Number(e.getAttribute("data-pezzo").slice(6))),
      piccoli: bottoni.filter((e) => e.offsetWidth < 64 || e.offsetHeight < 64).length,
      sotto: bottoni.filter((e) => e.getBoundingClientRect().bottom > innerHeight + 1).length,
      largo: document.documentElement.scrollWidth > innerWidth + 1,
      aiuto: document.querySelector('[data-aiuto-pezzo="si"]')?.getAttribute("data-pezzo") ?? null,
    };
  });
  const dettoZ = (pg) => pg.evaluate(() => window.__voceMizi ?? []);
  const fuoriCopione = (detto) => detto.filter((v) => !frasiZ.has(v.testo) || !v.registrata).map((v) => v.testo);
  /** Gioca una partita mettendo sempre il pezzo giusto; `aOgniRound` guarda la tavola appena stesa. */
  const giocaOnesta = async (pg, aOgniRound) => {
    const visti = [];
    let male = 0, ultimo = "";
    for (let passi = 0; passi < 200; passi++) {
      const s = await statoZ(pg);
      if (s.festa) break;
      if (s.partita !== "gioca") { await pg.waitForTimeout(150); continue; }
      if (`${s.round}` !== ultimo) {
        ultimo = `${s.round}`;
        visti.push({ disegno: s.disegno, pezzi: s.pezzi });
        male += s.piccoli + s.sotto + (s.largo ? 1 : 0);
        if (aOgniRound) await aOgniRound(s);
      }
      await pg.locator(`[data-pezzo="pezzo-${s.posto}"]`).tap();
      await pg.waitForTimeout(120);
    }
    await pg.locator("[data-festa]").waitFor({ timeout: 8000 }).catch(() => {});
    return { visti, male, festa: await pg.locator("[data-festa]").isVisible().catch(() => false) };
  };

  // 1) Una partita onesta per ogni età, sul telefono vero (390×664) e sullo
  //    schermo piccolo (320×568): i pezzi crescono come promesso, tutti i pezzi
  //    sono in vista e grandi almeno 64 px, zero errori = tre stelle, e tutto
  //    quello che Mizi dice è registrato e nel copione.
  {
    const attesi = { 3: [2, 3, 4, 4, 4], 4: [3, 4, 4, 6, 6], 5: [4, 6, 6, 9, 9] };
    for (const [vp, eta] of [[{ width: 390, height: 664 }, 3], [{ width: 320, height: 568 }, 4], [{ width: 320, height: 568 }, 5], [{ width: 390, height: 664 }, 5]]) {
      const { ctx, pg, errori } = await apriPuzzle(vp, `eta=${eta}`);
      const uguali = [];
      const esito = await giocaOnesta(pg, async (s) => {
        // Nessun pezzo vuoto o uguale a un altro: la foto di ogni pezzo è diversa dalle altre.
        if (eta !== 5 || vp.width !== 390) return;
        const foto = [];
        for (const k of s.liberi) foto.push((await pg.locator(`[data-pezzo="pezzo-${k}"] > div`).screenshot()).toString("base64"));
        if (new Set(foto).size !== foto.length) uguali.push(s.disegno);
      });
      const stelle = Number(await pg.locator("[data-stelle]").getAttribute("data-stelle").catch(() => 0));
      const mute = fuoriCopione(await dettoZ(pg));
      ok(`puzzle a ${eta} anni (${vp.width}×${vp.height}): pezzi ${attesi[eta].join(", ")}, tutti in vista e da 64 px, tre stelle, voce registrata`,
        esito.festa && esito.visti.map((v) => v.pezzi).join() === attesi[eta].join() && new Set(esito.visti.map((v) => v.disegno)).size === 5 &&
        esito.male === 0 && stelle === 3 && mute.length === 0 && uguali.length === 0 && errori() === 0,
        `pezzi ${esito.visti.map((v) => v.pezzi).join(",")}, fuori misura ${esito.male}, stelle ${stelle}${mute.length ? `, senza voce: ${mute.slice(0, 2).join(" | ")}` : ""}${uguali.length ? `, pezzi uguali in: ${uguali.join(", ")}` : ""}`);
      await ctx.close();
    }
  }

  // 2) Lo sbadato sceglie APPOSTA un pezzo sbagliato finché può: il pezzo non si
  //    posa, dopo due prove sullo stesso posto quello giusto dondola e finché
  //    dondola un altro tocco non conta come errore. Arriva alla festa con una stella.
  {
    const { ctx, pg, errori } = await apriPuzzle({ width: 390, height: 664 }, "eta=4");
    let aiuti = 0, posati = 0, contati = 0;
    for (let passi = 0; passi < 400; passi++) {
      const s = await statoZ(pg);
      if (s.festa) break;
      if (s.partita !== "gioca") { await pg.waitForTimeout(150); continue; }
      const sbagliato = s.liberi.find((k) => k !== s.posto);
      if (s.aiuto) {
        aiuti++;
        if (sbagliato !== undefined) {
          await pg.locator(`[data-pezzo="pezzo-${sbagliato}"]`).tap();
          await pg.waitForTimeout(80);
          const d = await statoZ(pg);
          if (d.erroriRound !== s.erroriRound || d.posto !== s.posto) contati++;
        }
        await pg.locator(`[data-pezzo="${s.aiuto}"]`).tap();
      } else if (sbagliato !== undefined) {
        await pg.locator(`[data-pezzo="pezzo-${sbagliato}"]`).tap();
        await pg.waitForTimeout(80);
        const d = await statoZ(pg);
        if (d.posto !== s.posto || d.liberi.length !== s.liberi.length) posati++;
      } else {
        await pg.locator(`[data-pezzo="pezzo-${s.posto}"]`).tap(); // l'ultimo pezzo: non si può sbagliare
      }
      await pg.waitForTimeout(80);
    }
    await pg.locator("[data-festa]").waitFor({ timeout: 8000 }).catch(() => {});
    const stelle = Number(await pg.locator("[data-stelle]").getAttribute("data-stelle").catch(() => 0));
    const detto = await dettoZ(pg);
    const mute = fuoriCopione(detto);
    ok("puzzle: lo sbadato arriva alla festa con l'aiuto; un pezzo sbagliato non si posa e con l'aiuto acceso non conta",
      stelle === 1 && aiuti >= 10 && posati === 0 && contati === 0 && mute.length === 0 && errori() === 0 &&
      detto.some((v) => v.testo === "Ti aiuto io: tocca il pezzo che si muove.") && detto.some((v) => v.testo === "Questo va in un altro posto. Riprova."),
      `stelle ${stelle}, aiuti ${aiuti}, posati per sbaglio ${posati}, contati con l'aiuto ${contati}${mute.length ? `, senza voce: ${mute.slice(0, 2).join(" | ")}` : ""}`);
    await ctx.close();
  }

  // 3) La partita dimostrativa arriva alla festa da sola.
  {
    const { ctx, pg, errori } = await apriPuzzle({ width: 390, height: 664 }, "demo=1&eta=3");
    const arrivata = await pg.locator("[data-festa]").waitFor({ timeout: 60000 }).then(() => true, () => false);
    ok("puzzle: la demo arriva alla festa", arrivata && errori() === 0);
    await ctx.close();
  }

  // 4) Tre tocchi nello stesso istante: sul primo pezzo ne posano uno solo,
  //    sull'ultimo non saltano un disegno. Poi «Ancora» riparte dal primo
  //    livello e porta per primi i tre disegni non ancora usciti (sono otto).
  {
    const { ctx, pg, errori } = await apriPuzzle({ width: 390, height: 664 }, "eta=5");
    const triplo = (k) => pg.evaluate((n) => { const p = document.querySelector(`[data-pezzo="pezzo-${n}"]`); p?.click(); p?.click(); p?.click(); }, k);
    const prima = [];
    let unoSolo = true, salti = 0;
    for (let passi = 0; passi < 200; passi++) {
      const s = await statoZ(pg);
      if (s.festa) break;
      if (s.partita !== "gioca") { await pg.waitForTimeout(150); continue; }
      if (!prima.includes(s.disegno)) { prima.push(s.disegno); if (s.round !== prima.length) salti++; }
      await triplo(s.posto);
      await pg.waitForTimeout(100);
      const d = await statoZ(pg);
      if (d.round === s.round && d.partita === "gioca" && d.posto !== s.posto + 1) unoSolo = false;
    }
    await pg.locator("[data-festa]").waitFor({ timeout: 8000 }).catch(() => {});
    ok("puzzle: tre tocchi nello stesso istante posano un pezzo solo e non saltano un disegno", unoSolo && salti === 0 && prima.length === 5 && errori() === 0, `disegni ${prima.length}, salti ${salti}`);
    await pg.getByRole("button", { name: "Ancora", exact: true }).tap();
    await pg.locator('[data-puzzle][data-round="1"][data-posto="0"]').waitFor({ timeout: 8000 }).catch(() => {});
    const ripartito = await statoZ(pg);
    const seconda = await giocaOnesta(pg);
    const dopo = seconda.visti.map((v) => v.disegno);
    const nuovi = dopo.filter((q) => !prima.includes(q));
    ok("puzzle: «Ancora» riparte dal primo livello e porta i tre disegni non ancora usciti", ripartito.round === 1 && ripartito.posto === 0 && !ripartito.festa && dopo.length === 5 && nuovi.length === 3, `prima: ${prima.join(", ")} · dopo: ${dopo.join(", ")}`);
    await ctx.close();
  }

  // 5) Le frasi del motore e dei disegni stanno identiche nel copione.
  {
    const motore = readFileSync("games/_engine/Puzzle.tsx", "utf8");
    const gioco = readFileSync("games/puzzle-facile/Game.tsx", "utf8");
    const nelMotore = [...motore.slice(motore.indexOf("FRASI_PUZZLE = {"), motore.indexOf("} as const")).matchAll(/"([^"]+)"/g)].map((m) => m[1]);
    const nomi = [...gioco.matchAll(/nome: "([^"]+)"/g)].map((m) => `Evviva! È ${m[1]}.`);
    const copionePuzzle = copioneZ.frasi["puzzle-facile"] ?? [];
    const tutte = [...nelMotore, ...nomi];
    ok("puzzle: le frasi del codice sono identiche a quelle del copione", nelMotore.length === 4 && nomi.length === 8 && tutte.length === copionePuzzle.length && tutte.every((f) => copionePuzzle.includes(f)), tutte.filter((f) => !copionePuzzle.includes(f)).join(" | "));
  }
}

await b.close();
if (servito) process.kill(-servito.pid);
process.exit(chiudi("giochi") ? 0 : 1);
