// Il pannello di Giorgia: l'ingresso è chiuso senza codice, e il «plugin»
// immagini trasforma una foto in WebP molto più leggeri, con i nomi giusti.
// Il codice di prova vale solo nel server delle verifiche (lib/directory/admin.ts).
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { apriBrowser, conServer, contatore, BASE, CODICE_ADMIN_PROVA } from "./comune.mjs";

const sharp = createRequire(import.meta.url)("sharp");
const servito = await conServer();
const { ok, chiudi } = contatore();

// 1. Senza codice valido: niente pannello, niente API.
const sbagliata = await fetch(`${BASE}/admin/codice-sbagliato-000000/immagini`).then((r) => r.text());
ok("immagini: codice sbagliato → pannello non disponibile", sbagliata.includes("Pannello non disponibile"));
const senza = await fetch(`${BASE}/api/admin/immagini`, { method: "POST", body: new FormData() });
ok("API immagini: 401 senza codice", senza.status === 401);

// 1-bis. /admin senza codice: il campo per incollare codice o link intero.
const ingresso = await fetch(`${BASE}/admin`).then(async (r) => [r.status, await r.text()]);
ok("/admin senza codice: pagina con il campo, noindex", ingresso[0] === 200 && ingresso[1].includes("data-codice-admin") && /noindex/.test(ingresso[1]));
{
  const b0 = await apriBrowser();
  const p0 = await b0.newPage({ viewport: { width: 390, height: 844 } });
  await p0.goto(`${BASE}/admin`, { waitUntil: "networkidle" });
  await p0.locator("[data-codice-admin]").fill(`https://giocamizi.it/admin/${CODICE_ADMIN_PROVA}/schede`);
  await p0.getByRole("button", { name: "Apri il pannello" }).click();
  await p0.waitForURL(`**/admin/${CODICE_ADMIN_PROVA}`, { timeout: 8000 }).catch(() => null);
  ok("/admin: incollando il link intero si apre il pannello", p0.url().endsWith(`/admin/${CODICE_ADMIN_PROVA}`) && !(await p0.content()).includes("Pannello non disponibile"));
  await b0.close();
}

// 2. Una foto vera del sito, rifatta PNG pesante (come quelle di ChatGPT).
const png = await sharp("public/immagini/bambino-gioca-numeri-in-cucina-1440.webp").png().toBuffer();

const browser = await apriBrowser();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, acceptDownloads: true });
await page.goto(`${BASE}/admin/${CODICE_ADMIN_PROVA}/immagini`, { waitUntil: "networkidle" });
ok("immagini: il pannello si apre col codice", await page.getByRole("heading", { name: "Ottimizza immagini" }).isVisible());
await page.getByLabel("Immagini da ottimizzare").setInputFiles([
  { name: "Foto Cucina.png", mimeType: "image/png", buffer: png },
  { name: "seconda.png", mimeType: "image/png", buffer: png },
]);
// La seconda va assegnata a una foto del sito: ritaglio e nomi dal registro.
await page.getByLabel("Foto del sito (facoltativo)").nth(1).selectOption("H-02");
await page.getByRole("button", { name: "Ottimizza le immagini" }).tap();
await page.locator("[data-voce='fatta']").nth(1).waitFor({ timeout: 60000 }).catch(() => null);
const fatte = await page.locator("[data-voce='fatta']").count();
const risparmio = Number(await page.locator("[data-risparmio]").getAttribute("data-risparmio").catch(() => "0"));
ok("immagini: due foto ottimizzate", fatte === 2, `${fatte}/2`);
ok("immagini: peso giù di oltre il 70%", risparmio > 70, `−${risparmio}%`);
ok("immagini: nomi puliti e varianti del sito",
  (await page.getByRole("button", { name: /^1440 px/ }).count()) === 2 && (await page.getByRole("button", { name: /^480 px/ }).count()) === 2);

const attesa = page.waitForEvent("download", { timeout: 10000 }).catch(() => null);
await page.getByRole("button", { name: "Scarica tutto (ZIP)" }).tap();
const zip = await attesa;
const dati = zip ? readFileSync(await zip.path()) : Buffer.alloc(0);
const testo = dati.toString("latin1");
ok("immagini: ZIP con i WebP e i nomi giusti",
  dati.subarray(0, 2).toString() === "PK" && testo.includes("foto-cucina.webp") && testo.includes("bambino-gioca-numeri-in-cucina-480.webp") && testo.includes("RIFF"));

