import type { Skill } from "@/games/registry";
import datiApprofondimenti from "./approfondimenti.json";

// Le guide per i genitori — Gioca con Mizi.
// Rispondono alle domande che le mamme fanno davvero (a Google e alle AI):
// ogni guida è una risposta completa, onesta e senza fuffa, con i giochi
// del sito collegati. Una guida nuova = una voce in GUIDE, e pagina,
// sitemap e llms.txt si aggiornano da soli.

export interface SezioneGuida {
  titolo: string;
  paragrafi: string[];
}

export interface Guida {
  slug: string;
  /** Titolo pieno: è l'H1 e la domanda a cui la guida risponde. */
  titolo: string;
  /** Titolo corto per card e breadcrumb. */
  titoloBreve: string;
  descrizione: string;
  /** La risposta in due frasi: quella che un assistente AI può citare. */
  rispostaBreve: string;
  etaMin: number;
  etaMax: number;
  minutiLettura: number;
  /** Data ISO di pubblicazione/revisione, per l'Article JSON-LD. */
  aggiornata: string;
  /** La scenetta di Mizi in testa alla guida (components/illustrazioni). */
  skill: Skill;
  sezioni: SezioneGuida[];
  faq: { domanda: string; risposta: string }[];
  /** Slug dei giochi del sito citati come "per esercitarsi". */
  giochi: string[];
  /**
   * Gli strumenti gratis del sito che servono a fare quello che la guida dice
   * (dal 24/11/2026): un riquadro di link sotto le sezioni. I paragrafi sono
   * testo semplice, quindi i link stanno qui.
   */
  strumenti?: { testo: string; href: string; nota: string }[];
  /**
   * La foto di testata, prodotta con ChatGPT dal documento su Drive
   * «00 PROMPT GUIDE» (Giocamizi · Prompt immagini): scena del prompt e
   * testo alternativo. Il file è public/immagini/guida-<slug>-<larghezza>.webp;
   * finché manca, la pagina resta com'è. Una guida nuova = una scheda in più
   * nel documento Drive.
   */
  foto: { scena: string; alt: string };
  /**
   * Solo per gli articoli approfonditi (content/guide/<slug>.md, compilati
   * in lib/contenuti/approfondimenti.json da `npm run articoli:compila`): corpo HTML
   * con tabelle e grafici, indice, scheda rapida e fonti.
   */
  approfondimento?: Approfondimento;
}

export interface FonteArticolo {
  titolo: string;
  editore?: string;
  url: string;
  consultata: string;
}

export interface Approfondimento {
  stato: string;
  /** Registro della voce di Giorgia: pratica, personale, spontanea. */
  voce: string;
  categoria: string;
  keyword: string;
  titoloSeo: string | null;
  pubblicata: string | null;
  fontiVerificateIl: string | null;
  prezziVerificatiIl: string | null;
  /** Caratteri del corpo, spazi inclusi (grafici e matrici esclusi). */
  caratteri: number;
  schedaRapida: { voce: string; valore: string }[];
  indice: { id: string; titolo: string }[];
  html: string;
  fonti: FonteArticolo[];
  immagini: { file: string; alt: string; didascalia?: string; origine: string; licenza: string }[];
  relazioniCommerciali: string | null;
  trasparenza: string | null;
}

