// Sbordi orizzontali: le pagine principali a 6 larghezze, col biglietto pieno.
import { apriBrowser, conServer, BASE, B_PIENO } from "./comune.mjs";

const PAGINE = [
  "/", "/natale/eventi/regione/veneto", "/unisci-i-puntini-da-stampare", "/foglie-da-colorare", "/giochi", "/guide", "/chi-siamo", "/libri", "/note-legali", "/privacy", "/accedi", "/metodo", "/perche-lo-facciamo", "/per-insegnanti", "/per-le-mamme", "/risorse-educative-bambini", "/risorse-educative-bambini/accento-cooperativa-sociale", "/la-tua-scheda/prova-risorsa-locale-000000000000", "/admin/prova-pannello-locale-0000/risorse", "/storie", "/guide/memorizzare-le-poesie", "/guide/calendario-dell-avvento-fai-da-te-con-i-bambini", "/guide/giochi-da-tavolo-cooperativi-per-bambini", "/guide/lettera-a-babbo-natale-come-scriverla-insieme-ai-bambini", "/guide/memoria-e-concentrazione", "/guide/bambino-non-sa-perdere", "/guide/imparare-a-contare", "/guide/frazioni-spiegate-ai-bambini", "/guide/paghetta-ai-bambini", "/guide/imparare-a-leggere-giocando", "/guide/roblox-e-sicuro-per-bambini", "/guide/minecraft-vs-roblox", "/guide/minecraft-per-bambini", "/guide/parental-control-roblox", "/guide/google-family-link", "/guide/tempo-di-utilizzo-iphone-ipad", "/guide/come-bloccare-acquisti-roblox", "/guide/disattivare-chat-roblox", "/guide/come-limitare-il-tempo-su-roblox", "/guide/come-limitare-il-tempo-sul-tablet-android", "/guide/figlio-che-non-vuole-spegnere-il-tablet-cosa", "/guide/pegi-spiegato-ai-genitori-cosa-significano-i-simboli", "/guide/giochi-da-tavolo-per-bambini-di-5-7", "/guide/brawl-stars-guida-per-mamme-che-non-lo", "/guide/brawl-stars-vs-fortnite", "/guide/fortnite-per-bambini", "/guide/dobble-regole-eta", "/guide/tablet-o-nintendo-switch-bambini", "/guide/bloccare-acquisti-in-app-bambini", "/guide/regole-videogiochi-bambini", "/guide/adopt-me-roblox-bambini", "/guide/brookhaven-roblox-bambini", "/guide/giochi-da-tavolo-per-bambini-di-8-10", "/guide/parental-control-nintendo-switch", "/guide/parental-control-roblox-minecraft", "/guide/lego-fortnite-bambini", "/guide/chat-vocale-videogiochi-bambini", "/guide/regali-natale-bambini-economici", "/guide/togliere-il-pannolino", "/guide/cosa-fare-con-i-bambini-a-natale", "/guide/uno-regole-bambini", "/guide/festa-di-compleanno-semplice", "/guide/giochi-bambini-giappone", "/guide/fattorie-didattiche-bambini", "/guide/sala-feste-bambini", "/guide/laboratori-per-bambini-weekend", "/coding", "/feste", "/feste/milano", "/ludoteche", "/ludoteche/milano", "/ludoteche/milano/il-nano-gigante", "/sale-feste/roma", "/feste/perugia", "/feste/foggia", "/feste/rimini", "/feste/monza", "/feste/trento", "/feste/vicenza", "/feste/bolzano", "/feste/piacenza", "/feste/novara", "/feste/arezzo", "/feste/udine", "/feste/cesena", "/feste/lecce", "/feste/treviso", "/feste/como", "/feste/varese", "/feste/lucca", "/feste/grosseto", "/feste/siracusa", "/feste/cremona", "/feste/cosenza", "/feste/caserta", "/feste/pozzuoli", "/feste/viterbo", "/giochi/cosa-manca", "/giochi/numeri-in-ordine", "/giochi/maggiore-minore-uguale", "/giochi/salvadanaio", "/giochi/salvadanaio/gioca", "/giochi/pizza-delle-frazioni", "/giochi/pizza-delle-frazioni/gioca", "/giochi/vesti-mizi", "/giochi/vesti-mizi/gioca", "/giochi/colora-con-mizi", "/giochi/colora-con-mizi/gioca", "/giochi/corsa-nella-piramide", "/giochi/corsa-nella-piramide/gioca", "/giochi/con-l-h-o-senza", "/giochi/con-l-h-o-senza/gioca", "/giochi/le-doppie", "/giochi/le-doppie/gioca", "/giochi/i-suoni-difficili/gioca?eta=7", "/giochi/mb-o-mp/gioca?eta=7", "/giochi/maggiore-minore-uguale/gioca?eta=7", "/giochi/numeri-in-ordine/gioca?eta=7", "/giochi/causa-ed-effetto/gioca?eta=7", "/giochi/le-parti-della-pianta/gioca?eta=7", "/giochi/le-foglie/gioca?eta=7", "/giochi/problemi-con-mizi/gioca?eta=7", "/giochi/decine-e-unita/gioca?eta=7", "/giochi/il-numero-prima-e-dopo/gioca?eta=7", "/giochi/piu-e-meno/gioca?eta=7", "/giochi/labirinto-dei-tesori", "/giochi/labirinto-dei-tesori/gioca?eta=8", "/giochi/eta/9-anni", "/admin", "/aggiungi-attivita", "/fattorie-didattiche", "/fattorie-didattiche/reggio-emilia", "/ristoranti-per-bambini", "/animatori-per-feste", "/feste/trapani", "/feste/savona", "/feste/busto-arsizio", "/feste/carpi", "/feste/imola", "/feste/pordenone", "/feste/sesto-san-giovanni", "/feste/altamura", "/feste/aprilia", "/feste/vigevano", "/feste/benevento", "/feste/fiumicino", "/feste/forli", "/feste/ancona", "/feste/la-spezia", "/feste/catanzaro", "/feste/pisa", "/feste/asti", "/feste/pavia", "/feste/ragusa", "/feste/casoria", "/feste/pomezia", "/feste/rovigo", "/feste/collegno", "/feste/biella", "/feste/gorizia", "/feste/segrate", "/feste/monfalcone", "/feste/bassano-del-grappa", "/feste/thiene", "/feste/fano", "/feste/pesaro", "/feste/pescara", "/feste/sassari", "/feste/cuneo", "/feste/terni", "/feste/mantova", "/feste/lecco", "/parchi-all-aperto/lucca/parco-di-pinocchio", "/guide/inglese-per-bambini", "/parchi-avventura/rovereto/acropark-alpe-cimbra", "/tabelline/tabellina-del-7", "/tabelline/tabellina-dell-8", "/genitori/sotto-pressione", "/giochi/album", "/giochi/memory-animali/gioca?eta=5", "/associazioni-per-bambini", "/corsi-per-bambini", "/iscrizione-confermata?t=codice-di-prova-non-valido-0000000000000000000", "/admin/prova-pannello-locale-0000/candidature", "/profilo", "/admin/prova-pannello-locale-0000/schede", "/admin/prova-pannello-locale-0000/schede/milano/il-nano-gigante", "/admin/prova-pannello-locale-0000/iscritti", "/admin/prova-pannello-locale-0000/immagini", "/admin/prova-pannello-locale-0000/social", "/admin/prova-pannello-locale-0000/posizioni", "/admin/prova-pannello-locale-0000/importa", "/sale-feste/milano/festavventura", "/biglietti/biglietti-compleanno-da-colorare", "/biglietti/crea?variante=colorare", "/termini-attivita", "/la-tua-scheda/link-di-prova-non-valido-000", "/la-tua-scheda/prova-attivita-locale-0000000000", "/biglietti", "/biglietti/inviti-compleanno-natale", "/natale", "/natale/letterina-babbo-natale", "/natale/biglietti-di-natale", "/natale/auguri-di-buon-anno", "/biglietti/crea?tipo=auguri&tema=capodanno", "/natale/eventi", "/natale/disegni-da-colorare", "/natale/biglietti-di-natale-da-colorare", "/disegni-da-colorare", "/passaparola", "/natale/eventi/napoli", "/natale/eventi/arezzo", "/biglietti/crea?tipo=auguri&tema=natale", "/giochi/eta/5-anni", `/biglietti/crea?b=${B_PIENO}`, "/biglietti/kit-festa", `/biglietti/kit-festa?b=${B_PIENO}`, `/biglietti/vedi?b=${B_PIENO}`, "/risorse-educative-bambini/scuole-paritarie-infanzia-primaria", "/risorse-educative-bambini/scuole-paritarie-infanzia-primaria/torino", "/risorse-educative-bambini/blog-per-genitori", "/risorse-educative-bambini/maestra-giulia", "/come-reclamare-la-scheda", "/tutorial", "/tutorial/come-reclamare-la-scheda", "/tutorial/ciao-sono-mizi", "/tutorial/la-letterina-a-babbo-natale", "/tutorial/gli-eventi-di-natale", "/parchi-acquatici", "/parchi-acquatici/roma", "/musei-per-bambini/trento", "/musei-per-bambini/bolzano", "/parchi-acquatici/roma/hydromania", "/parchi-avventura/firenze/parco-avventura-il-gigante",
  "/pagamento/annullato", "/cerca", "/admin/prova-pannello-locale-0000/ricerche-ai", "/pagamento/prova?tipo=scheda",
];
const LARGHEZZE = [340, 375, 414, 768, 1024, 1440];