// 3. Contatori delle schede: solo schede ed eventi veri; la scheda li manda.
const evento = (corpo) => fetch(`${BASE}/api/eventi`, { method: "POST", body: JSON.stringify(corpo) }).then((r) => r.status);
ok("eventi: scheda inventata rifiutata", (await evento({ scheda: "milano/non-esiste", evento: "vista" })) === 400);
ok("eventi: evento inventato rifiutato", (await evento({ scheda: "milano/il-nano-gigante", evento: "acquisto" })) === 400);
ok("eventi: scheda vera accettata", (await evento({ scheda: "milano/il-nano-gigante", evento: "vista" })) === 204);
const schedaPubblica = await fetch(`${BASE}/ludoteche/milano/il-nano-gigante`).then((r) => r.text());
ok("scheda pubblica: i contatti sono contati", schedaPubblica.includes('data-traccia="sito"') || schedaPubblica.includes('data-traccia="invito"'));

// 4. Le pagine del pannello: schede filtrabili, dettaglio, iscritti. In
// locale il database non conosce il codice di prova e Brevo non ha la
// chiave: si vedono i riquadri «da attivare», non errori.
await page.goto(`${BASE}/admin/${CODICE_ADMIN_PROVA}/schede`, { waitUntil: "networkidle" });
const tutte = Number(await page.locator("[data-schede]").getAttribute("data-schede"));
await page.goto(`${BASE}/admin/${CODICE_ADMIN_PROVA}/schede?citta=milano`, { waitUntil: "networkidle" });
const milano = Number(await page.locator("[data-schede]").getAttribute("data-schede"));
ok("pannello schede: elenco completo e filtro per città", tutte > 100 && milano > 0 && milano < tutte, `${milano}/${tutte}`);
const linkScheda = await page.locator(`a[href="/admin/${CODICE_ADMIN_PROVA}/schede/milano/il-nano-gigante"]`).count();
await page.goto(`${BASE}/admin/${CODICE_ADMIN_PROVA}/schede/milano/il-nano-gigante`, { waitUntil: "networkidle" });
ok("pannello scheda: dettaglio con traffico e ricerche Google",
  linkScheda > 0 &&
  (await page.getByRole("heading", { name: "Il Nano Gigante" }).count()) === 1 &&
  (await page.getByText("Ricerche Google che portano qui").count()) === 1);
await page.goto(`${BASE}/admin/${CODICE_ADMIN_PROVA}/iscritti`, { waitUntil: "networkidle" });
ok("pannello iscritti: si apre", (await page.getByRole("heading", { name: "Iscritti" }).count()) === 1);
const chiuse = await Promise.all(["schede", "iscritti", "schede/milano/il-nano-gigante"].map((p) =>
  fetch(`${BASE}/admin/codice-sbagliato-000000/${p}`).then((r) => r.text())));
ok("pannello: tutte le sezioni chiuse senza codice", chiuse.every((t) => t.includes("Pannello non disponibile") && !t.includes("Genitori iscritti") && !t.includes("visite ·")));

// 5. La fascia newsletter: in tutto il sito tranne dentro i giochi; senza
// la spunta del consenso non parte niente (mai spuntata in partenza).
await page.goto(`${BASE}/guide`, { waitUntil: "networkidle" });
const fascia = page.locator("#newsletter");
ok("newsletter: fascia presente nelle pagine", (await fascia.count()) === 1);
ok("newsletter: consenso non spuntato in partenza", !(await fascia.getByRole("checkbox").isChecked()));
let chiamate = 0;
page.on("request", (r) => { if (r.url().endsWith("/api/brevo")) chiamate++; });
await fascia.getByLabel("La tua email").fill("prova@esempio.it");
await fascia.getByRole("button", { name: "7", exact: true }).tap();
await fascia.getByRole("button", { name: "Sì, voglio la posta di Mizi" }).tap();
await page.waitForTimeout(400);
ok("newsletter: senza consenso non invia e lo dice", chiamate === 0 && (await fascia.getByRole("alert").isVisible()));
await page.goto(`${BASE}/giochi/salvadanaio/gioca`, { waitUntil: "networkidle" });
ok("newsletter: niente fascia dentro un gioco", (await page.locator("#newsletter").count()) === 0);
const piede = await fetch(`${BASE}/`).then((r) => r.text());
ok("piè di pagina: dati della società e quattro porte", piede.includes("04405500408") && piede.includes("REA") && (piede.match(/data-ai/g) ?? []).length >= 4);

