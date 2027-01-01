/**
 * I «Giochi per le mamme» (gennaio 2027): giochi per adulti, fuori dal registro
 * dei giochi dei bambini (games/registry.ts) e dall'album di Mizi.
 *
 * «Una giornata da mamma» ha la sua scheda in giornata-mamma.ts e la sua pagina.
 * Gli altri tre stanno qui: una voce = una pagina in /genitori/<slug>, la carta
 * in /per-le-mamme, la sitemap e llms.txt. Lo schermo di gioco è uno solo,
 * public/arcade/giorgia-arcade/ (noindex): l'àncora dice quale gioco aprire.
 */
import { GIORNATA } from "@/lib/famiglia/giornata-mamma";

export interface GiocoMamme {
  slug: string;
  titolo: string;
  titoloSeo: string;
  descrizione: string;
  /** Due righe per la carta in /per-le-mamme. */
  testo: string;
  ancora: string;
  alt: string;
  introduzione: string;
  comandi: string;
  /** Una riga in più sotto i comandi, quando serve dirla. */
  nota?: string;
  condividi: string;
  domande: { domanda: string; risposta: string }[];
}

const GRATIS = {
  domanda: "Si paga o bisogna iscriversi?",
  risposta: "No. Si gioca subito dal telefono o dal computer, gratis e senza iscrizione. Record e progressi restano solo sul tuo dispositivo.",
};