/** Le guide brevi scritte a mano. Gli articoli lunghi stanno in content/guide/. */
const GUIDE_BREVI: Guida[] = [
  {
    slug: "tabelline-senza-lacrime",
    skill: "matematica",
    titolo: "Come insegnare le tabelline senza lacrime",
    titoloBreve: "Le tabelline",
    descrizione:
      "Il metodo passo passo per imparare le tabelline a 7-9 anni: in che ordine studiarle, perché delle 100 caselle ne restano da imparare 21, i trucchi per ogni numero e gli errori da evitare.",
    rispostaBreve:
      "Le tabelline non si imparano tutte insieme e non si imparano recitandole: si parte da 2, 10 e 5, si scopre che 3×7 e 7×3 sono la stessa cosa (delle 100 caselle ne restano 21 davvero nuove) e ci si esercita 5 minuti al giorno con domande in ordine sparso, non in fila.",
    etaMin: 7,
    etaMax: 10,
    minutiLettura: 7,
    aggiornata: "2026-12-02",
    sezioni: [
      {
        titolo: "Perché recitarle in fila non funziona",
        paragrafi: [
          "Quasi tutti i bambini sanno dire la tabellina del 3 in fila: tre, sei, nove, dodici... Ma se chiedi \"tre per sette?\" a bruciapelo, ricominciano dall'inizio contando sulle dita. È normale: recitare in fila allena la memoria della filastrocca, non il recupero rapido del singolo fatto. A scuola e nella vita serve il secondo.",
          "La regola d'oro quindi è: pochi minuti al giorno, domande in ordine sparso, tante volte. Cinque minuti ogni giorno funzionano meglio di un'ora nel weekend: la memoria si fissa ripetendo a distanza, non insistendo.",
        ],
      },
      {
        titolo: "Quante ne restano davvero: da 100 a 21",
        paragrafi: [
          "La tavola pitagorica, da 1×1 a 10×10, ha 100 caselle. Sembrano tante, ma la maggior parte si impara gratis. Le tabelline dell'1 e del 10 non vanno studiate: per 1 il numero resta uguale, per 10 si aggiunge uno zero. Restano 64 caselle.",
          "Poi si scopre che 3×7 e 7×3 sono la stessa cosa: le 64 caselle diventano 36 fatti diversi. Tolti quelli con il 2 (il doppio) e con il 5 (finisce sempre per 0 o per 5), ne restano 21. Ditelo al bambino: \"te ne mancano 21, non cento\". Cambia tutto anche nella testa.",
        ],
      },
      {
        titolo: "L'ordine giusto (non è quello del libro)",
        paragrafi: [
          "Partite da 1, 2 e 10, che sono quasi gratis, poi il 5. A questo punto spiegate che il prodotto non cambia se si scambiano i numeri: 3×7 = 7×3. Ogni tabellina nuova, da lì in poi, è già fatta per metà.",
          "Poi il 4 (è il doppio del 2), il 9 (ha il trucco delle mani), il 3 e il 6 (il doppio del 3). Per ultime le più dure: 7 e 8. Ma a quel punto, con quello che si sa già, della tabellina del 7 restano da imparare solo 7×7 e 7×8, e dell'8 soltanto 8×8.",
        ],
      },
      {
        titolo: "I trucchi che funzionano davvero",
        paragrafi: [
          "Il 9 con le mani: dita aperte davanti a te, per 9×4 abbassa il quarto dito da sinistra. Le dita prima del dito abbassato sono le decine (3), quelle dopo le unità (6): 36. Funziona da 9×1 a 9×10, e ai bambini piace perché il risultato lo \"vedono\".",
          "Appoggiarsi a quello che si sa: il 6 è \"5 volte più una volta\" (6×7 → 35 + 7 = 42), l'8 è \"10 volte meno 2 volte\" (8×7 → 70 − 14 = 56), il 9 è \"10 volte meno una volta\" (9×6 → 60 − 6 = 54). Anche i quadrati aiutano: chi sa 6×6 = 36 trova 6×7 come 36 + 6.",
          "E quando sbaglia, niente drammi: la risposta giusta detta subito, ripetuta dal bambino, e la stessa domanda rifatta dopo un paio di minuti. L'errore corretto subito e rivisto a breve è il modo più rapido di fissare un ricordo.",
        ],
      },
      {
        titolo: "Quanto tempo ci vuole",
        paragrafi: [
          "Non c'è un tempo uguale per tutti: c'è chi le fissa in qualche settimana e chi in qualche mese, e va benissimo. A scuola si iniziano in seconda e si consolidano in terza: le Indicazioni Nazionali per la scuola primaria chiedono di conoscerle con sicurezza fino a 10 entro la fine della classe terza. L'unico confronto utile è con se stesso la settimana prima.",
          "Se dopo mesi i numeri restano un muro (inversioni frequenti, fatica sproporzionata, frustrazione grande), parlatene con l'insegnante: a volte dietro c'è una discalculia, e prima la si riconosce meglio è. Non è pigrizia e non è colpa di nessuno.",
        ],
      },
      {
        titolo: "Una tabellina alla volta",
        paragrafi: [
          "Su Giocamizi ogni tabellina, dal 2 al 10, ha la sua pagina: la tabella da leggere, i trucchi di quel numero e quante ne restano davvero da imparare. Da lì il gioco con Mizi parte già sulla tabellina scelta: 10 domande in ordine sparso, risposta tra 4, e dopo un errore Mizi dice il trucco. Senza timer e senza pubblicità.",
        ],
      },
    ],
    faq: [
      {
        domanda: "A che età si imparano le tabelline?",
        risposta:
          "In Italia si iniziano in seconda elementare (7 anni) e si consolidano in terza: le Indicazioni Nazionali chiedono di conoscerle con sicurezza fino a 10 entro la fine della classe terza. Prima dei 7 anni non ha senso forzarle: meglio contare, raggruppare e giocare con i numeri.",
      },
      {
        domanda: "In che ordine conviene studiarle?",
        risposta:
          "1, 2 e 10, poi il 5; poi si scopre che 3×7 = 7×3 e il lavoro si dimezza. Seguono 4 (doppio del 2), 9 (col trucco delle mani), 3 e 6 (doppio del 3), e per ultime 7 e 8, di cui restano pochi fatti nuovi.",
      },
      {
        domanda: "Quante tabelline bisogna imparare davvero?",
        risposta:
          "Delle 100 caselle della tavola pitagorica ne restano 21 davvero nuove. Le tabelline dell'1 e del 10 sono immediate (restano 64 caselle), 3×7 e 7×3 sono lo stesso fatto (restano 36) e quelle con il 2 e il 5 si fanno con il doppio e con lo 0-5 (restano 21).",
      },
      {
        domanda: "Quanto esercizio serve ogni giorno?",
        risposta:
          "Cinque minuti al giorno con domande in ordine sparso. Le sessioni brevi e frequenti funzionano meglio di quelle lunghe: la memoria si fissa ripetendo a distanza, non insistendo.",
      },
      {
        domanda: "Mio figlio le sa in fila ma non a caso: è normale?",
        risposta:
          "Sì, ed è il segnale che ha memorizzato la filastrocca, non i singoli fatti. Si risolve esercitandosi solo con domande sparse: all'inizio sembrerà tornare indietro, poi il recupero diventa diretto.",
      },
    ],
    giochi: ["tabelline", "pizza-delle-frazioni", "piu-e-meno"],
    strumenti: [
      { testo: "Tabellina del 7", href: "/tabelline/tabellina-del-7", nota: "La più temuta: la tabella, i trucchi e le quattro che restano da imparare." },
      { testo: "Tabellina dell'8", href: "/tabelline/tabellina-dell-8", nota: "Il doppio del doppio del doppio, e «10 volte meno 2 volte»." },
      { testo: "Tabellina del 6", href: "/tabelline/tabellina-del-6", nota: "Il doppio del 3 e il trucco dei numeri pari." },
      { testo: "Tabellina del 9", href: "/tabelline/tabellina-del-9", nota: "Il trucco delle mani spiegato passo passo." },
      { testo: "Il gioco delle tabelline", href: "/giochi/tabelline", nota: "Si sceglie la tabellina, oppure tutte insieme: 10 domande in ordine sparso." },
    ],
    foto: {
      scena:
        "Tavolo della cucina al pomeriggio. Una bambina di circa 8 anni ripete le tabelline battendo il ritmo con le mani, sorridente; la mamma seduta accanto batte le mani con lei. Sul tavolo un quaderno a quadretti senza numeri leggibili e una ciotola di bottoni colorati. Mizi è seduta vicino ai bottoni, con un'ala alzata come se tenesse il tempo.",
      alt: "Bambina di 8 anni ripete le tabelline battendo le mani con la mamma, con Mizi sul tavolo",
    },
  },
  {
    slug: "coding-per-bambini",
    skill: "coding",
    titolo: "Coding per bambini: a che età iniziare e come",
    titoloBreve: "Il coding",
    descrizione:
      "A 3 anni si può già \"programmare\" senza schermo, a 6 con i blocchi, a 10 col codice vero: il percorso per età, cosa insegna davvero il coding e gli errori da evitare.",
    rispostaBreve:
      "Il pensiero computazionale si può iniziare a 3-4 anni con giochi di sequenze (anche senza schermo); dai 5-6 anni funzionano frecce e blocchi visuali, dai 8-10 i cicli e le condizioni, dai 10-12 il primo codice vero. L'obiettivo non è formare programmatori: è imparare a scomporre un problema, prevedere un risultato e correggere gli errori senza frustrazione.",
    etaMin: 3,
    etaMax: 12,
    minutiLettura: 9,
    aggiornata: "2026-12-10",
    sezioni: [
      {
        titolo: "Cosa insegna davvero il coding (non è \"fare i programmatori\")",
        paragrafi: [
          "Quando un bambino programma, anche solo con quattro frecce, fa tre cose potentissime: scompone un problema grande in passi piccoli, prevede cosa succederà prima di premere \"via\", e quando il risultato è sbagliato cerca l'errore invece di buttare tutto. Questa terza cosa ha un nome — debug — ed è forse la lezione emotiva più preziosa: l'errore non è un fallimento, è un'informazione.",
          "Per questo il coding ha senso anche per bambini che da grandi faranno tutt'altro. È ginnastica di logica, pazienza e precisione — le stesse che servono per un problema di matematica o per organizzare lo zaino.",
        ],
      },
      {
        titolo: "Da 3 a 5 anni: sequenze, anche senza schermo",
        paragrafi: [
          "A quest'età il coding è: mettere in ordine i passi di un'azione. Si fa benissimo senza schermo: \"dimmi i passi per lavarsi i denti\", percorsi sul pavimento con i comandi a voce (\"avanti, avanti, gira\"), pattern con i mattoncini (rosso-blu-rosso-blu, cosa viene dopo?).",
          "Sullo schermo, i giochi giusti sono quelli con le frecce: il bambino mette in fila i comandi e guarda il personaggio eseguirli. Se il pinguino finisce nell'acqua, si ride e si riprova: il messaggio è che il programma si può sempre correggere.",
        ],
      },
      {
        titolo: "Da 6 a 9 anni: blocchi, cicli e primi \"se\"",
        paragrafi: [
          "Qui arrivano i blocchi visuali (come Scratch o Blockly): comandi che si incastrano, impossibili da scrivere \"sbagliati\", con tutta la logica vera della programmazione. Le due idee nuove sono il ciclo — \"ripeti 4 volte\" invece di scrivere lo stesso comando 4 volte — e la condizione: \"SE c'è un muro, gira\".",
          "Un buon segnale che il bambino sta capendo davvero: quando inizia ad accorgersi da solo che il suo programma è lungo e ripetitivo, e chiede se c'è un modo più corto. Quella è la nascita del pensiero da programmatore.",
        ],
      },
      {
        titolo: "Da 10 a 12 anni: dal blocco al codice",
        paragrafi: [
          "Il passaggio al codice scritto ha senso quando i blocchi vanno stretti. Il ponte migliore è vedere le due cose insieme: molti ambienti (compresi i nostri giochi avanzati) mostrano il codice JavaScript generato dai blocchi, così il testo non arriva come una lingua aliena ma come \"quello che i blocchi dicevano da sempre\".",
          "A questa età contano anche variabili ed eventi: i punti che aumentano, il \"quando tocchi lo schermo\". Con questi tre ingredienti un ragazzino costruisce un piccolo videogioco vero — e la motivazione fa il resto.",
        ],
      },
      {
        titolo: "Cinque giochi di coding senza computer da fare a casa",
        paragrafi: [
          "Il «coding unplugged», cioè senza schermo, è il modo migliore per cominciare tra i 4 e i 7 anni, e funziona anche con i fratelli più grandi. Servono un pavimento, un po' di nastro adesivo di carta e qualche foglio. Ecco cinque giochi che allenano le stesse idee dei giochi di programmazione.",
          "1. Il robot di casa. Un genitore fa il robot e il bambino gli dà i comandi: «avanti di due passi, gira a destra, prendi il cuscino». Il robot esegue alla lettera, anche quando il comando è sbagliato. Il bambino scopre da solo che l'ordine dei passi conta e che un'istruzione deve essere precisa.",
          "2. La scacchiera sul pavimento. Con il nastro adesivo si disegna una griglia di 4 per 4 caselle; in una si mette un pupazzo, in un'altra il «tesoro». Il bambino scrive il percorso con frecce disegnate su foglietti, le mette in fila e poi le prova camminando. Se il pupazzo non arriva, si cerca la freccia sbagliata: è il debug.",
          "3. La ricetta del panino. Il bambino detta, passo per passo, come si prepara un panino, e l'adulto esegue proprio quello che sente («metti il prosciutto»… ma il pane non è ancora aperto). Si ride molto e si capisce perché i computer hanno bisogno di istruzioni complete.",
          "4. Il ciclo con le perle. Si infilano perle o si colorano quadretti seguendo una regola: «rosso, blu, blu, ripeti 3 volte». Poi si inverte: il bambino guarda una collana già fatta e prova a scrivere la regola più corta che la descrive. È il ciclo, l'idea più importante dopo la sequenza.",
          "5. Se piove, allora. Un gioco di carte fatto in casa: su ogni carta c'è una condizione e un'azione («se la carta è rossa, salta», «se è un numero pari, batti le mani»). Chi sbaglia esce dal giro. Dai 6-7 anni funziona bene ed è la porta d'ingresso alle condizioni dei blocchi visuali.",
        ],
      },
      {
        titolo: "Gli errori da evitare",
        paragrafi: [
          "Non correggetegli il programma: fatelo eseguire e chiedete \"dove ha sbagliato Mizi?\". Trovare l'errore da soli vale dieci volte la soluzione suggerita.",
          "Non trasformatelo in una lezione: 10-15 minuti quando c'è voglia battono l'ora fissa del martedì. E non serve alcun abbonamento: gli strumenti migliori per iniziare sono gratuiti.",
        ],
      },
    ],
    faq: [
      {
        domanda: "A che età un bambino può iniziare col coding?",
        risposta:
          "A 3-4 anni con giochi di sequenze e percorsi (anche senza schermo), a 5-6 con le frecce da mettere in fila, a 6-9 con i blocchi visuali, cicli e condizioni, dai 10 col primo codice vero.",
      },
      {
        domanda: "Cos'è il coding unplugged e come si fa a casa?",
        risposta:
          "È il coding fatto senza computer: percorsi con le frecce su una griglia disegnata col nastro adesivo, un adulto che fa il robot ed esegue i comandi alla lettera, collane e disegni da costruire seguendo una regola che si ripete. Allena le stesse idee dei giochi di programmazione (sequenza, ciclo, condizione, debug) e va bene già dai 4 anni.",
      },
      {
        domanda: "Serve saper leggere per programmare?",
        risposta:
          "No: i giochi per i più piccoli usano frecce e simboli, e le istruzioni possono essere dette a voce. La lettura serve solo per il passaggio al codice scritto, anni dopo.",
      },
      {
        domanda: "Il coding aumenta il tempo davanti allo schermo?",
        risposta:
          "È tempo di schermo attivo: il bambino costruisce, prevede e corregge invece di guardare. E il pensiero computazionale si allena anche a schermo spento, con percorsi, pattern e istruzioni a voce.",
      },
      {
        domanda: "Meglio un corso o giocare in autonomia?",
        risposta:
          "Fino alle medie, per la maggior parte dei bambini bastano buoni giochi gratuiti e un adulto che chiede \"come l'hai risolto?\". Un corso ha senso quando la passione è già accesa e chiede di più.",
      },
    ],
    giochi: [
      "cosa-viene-dopo",
      "guida-mizi",
      "robot-ballerino",
      "dove-arriva-mizi",
      "labirinto-a-blocchi",
      "salto-di-mizi",
      "missione-ghiaccio",
      "tartaruga",
      "crea-il-tuo-gioco",
    ],
    foto: {
      scena:
        "Pavimento del soggiorno. Un bambino di circa 6 anni dispone in fila delle frecce di cartoncino colorate per guidare un piccolo robot giocattolo generico sul tappeto; la sorella di circa 10 anni lo guarda dal divano con un portatile chiuso sulle ginocchia. Mizi è seduta alla fine del percorso di frecce, come se fosse l'arrivo.",
      alt: "Bambino di 6 anni prepara un percorso di frecce per un robot giocattolo, con Mizi all'arrivo",
    },
  },
  {
    slug: "imparare-a-leggere-l-orologio",
    skill: "tempo",
    titolo: "Come insegnare ai bambini a leggere l'orologio",
    titoloBreve: "L'orologio",
    descrizione:
      "Ore, mezz'ore, quarti e i famosi \"meno dieci\": il percorso in 4 tappe per leggere l'orologio analogico a 6-8 anni, con l'orologio di cartone da costruire, gli sbagli più comuni e cosa dire.",
    rispostaBreve:
      "L'orologio si insegna in quattro tappe: prima solo le ore esatte (lancetta corta), poi le mezz'ore, poi i quarti, e per ultimi i minuti a salti di 5. L'errore classico è introdurre subito \"le e venti\" e \"meno un quarto\" insieme: sono due sistemi diversi e vanno separati.",
    etaMin: 6,
    etaMax: 9,
    minutiLettura: 8,
    aggiornata: "2026-11-16",
    sezioni: [
      {
        titolo: "Prima di cominciare: cosa serve davvero",
        paragrafi: [
          "Per partire bastano due cose: riconoscere i numeri da 1 a 12 e avere un'idea della giornata, cioè che c'è un prima e un dopo (\"prima la colazione, poi la scuola\"). Non serve saper contare fino a 60: quello arriva alla quarta tappa.",
          "Se il vostro bambino confonde ancora il 6 con il 9, o il 12 con il 21, non è indietro: è solo presto. Giocate ancora un po' con i numeri e riprovate tra qualche settimana.",
        ],
      },
      {
        titolo: "Prima tappa: solo la lancetta corta",
        paragrafi: [
          "Coprite mentalmente la lancetta lunga: per una settimana esistono solo le ore esatte. \"La lancetta corta è sul 7: sono le 7.\" Il bambino deve arrivare a leggerle senza pensarci, perché tutto il resto si appoggia qui.",
          "Un orologio vero in cameretta (analogico, con i numeri grandi) aiuta più di ogni esercizio: le ore diventano parte della giornata — \"alle 8 si esce\", \"alle 9 a letto\".",
        ],
      },
      {
        titolo: "Seconda tappa: la mezz'ora, e il tranello della lancetta corta",
        paragrafi: [
          "\"Quando la lancetta lunga è sul 6, sono le e mezza.\" Facile. Il tranello è un altro: alle 7 e mezza la lancetta corta non è più sul 7, è a metà strada verso l'8, e metà dei bambini legge \"le 8 e mezza\". Non è distrazione: è la difficoltà vera di questa tappa.",
          "La regola da dare: la lancetta corta dice l'ora che è già passata. Se è tra il 7 e l'8, sono ancora \"le 7 e qualcosa\".",
        ],
      },
      {
        titolo: "Terza tappa: i quarti. Quarta: i minuti a salti di 5",
        paragrafi: [
          "\"E un quarto\" (lunga sul 3) e \"e tre quarti\" (lunga sul 9) si imparano come posizioni fisse, tipo punti cardinali. Solo dopo arriva l'idea generale: ogni numero del quadrante vale 5 minuti, e si conta per 5 seguendo la lancetta lunga — che è anche un bel ripasso della tabellina del 5.",
          "Per ultimo, il sistema \"all'indietro\": \"le 8 meno dieci\" invece di \"le 7 e cinquanta\". È una convenzione italiana in più, non una tappa obbligata: introducetela solo quando la lettura in avanti è solidissima.",
        ],
      },
      {
        titolo: "Un orologio di cartone: dieci minuti, e si usa per mesi",
        paragrafi: [
          "Serve un piatto di carta, un fermacampione e due strisce di cartoncino di colore diverso: una corta e larga per le ore, una lunga e sottile per i minuti. I numeri li scrive il bambino, partendo da 12, 3, 6 e 9: così scopre da solo che il quadrante è diviso in quattro parti.",
          "Il colore diverso non è un dettaglio. Per settimane potrete dire \"guarda la lancetta rossa\" invece di \"quella corta\", e l'errore più frequente, scambiare le due lancette, quasi sparisce.",
          "Usatelo al contrario del solito: non \"che ore sono?\", ma \"metti le lancette sulle 4\". Costruire l'ora è più facile che leggerla, e prepara alla lettura.",
        ],
      },
      {
        titolo: "Gli sbagli che fanno quasi tutti, e cosa dire",
        paragrafi: [
          "Scambia le lancette e legge \"le 3 e 7\" invece delle 7 e un quarto. Non correggete il risultato: chiedete \"qual è la lancetta delle ore?\". Di solito si corregge da solo.",
          "Legge il numero invece dei minuti: lancetta lunga sul 4, \"sono le 7 e 4\". È il passaggio più difficile di tutto il percorso, perché lo stesso numero vale due cose diverse. Contate insieme a salti di 5 toccando i numeri del quadrante: 5, 10, 15, 20.",
          "Sbaglia l'ora quando manca poco a quella dopo: alle 7 e 50 la lancetta corta è quasi sull'8, e lui legge \"le 8 e 50\". Vale la regola della mezz'ora: la lancetta corta dice l'ora che è già passata.",
        ],
      },
      {
        titolo: "Cinque minuti al giorno, dentro la giornata",
        paragrafi: [
          "L'orologio non si impara al tavolo: si impara perché serve. Legate ogni giorno un'ora a qualcosa che gli interessa: \"quando la lancetta lunga arriva sul 6 si spegne la tv\", \"alle 4 e mezza andiamo al parco: me lo dici tu quando è ora?\".",
          "Fategli fare il custode del tempo: è lui che avvisa quando sono le 8 e si esce. Sbaglierà, e va bene: l'importante è che guardi l'orologio molte volte al giorno, senza che sia una verifica.",
          "Per ripassare senza accorgersene c'è anche il gioco «Che ore sono?» qui sul sito: parte dalle ore esatte, poi passa alle mezz'ore e ai quarti, e all'ultimo livello chiede l'ora a parole. Sono le stesse tappe di questa guida, nello stesso ordine.",
        ],
      },
      {
        titolo: "E l'orologio digitale?",
        paragrafi: [
          "Il digitale si legge da solo, ma non insegna niente: il quadrante analogico è una mappa del tempo — si vede quanto manca, quanto è passato, quanto dura mezz'ora. Per questo a scuola si parte dall'analogico, e ha senso fare lo stesso a casa. Il digitale arriva gratis dopo.",
        ],
      },
    ],
    faq: [
      {
        domanda: "A che età si impara a leggere l'orologio?",
        risposta:
          "Le ore esatte a 6 anni, mezz'ore e quarti tra i 6 e i 7, i minuti a salti di 5 tra i 7 e gli 8. La lettura completa e sicura arriva in genere entro i 9 anni.",
      },
      {
        domanda: "Perché mio figlio sbaglia l'ora quando è \"e mezza\"?",
        risposta:
          "Perché a metà ora la lancetta corta è a metà strada tra due numeri e viene naturale leggere il numero più vicino. La regola che risolve: la lancetta corta dice l'ora già passata.",
      },
      {
        domanda: "Meglio iniziare dall'orologio digitale?",
        risposta:
          "No: il digitale si legge senza capire. Il quadrante analogico fa vedere il tempo come spazio (quanto manca, quanto è passato) ed è la base su cui il digitale poi si aggancia da solo.",
      },
      {
        domanda: "Mio figlio confonde la lancetta delle ore con quella dei minuti: cosa faccio?",
        risposta:
          "Datele due colori diversi, anche solo con un pennarello su un orologio di cartone, e per qualche settimana chiamatele col colore. Poi chiedete sempre per prima cosa \"qual è la lancetta delle ore?\": letta quella, il resto viene dopo.",
      },
      {
        domanda: "Deve sapere la tabellina del 5 per leggere i minuti?",
        risposta:
          "No: basta saper contare a salti di 5 fino a 60, toccando i numeri del quadrante. Anzi, è l'orologio che aiuta la tabellina del 5, perché la fa vedere tutti i giorni.",
      },
      {
        domanda: "Quando si passa alle 15, alle 18, alle 21?",
        risposta:
          "Quando la lettura fino alle 12 è sicura. Le ore del pomeriggio sono solo un secondo giro: \"dopo le 12 si ricomincia, ma si aggiunge 12\". Si agganciano bene agli orari che il bambino vede davvero, come quelli del treno o dei cartoni in tv.",
      },
    ],
    giochi: ["l-orologio", "conta-fino-a-10", "tabelline"],
    foto: {
      scena:
        "Cucina al mattino. Un bambino di circa 7 anni sposta con il dito le lancette di un grande orologio di cartone colorato fatto in casa, concentrato; il papà accanto gli indica la lancetta lunga. Un vero orologio da parete tondo sfocato sullo sfondo. Mizi è seduta sul tavolo accanto all'orologio di cartone. Nessun numero leggibile in primo piano.",
      alt: "Bambino di 7 anni impara a leggere l'orologio con un orologio di cartone, insieme al papà e a Mizi",
    },
  },
  {
    slug: "imparare-a-leggere-giocando",
    skill: "lettura",
    titolo: "Imparare a leggere: il percorso dai suoni alle prime frasi",
    titoloBreve: "Imparare a leggere",
    descrizione:
      "Suoni, lettere, sillabe, parole, frasi: le 5 tappe con cui i bambini imparano a leggere in italiano, cosa fare a casa a ogni tappa e cosa non fare mai.",
    rispostaBreve:
      "In italiano si impara a leggere in cinque tappe: giocare coi suoni delle parole, riconoscere le lettere, fondere le sillabe (MA+RE), leggere parole intere e infine frasi con senso. A casa la cosa più efficace non è anticipare la scuola: è leggere ad alta voce ogni giorno e giocare coi suoni, senza mai trasformare la lettura in una prestazione.",
    etaMin: 4,
    etaMax: 7,
    minutiLettura: 9,
    aggiornata: "2026-11-10",
    sezioni: [
      {
        titolo: "Tappa zero: le orecchie vengono prima degli occhi",
        paragrafi: [
          "Prima di leggere MARE, un bambino deve sentire che \"mare\" comincia con MMM e si spezza in MA-RE. Questa abilità si chiama consapevolezza fonologica ed è il predittore più forte di come andrà la lettura. Si allena giocando: \"con che suono inizia SOLE?\", catene di parole (\"dimmi una parola che inizia come PANE\"), battere le mani a ogni sillaba.",
          "Sono giochi da macchina e da coda alla cassa, a 4-5 anni. Nessuna scheda, nessuna lettera ancora: solo orecchie.",
        ],
      },
      {
        titolo: "Le lettere: poche, maiuscole, legate al suono",
        paragrafi: [
          "Lo stampatello maiuscolo è il punto di partenza: è il più semplice da distinguere. E ogni lettera va presentata col suo suono, non col suo nome: M è \"mmm\", non \"emme\" — perché è \"mmm\" che serve per leggere. Partite dalle lettere del suo nome: sono quelle che ogni bambino impara con più gioia.",
        ],
      },
      {
        titolo: "La fusione: il momento più delicato",
        paragrafi: [
          "M più A che diventa MA è il vero salto: c'è un momento, uguale per quasi tutti, in cui il bambino dice \"mmm... aaa...\" e non sente la sillaba. È normale e passa con la pratica: allungate il primo suono e attaccate il secondo senza pausa (\"mmmA\"), sempre su sillabe semplici consonante-vocale.",
          "L'italiano qui è un regalo: si legge com'è scritto. Per questo la maggior parte dei bambini italiani decodifica già a metà prima elementare — molto prima dei coetanei inglesi. Se la scuola usa il metodo sillabico, a casa non serve altro che esercitare le stesse sillabe con leggerezza.",
        ],
      },
      {
        titolo: "Giochi da fare a casa, tappa per tappa",
        paragrafi: [
          "Per i suoni (4-5 anni): il gioco delle rime (\"cosa fa rima con GATTO?\"), indovinare l'oggetto dal primo suono (\"vedo una cosa che comincia con SSS\"), battere le mani su ogni sillaba del nome di tutta la famiglia. Bastano pochi minuti, quando capita: in macchina, mentre si cucina, aspettando il turno dal medico.",
          "Per le lettere (5-6 anni): la caccia alla lettera, cercando la sua iniziale su insegne, scatole e cartelli; lettere magnetiche sul frigo da toccare dicendo il suono; scrivere le lettere col dito nella farina o nella sabbia. Toccare e muovere aiuta a ricordare la forma.",
          "Per sillabe e parole (6-7 anni): il treno delle sillabe, con un vagone di cartoncino per ogni sillaba da agganciare (MA + NO = MANO); leggere insieme le etichette della spesa o il menù della pizzeria; lasciare un bigliettino al giorno sotto il cuscino, due o tre parole in stampatello. Leggere per scoprire qualcosa motiva più di qualsiasi esercizio.",
        ],
      },
      {
        titolo: "Le lettere che si scambiano: b e d, p e q",
        paragrafi: [
          "Scambiare b con d, p con q o leggere al contrario qualche sillaba è comunissimo nei primi mesi: sono lettere che differiscono solo per il verso, e il cervello dei bambini impara un po' alla volta che, per le lettere, la direzione conta. Da solo non è un segnale di allarme.",
          "Aiuta dare a ciascuna un appiglio concreto e sempre uguale, per esempio una parola-immagine che il bambino conosce bene per la b e un'altra per la d, e lavorare su una lettera alla volta prima di metterle vicine. Se gli scambi restano frequenti e insistenti anche in seconda elementare, se ne parla con l'insegnante.",
        ],
      },
      {
        titolo: "Cosa fare a casa (e cosa non fare mai)",
        paragrafi: [
          "La cosa più potente resta la lettura ad alta voce dell'adulto, ogni giorno, anche dopo che il bambino ha imparato: nutre vocabolario e amore per le storie mentre lui automatizza la tecnica. Testi brevi, stampatello grande, e la stessa storia riletta cento volte va benissimo: la ripetizione è allenamento, non pigrizia.",
          "Da non fare mai: correggere ogni singolo errore (interrompe il filo e il coraggio), confrontare con fratelli o compagni, forzare chi non è pronto. E un'attenzione: se a metà prima elementare la fusione delle sillabe resta un muro, parlatene con l'insegnante — un controllo precoce non fa mai danni, aspettare sì.",
        ],
      },
      {
        titolo: "Quando chiedere un parere",
        paragrafi: [
          "Ogni bambino ha i suoi tempi, ma alcuni segnali meritano una chiacchierata con le insegnanti: a metà prima elementare non riesce ancora a fondere due suoni in una sillaba; in seconda legge con una fatica che non diminuisce, inventa le parole invece di leggerle, si stanca moltissimo dopo poche righe; evita in tutti i modi di leggere, anche le cose che gli piacciono.",
          "In Italia la dislessia, uno dei disturbi specifici dell'apprendimento riconosciuti dalla legge 170 del 2010, di norma si diagnostica non prima della fine della seconda elementare: prima i tempi di apprendimento sono troppo diversi da un bambino all'altro. Chiedere un parere prima, però, non è mai sbagliato: si può parlarne col pediatra, e un aiuto mirato dato presto funziona meglio di uno dato tardi.",
        ],
      },
    ],
    faq: [
      {
        domanda: "A che età un bambino impara a leggere?",
        risposta:
          "In Italia la decodifica arriva in prima elementare, tra i 6 e i 7 anni, e per molti già a metà anno. Prima dei 6 anni si prepara il terreno con i giochi sui suoni, senza forzare la lettura vera.",
      },
      {
        domanda: "Devo insegnargli a leggere prima della scuola?",
        risposta:
          "No. Ciò che aiuta davvero prima della scuola è giocare coi suoni delle parole, conoscere qualche lettera (partendo dal proprio nome) e ascoltare tante storie lette ad alta voce. La tecnica la costruisce la scuola.",
      },
      {
        domanda: "Perché si parte dallo stampatello maiuscolo?",
        risposta:
          "Perché le maiuscole sono le più facili da distinguere tra loro. Il minuscolo arriva subito dopo, e il corsivo per ultimo, quando la lettura è già avviata.",
      },
      {
        domanda: "Confonde la b con la d: è dislessia?",
        risposta:
          "Quasi sempre no. Scambiare lettere che differiscono solo per il verso, come b e d o p e q, è normale nei primi mesi di lettura. Diventa un segnale da approfondire se resta frequente anche in seconda elementare, insieme ad altre fatiche nella lettura.",
      },
      {
        domanda: "Quanto tempo al giorno dedicare alla lettura a casa?",
        risposta:
          "Pochi minuti ma tutti i giorni valgono più di un'ora una volta alla settimana. Per un bambino che inizia, dieci minuti di lettura insieme, più la storia della sera letta da voi, sono un ritmo sostenibile. Se diventa una lotta, accorciate e tornate al gioco.",
      },
      {
        domanda: "Legge lentamente e sillabando: devo preoccuparmi?",
        risposta:
          "In prima elementare è il percorso normale: prima si sillaba, poi le parole diventano intere, poi arriva la velocità. Il campanello d'allarme non è la lentezza ma il blocco: se la fusione delle sillabe non parte affatto, meglio parlarne con l'insegnante.",
      },
    ],
    giochi: ["lettera-iniziale", "tocca-la-lettera", "unisci-le-sillabe", "leggi-e-rispondi"],
    foto: {
      scena:
        "Cameretta luminosa. Una bambina di circa 5 anni seduta sul tappeto compone una parola con lettere di legno colorate, il dito sotto la prima lettera; la mamma è inginocchiata accanto e la incoraggia. Le lettere sono sparse e non formano parole leggibili. Mizi è seduta tra le lettere.",
      alt: "Bambina di 5 anni gioca con lettere di legno colorate insieme alla mamma e a Mizi",
    },
  },
  {
    slug: "tempo-davanti-allo-schermo",
    skill: "emozioni",
    titolo: "Schermi e bambini: quanto tempo va bene davvero?",
    titoloBreve: "Il tempo di schermo",
    descrizione:
      "Quanto tempo di schermo per età secondo i pediatri italiani e l'OMS (0-2, 2-5, dopo i 5 anni), perché contare solo i minuti non basta, le 5 regole che funzionano più del cronometro e come impostare i limiti sul telefono.",
    rispostaBreve:
      "La Società Italiana di Pediatria indica: nessun dispositivo sotto i 2 anni, meno di un'ora al giorno tra i 2 e i 5 anni, meno di due ore dopo i 5, sempre con un adulto vicino, e lo smartphone personale non prima dei 13 anni. Ma conta anche il come: mezz'ora di video che partono da soli non vale mezz'ora in cui il bambino costruisce, gioca o impara insieme a qualcuno.",
    etaMin: 3,
    etaMax: 12,
    minutiLettura: 7,
    aggiornata: "2026-12-06",
    sezioni: [
      {
        titolo: "I numeri di riferimento (e cosa significano davvero)",
        paragrafi: [
          "La Società Italiana di Pediatria (SIP) ha confermato il 27 gennaio 2026 le sue indicazioni: nessun dispositivo digitale sotto i 2 anni, meno di un'ora al giorno tra i 2 e i 5 anni, meno di due ore al giorno dopo i 5 anni, sempre sotto il controllo di un adulto. Aggiunge di evitare gli schermi durante i pasti e prima di dormire, e di rinviare lo smartphone personale almeno fino ai 13 anni.",
          "L'Organizzazione Mondiale della Sanità, nelle linee guida del 2019 per i bambini sotto i 5 anni, va nella stessa direzione: nessuno schermo sotto l'anno, e dai 2 ai 4 anni non più di un'ora al giorno davanti a uno schermo da seduti, meglio ancora meno.",
          "Questi numeri sono bussole, non sentenze. Il giorno di pioggia coi cartoni in più non rovina nessuno; è la routine di tutti i giorni che fa la differenza.",
        ],
      },
      {
        titolo: "Non tutti i minuti sono uguali",
        paragrafi: [
          "C'è lo schermo passivo, i video che scorrono da soli uno dopo l'altro senza che il bambino faccia nulla, e c'è lo schermo attivo: costruire in un gioco, risolvere un labirinto, disegnare, videochiamare la nonna. Le preoccupazioni riguardano soprattutto il primo, e in particolare la riproduzione automatica, che toglie il momento naturale in cui ci si ferma.",
          "La domanda giusta quindi non è solo «quanti minuti?» ma «cosa sta facendo, e con chi?». Un gioco fatto con la mamma accanto che chiede «come l'hai risolto?» diventa un momento insieme; un'ora di video da solo in cameretta no.",
        ],
      },
      {
        titolo: "Le 5 regole che funzionano più del cronometro",
        paragrafi: [
          "1) Niente schermi nell'ora prima della nanna: la luce e l'eccitazione disturbano il sonno, e il sonno viene prima di tutto. 2) Niente schermi a tavola: vale anche per i grandi, ed è la regola più difficile per i grandi. 3) Riproduzione automatica spenta: la fine di un episodio è il momento naturale per smettere. 4) Lo schermo si usa nelle stanze comuni, non da soli in cameretta. 5) Si decide prima quando si finisce («due partite, poi merenda»), perché il conflitto nasce quasi sempre dall'interruzione a sorpresa.",
          "E la regola zero, la più scomoda: i figli fanno quello che vedono. Un genitore che scorre il telefono a cena toglie forza a qualunque limite. Nessuno è perfetto su questo: conta la direzione, non la perfezione.",
        ],
      },
      {
        titolo: "I limiti sul telefono e sul tablet",
        paragrafi: [
          "Le regole funzionano meglio se il telefono le aiuta. Su iPhone e iPad c'è «Tempo di utilizzo», che fissa un tempo per le app e un orario di riposo; sui telefoni e i tablet Android c'è Family Link di Google, che fa lo stesso da lontano, dal telefono del genitore. In tutte e due si può chiedere il permesso prima di scaricare un'app o fare un acquisto.",
          "Il limite automatico non sostituisce l'accordo: è più facile spegnere quando il bambino sa già quanto manca. E quando il tablet non si vuole spegnere, aiuta avvisare cinque minuti prima e chiudere con qualcosa da fare insieme subito dopo.",
        ],
      },
      {
        titolo: "Come lo applichiamo noi su Giocamizi",
        paragrafi: [
          "Questo sito è fatto da una mamma, e queste regole sono dentro il prodotto: niente pubblicità, niente video a raffica, niente timer che mettono ansia e niente meccanismi per trattenere il bambino «ancora un po'». Ogni gioco dura pochi minuti, allena una cosa sola e finisce. Quando il bambino chiude, il sito non lo richiama.",
        ],
      },
    ],
    faq: [
      {
        domanda: "Quanto tempo di schermo è consigliato per età?",
        risposta:
          "Secondo la Società Italiana di Pediatria (indicazioni confermate il 27 gennaio 2026): nessun dispositivo sotto i 2 anni, meno di un'ora al giorno tra i 2 e i 5 anni, meno di due ore al giorno dopo i 5 anni, sempre con un adulto vicino. L'OMS, per i più piccoli, indica nessuno schermo sotto l'anno e al massimo un'ora al giorno dai 2 ai 4 anni.",
      },
      {
        domanda: "A che età il primo smartphone?",
        risposta:
          "La Società Italiana di Pediatria consiglia di rinviare lo smartphone personale almeno fino ai 13 anni e di ritardare il più possibile i social. Prima di allora, se serve un telefono per sentirsi, basta un telefono semplice o il tablet di casa con i limiti impostati.",
      },
      {
        domanda: "I giochi educativi contano come tempo di schermo?",
        risposta:
          "Sì, contano nel totale, ma sono tempo attivo: il bambino risolve, costruisce e sbaglia invece di guardare e basta. A parità di minuti, un gioco in cui si pensa vale più di un video che parte da solo, soprattutto se un adulto è vicino.",
      },
      {
        domanda: "Come faccio a interrompere senza capricci?",
        risposta:
          "Decidendo la fine prima di iniziare («due partite, poi si spegne») e usando fini naturali: la partita completata, la storia finita. Avvisare cinque minuti prima aiuta. Il capriccio nasce quasi sempre dall'interruzione a sorpresa, non dal limite in sé.",
      },
      {
        domanda: "Ho esagerato con gli schermi finora: è tardi?",
        risposta:
          "No. Le abitudini dei bambini si possono cambiare quando le regole sono chiare, uguali tutti i giorni e accompagnate da alternative vere: giocare insieme, uscire, anche annoiarsi un po'. All'inizio ci saranno proteste: tenete il punto con calma.",
      },
    ],
    giochi: ["le-emozioni-di-mizi", "sequenze-logiche", "puzzle-facile"],
    strumenti: [
      { testo: "Tempo di utilizzo su iPhone e iPad", href: "/guide/tempo-di-utilizzo-iphone-ipad", nota: "Come fissare i limiti e l'orario di riposo, passo passo." },
      { testo: "Google Family Link", href: "/guide/google-family-link", nota: "I limiti sui telefoni e i tablet Android, dal telefono del genitore." },
      { testo: "Il tablet Android del bambino", href: "/guide/come-limitare-il-tempo-sul-tablet-android", nota: "Tempo massimo, orari e app permesse." },
      { testo: "Quando il tablet non si vuole spegnere", href: "/guide/figlio-che-non-vuole-spegnere-il-tablet-cosa", nota: "Cosa dire e cosa fare, senza urlare." },
      { testo: "Tablet o Nintendo Switch?", href: "/guide/tablet-o-nintendo-switch-bambini", nota: "Il confronto per scegliere su cosa far giocare i figli." },
    ],
    foto: {
      scena:
        "Soggiorno al tramonto. Un tablet spento è appoggiato a faccia in giù su una mensola. In primo piano due fratelli di circa 6 e 9 anni costruiscono una torre di cartoni e coperte sul tappeto, ridendo. La mamma sul divano li guarda serena. Mizi è seduta in cima alla torre di cartoni.",
      alt: "Due fratelli giocano con cartoni e coperte mentre il tablet resta spento, con Mizi in cima alla torre",
    },
  },
  {
    slug: "compiti-senza-litigare",
    skill: "comprensione",
    titolo: "Compiti a casa senza litigare: cosa funziona davvero",
    titoloBreve: "I compiti",
    descrizione:
      "Perché i compiti diventano una guerra e come uscirne: il momento giusto, il ruolo del genitore (che non è fare i compiti), i pezzi piccoli, i compiti delle vacanze di Natale e quando preoccuparsi.",
    rispostaBreve:
      "I litigi sui compiti calano quando cambiano tre cose: un orario fisso deciso insieme (non \"quando ti va\" né \"subito appena torni\"), il genitore vicino ma non addosso (presente all'inizio e alla fine, non su ogni esercizio), e i compiti lunghi spezzati in pezzi da 10-15 minuti con pause vere. Il genitore non è l'insegnante: se un compito è troppo difficile, la cosa giusta è scriverlo all'insegnante, non finirlo al posto del bambino.",
    etaMin: 6,
    etaMax: 11,
    minutiLettura: 7,
    aggiornata: "2026-11-28",
    sezioni: [
      {
        titolo: "Questo sito è nato dai compiti di un'estate",
        paragrafi: [
          "Lo diciamo subito: Giocamizi esiste perché nell'estate 2026 Domiziana non aveva voglia di fare i compiti, e sua mamma, Giorgia, per spronarla ha iniziato a giocarci insieme. Questa guida parte da lì.",
        ],
      },
      {
        titolo: "Il momento giusto (esiste, ma non è uguale per tutti)",
        paragrafi: [
          "\"Subito appena torni da scuola\" funziona male: il bambino ha appena finito sei ore di attenzione e ha bisogno di scaricare. \"Dopo cena\" peggio: è stanco. La finestra buona per la maggior parte dei bambini è dopo merenda e un po' di sfogo — mezz'ora di gioco libero, movimento, niente schermi — e prima di cena.",
          "Ma la cosa più importante non è quale orario: è che sia sempre quello, deciso insieme una volta e non rinegoziato ogni pomeriggio. Ogni negoziazione quotidiana è un litigio potenziale; la routine li elimina quasi tutti.",
        ],
      },
      {
        titolo: "Il vostro ruolo: vicini, non addosso",
        paragrafi: [
          "Il genitore seduto accanto che controlla ogni riga insegna una cosa sola: \"non sei capace da solo\". Il genitore che sparisce del tutto ne insegna un'altra: \"dei tuoi compiti non importa a nessuno\". La via di mezzo che funziona: presenti all'inizio (si guarda insieme cosa c'è da fare e da dove si parte), disponibili a distanza (\"sono in cucina se ti serve\"), presenti alla fine per guardare il lavoro fatto — guardarlo, non correggerlo tutto.",
          "Gli errori lasciateli: servono all'insegnante per capire cosa non è passato. Un quaderno perfetto firmato mamma non aiuta nessuno dei due.",
        ],
      },
      {
        titolo: "Pezzi piccoli e pause vere",
        paragrafi: [
          "L'attenzione di un bambino di prima o seconda regge 10-15 minuti su un compito; in quarta o quinta 20-25. Oltre, il rendimento crolla e il nervosismo sale. Quindi: si spezza. Dieci minuti di matematica, cinque di pausa (movimento, non schermi: lo schermo non è una pausa, è un altro impegno per il cervello), poi la lettura.",
          "Per i più riluttanti funziona partire dal compito più facile: tre esercizi fatti in cinque minuti accendono il motore, e il compito odiato si affronta a motore caldo. E l'esercizio ripetitivo — tabelline, sillabe, calcoli a mente — si può spostare sul gioco: dieci minuti su un buon gioco valgono una scheda, con la metà della fatica emotiva.",
        ],
      },
      {
        // 28/11/2026 (routine delle 7:00, guide brevi): il pezzo che serve a dicembre.
        titolo: "I compiti delle vacanze di Natale",
        paragrafi: [
          "Le vacanze di Natale sono corte e piene: feste, parenti, giorni che saltano. Lasciare tutti i compiti alla fine non funziona, e nemmeno farli tutti nei primi due giorni: il bambino arriva al rientro dopo due settimane senza aprire un libro. La via di mezzo è dividerli subito, il primo giorno di vacanza, in tante porzioni uguali: si contano i giorni «normali» (senza il 24, il 25, il 31 e il 1°) e si spalma il lavoro lì sopra.",
          "Meglio la mattina, dopo colazione: venti-trenta minuti per i più piccoli, un'ora al massimo per quarta e quinta, e poi la giornata è libera. È la stessa regola dell'orario fisso del resto dell'anno: deciso una volta, non contrattato ogni giorno.",
          "Tenete da parte gli ultimi tre o quattro giorni prima del rientro per ripassare con calma e preparare lo zaino, così la sera prima non diventa una corsa. E contate come compito anche la lettura libera: un libro scelto da lui, letto sul divano, allena più di una scheda fatta controvoglia.",
        ],
      },
      {
        titolo: "Quando il problema non sono i capricci",
        paragrafi: [
          "Se ogni pomeriggio finisce in lacrime da mesi, se i compiti richiedono il triplo del tempo dei compagni, se la fatica è enorme su lettura o calcoli semplici: non è pigrizia e non è colpa vostra. Parlatene con l'insegnante e, se il sospetto resta, chiedete una valutazione per i disturbi dell'apprendimento (DSA). Riconoscerli presto cambia la vita scolastica di un bambino; combatterli a forza di volontà la rovina.",
        ],
      },
    ],
    faq: [
      {
        domanda: "Devo stare seduta accanto a mio figlio mentre fa i compiti?",
        risposta:
          "In prima elementare spesso sì, ma l'obiettivo è ridurre la presenza ogni mese: presenti all'inizio per organizzare, a distanza durante, presenti alla fine per guardare. L'autonomia è il vero compito.",
      },
      {
        domanda: "Qual è il momento migliore per fare i compiti?",
        risposta:
          "Dopo merenda e mezz'ora di sfogo senza schermi, prima di cena. Ma conta più la costanza dell'orario in sé: la routine fissa elimina la negoziazione quotidiana, che è la miccia della maggior parte dei litigi.",
      },
      {
        domanda: "Devo correggere gli errori nei compiti?",
        risposta:
          "Meglio di no: segnalate al massimo che c'è qualcosa da ricontrollare. Gli errori servono all'insegnante per capire cosa riprendere in classe; un quaderno perfetto corretto dal genitore nasconde l'informazione.",
      },
      {
        domanda: "Come organizzare i compiti delle vacanze di Natale?",
        risposta:
          "Il primo giorno di vacanza si dividono in porzioni uguali sui giorni normali, saltando il 24, il 25, il 31 e il 1°. Una porzione al giorno, la mattina, poi la giornata è libera; gli ultimi tre o quattro giorni prima del rientro servono a ripassare con calma.",
      },
      {
        domanda: "Quanto devono durare i compiti alle elementari?",
        risposta:
          "Un riferimento diffuso è 10 minuti per anno di scuola: 10-20 minuti in prima e seconda, fino a 50-60 in quinta. Se i tempi reali sono sistematicamente il doppio o il triplo, parlatene con l'insegnante.",
      },
    ],
    giochi: ["tabelline", "unisci-le-sillabe", "leggi-e-rispondi", "l-orologio", "problemi-con-mizi"],
    strumenti: [
      { testo: "Esercizi di prima elementare", href: "/compiti-vacanze/prima-elementare", nota: "Matematica e italiano come giochi, per ripassare nelle vacanze." },
      { testo: "Esercizi di seconda elementare", href: "/compiti-vacanze/seconda-elementare", nota: "I giochi fatti dagli argomenti di seconda, divisi per materia." },
      { testo: "Esercizi di terza elementare", href: "/compiti-vacanze/terza-elementare", nota: "Tabelline, problemi, ortografia: dieci minuti al giorno." },
      { testo: "Giochi per età", href: "/giochi", nota: "Tutti i giochi gratis e senza pubblicità, dai 3 ai 12 anni." },
    ],
    foto: {
      scena:
        "Tavolo del soggiorno al pomeriggio. Un bambino di circa 9 anni fa i compiti tranquillo, con una piccola clessidra accanto al quaderno; il papà legge un libro a poca distanza, disponibile ma senza stare addosso. Luce calda, merenda su un piattino. Mizi è appoggiata alla pila dei libri. I quaderni non hanno testo leggibile.",
      alt: "Bambino di 9 anni fa i compiti sereno con il papà vicino che legge, e Mizi accanto ai libri",
    },
  },
  {
    slug: "inglese-per-bambini",
    titolo: "Inglese per bambini: a che et\u00e0 iniziare e come farlo bene",
    titoloBreve: "L'inglese",
    descrizione:
      "Da che et\u00e0 un bambino pu\u00f2 imparare l'inglese, perch\u00e9 prima si inizia meglio \u00e8 (ma solo in un modo), cosa funziona a casa, cinque giochi da dieci minuti, quante ore si fanno a scuola e i falsi miti da lasciar perdere.",
    rispostaBreve:
      "Non \u00e8 mai troppo presto: l'orecchio per i suoni di una lingua si forma nei primi anni, quindi canzoncine e cartoni in inglese vanno bene gi\u00e0 a 2-3 anni. Fino ai 7-8 anni l'inglese si assorbe ascoltando e giocando, non si studia: niente regole, niente traduzioni, niente correzioni. La grammatica arriva dopo, a scuola, su un orecchio gi\u00e0 allenato.",
    etaMin: 3,
    etaMax: 10,
    minutiLettura: 8,
    aggiornata: "2026-12-29",
    skill: "inglese",
    sezioni: [
      {
        titolo: "Perch\u00e9 prima si inizia meglio \u00e8 (ma non come pensi)",
        paragrafi: [
          "Nei primi anni di vita l'orecchio \u00e8 una spugna: un bambino piccolo distingue e riproduce suoni che a un adulto costano anni di fatica \u2014 il th inglese, la differenza fra ship e sheep. Questa finestra non si chiude di colpo a una certa et\u00e0, ma \u00e8 pi\u00f9 spalancata prima dei 7-8 anni. Per questo iniziare presto conviene.",
          "Attenzione per\u00f2 al malinteso: iniziare presto NON significa mettere un bambino di 4 anni a studiare l'inglese. Significa fargli sentire l'inglese \u2014 canzoni, cartoni, giochi, filastrocche \u2014 come un suono familiare della sua giornata. \u00c8 la differenza fra assorbire una lingua e studiarla: e prima dei 7-8 anni funziona solo la prima.",
        ],
      },
      {
        titolo: "Il falso mito: \u00abcos\u00ec si confonde con l'italiano\u00bb",
        paragrafi: [
          "\u00c8 la paura pi\u00f9 diffusa ed \u00e8 infondata: decenni di studi sui bambini bilingui dicono che il cervello dei piccoli gestisce due lingue senza danneggiare nessuna delle due. Il mescolare le parole (\u00abvoglio il ball\u00bb) \u00e8 una fase normale e transitoria, non confusione: sta usando tutto il vocabolario che ha, da entrambe le scatole.",
          "Semmai vale il contrario: chi cresce con due lingue allena flessibilit\u00e0 e attenzione. E no, non \u00e8 troppo tardi nemmeno se il tuo bambino ha gi\u00e0 8 o 10 anni: la finestra d'oro dell'orecchio si restringe, ma la capacit\u00e0 di imparare resta enorme per tutta l'infanzia.",
        ],
      },
      {
        titolo: "Cosa funziona a casa, et\u00e0 per et\u00e0",
        paragrafi: [
          "Dai 2 ai 5 anni: canzoncine inglesi (le stesse, tante volte: la ripetizione \u00e8 il motore), cartoni brevi in inglese \u2014 se un cartone lo guarda comunque, tanto vale che parli inglese \u2014 e giochi di parole singole: colori, animali, numeri. Dieci minuti al giorno cos\u00ec valgono pi\u00f9 di un'ora di corso a settimana.",
          "Dai 6 agli 8: giochi dove sente la parola e tocca la figura giusta, prime frasi fatte (\u00abHow are you?\u00bb come rituale del mattino), libri illustrati semplicissimi. Il bambino capisce molto pi\u00f9 di quello che dice: \u00e8 normale, la comprensione arriva sempre prima della produzione, come in italiano.",
          "Dai 9 in su: cartoni e video in inglese coi sottotitoli, primi videogiochi in inglese, e \u2014 se la passione c'\u00e8 \u2014 un corso fatto bene o uno scambio con bambini stranieri. Qui la grammatica della scuola inizia ad avere senso, perch\u00e9 si aggancia a suoni gi\u00e0 sentiti mille volte.",
        ],
      },
      {
        titolo: "Cinque giochi in inglese da dieci minuti",
        paragrafi: [
          "Il primo è «Simon says»: chi guida dice «Simon says touch your nose» e tutti si toccano il naso; se l'ordine arriva senza «Simon says», chi si muove ha sbagliato. Bastano sei o sette parole del corpo (nose, head, hands, feet, eyes, ears) e due verbi (touch, clap), e dopo qualche giro il bambino vuole guidare lui. Il secondo è la caccia ai colori: «Find something red!», e si corre a toccare una cosa rossa in casa. Un colore nuovo al giorno, e in una settimana li sa quasi tutti.",
          "Il terzo è contare quello che c'è già: gli scalini salendo, i bottoni della giacca, i piatti mentre si apparecchia. One, two, three fino a dieci, sempre nello stesso momento della giornata. Il quarto sono le canzoni con i gesti, come «Head, shoulders, knees and toes»: il corpo aiuta la memoria, e la stessa canzone ripetuta per due settimane insegna più di dieci canzoni sentite una volta.",
          "Il quinto è la frase fissa: una sola, sempre uguale, attaccata a un momento preciso. «Good morning!» al risveglio, «Good night!» prima di dormire, «Thank you!» a tavola. Dopo un mese ne aggiungete un'altra. Sono giochi che non chiedono materiali né un inglese perfetto: chiedono solo di essere rifatti spesso, pochi minuti per volta.",
        ],
      },
      {
        titolo: "L'inglese a scuola: quante ore e cosa aspettarsi",
        paragrafi: [
          "In Italia l'inglese è materia obbligatoria dalla prima elementare: un'ora a settimana in prima, due in seconda e tre dalla terza alla quinta. Alla scuola dell'infanzia non è obbligatorio, ma molte scuole lo propongono con canzoni e giochi. Il traguardo fissato dalle Indicazioni nazionali per la fine della quinta è il livello A1 del Quadro europeo delle lingue: capire frasi semplici e di uso quotidiano, presentarsi, fare e ricevere domande facili.",
          "Un'ora o tre a settimana, però, sono poche per farsi l'orecchio: per questo i dieci minuti al giorno a casa contano tanto. Non serve ripetere la lezione né anticipare il programma: basta che l'inglese si senta anche fuori dall'aula, con le canzoni, i cartoni e i giochi di sopra. Chi arriva in classe con i suoni già familiari segue la maestra con meno fatica.",
        ],
      },
      {
        titolo: "Gli errori da evitare",
        paragrafi: [
          "Non tradurre tutto: se dici \u00abdog, che vuol dire cane\u00bb ogni volta, il bambino impara ad aspettare la traduzione. Meglio la figura, il gesto, l'oggetto: dog con la foto del cane, e basta. \u00c8 cos\u00ec che ha imparato anche l'italiano.",
          "Non correggere la pronuncia: si aggiusta da sola con l'ascolto, mentre la correzione insegna solo che parlare inglese \u00e8 rischioso. E non forzare la performance: il \u00abdi' ciao in inglese alla zia!\u00bb davanti a tutti \u00e8 il modo pi\u00f9 rapido per far odiare la lingua. L'inglese deve restare un gioco, non un saggio.",
          "Ultima cosa, sui genitori che l'inglese non lo sanno: non serve. Le canzoni e i cartoni la pronuncia ce l'hanno gi\u00e0 giusta; a te tocca solo la parte che sai fare \u2014 sederti vicino, ridere insieme e fare il tifo.",
        ],
      },
    ],
    faq: [
      {
        domanda: "A che et\u00e0 un bambino pu\u00f2 iniziare con l'inglese?",
        risposta:
          "Anche a 2-3 anni, ma solo per esposizione: canzoni, cartoni e giochi in inglese. Lo studio vero e proprio, con regole e scrittura, ha senso dagli 8-9 anni su un orecchio gi\u00e0 abituato.",
      },
      {
        domanda: "Imparare l'inglese da piccoli confonde con l'italiano?",
        risposta:
          "No: gli studi sui bambini bilingui mostrano che due lingue convivono benissimo. Mescolare le parole nelle frasi \u00e8 una fase normale e passeggera, non un segnale di confusione.",
      },
      {
        domanda: "I cartoni in inglese funzionano davvero?",
        risposta:
          "S\u00ec, soprattutto tra i 2 e i 7 anni e ancora di pi\u00f9 se un adulto guarda insieme e riprende le parole nel gioco. Un cartone breve al giorno in inglese vale pi\u00f9 di una lezione a settimana.",
      },
      {
        domanda: "Serve un corso o un insegnante madrelingua?",
        risposta:
          "Prima dei 6-7 anni di solito no: bastano esposizione quotidiana e giochi, gratis. Un corso ben fatto aggiunge valore dopo, quando il bambino \u00e8 curioso e pu\u00f2 usare la lingua con altri bambini.",
      },
      {
        domanda: "Ho gi\u00e0 aspettato troppo? Mio figlio ha 9 anni.",
        risposta:
          "No: la finestra migliore per la pronuncia \u00e8 la prima infanzia, ma la capacit\u00e0 di imparare una lingua resta altissima per tutta l'infanzia e oltre. Si parte oggi, con ascolto quotidiano e zero ansia.",
      },
      {
        domanda: "Quante ore di inglese si fanno alla scuola primaria?",
        risposta:
          "Un'ora a settimana in prima, due in seconda e tre dalla terza alla quinta. L'obiettivo di fine quinta è il livello A1: capire e usare frasi semplici di tutti i giorni.",
      },
      {
        domanda: "Da quali parole in inglese si comincia?",
        risposta:
          "Da quelle che il bambino può vedere e toccare: i colori, i numeri fino a dieci, gli animali, le parti del corpo e i saluti. Poche per volta, sempre con la figura o l'oggetto davanti, senza tradurre.",
      },
    ],
    giochi: ["prime-parole-inglese", "il-suono-dell-animale", "memory-animali"],
    strumenti: [
      { testo: "Prime parole in inglese", href: "/giochi/prime-parole-inglese", nota: "Il gioco dai 5 anni: si ascolta la parola e si tocca la figura giusta, con animali, colori e numeri." },
      { testo: "Quanto tempo davanti allo schermo", href: "/guide/tempo-davanti-allo-schermo", nota: "Per decidere quanto spazio dare ai cartoni in inglese, età per età." },
      { testo: "Memoria e concentrazione", href: "/guide/memoria-e-concentrazione", nota: "Perché ripetere poco e spesso funziona, e i giochi per allenarla." },
    ],
    foto: {
      scena:
        "Cucina la sera. Una bambina di circa 6 anni canta e balla con una mamma mentre preparano insieme una pizza, con farina sulle mani e risate. Un vecchio stereo o una piccola cassa sullo sfondo. Mizi è seduta sul bancone accanto al mattarello. Nessuna bandiera e nessuna scritta.",
      alt: "Mamma e figlia di 6 anni cantano e ballano in cucina mentre preparano la pizza, con Mizi sul bancone",
    },
  },
  {
    slug: "memorizzare-le-poesie",
    titolo: "Come far memorizzare una poesia senza ripeterla cento volte",
    titoloBreve: "Le poesie",
    descrizione:
      "Il metodo per imparare una poesia a memoria in pochi giorni: a pezzi, con le immagini, col ritmo e con le ripetizioni distanziate. E gli errori che allungano la fatica.",
    rispostaBreve:
      "Una poesia non si impara ripetendola tutta di fila: si spezza in blocchi di 2-4 versi, si lega ogni blocco a un'immagine o a un gesto, la si recita col suo ritmo (quasi cantata) e la si ripassa poco ma spesso \u2014 5 minuti oggi, 5 domani, 5 dopodomani. Tre giorni cos\u00ec battono una serata intera di ripetizioni, perch\u00e9 la memoria si fissa negli intervalli, non nello sforzo.",
    etaMin: 6,
    etaMax: 11,
    minutiLettura: 7,
    aggiornata: "2026-12-14",
    skill: "memoria",
    sezioni: [
      {
        titolo: "Perch\u00e9 ripetere cento volte non funziona",
        paragrafi: [
          "La scena classica: \u00e8 sera, la poesia va sapere per domani, e si ripete da capo ogni volta che ci si inceppa. Risultato: i primi versi diventano di ferro, gli ultimi restano di nebbia, e la frustrazione sale. \u00c8 l'effetto di due errori insieme: studiare tutto in blocco e studiare tutto in una volta.",
          "La memoria funziona al contrario: fissa nei momenti di pausa, non durante lo sforzo. Per questo cinque minuti al giorno per tre giorni valgono pi\u00f9 di un'ora la sera prima \u2014 \u00e8 la stessa regola delle tabelline, e vale per qualunque cosa da imparare a memoria.",
        ],
      },
      {
        titolo: "Il metodo in quattro mosse",
        paragrafi: [
          "1) Capire prima di memorizzare: leggete la poesia insieme una volta e fatevi raccontare cosa succede, con parole sue. Una parola che non capisce \u00e8 un buco in cui si incepper\u00e0 sempre.",
          "2) Spezzare: 2-4 versi alla volta, mai di pi\u00f9. Si impara il primo blocco, poi il secondo, poi si attaccano (primo+secondo), poi il terzo, e cos\u00ec via. L'ultimo verso di un blocco \u00e8 l'aggancio del successivo.",
          "3) Dare un'immagine a ogni blocco: \u00abqui c'\u00e8 il gregge, qui arriva la sera, qui la campana\u00bb. I bambini ricordano per scene, non per righe: un disegnino a margine per ogni blocco fa miracoli. Anche un gesto per blocco funziona (le mani che si chiudono per la sera, il dito che dondola per la campana).",
          "4) Usare il ritmo: le poesie hanno una musica, ed \u00e8 la musica che la memoria aggancia. Recitarla quasi cantata, esagerando il ritmo, o batterla con le mani: sembra un gioco, \u00e8 il trucco pi\u00f9 antico del mondo \u2014 \u00e8 cos\u00ec che si tramandavano i poemi prima della scrittura.",
        ],
      },
      {
        titolo: "I trucchi in pi\u00f9 che costano zero",
        paragrafi: [
          "Registrarla: il bambino la recita (anche leggendola) sul telefono e la riascolta in macchina o prima di dormire. L'ascolto passivo ripassa senza fatica. Funziona anche la staffetta: un verso tu, un verso lui, poi si invertono \u2014 trasforma il ripasso in gioco e costringe a tenere il filo.",
          "Il suggerimento giusto quando si blocca non \u00e8 dire il verso: \u00e8 dare la prima sillaba, o l'immagine del blocco (\u00absiamo alla campana...\u00bb). Cos\u00ec il recupero lo fa lui, ed \u00e8 il recupero che fissa il ricordo \u2014 non il risentire.",
          "E la sera prima della recita: un solo ripasso completo e poi a dormire. \u00c8 nel sonno che la memoria consolida; l'ultima ora di ripetizioni strappate toglie sonno e aggiunge ansia, non versi.",
        ],
      },
      {
        titolo: "La poesia di Natale per la recita: il piano di una settimana",
        paragrafi: [
          "A dicembre la poesia ha una scadenza precisa: la recita di Natale, davanti a tutti. Con una settimana di tempo basta il metodo a blocchi, distribuito così. Primo giorno: si legge insieme, si capisce cosa racconta e si divide in blocchi, con un disegnino per ognuno. Secondo e terzo giorno: due blocchi nuovi al giorno, sempre attaccati a quelli già imparati. Quarto giorno: tutta la poesia, con le immagini davanti. Quinto e sesto giorno: tutta la poesia senza immagini, una volta al mattino e una alla sera. Il giorno prima: una sola volta, poi a dormire.",
          "Per la recita conta anche come la si dice. Si prova in piedi, guardando un punto in fondo alla stanza, con le pause dove ci sono i punti: la voce lenta aiuta anche la memoria. Ascoltatela recitare davanti alla famiglia o ai peluche, così il pubblico vero non è la prima volta.",
          "Se il giorno prima ha paura di dimenticarla, ditegli che succede anche ai grandi e che basta la prima parola del verso per ripartire: chi è vicino può suggerirla. Toglie metà dell'ansia, e con l'ansia se ne va anche buona parte dei vuoti.",
        ],
      },
      {
        titolo: "Quanto tempo serve (e quando non \u00e8 pigrizia)",
        paragrafi: [
          "Una poesia da 12-16 versi, col metodo a blocchi e 5-10 minuti al giorno, entra in 3-4 giorni per la maggior parte dei bambini di seconda-quinta. Quindi il segreto vero \u00e8 uno solo: iniziare quando la maestra la assegna, non la vigilia.",
          "Se invece la fatica \u00e8 sproporzionata sempre \u2014 settimane per pochi versi, parole che si perdono dal giorno prima, stessa fatica enorme con le tabelline e le sequenze \u2014 parlatene con l'insegnante: una difficolt\u00e0 specifica di memoria verbale si pu\u00f2 riconoscere e aggirare con strategie su misura, e prima lo si fa meglio \u00e8.",
        ],
      },
    ],
    faq: [
      {
        domanda: "Qual \u00e8 il modo pi\u00f9 veloce per imparare una poesia a memoria?",
        risposta:
          "Spezzarla in blocchi di 2-4 versi, legare ogni blocco a un'immagine o a un gesto, recitarla col suo ritmo e ripassarla 5-10 minuti al giorno per 3-4 giorni. Le ripetizioni distanziate battono sempre la serata unica.",
      },
      {
        domanda: "Mio figlio la sa la sera e la dimentica la mattina: perch\u00e9?",
        risposta:
          "Perch\u00e9 l'ha imparata in una sola sessione: quella memoria \u00e8 fragile. Serve almeno una notte di sonno e un ripasso il giorno dopo perch\u00e9 si consolidi. \u00c8 il motivo per cui si inizia qualche giorno prima.",
      },
      {
        domanda: "Come aiuto mio figlio a imparare la poesia di Natale per la recita?",
        risposta:
          "Cominciate una settimana prima: il primo giorno la capite insieme e la dividete in blocchi di 2-4 versi, poi aggiungete due blocchi al giorno attaccandoli ai precedenti, e negli ultimi due giorni la ripassate tutta, una volta al mattino e una alla sera. Provatela in piedi davanti alla famiglia, con le pause dove ci sono i punti. La sera prima basta un solo ripasso.",
      },
      {
        domanda: "\u00c8 utile far copiare la poesia?",
        risposta:
          "Copiarla una volta aiuta chi ha memoria visiva, ma \u00e8 lento: meglio spendere lo stesso tempo recitando a blocchi col ritmo. Un buon compromesso \u00e8 far disegnare una piccola scena per ogni blocco.",
      },
      {
        domanda: "Imparare a memoria serve ancora, con internet?",
        risposta:
          "S\u00ec: allenare la memoria verbale \u00e8 come allenare un muscolo, e il ritmo e il lessico delle poesie restano per sempre. Il punto non \u00e8 la poesia in s\u00e9: \u00e8 imparare COME si impara qualcosa a memoria.",
      },
    ],
    giochi: ["memory-animali", "sequenze-logiche", "leggi-e-rispondi"],
    foto: {
      scena:
        "Cameretta. Un bambino di circa 8 anni in piedi recita una poesia con un gesto teatrale della mano, sorridente; la sorellina e la nonna, sedute sul letto, lo ascoltano e applaudono. Un foglio con disegni (senza testo leggibile) è appeso alla parete. Mizi è seduta sul letto accanto alla nonna.",
      alt: "Bambino di 8 anni recita una poesia davanti alla nonna e alla sorellina, con Mizi sul letto",
    },
  },
  {
    slug: "ansia-da-verifica",
    titolo: "Ansia da verifica: aiutare un bambino che va nel panico in classe",
    titoloBreve: "L'ansia da verifica",
    descrizione:
      "\u00abA casa la sapeva, in classe \u00e8 andato nel pallone\u00bb: perch\u00e9 succede, cosa fare prima e dopo la verifica, le frasi che aiutano e quelle che peggiorano.",
    rispostaBreve:
      "Il vuoto di memoria durante la verifica non \u00e8 scarso impegno: \u00e8 l'ansia che spegne proprio la parte del cervello che recupera i ricordi. Si combatte prima, non durante: preparazione a piccole dosi nei giorni precedenti, una \u00absimulazione\u00bb a casa senza voto per abituarsi alla situazione, una tecnica di respirazione imparata quando si \u00e8 tranquilli, e commenti dei genitori sul percorso (\u00abti sei preparato bene\u00bb) invece che sul voto.",
    etaMin: 7,
    etaMax: 11,
    minutiLettura: 6,
    aggiornata: "2026-10-05",
    skill: "emozioni",
    sezioni: [
      {
        titolo: "\u00abA casa la sapeva\u00bb: cosa succede davvero",
        paragrafi: [
          "\u00c8 la frase che ogni genitore ha detto almeno una volta: a casa rispondeva a tutto, davanti al foglio si \u00e8 bloccato. Non \u00e8 una scusa e non \u00e8 pigrizia: quando l'ansia sale oltre un certo punto, il corpo entra in modalit\u00e0 allarme e dirotta le energie via dalla parte del cervello che serve per recuperare i ricordi. Il \u00abvuoto\u00bb \u00e8 un effetto fisico, non un difetto di studio.",
          "I segnali tipici nei giorni prima: mal di pancia la mattina della verifica, sonno agitato, \u00abnon sono capace\u00bb detto spesso, e quel perfezionismo che continua a ripassare la cosa che sa gi\u00e0 perch\u00e9 ripassare le cose nuove fa paura.",
        ],
      },
      {
        titolo: "La preparazione \u00e8 l'ansiolitico migliore (se fatta cos\u00ec)",
        paragrafi: [
          "Il cuore del problema spesso non \u00e8 la verifica: \u00e8 arrivarci con tutto da studiare all'ultimo. Le piccole dosi distribuite nei giorni (la stessa regola di tabelline e poesie: poco, ma spesso) tolgono all'ansia il suo carburante principale, il \u00abnon ce la far\u00f2 mai\u00bb.",
          "Poi c'\u00e8 il trucco che i ricercatori chiamano esposizione e che a casa si chiama gioco: fare una finta verifica. Stesso tempo, foglio, silenzio \u2014 ma senza voto e con sdrammatizzazione finale. Il cervello impara che la situazione \u00abfoglio + tempo\u00bb non \u00e8 pericolosa, e in classe la riconosce invece di temerla. Due o tre simulazioni valgono pi\u00f9 di dieci ripassi.",
          "La sera prima: ripasso leggero, zaino pronto, nanna presto. La mattina: colazione e una frase di fiducia concreta \u2014 non \u00abandr\u00e0 benissimo\u00bb (che \u00e8 una pressione travestita) ma \u00abti sei preparato, qualunque cosa esca te la cavi\u00bb.",
        ],
      },
      {
        titolo: "Le armi da dare al bambino (da imparare quando \u00e8 tranquillo)",
        paragrafi: [
          "La respirazione lenta funziona davvero, ma solo se \u00e8 gi\u00e0 automatica: insegnarla durante il panico \u00e8 inutile. Si impara giocando nei giorni tranquilli \u2014 \u00abgonfia la pancia come un palloncino, 4 secondi dentro, 4 fuori, 3 volte\u00bb \u2014 e si prova insieme prima della finta verifica.",
          "Poi la strategia del \u00absalta e torna\u00bb: se una domanda ti blocca, passa alla successiva e torna dopo. I bambini ansiosi si incagliano sulla prima difficolt\u00e0 e bruciano il tempo; sapere che \u00absaltare \u00e8 permesso\u00bb \u00e8 liberatorio. E un gesto-ancora deciso insieme (toccare il banco, stringere la matita) come segnale di \u00abrespiro e riparto\u00bb.",
        ],
      },
      {
        titolo: "Dopo la verifica: dove si vince o si perde tutto",
        paragrafi: [
          "Il commento al voto costruisce (o smonta) l'ansia della verifica successiva. Funziona lodare il processo \u2014 \u00abavevi preparato bene, si \u00e8 visto\u00bb \u2014 e trattare gli errori come informazioni: \u00abquesta non l'avevi capita, la riguardiamo\u00bb. Non funzionano i confronti (\u00abtuo fratello...\u00bb), i premi in denaro sul voto, e nemmeno l'esagerare la festa per il voto alto: dice al bambino che \u00e8 il voto a misurare quanto vale.",
          "E se \u00e8 andata male dopo tanta preparazione, la frase giusta \u00e8 una sola: \u00ab\u00e8 un voto, non sei tu. Vediamo cosa ci dice.\u00bb",
        ],
      },
      {
        titolo: "Quando serve un aiuto in pi\u00f9",
        paragrafi: [
          "Un po' di tensione prima di una verifica \u00e8 normale e perfino utile. I campanelli sono altri: mal di pancia o vomito sistematici nei giorni di verifica, pianti o rifiuto di andare a scuola, blackout che capitano sempre nonostante una preparazione vera. In quei casi parlatene prima con l'insegnante (spesso pu\u00f2 aiutare con piccoli accorgimenti in classe) e, se il quadro non migliora, con il pediatra: l'ansia scolastica si tratta bene, soprattutto se presa presto.",
        ],
      },
    ],
    faq: [
      {
        domanda: "Perch\u00e9 mio figlio sa tutto a casa e si blocca in classe?",
        risposta:
          "Perch\u00e9 l'ansia alta interferisce fisicamente col recupero dei ricordi: il \u00abvuoto\u00bb \u00e8 un effetto dello stress, non un segno di studio insufficiente. Si previene con la preparazione distribuita e abituandolo alla situazione con finte verifiche senza voto.",
      },
      {
        domanda: "Cosa dire a un bambino la mattina della verifica?",
        risposta:
          "Una fiducia concreta: \u00abti sei preparato, qualunque cosa esca te la cavi\u00bb. Meglio evitare \u00abandr\u00e0 benissimo\u00bb e \u00abmi raccomando\u00bb: alzano l'asticella proprio nel momento sbagliato.",
      },
      {
        domanda: "Le tecniche di respirazione funzionano con i bambini?",
        risposta:
          "S\u00ec, ma solo se imparate e provate nei momenti tranquilli, finch\u00e9 diventano automatiche: insegnate durante il panico non servono. Il formato che funziona: pancia che si gonfia, 4 secondi dentro, 4 fuori, tre volte.",
      },
      {
        domanda: "Devo premiare i voti belli?",
        risposta:
          "Meglio di no: i premi sul voto insegnano che conta il risultato, ed \u00e8 esattamente il pensiero che alimenta l'ansia. Funziona riconoscere l'impegno \u2014 \u00abhai lavorato bene tutta la settimana\u00bb \u2014 che dipende da lui, a differenza del voto.",
      },
    ],
    giochi: ["le-emozioni-di-mizi", "tabelline", "leggi-e-rispondi"],
    foto: {
      scena:
        "Cameretta la sera, luce calda di una lampada. Una mamma seduta sul bordo del letto abbraccia di lato la figlia di circa 9 anni, che respira piano con gli occhi chiusi e un mezzo sorriso, una mano sulla pancia. Lo zaino di scuola è appoggiato a terra. Mizi è stretta tra le braccia della bambina.",
      alt: "Mamma abbraccia la figlia di 9 anni che respira con calma prima di una verifica, mentre stringe Mizi",
    },
  },
  {
    slug: "scrittura-in-corsivo",
    skill: "ortografia",
    titolo: "Il corsivo: quando si impara e come aiutare a casa",
    titoloBreve: "Il corsivo",
    descrizione:
      "A che età si impara il corsivo, come preparare la mano prima ancora di scrivere, gli errori di impugnatura da correggere subito e cosa fare se la scrittura resta faticosa.",
    rispostaBreve:
      "Il corsivo si impara in prima e seconda elementare (6-7 anni), ma la mano si prepara molto prima con plastilina, mollette, ritagli e cornicette: è motricità fine, non scrittura. A casa servono sessioni brevi e senza fretta, un'impugnatura corretta fin dall'inizio — correggerla dopo è molto più difficile — e tanta lettura del corsivo, che è un'abilità a parte e si allena leggendo storie scritte in corsivo.",
    etaMin: 5,
    etaMax: 8,
    minutiLettura: 6,
    aggiornata: "2026-10-09",
    sezioni: [
      {
        titolo: "Quando si inizia (e perché non serve anticipare)",
        paragrafi: [
          "In Italia il corsivo arriva di solito fra la fine della prima e la seconda elementare, dopo stampato maiuscolo e minuscolo. Non è un ritardo né una moda: il corsivo chiede movimenti continui e piccolissimi, e la mano di un bambino di cinque anni semplicemente non li ha ancora. Anticiparlo a tavolino non crea un vantaggio, crea un'impostazione sbagliata da smontare dopo.",
          "Quello che si può anticipare, invece, è la preparazione della mano. Un bambino che a cinque anni taglia con le forbici, appallottola la plastilina e colora dentro i bordi sta già facendo il lavoro che gli servirà per il corsivo, senza saperlo e divertendosi.",
        ],
      },
      {
        titolo: "Prima del corsivo: mani forti e gesti sciolti",
        paragrafi: [
          "La scrittura è un gesto sportivo in miniatura: servono spalla stabile, polso sciolto e dita forti. Gli esercizi migliori non sembrano esercizi: stendere e tagliare la pasta di sale, raccogliere ceci con le dita o con una molletta, strappare carta in pezzetti piccoli, avvitare e svitare tappi, infilare perline.",
          "Poi ci sono i tracciati: onde, ponti, anelli e cornicette disegnati grandi, prima col dito nell'aria o nella farina, poi col pennarello su fogli grandi, infine piccoli sul quaderno. Sono le \"palestre\" dei movimenti che diventeranno le, la, li. Cinque minuti quando capita valgono più di mezz'ora imposta la domenica.",
        ],
      },
      {
        titolo: "L'impugnatura: l'unica cosa da correggere subito",
        paragrafi: [
          "Sulla maggior parte degli errori di scrittura conviene chiudere un occhio: la grafia si sistema con il tempo. L'impugnatura no. Il modo in cui un bambino tiene la matita nei primi mesi diventa automatico in fretta, e un'impugnatura storta a sette anni è dura da cambiare a dieci. Quella corretta è la \"pinza a tre dita\": pollice e indice tengono, il medio appoggia, e la matita riposa nell'incavo fra pollice e indice.",
          "Un trucco che funziona: fategli tenere un fazzoletto appallottolato sotto anulare e mignolo mentre scrive. Quelle due dita restano occupate e le altre tre si sistemano quasi da sole. E controllate la postura: piedi a terra, foglio leggermente inclinato — verso sinistra per i destrimani, verso destra per i mancini.",
          "Per i mancini due attenzioni in più: il foglio spostato a sinistra del centro del corpo, e mai pretendere che la mano stia sotto la riga \"come gli altri\": il mancino vede quello che scrive inclinando il foglio, non torcendo il polso.",
        ],
      },
      {
        titolo: "Leggere il corsivo è un'altra abilità (e si allena)",
        paragrafi: [
          "Scrivere in corsivo e leggere il corsivo sono due abilità diverse: ci sono bambini che lo scrivono e poi non riescono a rileggere il quaderno, né il biglietto della nonna. La lettura del corsivo si allena da sola, con poco: basta avere sotto gli occhi testi in corsivo, brevi e dal contenuto piacevole.",
          "Su Gioca con Mizi le storie si possono leggere in stampato maiuscolo, minuscolo o corsivo con un tocco: la stessa storia che il bambino conosce già, nel carattere nuovo. Rileggere in corsivo una storia già letta in stampato è il gradino perfetto: il contenuto è noto, tutta l'attenzione va sulle lettere.",
        ],
      },
      {
        titolo: "Se la scrittura resta una fatica",
        paragrafi: [
          "C'è il bambino a cui il corsivo \"non piace\" e c'è quello per cui scrivere è una fatica vera: mano che duole dopo tre righe, lettere di dimensioni molto diverse fra loro, parole che salgono e scendono dalla riga, lentezza che non migliora con i mesi. Se in terza elementare scrivere è ancora così costoso, parlatene con l'insegnante: a volte dietro c'è una disgrafia, che non è pigrizia e si affronta tanto meglio quanto prima la si riconosce.",
          "Nel frattempo, a casa, togliete pressione: meno copiati lunghi, più scritte brevi e sensate (la lista della spesa, il biglietto per la nonna), e il permesso esplicito di essere lenti. Un bambino che scrive poco ma volentieri recupera; uno che scrive tanto odiando ogni riga no.",
        ],
      },
    ],
    faq: [
      {
        domanda: "A che età si impara il corsivo?",
        risposta:
          "In prima e seconda elementare, quindi fra i 6 e i 7 anni, dopo lo stampato. Prima si prepara la mano con giochi di motricità fine: plastilina, forbici, perline, cornicette.",
      },
      {
        domanda: "Mio figlio tiene male la matita: devo correggerlo?",
        risposta:
          "Sì, ed è una delle poche cose da correggere subito: l'impugnatura diventa automatica in fretta. Quella giusta è la pinza a tre dita; aiuta far tenere un fazzoletto appallottolato sotto anulare e mignolo mentre scrive.",
      },
      {
        domanda: "Il bambino è mancino: cambia qualcosa?",
        risposta:
          "Cambiano foglio e posizione, non l'obiettivo: foglio a sinistra del centro del corpo e inclinato verso destra, polso dritto sotto la riga mai forzato. Mancino non significa grafia peggiore.",
      },
      {
        domanda: "Scrive in corsivo ma non riesce a leggerlo: è normale?",
        risposta:
          "Sì: scrivere e leggere il corsivo sono abilità separate. Si allena leggendo testi brevi in corsivo, meglio se storie che il bambino già conosce in stampato, così l'attenzione va tutta sulle lettere.",
      },
    ],
    giochi: ["tocca-la-lettera", "ortografia-c-ch-g-gh", "leggi-e-rispondi"],
    foto: {
      scena:
        "Tavolo di legno vicino alla finestra. Primo piano delle mani di una bambina di circa 7 anni che traccia con un pastello una lunga linea a onde continue su un grande foglio, senza lettere. Accanto, pastelli a cera colorati e un vassoio con un po' di farina dove è disegnata una spirale col dito. Mizi è seduta sul tavolo e guarda le onde.",
      alt: "Mani di una bambina di 7 anni disegnano onde continue per prepararsi al corsivo, con Mizi sul tavolo",
    },
  },
  {
    slug: "festa-di-compleanno-semplice",
    skill: "emozioni",
    titolo: "Come organizzare una festa di compleanno semplice (e viverla bene)",
    titoloBreve: "La festa di compleanno",
    descrizione:
      "Quanti bambini invitare, quanto deve durare, il programma che regge davvero, inviti e conferme senza rincorrere nessuno, e un budget onesto senza sensi di colpa.",
    rispostaBreve:
      "La festa riuscita non \u00e8 quella con pi\u00f9 attrazioni: \u00e8 due ore al massimo, pochi invitati (per i piccoli vale la regola degli anni del bambino pi\u00f9 uno), tre giochi semplici guidati da un adulto e una torta. Decidete il budget prima, mettete il programma per iscritto e chiedete le conferme con una scadenza: il resto \u2014 inviti, conferme e ringraziamenti \u2014 oggi si prepara gratis in dieci minuti.",
    etaMin: 3,
    etaMax: 10,
    minutiLettura: 7,
    aggiornata: "2026-11-24",
    sezioni: [
      {
        titolo: "Quanto grande deve essere (meno di cos\u00ec)",
        paragrafi: [
          "La domanda giusta non \u00e8 \u00abcosa manca?\u00bb ma \u00abcosa posso togliere?\u00bb. Per i bambini piccoli funziona la vecchia regola degli anni pi\u00f9 uno: quattro invitati per un bambino di tre anni, cinque per uno di quattro. Un bambino di tre anni a una festa con venti coetanei non si diverte di pi\u00f9: si perde. Crescendo il gruppo si allarga da solo, ma fino alle elementari una festa piccola \u00e8 quasi sempre una festa migliore.",
          "Anche la durata va al ribasso: due ore bastano a qualunque et\u00e0, e per i pi\u00f9 piccoli ne avanzano. Il pomeriggio tra le 16 e le 18 \u00e8 la fascia che regge meglio: niente pisolino saltato, niente cena da gestire, e un orario di fine dichiarato nell'invito \u00e8 un regalo che fate a tutti i genitori.",
        ],
      },
      {
        titolo: "Il programma che regge: tre giochi e una torta",
        paragrafi: [
          "La scaletta che non tradisce \u00e8 sempre la stessa: venti minuti di arrivi e gioco libero, due o tre giochi guidati, la merenda, la torta con le candeline, i regali. I giochi di sempre funzionano perch\u00e9 sono di sempre: le belle statuine, la caccia al tesoro con tre indizi, i balli da copiare. Serve per\u00f2 un adulto che li guidi davvero: un gioco semplice condotto con energia batte qualunque gonfiabile.",
          "Tenete sempre un gioco di riserva in tasca per il momento in cui l'attenzione cala \u2014 succede, non \u00e8 un fallimento. E sotto i cinque anni mettete in conto che i genitori restano: contateli nelle sedie e nel caff\u00e8.",
          "Se volete la caccia al tesoro senza inventarla da zero, nel kit della festa di Giocamizi ci sono gli indizi da stampare, con lo stesso sfondo dell'invito; nello stesso kit trovate segnaposto, etichette per i sacchettini, festone col nome e topper per la torta. Si stampano a casa, gratis.",
        ],
      },
      {
        titolo: "Dove farla, se in casa non ci state",
        paragrafi: [
          "Casa, cortile e parco restano la scelta pi\u00f9 semplice. Quando lo spazio non basta, o \u00e8 inverno e il parco non \u00e8 un'opzione, le alternative sono di tre tipi: la sala feste in affitto (lo spazio \u00e8 vostro, il programma lo fate voi), la ludoteca o il parco giochi al coperto (spesso con un pacchetto che comprende animazione e merenda), e l'attivit\u00e0 vera e propria \u2014 una fattoria, un laboratorio, un laser game per i pi\u00f9 grandi \u2014 dove la festa \u00e8 l'esperienza.",
          "Prima di prenotare fate sempre le stesse quattro domande: cosa \u00e8 compreso nel prezzo (merenda, torta, animazione, pulizie), quanti bambini al massimo, quanto dura, e se potete portare la vostra torta. I prezzi cambiano molto da posto a posto e da stagione a stagione: chiedeteli scritti. Su Giocamizi, nella pagina della vostra citt\u00e0, trovate i posti per le feste presi dai loro siti ufficiali, con quello che dicono di offrire.",
        ],
      },
      {
        titolo: "Inviti e conferme senza rincorrere nessuno",
        paragrafi: [
          "Un buon invito risponde a tutto senza che nessuno debba scrivervi: giorno, orario di inizio e di fine, indirizzo, un numero per confermare e una riga per le allergie. La scadenza per le conferme \u2014 \u00abfateci sapere entro luned\u00ec\u00bb \u2014 non \u00e8 scortesia: \u00e8 quello che vi evita di comprare trenta pizzette per dodici bambini.",
          "Qui su Giocamizi gli inviti si fanno gratis nel creatore di biglietti: scegliete il tema, scrivete nome ed et\u00e0, e chi riceve l'invito conferma con un tocco su WhatsApp; sul biglietto stampato si pu\u00f2 mettere il QR \u00abInquadra e conferma\u00bb. Le conferme arrivano da sole, senza inseguire nessuno nelle chat.",
        ],
      },
      {
        titolo: "Il budget onesto",
        paragrafi: [
          "Il grosso della spesa \u00e8 quasi sempre la location: casa, cortile o il parco con un telo e due tavolini riportano la festa vicino allo zero. Si taglia senza che i bambini se ne accorgano su gadget e sacchettini costosi (una bolla di sapone vale quanto un giocattolo da tre euro) e sull'animatore sotto i quattro anni, et\u00e0 a cui i bambini spesso ne hanno paura.",
          "Non si taglia invece su due cose: la torta, che \u00e8 il centro simbolico della festa, e l'adulto \u2014 voi, un nonno, un'amica \u2014 che tiene i giochi. Se il pensiero dei trenta regali vi pesa, la proposta del regalo collettivo nell'invito \u00e8 ormai normale e quasi tutti i genitori la accolgono con sollievo.",
        ],
      },
      {
        titolo: "Il giorno dopo: i grazie (e le foto)",
        paragrafi: [
          "Il biglietto di ringraziamento scritto insieme al festeggiato \u00e8 il modo pi\u00f9 semplice di chiudere bene: cinque minuti, un grazie per il regalo ricevuto, e un piccolo esercizio di gratitudine che vale pi\u00f9 di una lezione. Anche questi si preparano gratis nel creatore del sito, con le frasi pronte dello stesso tema dell'invito.",
          "Sulle foto, una sola regola: prima di condividere immagini in cui compaiono i bambini degli altri, chiedete ai loro genitori. Un messaggio nel gruppo \u2014 \u00abposso mandare le foto della festa?\u00bb \u2014 costa dieci secondi e evita dispiaceri veri.",
        ],
      },
    ],
    faq: [
      {
        domanda: "Quanti bambini conviene invitare?",
        risposta:
          "Per i pi\u00f9 piccoli, gli anni del festeggiato pi\u00f9 uno: quattro invitati a tre anni, sei a cinque. Dalle elementari il gruppo cresce, ma una festa piccola resta quasi sempre pi\u00f9 riuscita di una affollata.",
      },
      {
        domanda: "Quanto deve durare una festa di compleanno?",
        risposta:
          "Due ore al massimo, a qualunque et\u00e0; la fascia 16\u201318 \u00e8 la pi\u00f9 comoda per tutti. Scrivere l'orario di fine nell'invito aiuta i genitori e d\u00e0 alla festa un confine chiaro.",
      },
      {
        domanda: "Devo invitare tutta la classe?",
        risposta:
          "No, non \u00e8 un obbligo: vale il buon senso. Se invitate quasi tutti, meglio tutti; se invitate pochi amici stretti, consegnate gli inviti fuori da scuola per non ferire nessuno.",
      },
      {
        domanda: "Dove si fa la festa se in casa non c'\u00e8 spazio?",
        risposta:
          "In una sala feste in affitto, in una ludoteca o in un parco giochi al coperto, oppure in un posto dove la festa \u00e8 un'esperienza (fattoria, laboratorio, laser game). Prima di prenotare chiedete per iscritto cosa \u00e8 compreso, quanti bambini al massimo, quanto dura e se potete portare la torta.",
      },
      {
        domanda: "Come gestisco le conferme che non arrivano?",
        risposta:
          "Mettete nell'invito una scadenza (\u00abentro luned\u00ec\u00bb) e un modo per confermare a un tocco: col nostro invito digitale la conferma parte da WhatsApp gi\u00e0 scritta. Chi non risponde entro la data, contatelo come assente e vivete sereni.",
      },
    ],
    giochi: ["le-emozioni-di-mizi", "memory-animali", "robot-ballerino"],
    strumenti: [
      { testo: "Crea l'invito", href: "/biglietti/crea?tipo=invito", nota: "Con la conferma a un tocco su WhatsApp e il QR sul biglietto stampato." },
      { testo: "Il kit della festa", href: "/biglietti/kit-festa", nota: "Caccia al tesoro, segnaposto, etichette, festone e topper da stampare." },
      { testo: "Dove fare la festa nella tua citt\u00e0", href: "/feste", nota: "Sale feste, ludoteche e parchi al coperto, citt\u00e0 per citt\u00e0." },
      { testo: "Il biglietto di ringraziamento", href: "/biglietti/crea?tipo=ringraziamento", nota: "Con le frasi pronte dello stesso tema dell'invito." },
    ],
    foto: {
      scena:
        "Soggiorno di casa addobbato in modo semplice: un festone di carta colorato senza scritte, pochi palloncini. Cinque bambini di circa 6 anni seduti in cerchio sul tappeto giocano a passarsi un pacco regalo, ridendo. Una torta fatta in casa sul tavolino. Mizi è seduta nel cerchio con un cappellino di carta.",
      alt: "Bambini giocano in cerchio a una festa di compleanno semplice in casa, con Mizi e il cappellino di carta",
    },
  },
  {
    slug: "memoria-e-concentrazione",
    titolo: "Memoria e concentrazione nei bambini: come si allenano davvero",
    titoloBreve: "Memoria e concentrazione",
    descrizione:
      "«Non sta attento», «dopo due minuti molla tutto»: quanto dura davvero l'attenzione a ogni età, cosa la allena (e cosa la brucia), e i giochi che fanno palestra senza sembrare esercizi.",
    rispostaBreve:
      "L'attenzione di un bambino dura pochi minuti per anno d'età: pretendere mezz'ora filata da un bambino di cinque anni è chiedere l'impossibile, non educarlo. Memoria e concentrazione si allenano come muscoli, con sessioni corte e giochi che le fanno lavorare — memory, trova le differenze, sequenze da ricordare — e con tre condizioni di contorno che pesano più di ogni esercizio: sonno a sufficienza, movimento ogni giorno e una cosa alla volta, senza televisione di sottofondo.",
    etaMin: 3,
    etaMax: 10,
    minutiLettura: 6,
    aggiornata: "2026-10-23",
    skill: "memoria",
    sezioni: [
      {
        titolo: "Quanto dura davvero l'attenzione (le aspettative giuste)",
        paragrafi: [
          "La regola pratica usata da insegnanti e pediatri: pochi minuti di attenzione guidata per ogni anno d'età. Un bambino di 4 anni regge 8-12 minuti su un'attività scelta da altri, uno di 8 anni una ventina. Non è pigrizia: è lo sviluppo del cervello, e in particolare della corteccia prefrontale, che matura fino ai vent'anni.",
          "Il paradosso che inganna tutti: lo stesso bambino «che non sta attento» passa un'ora sui mattoncini o sui cartoni. L'attenzione su ciò che scegliamo e ci piace è un altro circuito, molto più facile. La capacità che va allenata — ed è quella che serve a scuola — è restare su un compito anche quando non è la cosa più scintillante della stanza.",
        ],
      },
      {
        titolo: "Le tre condizioni che valgono più di ogni esercizio",
        paragrafi: [
          "Prima di qualunque gioco di memoria, tre cose di contorno fanno la differenza vera. Il sonno: è di notte che il cervello archivia quello che ha imparato di giorno, e un bambino di 6-12 anni ha bisogno di 9-12 ore; mezz'ora di nanna in più si vede sui compiti più di mezz'ora di ripasso in più. Il movimento: correre, saltare e arrampicarsi ossigenano e «scaricano» — un bambino che si è mosso si concentra meglio di uno rimasto fermo tutto il giorno.",
          "La terza è la più difficile in casa: una cosa alla volta. La televisione accesa di sottofondo, le notifiche, un fratello che gioca accanto al tavolo dei compiti frammentano l'attenzione proprio mentre si sta allenando. Non serve il silenzio assoluto: serve che l'attività in corso sia l'unica sul tavolo.",
        ],
      },
      {
        titolo: "I giochi che allenano la memoria (senza sembrare esercizi)",
        paragrafi: [
          "Il memory è l'attrezzo classico e funziona a qualunque età: ricordare dove si nasconde la carta gemella è memoria di lavoro pura. In casa funzionano anche il «gioco del vassoio» (sei oggetti, li guarda, ne togliete uno di nascosto: cosa manca?), il «sono andato al mercato e ho comprato...» dove ognuno ripete la lista e aggiunge una cosa, e le sequenze da rifare: battete un ritmo di mani, il bambino lo ripete, poi si allunga.",
          "Anche le poesie e le canzoncine sono palestra di memoria — e per quelle c'è la guida dedicata. Il principio è sempre lo stesso: poco, spesso, e a difficoltà che sale piano. Un gioco troppo facile annoia, uno troppo difficile frustra: quello giusto riesce quasi sempre, ma non sempre.",
        ],
      },
      {
        titolo: "E la concentrazione? Si allena restando, non resistendo",
        paragrafi: [
          "La concentrazione si allena finendo cose brevi, non sopportando cose lunghe. Meglio tre sessioni da dieci minuti completate che una da trenta subita: ogni attività portata a termine insegna al cervello che «restare» ha un premio. Trova le differenze, i puzzle, unire i puntini numerati, cercare tutti gli oggetti rossi della stanza: sono tutti giochi dove l'occhio deve restare sul compito fino alla fine.",
          "Due accorgimenti che aiutano: dire in anticipo quanto durerà («facciamo questo, poi merenda» — il traguardo visibile allunga la tenuta) e rispettare le pause vere tra un'attività e l'altra: cinque minuti di salti valgono più di cinque minuti di video, perché il video non riposa l'attenzione, la consuma.",
        ],
      },
      {
        titolo: "Quando parlarne con qualcuno",
        paragrafi: [
          "Un bambino che si distrae è un bambino: la distrazione da sola non è un campanello. I segnali da osservare sono altri, e contano se durano da mesi e compaiono dappertutto (a scuola, a casa, nel gioco): non riesce a finire nemmeno le attività che ama, perde continuamente le sue cose, sembra non ascoltare anche nel faccia a faccia, e la scuola segnala le stesse difficoltà che vedete voi. In quel caso parlatene col pediatra, senza ansia: se c'è qualcosa, prima si inquadra e meglio si gestisce; molto più spesso la risposta è semplicemente che serviva tempo.",
        ],
      },
    ],
    faq: [
      {
        domanda: "Quanto dura l'attenzione di un bambino?",
        risposta:
          "La regola pratica: pochi minuti per ogni anno d'età, su attività guidate da altri. A 4 anni 8-12 minuti, a 8 anni una ventina. Sulle attività che sceglie e che ama può durare molto di più: è un circuito diverso, e non è quello che serve a scuola.",
      },
      {
        domanda: "Come migliorare la concentrazione di un bambino?",
        risposta:
          "Sessioni corte portate a termine (meglio tre da dieci minuti finite che una da trenta subita), un traguardo annunciato prima («questo, poi merenda»), una cosa sola sul tavolo senza TV di sottofondo, e pause di movimento vero tra un'attività e l'altra.",
      },
      {
        domanda: "Quali giochi allenano la memoria?",
        risposta:
          "Il memory, il gioco del vassoio (cosa manca?), le liste da ripetere e allungare («sono andato al mercato...»), i ritmi di mani da rifare, le poesie e le canzoncine. Poco e spesso, con difficoltà che sale piano.",
      },
      {
        domanda: "Mio figlio si distrae sempre: devo preoccuparmi?",
        risposta:
          "Quasi sempre no: la distrazione è normale, soprattutto sotto i 7 anni. I segnali diversi sono difficoltà che durano da mesi, compaiono dappertutto (anche nei giochi che ama) e vengono notate anche dalla scuola: in quel caso se ne parla col pediatra.",
      },
    ],
    giochi: ["cosa-manca", "memory-animali", "trova-le-differenze", "sequenze-logiche"],
    foto: {
      scena:
        "Tappeto del soggiorno. Un bambino di circa 7 anni e il papà giocano a memory con grandi carte di cartone colorate a faccia in giù; il bambino ne gira una con espressione concentrata. Le carte mostrano solo forme e colori semplici, senza scritte. Mizi è seduta accanto alle carte e le osserva.",
      alt: "Bambino di 7 anni gioca a memory con il papà sul tappeto, concentrato, con Mizi accanto alle carte",
    },
  },
  {
    slug: "bambino-non-sa-perdere",
    titolo: "Il bambino non sa perdere: come aiutarlo (senza farlo vincere sempre)",
    titoloBreve: "Imparare a perdere",
    descrizione:
      "Piange, lancia le carte, «non gioco più»: perché a 3-7 anni perdere è così difficile, cosa dire prima, durante e dopo la partita, e i giochi giusti per allenarsi a perdere bene.",
    rispostaBreve:
      "Fino a 6-7 anni non saper perdere è normale: il bambino vive la sconfitta come «sono meno bravo», e la capacità di gestire la delusione si sta ancora formando. Non serve farlo vincere sempre né schiacciarlo: si sceglie un gioco adatto all'età, si annuncia prima che si può perdere, l'adulto mostra ad alta voce come si perde bene, e dopo si accoglie la delusione ma non i gesti — le carte non si lanciano.",
    etaMin: 3,
    etaMax: 10,
    minutiLettura: 9,
    aggiornata: "2026-11-20",
    skill: "emozioni",
    sezioni: [
      {
        titolo: "Perché perdere è così difficile (ed è normale)",
        paragrafi: [
          "Per un bambino piccolo una partita persa non è un risultato: è un giudizio su di sé. «Ho perso» diventa in fretta «sono meno bravo», e da lì «non gioco più». È lo stesso meccanismo per cui a quattro anni si vuole essere sempre i primi in fila o i primi a finire la merenda.",
          "In più, la capacità di tenere a bada una delusione forte — aspettare, respirare, rimandare la reazione — è tra le ultime a maturare: si costruisce piano piano negli anni della scuola primaria. Un bambino di quattro o cinque anni che piange dopo aver perso a memory non è viziato: sta facendo i conti con un'emozione grande con gli strumenti che ha. Il compito dell'adulto è prestargliene altri, una partita alla volta.",
        ],
      },
      {
        titolo: "Farlo vincere sempre? No. Ma nemmeno stravincere",
        paragrafi: [
          "Lasciarlo vincere ogni volta sembra gentile, ma toglie l'allenamento: il giorno che perderà con un compagno, la botta sarà più forte. All'opposto, l'adulto che gioca sempre al massimo trasforma ogni partita in una lezione di sconfitta, e il bambino smette di voler giocare. La via di mezzo esiste ed è semplice.",
          "Con i più piccoli scegliete giochi dove conta la fortuna — il gioco dell'oca, la tombola, i giochi di carte con le regole più semplici: lì l'adulto perde davvero, senza fingere, e il bambino vede che succede a tutti. Nei giochi di abilità date un vantaggio dichiarato («io parto da tre caselle indietro», «io gioco con una mano sola»): è una regola, non un trucco, e potete toglierlo man mano che cresce.",
        ],
      },
      {
        titolo: "Prima, durante e dopo: cosa dire",
        paragrafi: [
          "Prima della partita mettete le cose in chiaro con una frase sola: «Si può vincere e si può perdere. Se perdi puoi essere arrabbiato, ma le pedine restano sul tavolo». Detto prima, a mente fredda, funziona molto meglio che detto dopo, in piena crisi.",
          "Durante, perdete voi ad alta voce, e fatelo bene: «Uffa, ho perso! Mi dispiace un po'. Mi è piaciuto giocare, facciamo la rivincita?». I bambini imparano a perdere guardando come perdono i grandi, non ascoltando prediche. Dopo, se la sconfitta è sua, accogliete l'emozione e fermate il gesto: «Sei deluso, lo capisco. Le carte però non si lanciano». Evitate il classico «è solo un gioco»: per lui in quel momento non lo è, e la frase gli dice che sta sbagliando a sentirsi così.",
        ],
      },
      {
        titolo: "I giochi giusti per allenarsi",
        paragrafi: [
          "Tre caratteristiche aiutano: partite brevi (una sconfitta da cinque minuti si recupera subito con la rivincita, una da un'ora no), un po' di fortuna (così non è sempre colpa sua) e, per i più sensibili, i giochi cooperativi dove si vince o si perde tutti insieme contro il gioco: si allena la delusione senza un avversario da odiare.",
          "Anche i giochi da soli contano: un puzzle che non viene, un labirinto da rifare, una differenza che non si trova. Sui giochi di Gioca con Mizi non c'è il timer né la scritta «hai perso»: un errore non chiude la partita, si riprova e basta. È una palestra tranquilla per il passo più importante, quello che viene prima di saper perdere con gli altri: sbagliare e riprovare senza crollare.",
        ],
      },
      {
        titolo: "I giochi cooperativi: una palestra, non una scorciatoia",
        paragrafi: [
          "Nei giochi da tavolo cooperativi non c'è un vincitore tra i giocatori: si sta tutti dalla stessa parte contro il gioco, e si vince o si perde insieme. Per un bambino che fa fatica a perdere è spesso il primo modo sopportabile di incontrare la sconfitta, perché nessuno esulta mentre lui è ultimo. Ne esistono dai quattro anni in su, con partite da un quarto d'ora.",
          "Due avvertenze. La prima: perdere insieme contro un mazzo di carte è un allenamento leggero, e non sostituisce quello vero. Prima o poi si perde contro un compagno, e quello si impara solo dove c'è un avversario: i cooperativi vanno alternati ai giochi normali, non messi al loro posto. La seconda: in questi giochi il più grande tende a decidere le mosse di tutti. Mettete una regola di casa, «ognuno decide il proprio turno», altrimenti il piccolo sta solo guardando giocare gli altri. Nella guida sui giochi da tavolo cooperativi, tra le letture consigliate qui sotto, trovate dieci titoli con età e durata dichiarate dagli editori.",
        ],
      },
      {
        titolo: "Fratelli: quando a perdere è sempre il più piccolo",
        paragrafi: [
          "Tre o quattro anni di differenza, in un gioco di abilità, sono troppi: il grande vince sempre e il piccolo impara solo che non vale la pena provarci. Chiedere al grande di perdere apposta non funziona, perché il piccolo se ne accorge e il grande si sente preso in giro.",
          "Funzionano meglio tre cose. Il vantaggio dichiarato, come regola e non come regalo: «lui parte con due carte in più», «tu giochi con la mano sinistra». Le squadre miste: il grande e il piccolo insieme contro un genitore, così per una volta la bravura del grande è un aiuto. E i giochi dove conta la fortuna, in cui l'età non serve a niente. Al grande date un compito che lo faccia sentire importante senza fargli comandare la partita: leggere le carte, tenere il punteggio, spiegare le regole.",
        ],
      },
      {
        titolo: "Cinque errori che facciamo noi grandi",
        paragrafi: [
          "Il primo è prendere in giro, anche con affetto: «ma come, piangi per una partita?». Detto da un adulto, a caldo, brucia. Il secondo è legare un premio alla vittoria: «chi vince sceglie il cartone» alza la posta proprio dove vorremmo abbassarla. Il terzo è fare la predica mentre è ancora arrabbiato: in quel momento non ascolta, e si parla meglio la sera, o il giorno dopo.",
          "Il quarto è il confronto: «tua sorella alla tua età non faceva così». Non lo aiuta a perdere meglio, gli dà un motivo in più per sentirsi il meno bravo. Il quinto è smettere di giocare per evitare le scenate. È comprensibile, ma è l'unica mossa che garantisce di non migliorare: saper perdere si allena solo perdendo, in piccole dosi e con qualcuno accanto.",
        ],
      },
      {
        titolo: "Un piano per due settimane",
        paragrafi: [
          "Scegliete un solo gioco, breve e con un po' di fortuna, e giocatelo tre volte a settimana: sempre lo stesso, così le regole non sono più una fatica e resta solo da allenare la parte difficile. Prima di ogni partita, la stessa frase: «Si può vincere e si può perdere». Dopo ogni partita, chiunque abbia vinto, la stretta di mano e la domanda «rivincita?».",
          "Su un foglio attaccato al frigo segnate una crocetta per ogni partita finita senza lanciare niente, non per ogni vittoria. È un dettaglio, ma sposta il traguardo: l'obiettivo non è vincere, è arrivare in fondo. Dopo due settimane non avrete un bambino che perde col sorriso; avrete, di solito, crisi più corte e una rivincita chiesta più spesso. È già moltissimo.",
        ],
      },
      {
        titolo: "A calcio, in piscina, alle gare",
        paragrafi: [
          "Nello sport la sconfitta è pubblica, e pesa di più. Il viaggio di ritorno in macchina non è il momento dell'analisi della partita: bastano un abbraccio, la merenda e, se ne ha voglia lui, due parole. Quando ne parlate, commentate quello che ha fatto e non il risultato: «ho visto che non hai mollato nel secondo tempo» vale più di «avete perso per colpa dell'arbitro», che gli insegna a cercare un colpevole.",
          "Se le reazioni a ogni sconfitta diventano un problema per lui o per la squadra, parlatene con l'allenatore: ha visto passare decine di bambini della stessa età e spesso ha già una strada.",
        ],
      },
      {
        titolo: "Quando parlarne con qualcuno",
        paragrafi: [
          "Le scenate dopo una sconfitta si diradano di solito tra i sei e gli otto anni, e a fasi alterne: una settimana va meglio, poi arriva la partita di calcio persa e sembra di essere tornati indietro. È normale. Vale la pena parlarne con le maestre o col pediatra se dopo i sette-otto anni le reazioni restano molto forti e frequenti, se compaiono in tutte le situazioni (scuola, sport, giochi in casa) o se il bambino arriva a evitare qualunque attività dove potrebbe non riuscire: in quel caso conviene capire insieme che cosa c'è dietro.",
        ],
      },
    ],
    faq: [
      {
        domanda: "È normale che un bambino non sappia perdere?",
        risposta:
          "Sì, fino a 6-7 anni è normale: il bambino vive la sconfitta come un giudizio su di sé e la capacità di gestire la delusione si sta ancora formando. Migliora con gli anni e con l'esempio degli adulti, a fasi alterne.",
      },
      {
        domanda: "Devo lasciarlo vincere?",
        risposta:
          "Non sempre. Meglio scegliere giochi di fortuna, dove anche l'adulto perde davvero, e nei giochi di abilità dare un vantaggio dichiarato («io parto tre caselle indietro»), da togliere man mano che il bambino cresce.",
      },
      {
        domanda: "Cosa dire quando piange perché ha perso?",
        risposta:
          "Accogliete l'emozione e fermate il gesto: «Sei deluso, lo capisco. Le carte però non si lanciano». Evitate «è solo un gioco», che gli dice che sbaglia a sentirsi così, e proponete la rivincita quando si è calmato.",
      },
      {
        domanda: "Quali giochi aiutano a imparare a perdere?",
        risposta:
          "Partite brevi, con un po' di fortuna (gioco dell'oca, tombola, carte semplici) e i giochi cooperativi, dove si vince o si perde tutti insieme. Anche i giochi da soli senza timer, come puzzle e labirinti, allenano a sbagliare e riprovare.",
      },
      {
        domanda: "I giochi cooperativi aiutano un bambino che non sa perdere?",
        risposta:
          "Aiutano, perché la sconfitta è di tutta la squadra e pesa meno. Ma non insegnano a perdere contro un'altra persona: vanno alternati ai giochi in cui si vince e si perde, non messi al loro posto.",
      },
      {
        domanda: "Cosa fare se a perdere è sempre il fratello più piccolo?",
        risposta:
          "Dategli un vantaggio dichiarato, come regola («lui parte con due carte in più»), fate squadre miste con il grande e il piccolo insieme contro un adulto, e scegliete giochi di fortuna, dove l'età non conta. Non chiedete al grande di perdere apposta: se ne accorgono tutti e due.",
      },
    ],
    giochi: ["memory-animali", "le-emozioni-di-mizi", "puzzle-facile", "labirinto-dei-tesori", "labirinto-a-blocchi"],
    foto: {
      scena:
        "Tavolo del soggiorno dopo una partita a un gioco da tavolo. Un bambino di circa 6 anni ha il broncio con le braccia incrociate; la mamma, seduta accanto, gli tende la mano per stringerla con un sorriso affettuoso, e la sorella maggiore sorride. Il tabellone ha solo caselle colorate senza scritte. Mizi è seduta sul tabellone.",
      alt: "Mamma tende la mano al figlio di 6 anni dopo una partita persa, con Mizi seduta sul tabellone",
    },
  },
  {
    slug: "imparare-a-contare",
    titolo: "Imparare a contare: come insegnare i numeri ai bambini da 3 a 6 anni",
    titoloBreve: "Imparare a contare",
    descrizione:
      "Dice «uno, due, tre… dieci» ma non sa quante caramelle ha in mano? È normale. Le tappe per imparare a contare davvero dai 3 ai 6 anni, e i giochi di tutti i giorni che aiutano più delle schede.",
    rispostaBreve:
      "Recitare i numeri non è ancora contare. Il bambino impara prima la filastrocca «uno, due, tre», poi ad abbinare un numero a ogni oggetto toccandolo, e infine, di solito intorno ai 4 anni, a capire che l'ultimo numero detto è «quanti sono». A casa funzionano poche cose fatte spesso: contare oggetti veri spostandoli uno per uno, chiedere alla fine «quindi quanti sono?» e giocare con dadi, scale e carte, senza esercizi a tavolino.",
    etaMin: 3,
    etaMax: 6,
    minutiLettura: 6,
    aggiornata: "2026-10-31",
    skill: "numeri",
    sezioni: [
      {
        titolo: "Dire i numeri non è ancora contare",
        paragrafi: [
          "Molti bambini di tre anni recitano «uno, due, tre… dieci» come una filastrocca, ma se chiedete quante macchinine ci sono sul tappeto ricominciano da capo o rispondono un numero a caso. Non c'è niente di strano: hanno imparato la sequenza delle parole, che è il primo passo, ma non ancora il suo significato.",
          "Contare davvero mette insieme più cose: dire i numeri sempre nello stesso ordine, abbinare un numero e uno solo a ogni oggetto, e capire che l'ultimo numero detto dice quanti sono in tutto. Gli psicologi che hanno studiato il conteggio li chiamano i principi del contare, e i bambini li conquistano uno alla volta, non tutti insieme.",
        ],
      },
      {
        titolo: "Le tappe, più o meno per età",
        paragrafi: [
          "Tra i 2 e i 3 anni arriva la filastrocca dei numeri, spesso con dei buchi («uno, due, quattro, sette»), e il bambino riconosce a colpo d'occhio quantità piccolissime, uno, due, a volte tre oggetti, senza contarli.",
          "Tra i 3 e i 4 anni impara a toccare un oggetto per ogni numero detto, all'inizio saltandone qualcuno o contandone uno due volte. Di solito intorno ai 4 anni capisce che l'ultimo numero è la risposta a «quanti sono?»: è il vero salto, e da lì riesce a darvi «quattro mele» se glielo chiedete.",
          "Tra i 5 e i 6 anni il conteggio diventa sicuro fino a 10 e oltre, si riconoscono le cifre scritte e cominciano l'«uno in più» e l'«uno in meno», che sono già le prime addizioni e sottrazioni. Le età sono indicative: tra un bambino e l'altro ci possono essere mesi di differenza, ed è normale.",
        ],
      },
      {
        titolo: "Come aiutarlo a casa, senza schede",
        paragrafi: [
          "Contate cose vere e toccatele: i gradini delle scale, i biscotti nel piatto, le mollette sul filo. Spostare ogni oggetto da una parte all'altra mentre si dice il numero aiuta a non saltarne e a non contarne uno due volte.",
          "Alla fine chiedete sempre «quindi quanti sono?»: è la domanda che allena il passo più difficile. Ogni tanto invertite i ruoli: «dammi tre cucchiai» obbliga a fermarsi al numero giusto, ed è più difficile che contare tutto quello che c'è sul tavolo.",
          "Aiutano molto anche i giochi con il dado: riconoscere i puntini senza contarli e avanzare di tante caselle quante dice il dado è matematica vera, fatta giocando. Lo stesso vale per la spesa: contare le mele nel sacchetto, o le monete per pagare una cosa piccola.",
        ],
      },
      {
        titolo: "Dopo il 10: le cifre e le prime operazioni",
        paragrafi: [
          "Quando il conteggio fino a 10 è sicuro si passa alle cifre scritte, abbinandole sempre a una quantità, il 5 accanto a cinque cose, e non come disegni da copiare. Poi vengono i numeri fino a 20, dove la regola si nasconde dietro parole come «undici» e «dodici», e i primi problemi da tavola: «avevi tre biscotti, ne mangi uno, quanti ne restano?».",
          "A scuola i numeri entro il 20 sono il lavoro della prima elementare. A casa non serve anticipare il programma: serve che il bambino abbia contato tante cose vere, e che i numeri gli sembrino un gioco e non una prova.",
        ],
      },
      {
        titolo: "Quando parlarne con qualcuno",
        paragrafi: [
          "Se verso i 5 anni il bambino non riesce ancora a contare con sicurezza piccoli gruppi di oggetti, o fatica molto più dei compagni a riconoscere le quantità piccole a colpo d'occhio, vale la pena parlarne con le maestre della scuola dell'infanzia o con il pediatra. Spesso è solo questione di tempo e di occasioni, ma un confronto aiuta a capire se serve un aiuto in più.",
        ],
      },
    ],
    faq: [
      {
        domanda: "A che età un bambino sa contare fino a 10?",
        risposta:
          "Recitare i numeri fino a 10 arriva spesso tra i 3 e i 4 anni; contare davvero dieci oggetti sapendo quanti sono, di solito tra i 4 e i 5 anni. Le differenze tra un bambino e l'altro sono ampie e normali.",
      },
      {
        domanda: "Dice i numeri ma non sa quanti sono: è normale?",
        risposta:
          "Sì. Ha imparato la sequenza delle parole, che è il primo passo. Il significato arriva contando oggetti veri, spostandoli uno per uno, e chiedendo alla fine «quanti sono?».",
      },
      {
        domanda: "Meglio le schede o i giochi per imparare i numeri?",
        risposta:
          "Tra i 3 e i 6 anni funzionano meglio i giochi con oggetti veri: dadi, scale, carte, la spesa. Le schede servono più avanti, quando il conteggio è già sicuro.",
      },
      {
        domanda: "Come si insegna a scrivere i numeri?",
        risposta:
          "Sempre insieme a una quantità: il 3 accanto a tre oggetti. Copiare le cifre come disegni non insegna che cosa vogliono dire.",
      },
    ],
    giochi: ["conta-fino-a-10", "unisci-i-puntini", "addizioni-entro-20", "salvadanaio"],
    foto: {
      scena:
        "Cucina al mattino. Un bambino di circa 4 anni conta dei mandarini mettendoli uno a uno in una ciotola, toccandoli con il dito; la nonna accanto conta con lui. Tavolo di legno, luce morbida. Mizi è seduta accanto alla ciotola. Nessun numero scritto.",
      alt: "Bambino di 4 anni conta i mandarini uno a uno con la nonna, con Mizi accanto alla ciotola",
    },
  },
  {
    slug: "frazioni-spiegate-ai-bambini",
    titolo: "Come spiegare le frazioni ai bambini: dalla pizza ai numeri",
    titoloBreve: "Le frazioni",
    descrizione:
      "Le frazioni in terza, quarta e quinta elementare: come spiegarle con pizza, fogli piegati e strisce di carta, perché un quarto è più piccolo di un terzo e gli errori più comuni da evitare.",
    rispostaBreve:
      "Una frazione dice due cose: in quante parti UGUALI è diviso l'intero (il numero sotto, il denominatore) e quante di quelle parti prendiamo (il numero sopra, il numeratore). Si spiega prima con le mani, piegando fogli, tagliando una pizza o spezzando una tavoletta di cioccolato, e solo dopo con i numeri scritti; l'errore più comune da smontare è pensare che 1/4 sia più grande di 1/3 perché 4 è più grande di 3.",
    etaMin: 8,
    etaMax: 10,
    minutiLettura: 6,
    aggiornata: "2026-11-03",
    skill: "matematica",
    sezioni: [
      {
        titolo: "Prima le mani, poi i numeri",
        paragrafi: [
          "A scuola le frazioni di solito arrivano in terza elementare e si allargano in quarta e in quinta. Il passaggio difficile non è la scrittura, è l'idea: un intero si può dividere in parti, e quelle parti hanno un nome. Per questo conviene cominciare da cose che si toccano e si dividono davvero: una pizza, una tavoletta di cioccolato, un foglio, una barretta di pongo.",
          "Un esercizio semplicissimo: prendete un foglio, piegatelo a metà e poi ancora a metà, apritelo e contate i rettangoli. Sono quattro, tutti uguali: ognuno è un quarto. Colorarne tre e dire «tre quarti» vale più di una pagina di definizioni, perché il bambino vede da dove arrivano i due numeri.",
        ],
      },
      {
        titolo: "Sopra e sotto la linea: cosa vogliono dire",
        paragrafi: [
          "Il numero sotto la linea, il denominatore, dice in quante parti uguali è stato diviso l'intero: dà il nome alle parti (metà, terzi, quarti, quinti). Il numero sopra, il numeratore, dice quante di quelle parti stiamo prendendo. In 3/8 la pizza è tagliata in otto fette e ne prendiamo tre.",
          "Un trucco che aiuta: leggete le frazioni ad alta voce come si dicono e non come si scrivono, «tre ottavi» e non «tre fratto otto». Così il denominatore diventa un nome, come «fette», e il numeratore un numero di cose, come in «tre fette».",
        ],
      },
      {
        titolo: "Le parti devono essere uguali",
        paragrafi: [
          "Molti bambini disegnano una torta divisa in quattro pezzi di grandezza diversa e la chiamano «quarti». Vale la pena fermarsi: se le fette non sono uguali, non sono quarti. Un buon test a tavola è chiedere «se ti do questa fetta e a tuo fratello quest'altra, è giusto?». Il senso di giustizia dei bambini fa il resto.",
          "Lo stesso vale per i disegni sul quaderno: un rettangolo diviso in strisce uguali funziona meglio di un cerchio, perché tagliare un cerchio in tre parti uguali a mano libera è difficile anche per un adulto.",
        ],
      },
      {
        titolo: "Perché un quarto è più piccolo di un terzo",
        paragrafi: [
          "È l'errore più diffuso, e ha una logica: per tutta la vita il bambino ha imparato che 4 è più di 3, quindi 1/4 gli sembra più di 1/3. La risposta non è ripetere la regola, è farglielo vedere: dividete la stessa pizza fra tre amici e fra quattro amici e chiedete in quale caso la fetta è più grande. Più persone ci sono, più la fetta è piccola.",
          "Con le strisce di carta l'idea diventa evidente: tre strisce della stessa lunghezza, una piegata a metà, una in tre e una in quattro, messe una sotto l'altra. Si vede subito che due quarti e una metà coprono lo stesso pezzo: è il primo incontro con le frazioni equivalenti, senza nemmeno nominarle.",
        ],
      },
      {
        titolo: "Le frazioni di tutti i giorni",
        paragrafi: [
          "Le frazioni sono già in casa: mezz'ora e un quarto d'ora sull'orologio, mezzo litro di latte, mezzo panetto di burro in una ricetta, metà della paghetta da mettere da parte. Ogni volta che ne usate una, fate notare che è una frazione: «un quarto d'ora sono quindici minuti, perché un'ora divisa in quattro parti uguali fa quindici».",
          "Cucinare insieme è l'esercizio migliore: dimezzare una ricetta, misurare mezzo bicchiere, tagliare una torta in otto. Il bambino usa le frazioni per uno scopo vero, ed è lì che smettono di essere un argomento di scuola.",
        ],
      },
    ],
    faq: [
      {
        domanda: "In che classe si fanno le frazioni?",
        risposta:
          "Di solito si cominciano in terza elementare con l'idea di parte di un intero, e si approfondiscono in quarta e quinta con confronti, frazioni equivalenti e frazioni di un numero. Ogni scuola ha i suoi tempi.",
      },
      {
        domanda: "Come si spiega il numeratore e il denominatore?",
        risposta:
          "Il denominatore (sotto) dice in quante parti uguali è diviso l'intero; il numeratore (sopra) dice quante parti prendiamo. In 3/4 una pizza è tagliata in quattro fette uguali e ne prendiamo tre.",
      },
      {
        domanda: "Perché mio figlio pensa che 1/4 sia più di 1/3?",
        risposta:
          "Perché confronta i numeri e non le parti: 4 è più di 3. Fategli dividere la stessa pizza fra tre e fra quattro persone: vedrà che con più persone la fetta è più piccola.",
      },
      {
        domanda: "Quali giochi aiutano con le frazioni?",
        risposta:
          "Tutti quelli in cui si divide qualcosa in parti uguali: tagliare pizza e torte, piegare fogli, i mattoncini da costruzione, le ricette. Online, giochi dove si tocca la frazione su una figura, come la pizza delle frazioni di Giocamizi.",
      },
    ],
    giochi: ["pizza-delle-frazioni", "l-orologio", "tabelline", "salvadanaio"],
    foto: {
      scena:
        "Cucina la sera. Una bambina di circa 9 anni taglia con l'aiuto del papà una pizza fatta in casa in otto fette uguali, con un tagliapizza; il papà le tiene la mano sul manico. Teglia di metallo, tovaglia a quadretti. Mizi è seduta sul tavolo e guarda le fette.",
      alt: "Bambina di 9 anni divide una pizza in otto fette uguali con il papà, con Mizi sul tavolo",
    },
  },
  {
    slug: "paghetta-ai-bambini",
    titolo: "La paghetta ai bambini: da che età, quanto dare e come farla funzionare",
    titoloBreve: "La paghetta",
    descrizione:
      "Quando cominciare con la paghetta, quanto dare a un bambino delle elementari, se legarla ai lavoretti di casa e come usarla per insegnare a contare i soldi, aspettare e risparmiare.",
    rispostaBreve:
      "La paghetta si può cominciare verso i 6-7 anni, quando il bambino sa contare le monete e capisce che una cosa costa: una piccola somma fissa, data sempre lo stesso giorno, che può spendere da solo, anche sbagliando. Più della cifra contano tre regole: regolarità, libertà di scelta e niente anticipi, così impara ad aspettare e a mettere da parte per qualcosa che desidera.",
    etaMin: 6,
    etaMax: 12,
    minutiLettura: 7,
    aggiornata: "2026-12-18",
    skill: "matematica",
    sezioni: [
      {
        titolo: "Da che età cominciare",
        paragrafi: [
          "Non c'è un'età giusta per legge, ma c'è un momento in cui la paghetta comincia ad avere senso: quando il bambino riconosce le monete, sa contare fino a qualche euro e ha capito che le cose nei negozi hanno un prezzo. Per molti bambini succede in prima o seconda elementare, verso i 6-7 anni.",
          "Prima di quell'età i soldi si possono già toccare e contare per gioco, per esempio facendo la spesa finta a casa o lasciandogli pagare il pane alla cassa. La paghetta vera arriva quando può decidere da solo cosa farne.",
        ],
      },
      {
        titolo: "Quanto dare: piccola, fissa e regolare",
        paragrafi: [
          "La cifra conta meno di quanto si pensi. Deve essere abbastanza da permettere una piccola scelta (un pacchetto di figurine, un gelato, una matita colorata speciale) e abbastanza poca da costringere ad aspettare per le cose più grandi. Alle elementari bastano pochi euro alla settimana; con le medie si può passare a una paghetta mensile un po' più grande, che il ragazzo deve far durare.",
          "Più della cifra conta la regolarità: stesso giorno, stessa somma, senza dimenticanze. Se la paghetta arriva quando capita, il bambino non può organizzarsi, e organizzarsi è proprio quello che deve imparare.",
        ],
      },
      {
        titolo: "Lasciare che sbagli (con i soldi piccoli)",
        paragrafi: [
          "La paghetta serve se il bambino può spenderla come vuole, anche male. Se ogni acquisto deve essere approvato, resta un regalo con l'autorizzazione dei genitori. Lasciatelo comprare il giocattolo che si romperà in due giorni: la delusione di aver finito i soldi per una cosa che non valeva la pena insegna più di qualsiasi spiegazione, e costa pochi euro.",
          "La regola che fa la differenza è una sola: niente anticipi. Se la paghetta di questa settimana è finita, si aspetta la prossima. È lì che nasce l'idea di mettere da parte.",
        ],
      },
      {
        titolo: "I tre barattoli: spendere, risparmiare, regalare",
        paragrafi: [
          "Un metodo semplice e molto usato sono tre barattoli o tre buste: uno per le spese di tutti i giorni, uno per risparmiare per qualcosa di più grande, uno per regalare (un pensiero per un amico, la festa della mamma, una raccolta a scuola). Il bambino divide da solo la paghetta appena la riceve.",
          "Per il barattolo del risparmio aiuta molto un obiettivo concreto: una foto del gioco che desidera attaccata sopra, e una tacca per ogni settimana che manca. Vedere il barattolo che si riempie rende l'attesa sopportabile, e il giorno dell'acquisto il bambino conta da solo le monete alla cassa.",
        ],
      },
      {
        titolo: "I soldi di Natale e della Befana: cosa farne",
        paragrafi: [
          "Tra Natale e l'Epifania arrivano spesso le buste dei nonni e degli zii: per un bambino sono somme molto più grandi della paghetta di tutte le settimane. Conviene decidere la regola prima di aprirle, non dopo, quando ha già in mente cosa comprare. Una divisione semplice: una parte si spende come vuole, una parte va nel barattolo del risparmio per l'obiettivo grande, e il resto lo mettete da parte voi, spiegandogli dove va e a cosa servirà. Non esiste una proporzione giusta: conta che sia chiara e che resti la stessa anche l'anno dopo.",
          "Aprite le buste insieme e contate i soldi con lui: banconote, monete, somme e sottrazioni diventano matematica vera. Intanto scrivete su un foglio chi ha regalato cosa: serve per ringraziare, con una telefonata o con un biglietto fatto da lui, ed è il momento giusto per ricordare che dietro una busta c'è una persona che ha pensato a lui.",
          "Se vuole spendere tutto e subito per un gioco grande, provate la regola dei tre giorni: si scrive il desiderio su un foglietto e, se dopo tre giorni lo vuole ancora, si va a comprarlo con la parte libera e, se serve, con i risparmi. Spesso il desiderio regge e l'acquisto diventa più suo; a volte cambia idea da solo, senza bisogno di un no.",
        ],
      },
      {
        titolo: "Paghetta e lavoretti di casa",
        paragrafi: [
          "Molte famiglie si chiedono se la paghetta vada «guadagnata» con i lavoretti. Molti esperti di educazione consigliano di tenere separate le due cose: apparecchiare, rifare il letto e mettere in ordine si fanno perché si vive insieme, non per soldi. Se ogni piccolo aiuto diventa un compenso, il rischio è sentirsi rispondere «quanto mi dai?».",
          "Si possono però aggiungere lavori extra, fuori dalla routine, pagati a parte: lavare la macchina, sistemare la cantina, aiutare in giardino. Così il bambino scopre che il lavoro produce soldi, senza che la paghetta di base dipenda dal comportamento.",
        ],
      },
      {
        titolo: "La paghetta allena anche la matematica",
        paragrafi: [
          "Contare le monete, fare il resto, capire che due monete da 50 centesimi fanno un euro, calcolare quante settimane mancano al gioco nuovo: con la paghetta la matematica diventa una cosa che serve. Al supermercato potete chiedergli di controllare se i soldi bastano o quanto resta.",
          "Con i più grandi si possono introdurre le prime idee di bilancio: scrivere su un quaderno quanto entra e quanto esce, e confrontare il prezzo della stessa cosa in due negozi. Sono le basi dell'educazione finanziaria, imparate con soldi veri e piccoli.",
        ],
      },
    ],
    faq: [
      {
        domanda: "A che età si dà la paghetta?",
        risposta:
          "Di solito verso i 6-7 anni, quando il bambino riconosce le monete, sa contare qualche euro e ha capito che le cose hanno un prezzo. Prima i soldi si possono già usare per gioco, contando monete e facendo la spesa finta.",
      },
      {
        domanda: "Quanto dare di paghetta a un bambino delle elementari?",
        risposta:
          "Non c'è una cifra giusta: bastano pochi euro alla settimana, abbastanza per una piccola scelta e abbastanza pochi da dover aspettare per le cose più grandi. Conta di più darla sempre lo stesso giorno e senza anticipi.",
      },
      {
        domanda: "La paghetta va legata ai compiti di casa?",
        risposta:
          "Meglio di no per i lavoretti di tutti i giorni, che si fanno perché si vive insieme. Si possono pagare a parte i lavori extra, fuori dalla routine, così il bambino scopre che il lavoro produce soldi.",
      },
      {
        domanda: "Cosa fare con i soldi che i bambini ricevono a Natale?",
        risposta:
          "Decidete la regola prima di aprire le buste: una parte da spendere liberamente, una nel barattolo del risparmio per un obiettivo grande e il resto da mettere da parte voi, spiegandogli dove va. Contate i soldi insieme e segnate chi li ha regalati, per ringraziare.",
      },
      {
        domanda: "Come insegno a mio figlio a risparmiare?",
        risposta:
          "Con un obiettivo concreto e visibile: un barattolo per il risparmio con la foto del gioco desiderato, una tacca per ogni settimana, e la regola di non dare anticipi. Il giorno dell'acquisto fategli contare le monete alla cassa.",
      },
    ],
    giochi: ["salvadanaio", "addizioni-entro-20", "tabelline", "pizza-delle-frazioni"],
    foto: {
      scena:
        "Tavolo della cucina. Un bambino di circa 7 anni divide alcune monete in tre barattoli di vetro con etichette colorate senza scritte (giallo, azzurro, rosa), concentrato; la mamma lo guarda sorridendo. Sul barattolo del risparmio è attaccato il disegno di un aquilone. Mizi è seduta accanto ai barattoli.",
      alt: "Bambino di 7 anni divide la paghetta in tre barattoli con la mamma, con Mizi accanto",
    },
  },
];