const servito = await conServer();
const b = await apriBrowser();
let problemi = 0;
for (const larghezza of LARGHEZZE) {
  const p = await b.newPage({ viewport: { width: larghezza, height: 900 } });
  for (const percorso of PAGINE) {
    // Pagina caricata, poi al massimo 5 s di quiete: i prefetch dei link in
    // sottofondo (es. /risorse-educative-bambini nel footer, che sul server di
    // prova a volte non risponde) non c'entrano col layout e non devono bloccare.
    await p.goto(BASE + percorso, { waitUntil: "load" });
    await p.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
    await p.waitForTimeout(350);
    const brutti = await p.evaluate(() => {
      const fuori = [];
      const op = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      if (op > 1) fuori.push(`PAGINA overflow-x ${op}px`);
      for (const el of document.querySelectorAll("a, button, span, p, h1, h2, h3, div, li, dt, dd, label, img")) {
        if (getComputedStyle(el).overflowX !== "visible") continue;
        const extra = el.scrollWidth - el.clientWidth;
        if (extra > 2 && el.clientWidth > 0)
          fuori.push(`X+${extra}px <${el.tagName.toLowerCase()}> "${(el.textContent || "").trim().slice(0, 40)}"`);
      }
      return [...new Set(fuori)].slice(0, 5);
    });
    if (brutti.length) {
      problemi += brutti.length;
      console.log(`--- ${larghezza}px ${percorso.split("?")[0]}`);
      brutti.forEach((e) => console.log("   ", e));
    }
  }
  await p.close();
}
await b.close();
if (servito) process.kill(-servito.pid);
console.log(problemi ? `sbordi: ${problemi} PROBLEMI` : "sbordi: pulito");
process.exit(problemi ? 1 : 0);