// 6. Listing in stile Booking: filtri per esperienze, conteggi, indirizzo
// condivisibile; etichette del tipo di attività; «Cosa offre» nella scheda.
await page.goto(`${BASE}/ludoteche/milano`, { waitUntil: "networkidle" });
const risultati = async () => Number(await page.locator("[data-risultati]").getAttribute("data-risultati"));
const prima = await risultati();
// Filtri per il telefono (15/11/2026): «Filtri» apre un foglio dal basso che
// sta tutto nello schermo; le pillole si accendono e «Mostra N posti» chiude.
ok("listing: su telefono la ricerca è una riga sola, i filtri sono subito sotto",
  (await page.locator("[data-ricerca-compatta]").isVisible()) && (await page.locator("[data-apri-filtri]").boundingBox()).y < 760);
await page.locator("[data-apri-filtri]").tap();
const foglio = page.locator("[data-foglio-filtri] [role='dialog']");
const riquadro = await foglio.boundingBox();
ok("listing: il foglio dei filtri sta nello schermo, con «Mostra» in vista",
  riquadro && riquadro.y >= 0 && riquadro.y + riquadro.height <= 845 && (await page.locator("[data-mostra-risultati]").isVisible()) &&
  (await page.locator("[data-gruppo-filtri]").count()) >= 3);
await foglio.getByLabel(/Animazione inclusa/).check({ force: true });
await page.waitForTimeout(300);
const dopo = await risultati();
ok("listing: «Mostra N posti» dice quanti restano e chiude il foglio",
  (await page.locator("[data-mostra-risultati]").textContent()).includes(String(dopo)));
await page.locator("[data-mostra-risultati]").tap();
await page.waitForTimeout(200);
ok("listing: chiuso il foglio, «Filtri» mostra quanti sono accesi e la pillola rapida è accesa",
  (await page.locator("[data-foglio-filtri]").count()) === 0 && (await page.locator("[data-apri-filtri]").textContent()).includes("1") &&
  (await page.locator("[data-filtro-rapido='animazione']").getAttribute("aria-pressed")) === "true");
ok("listing: il filtro esperienze restringe i risultati", prima > dopo && dopo >= 1, `${dopo}/${prima}`);
ok("listing: il filtro finisce nell'indirizzo", page.url().includes("servizi=animazione"));
await page.goto(`${BASE}/ludoteche/milano?servizi=animazione`, { waitUntil: "networkidle" });
ok("listing: un link con i filtri li riapre", (await risultati()) === dopo);
ok("listing: etichette del tipo su ogni card", (await page.locator("[data-risultato] [data-etichetta-tipo]").count()) === dopo);
await page.locator("[data-salva]").first().tap();
await page.waitForTimeout(200);
ok("listing: il cuoricino salva e compare «Salvati»", (await page.getByRole("button", { name: /Salvati \(1\)/ }).count()) === 1);
await page.goto(`${BASE}/ludoteche`, { waitUntil: "networkidle" });
await page.getByRole("search").getByPlaceholder("In quale città?").fill("Milano");
await page.getByRole("search").getByRole("button", { name: "Cerca" }).tap();
await page.waitForURL(/\/ludoteche\/milano/, { timeout: 8000 }).catch(() => null);
ok("ricerca Cosa · Dove: porta al listing della città", page.url().endsWith("/ludoteche/milano"), page.url());
await page.goto(`${BASE}/ludoteche/milano/il-nano-gigante`, { waitUntil: "networkidle" });
ok("scheda: «Cosa offre» e domande da fare", (await page.locator("[data-cosa-offre]").count()) === 1 && (await page.getByText("Da chiedere al locale").count()) === 1);
ok("scheda: riga dei dati chiave, con «da chiedere» dove manca", (await page.locator("[data-dati-chiave]").count()) === 1 && (await page.locator("[data-dati-chiave]").getByText("da chiedere").count()) > 0);
ok("scheda: icone a tratto, niente emoji 3D nella scheda", (await page.locator('main img[src^="/icone/"]').count()) === 0);