export const GIOCHI_MAMME: GiocoMamme[] = [
  {
    slug: "christmas-edition",
    titolo: "Christmas Edition",
    titoloSeo: "Gioco di Natale per adulti: Christmas Edition",
    descrizione: "Un gioco di Natale gratis per adulti: mezza donna e mezza maialina, si corre e si salta per sopravvivere ai cenoni.",
    testo: "Mezza Giorgia, mezza maialina: corri, salta e schiaccia i panettoni finché dura il Natale.",
    ancora: "natale",
    alt: "Christmas Edition: Giorgia, metà maialina con il cappello di Natale, salta sopra un panettone nel paese innevato",
    introduzione:
      "Mezza Giorgia, mezza maialina, con la codina a ricciolo e le calze a righe. Si scappa dai cenoni in un paese innevato, dal 24 dicembre al 7 gennaio: si corre sempre più veloce, e più si salta in alto più punti si fanno.",
    comandi:
      "Basta un dito: tieni premuto per saltare più in alto, tocca ancora mentre sei in aria per la culata che schiaccia panettoni, pandori e torroni. Il pacco regalo ti lancia in cielo, il fumetto «NO» ti salva da un assaggio. La nonna col vassoio non si schiaccia: si salta. Dal computer si usa la barra spaziatrice.",
    condividi: "Un gioco per chi ha appena finito i cenoni: si salta sui panettoni. Io sono arrivata alla Befana, tu?",
    domande: [
      {
        domanda: "Che gioco è Christmas Edition?",
        risposta:
          "È un gioco gratuito di corsa e salti, in stile sala giochi anni Novanta. Si scappa dai cibi di Natale, dal cenone della vigilia fino a dopo l'Epifania, e si fanno punti saltando in alto.",
      },
      {
        domanda: "È un gioco per bambini?",
        risposta: "È una parodia pensata per i grandi. Per i bambini ci sono i giochi di Mizi, divisi per età.",
      },
      GRATIS,
    ],
  },
  {
    slug: "giorgia-vs-the-world",
    titolo: "Giorgia vs the World",
    titoloSeo: "Gioco per mamme che lavorano: Giorgia vs the World",
    descrizione: "Un picchiaduro gratis per adulti: dieci boss da ufficio, dall'Excel immortale alla riunione infinita, da mandare al tappeto.",
    testo: "Dieci boss da ufficio: l'Excel immortale, la riunione infinita, le 300 email. A pugni e calci.",
    ancora: "boss",
    alt: "Giorgia vs the World: Giorgia dà un calcio all'Excel immortale, un avversario in giacca verde con un foglio di calcolo al posto della testa",
    introduzione:
      "Un picchiaduro in stile sala giochi anni Novanta per chi lavora e ha una casa che aspetta. Gli avversari sono l'Excel immortale, il cliente del «piccolo cambio», le 300 email, la riunione infinita. Il boss finale è il tempo.",
    comandi:
      "Sul telefono ci sono le frecce e cinque tasti: due pugni, due calci e lo speciale, che si usa quando la barra viola è piena. Dal computer bastano le frecce, A e S per i pugni, Z e X per i calci, la barra spaziatrice per lo speciale. I dieci livelli sono tutti aperti.",
    nota: "I personaggi e i dialoghi sono inventati. Alcuni colpi speciali portano il nome delle aziende di Giorgia Palazzo, che ha ideato il gioco e Giocamizi.",
    condividi: "Ho trovato un gioco dove si prende a calci la riunione infinita. Serviva.",
    domande: [
      {
        domanda: "Che gioco è Giorgia vs the World?",
        risposta:
          "È un picchiaduro gratuito per adulti, in stile sala giochi anni Novanta. Si affrontano dieci boss che chi lavora conosce bene, come l'Excel immortale e la riunione infinita, con dialoghi ironici prima di ogni sfida.",
      },
      {
        domanda: "È adatto ai bambini?",
        risposta: "No, è pensato per i grandi: ci sono pugni e calci da cartone animato e battute sul lavoro. Per i bambini ci sono i giochi di Mizi.",
      },
      GRATIS,
    ],
  },
  {
    slug: "la-corsa-verso-casa",
    titolo: "La corsa verso casa",
    titoloSeo: "Gioco di corsa per mamme: la corsa verso casa",
    descrizione: "Un gioco di corsa gratis per adulti: la recita è alle 18 e sono le 17:40. Si corre sui tetti saltando email e riunioni.",
    testo: "La recita è alle 18 e sono le 17:40. Si corre sui tetti, saltando email e riunioni.",
    ancora: "corsa",
    alt: "La corsa verso casa: Giorgia corre e salta sui tetti al tramonto, sopra una busta con 987 email",
    introduzione:
      "Ore 17:40, la recita è alle 18. Si esce dall'ufficio e si corre sui tetti della città fino a casa, saltando le email e le riunioni dell'ultimo minuto. Una partita dura un paio di minuti.",
    comandi: "Si tocca lo schermo per saltare, due volte per il doppio salto. Dal computer si usa la barra spaziatrice.",
    condividi: "La recita è alle 18 e sono le 17:40: il gioco della mia vita.",
    domande: [
      {
        domanda: "Che gioco è La corsa verso casa?",
        risposta: "È un gioco gratuito di corsa per adulti: si salta da un tetto all'altro evitando email e riunioni, per arrivare a casa in tempo.",
      },
      {
        domanda: "Quanto dura una partita?",
        risposta: "Un paio di minuti, il tempo di un caffè. Se ti fermi a metà puoi mettere in pausa.",
      },
      GRATIS,
    ],
  },
];

export const percorsoGiocoMamme = (g: GiocoMamme) => `/genitori/${g.slug}`;
export const schermoGiocoMamme = (g: GiocoMamme) => `/arcade/giorgia-arcade/index.html#${g.ancora}`;
export const anteprimaGiocoMamme = (g: GiocoMamme) => `/arcade/giorgia-arcade/anteprima-${g.slug}.webp`;

/** Le carte di «Giochi per le mamme», nell'ordine in cui si vedono. */
export const CARTE_GIOCHI_MAMME = [
  {
    percorso: GIORNATA.percorso as string,
    titolo: GIORNATA.titolo as string,
    anteprima: GIORNATA.anteprima as string,
    testo: "Dieci livelli dalla colazione alla nanna, tutti aperti: scegli da dove cominciare, oppure fatti dare un livello a caso.",
    alt: "Il gioco Una giornata da mamma: la mamma salta al supermercato con la sua piccola assistente",
  },
  ...GIOCHI_MAMME.map((g) => ({
    percorso: percorsoGiocoMamme(g),
    titolo: g.titolo,
    anteprima: anteprimaGiocoMamme(g),
    testo: g.testo,
    alt: g.alt,
  })),
];