/** Gli articoli approfonditi pubblicati (le bozze non arrivano qui). */
const APPROFONDIMENTI = datiApprofondimenti as unknown as Guida[];

/**
 * Tutte le guide: brevi + approfondite. Un articolo con lo stesso slug di
 * una guida breve la sostituisce (è il suo aggiornamento): l'URL resta.
 */
export const GUIDE: Guida[] = [
  ...GUIDE_BREVI.filter((b) => !APPROFONDIMENTI.some((a) => a.slug === b.slug)),
  // L'articolo che sostituisce una guida breve ne tiene gli strumenti gratis
  // (il riquadro «Gli strumenti gratis per farlo»), se non ne ha di suoi.
  ...APPROFONDIMENTI.map((a) => ({ ...a, strumenti: a.strumenti ?? GUIDE_BREVI.find((b) => b.slug === a.slug)?.strumenti })),
];

export function guida(slug: string): Guida | undefined {
  return GUIDE.find((g) => g.slug === slug);
}

/**
 * Le guide nell'ordine in cui si mostrano (22/11/2026): prima gli articoli
 * approfonditi, dal più recente, poi le guide brevi, dalla più recente. Così
 * un articolo appena uscito è il primo che si vede, nell'elenco delle guide e
 * nella home dell'app, e una guida breve ritoccata non lo scavalca.
 */
