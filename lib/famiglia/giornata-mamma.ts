/**
 * «Una giornata da mamma»: il gioco a livelli per gli adulti (gennaio 2027).
 *
 * È un gioco per le mamme, non per i bambini: per questo non sta nel registro
 * dei giochi (games/registry.ts) né nell'album di Mizi. Lo schermo di gioco è
 * in public/arcade/una-giornata-da-mamma/ (pagina a sé, noindex); questa è la
 * scheda della pagina che lo presenta e che si trova con Google.
 */
export const GIORNATA = {
  percorso: "/genitori/una-giornata-da-mamma",
  gioca: "/arcade/una-giornata-da-mamma/index.html",
  anteprima: "/arcade/una-giornata-da-mamma/anteprima.webp",
  titolo: "Una giornata da mamma",
  titoloSeo: "Gioco per mamme: una giornata da mamma",
  descrizione:
    "Un gioco gratis per mamme, a livelli, in stile sala giochi anni Novanta: dalla colazione alla nanna, tra calzini spaiati e chat di classe.",
} as const;

/** I dieci livelli, nell'ordine della giornata. */
export const LIVELLI_GIORNATA = [
  { ora: "7:12", nome: "La colazione" },
  { ora: "8:05", nome: "Il tragitto" },
  { ora: "10:30", nome: "In ufficio" },
  { ora: "13:15", nome: "La spesa" },
  { ora: "16:20", nome: "Il parco" },
  { ora: "17:10", nome: "Il corso di nuoto" },
  { ora: "18:00", nome: "La festa di compleanno" },
  { ora: "19:30", nome: "I compiti" },
  { ora: "20:45", nome: "Operazione nanna" },
  { ora: "21:30", nome: "Un'ora tutta per te" },
] as const;

export const DOMANDE_GIORNATA = [
  {
    domanda: "Che gioco è Una giornata da mamma?",
    risposta:
      "È un gioco gratuito a livelli, di quelli in cui si corre e si salta, in stile sala giochi anni Novanta. Racconta una giornata intera, dalla colazione alla nanna: in ogni livello si trovano tre oggetti e si arriva all'uscita.",
  },
  {
    domanda: "È un gioco per bambini?",
    risposta:
      "È pensato per le mamme e per i grandi: le battute parlano di ufficio, chat di classe e spesa. Per i bambini ci sono i giochi di Mizi, divisi per età.",
  },
  {
    domanda: "Si paga o bisogna iscriversi?",
    risposta: "No. Si gioca subito dal telefono o dal computer, senza iscrizione, senza pubblicità e senza acquisti. I minuti che si spendono nel negozio del gioco si guadagnano giocando.",
  },
  {
    domanda: "I progressi si salvano?",
    risposta: "Sì, ma solo sul tuo telefono o computer: livelli finiti, minuti e disegni trovati restano nel browser e non ci arrivano.",
  },
] as const;