// 7. Mappa: si carica solo al tocco (niente terze parti prima); ogni città
// ha le coordinate; il pannello delle posizioni si apre.
await page.goto(`${BASE}/feste`, { waitUntil: "networkidle" });
ok("mappa: nessuna mappa prima del tocco", (await page.locator(".leaflet-container").count()) === 0);
await page.locator("[data-apri-mappa]").first().tap();
await page.locator(".leaflet-container").waitFor({ timeout: 10000 }).catch(() => null);
ok("mappa: al tocco compare con le città", (await page.locator(".leaflet-marker-icon").count()) >= 40, `${await page.locator(".leaflet-marker-icon").count()} segnaposto`);
const feste = readFileSync("lib/directory/feste.ts", "utf8") + readFileSync("lib/directory/feste-2.ts", "utf8");
const coord = readFileSync("lib/directory/coordinate-citta.ts", "utf8");
const cittaSenza = [...feste.matchAll(/slug: ["']([a-z-]+)["']/g)].map((m) => m[1]).filter((c) => !coord.includes(`${c}:`) && !coord.includes(`"${c}":`));
ok("mappa: ogni città ha le coordinate", cittaSenza.length === 0, cittaSenza.join(" "));
// Ogni città ha anche la regione (REGIONE in lib/directory/directory.ts): serve a «Cerca per
// regione» nelle pagine categoria e all'indirizzo nei dati strutturati delle schede (1/1/2027:
// ne mancavano sei).
const regioni = readFileSync("lib/directory/directory.ts", "utf8").match(/export const REGIONE[^{]*\{([\s\S]*?)\n\};/)?.[1] ?? "";
const senzaRegione = [...feste.matchAll(/slug: ["']([a-z-]+)["']/g)].map((m) => m[1]).filter((c) => !regioni.includes(`${c}:`) && !regioni.includes(`"${c}":`));
ok("directory: ogni città ha la regione", senzaRegione.length === 0, senzaRegione.join(" "));
await page.goto(`${BASE}/admin/${CODICE_ADMIN_PROVA}/posizioni`, { waitUntil: "networkidle" });
ok("pannello posizioni: si apre", (await page.getByRole("button", { name: "Cerca le prossime 12 posizioni" }).count()) === 1);

await browser.close();
// Candidature: le attività si propongono da /aggiungi-attivita e arrivano nel pannello.
{
  const pagina = await fetch(`${BASE}/aggiungi-attivita`).then(async (r) => [r.status, await r.text()]);
  ok("aggiungi attività: pagina pubblica con canonical", pagina[0] === 200 && pagina[1].includes('rel="canonical" href="https://giocamizi.it/aggiungi-attivita"'));
  ok("aggiungi attività: c'è la categoria «Associazioni e laboratori»", pagina[1].includes("Associazioni e laboratori"));
  ok("aggiungi attività: categorie nuove e voce «Altro»",
    ["Fattorie didattiche e agriturismi", "Ristoranti e pizzerie per feste", "Animatori e feste a domicilio", "Corsi e sport per bambini", "Teatro e cinema per bambini", "Torte, palloncini e allestimenti", 'value="altro"'].every((t) => pagina[1].includes(t)));
  ok("footer: invito ad aggiungere un'attività su ogni pagina", pagina[1].includes("data-piede-attivita"));
  const sbagliato = await fetch(`${BASE}/admin/codice-sbagliato-000000/candidature`).then((r) => r.text());
  ok("candidature: senza codice → pannello non disponibile", sbagliato.includes("Pannello non disponibile"));
  // Pagamenti (docs/piano-ai-a-pagamento.md): il prezzo lo decide il server, serve chi paga, la firma del webhook è obbligatoria.
  const paga = (corpo) => fetch(`${BASE}/api/pagamenti/checkout`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(corpo) });
  ok("pagamenti: contributo inventato rifiutato", (await paga({ tipo: "regalo" })).status === 400);
  ok("pagamenti: 10 € senza accesso della mamma → 401", (await paga({ tipo: "mamma_anno" })).status === 401);
  ok("pagamenti: 2 € con link sbagliato → 401", (await paga({ tipo: "scheda", codice: "link-sbagliato-0000000000" })).status === 401);
  const rp = await paga({ tipo: "scheda", codice: "prova-attivita-locale-0000000000" }).then((r) => r.json());
  ok("pagamenti: 2 € dal link dell'attività porta al pagamento", typeof rp.url === "string" && rp.url.includes("/pagamento/"), JSON.stringify(rp));
  ok("pagamenti: webhook senza firma rifiutato", (await fetch(`${BASE}/api/stripe/webhook`, { method: "POST", body: "{}" })).status === 400);
  const bp = await apriBrowser();
  const pp = await bp.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await pp.goto(rp.url ?? `${BASE}/`, { waitUntil: "networkidle" });
  await pp.getByRole("link", { name: "Paga (finto)" }).tap().catch(() => null);
  await pp.locator("[data-pagamento]").waitFor({ timeout: 15000 }).catch(() => null);
  ok("pagamenti: ritorno dopo il pagamento di prova", (await pp.locator('[data-pagamento="ok"]').count()) === 1);
  const sporco = await fetch(`${BASE}/pagamento/annullato?ritorno=https://sito-esterno.example/`).then((r) => r.text());
  ok("pagamenti: niente ritorno verso siti esterni", !/href="https?:\/\/sito-esterno/.test(sporco) && sporco.includes('href="/profilo"'));
  await bp.close();
  // Ricerca con l'AI: gratis per tutti (27/11/2026), tracciata; nella copia di prova risponde senza AI.
  const cercaNo = await fetch(`${BASE}/api/cerca`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ domanda: "" }) });
  ok("cerca con l'AI: domanda vuota rifiutata", cercaNo.status === 400);
  const bc2 = await apriBrowser();
  const pc2 = await bc2.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await pc2.goto(`${BASE}/cerca`, { waitUntil: "networkidle" });
  await pc2.locator("#domanda-ai").fill("ludoteca per una festa a Milano");
  await pc2.getByRole("button", { name: "Cerca" }).tap();
  await pc2.locator("[data-risultati-ai], [data-errore-ricerca]").first().waitFor({ timeout: 30000 }).catch(() => null);
  ok("cerca con l'AI: risponde con pagine del sito", (await pc2.locator('[data-risultati-ai] a[href^="/"]').count()) > 0);
  await bc2.close();
  ok("ricerche AI nel pannello: senza codice → non disponibile", (await fetch(`${BASE}/admin/codice-sbagliato-000000/ricerche-ai`).then((r) => r.text())).includes("Pannello non disponibile"));
  const importaNo = await fetch(`${BASE}/admin/codice-sbagliato-000000/importa`).then((r) => r.text());
  ok("importa con l'AI: senza codice → pannello non disponibile", importaNo.includes("Pannello non disponibile"));
  const bi = await apriBrowser();
  const pi = await bi.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await pi.goto(`${BASE}/admin/${CODICE_ADMIN_PROVA}/importa`, { waitUntil: "networkidle" });
  await pi.locator("#cerca-scheda").fill("nano gig");
  await pi.getByRole("button", { name: /Il Nano Gigante/ }).tap();
  ok("importa con l'AI: scelta la scheda, compaiono i link da leggere", (await pi.getByText("2. Da dove leggere").count()) === 1);
  await pi.getByPlaceholder("https://sito-ufficiale.it").fill("https://www.esempio-non-esistente-giocamizi.it/");
  await pi.getByRole("button", { name: /Proponi la scheda/ }).tap();
  await pi.locator("[data-proposta]").waitFor({ timeout: 30000 }).catch(() => null);
  ok("importa con l'AI: risponde sempre (proposta, o errore leggibile se mancano rete o chiave)", (await pi.locator("[data-proposta]").count()) === 1);
  await pi.getByPlaceholder("https://sito-ufficiale.it").fill("https://prova.giocamizi.it/");
  await pi.getByRole("button", { name: /Proponi la scheda/ }).tap();
  await pi.getByText("3. Controlla").waitFor({ timeout: 15000 }).catch(() => null);
  ok("importa con l'AI: la proposta mostra i campi con la frase della fonte", (await pi.locator("[data-proposta] input[type=checkbox]").count()) >= 5);
  await pi.getByRole("button", { name: /Salva solo per l'attività/ }).tap();
  await pi.locator("[data-salvato]").waitFor({ timeout: 15000 }).catch(() => null);
  ok("importa con l'AI: salvata per l'attività", (await pi.locator("[data-salvato]").textContent().catch(() => ""))?.includes("già compilata"));
  await bi.close();

  const bc = await apriBrowser();
  const pc = await bc.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await pc.goto(`${BASE}/aggiungi-attivita`, { waitUntil: "networkidle" });
  await pc.locator("[data-campo=nome]").fill("Associazione Prova Bimbi");
  await pc.locator("[data-campo=categoria]").selectOption("associazioni-per-bambini");
  await pc.locator("[data-campo=citta]").fill("Milano");
  await pc.locator("[data-campo=descrizione]").fill("Laboratori creativi per bambini dai 4 ai 10 anni e feste di compleanno a tema con un educatore.");
  await pc.locator("[data-campo=referente]").fill("Maria Prova");
  await pc.locator("[data-campo=email]").fill("maria@esempio.it");
  // senza la spunta il browser ferma l'invio; si spunta e si manda
  await pc.locator("[data-spunta=conferma]").check();
  await pc.locator("[data-invia]").tap();
  await pc.locator("[data-candidatura-ok]").waitFor({ timeout: 8000 }).catch(() => null);
  ok("aggiungi attività: un'associazione nuova si propone", await pc.locator("[data-candidatura-ok]").isVisible());

  await pc.goto(`${BASE}/aggiungi-attivita`, { waitUntil: "networkidle" });
  await pc.getByText("La mia attività c'è già").tap();
  await pc.locator("[data-campo=cerca-scheda]").fill("attività che non esiste");
  ok("aggiungi attività: se non la trova, propone di aggiungerla", await pc.locator("[data-nessuna]").isVisible());
  await pc.locator("[data-campo=cerca-scheda]").fill("nano gigante");
  await pc.locator("[data-trovata='milano/il-nano-gigante']").tap();
  ok("aggiungi attività: la ricerca trova la scheda e la sceglie", (await pc.locator("[data-scheda-scelta]").textContent())?.includes("Il Nano Gigante"));
  await pc.locator("[data-campo=referente]").fill("Luca Titolare");
  await pc.locator("[data-campo=email]").fill("luca@esempio");
  await pc.locator("[data-spunta=conferma]").check();
  // email che il browser accetta ma il server no: l'errore si vede e i campi restano scritti
  await pc.locator("[data-invia]").tap();
  await pc.locator("[data-candidatura-errore]").waitFor({ timeout: 8000 }).catch(() => null);
  ok("aggiungi attività: dopo un errore quello che hai scritto resta lì",
    (await pc.locator("[data-candidatura-errore]").isVisible()) && (await pc.locator("[data-campo=referente]").inputValue()) === "Luca Titolare");
  await pc.locator("[data-campo=email]").fill("luca@esempio.it");
  await pc.locator("[data-invia]").tap();
  await pc.locator("[data-candidatura-ok]").waitFor({ timeout: 8000 }).catch(() => null);
  ok("aggiungi attività: il titolare di una scheda chiede l'accesso", (await pc.locator("[data-candidatura-ok]").textContent())?.includes("link personale"));

  await pc.goto(`${BASE}/admin/${CODICE_ADMIN_PROVA}/candidature`, { waitUntil: "networkidle" });
  ok("candidature: nel pannello arrivano tutte e due",
    (await pc.locator("[data-candidatura=nuova]").count()) >= 1 && (await pc.locator("[data-candidatura=accesso]").count()) >= 1);
  ok("candidature: l'accesso mostra il nome della scheda", (await pc.locator("[data-candidatura=accesso]").first().textContent()).includes("Il Nano Gigante"));
  ok("candidature: l'accesso ha «Manda il link personale» con l'email di chi ha scritto",
    (await pc.locator("[data-candidatura=accesso] [data-manda-link]").first().textContent().catch(() => ""))?.includes("luca@esempio.it"));
  await pc.locator("[data-candidatura=nuova] [data-accetta]").first().tap();
  await pc.waitForLoadState("networkidle");
  await pc.waitForTimeout(500);
  ok("candidature: «Accetta» la sposta nello storico", (await pc.locator("[data-storico]").first().textContent().catch(() => "")).includes("accettata"));

  await pc.goto(`${BASE}/ludoteche/milano/il-nano-gigante`, { waitUntil: "networkidle" });
  ok("scheda: «Gestisci la scheda» porta al modulo con la scheda già scelta", (await pc.locator("[data-cta-attivita]").getAttribute("href")) === "/aggiungi-attivita?scheda=milano%2Fil-nano-gigante");
  await pc.locator("[data-cta-attivita]").tap();
  await pc.locator("[data-scheda-scelta]").waitFor({ timeout: 8000 }).catch(() => null);
  ok("modulo: arrivando dalla scheda, la scheda è già scelta", (await pc.locator("[data-scheda-scelta]").textContent().catch(() => ""))?.includes("Il Nano Gigante"));
  await pc.goto(`${BASE}/ludoteche/milano`, { waitUntil: "networkidle" });
  ok("città: «Aggiungi o gestisci» porta al modulo", (await pc.locator("[data-cta-attivita]").getAttribute("href")) === "/aggiungi-attivita");
  await bc.close();
}

if (servito) process.kill(-servito.pid);
process.exit(chiudi("admin") ? 0 : 1);