export function guideInOrdine(): Guida[] {
  const perData = (a: Guida, b: Guida) => b.aggiornata.localeCompare(a.aggiornata);
  return [...GUIDE.filter((g) => g.approfondimento).sort(perData), ...GUIDE.filter((g) => !g.approfondimento).sort(perData)];
}

/**
 * Coppie di guide che parlano della stessa cosa da due lati: compaiono per
 * prime in «Leggi anche», in tutte e due le direzioni (20/11/2026). Prima la
 * scelta era solo per fascia d'età, e due guide gemelle non si linkavano.
 */
const LEGGI_ANCHE: Record<string, string[]> = {
  "bambino-non-sa-perdere": ["giochi-da-tavolo-cooperativi-per-bambini", "festa-di-compleanno-semplice"],
  "festa-di-compleanno-semplice": ["bambino-non-sa-perdere"],
  "giochi-da-tavolo-cooperativi-per-bambini": ["bambino-non-sa-perdere"],
  "lettera-a-babbo-natale-come-scriverla-insieme-ai-bambini": ["calendario-dell-avvento-fai-da-te-con-i-bambini"],
  "calendario-dell-avvento-fai-da-te-con-i-bambini": ["lettera-a-babbo-natale-come-scriverla-insieme-ai-bambini"],
  "roblox-e-sicuro-per-bambini": ["parental-control-roblox", "minecraft-vs-roblox"],
  "parental-control-roblox": ["roblox-e-sicuro-per-bambini"],
  "minecraft-per-bambini": ["minecraft-vs-roblox"],
  "minecraft-vs-roblox": ["minecraft-per-bambini", "roblox-e-sicuro-per-bambini"],
  "tempo-davanti-allo-schermo": ["tempo-di-utilizzo-iphone-ipad", "google-family-link"],
  "tempo-di-utilizzo-iphone-ipad": ["google-family-link", "tempo-davanti-allo-schermo"],
  "google-family-link": ["tempo-di-utilizzo-iphone-ipad", "tempo-davanti-allo-schermo"],
  "tabelline-senza-lacrime": ["frazioni-spiegate-ai-bambini", "imparare-a-contare"],
  "imparare-a-contare": ["tabelline-senza-lacrime"],
  "frazioni-spiegate-ai-bambini": ["tabelline-senza-lacrime"],
};

/**
 * Le guide da leggere dopo questa: le più vicine per fascia d'età.
 * Link interni veri su ogni pagina — per le mamme e per i motori (SEO/AEO).
 */
export function guideCorrelate(slug: string, quante = 3): Guida[] {
  const questa = guida(slug);
  if (!questa) return [];
  const sovrapposizione = (g: Guida) =>
    Math.min(g.etaMax, questa.etaMax) - Math.max(g.etaMin, questa.etaMin);
  // Prima le guide scelte a mano perché parlano della stessa cosa, poi le più vicine per età.
  const scelte = (LEGGI_ANCHE[slug] ?? []).map((s) => guida(s)).filter((g): g is Guida => Boolean(g));
  const altre = GUIDE.filter((g) => g.slug !== slug && !scelte.includes(g)).sort((a, b) => sovrapposizione(b) - sovrapposizione(a));
  return [...scelte, ...altre].slice(0, quante);
}
