/**
 * Registro privacy e cookie — fonte di verità delle due pagine legali.
 *
 * REGOLA DI MANUTENZIONE (per Giorgia e per Claude): ogni volta che il sito
 * aggiunge un tracciamento, un cookie, una voce di localStorage o un servizio
 * esterno che riceve dati, si aggiunge UNA VOCE qui sotto e si aggiorna
 * `AGGIORNATA`. Le pagine /privacy e /cookie leggono da qui: niente voce nel
 * registro = niente nel sito. Se il nuovo strumento NON è tecnico-necessario
 * (es. analytics con profilazione, pixel pubblicitari) serve anche il banner
 * di consenso preventivo: al momento non c'è perché non serve.
 */

/** Dati societari del gestore (D.Lgs. 70/2003 art. 7, art. 2250 c.c.). */
export const SOCIETA = {
  ragioneSociale: "Partidea SRL",
  sede: "Via Augusto Righi 15, 47924 Rimini (RN)",
  piva: "04405500408",
  rea: "RN-411743",
  capitale: "€ 1.000",
} as const;

export const TITOLARE = {
  nome: "Partidea SRL",
  ruolo: `con sede in ${SOCIETA.sede}, P.IVA ${SOCIETA.piva}. Giocamizi è un'idea di Giorgia Palazzo, docente universitaria, imprenditrice nel digitale, co-founder di Myndo e CEO di Partidea, mamma di Domiziana, da cui viene il nome di Mizi`,
  // NOTA: casella da attivare sul dominio giocamizi.it (comprato il 24/10/2026).
  email: "ciao@giocamizi.it",
} as const;

/** Data dell'ultima revisione delle informative (si aggiorna a ogni modifica). */
export const AGGIORNATA = "1 gennaio 2027";

export interface VoceRegistro {
  nome: string;
  tipo: "cookie" | "localStorage" | "sessionStorage";
  scopo: string;
  durata: string;
  /** true = tecnico/necessario: non richiede consenso preventivo (ePrivacy). */
  necessario: boolean;
  /** Chi lo imposta: "noi" o il nome del fornitore. */
  chi: string;
  /** Quando compare davvero nel browser. */
  quando: string;
}

/** Tutto ciò che il sito scrive nel browser. Oggi: nessun tracciamento di terzi. */
export const REGISTRO: VoceRegistro[] = [
  {
    nome: "mizi.partite",
    tipo: "localStorage",
    scopo:
      "Conta quanti giochi sono stati completati su questo dispositivo, per proporre l'iscrizione alle novità solo dopo il secondo gioco e mai prima.",
    durata: "Finché non cancelli i dati del browser",
    necessario: true,
    chi: "noi",
    quando: "Alla fine del primo gioco completato",
  },
  {
    nome: "giocamizi-album",
    tipo: "localStorage",
    scopo:
      "L'album di Mizi: ricorda quali giochi sono stati finiti su questo dispositivo, con quante stelle, e quanti giochi diversi oggi, per mostrare le figurine e la coccarda del giorno. Non contiene nomi e non viene inviato a nessuno.",
    durata: "Finché non svuoti l'album (dalla pagina dell'album) o cancelli i dati del browser",
    necessario: true,
    chi: "noi",
    quando: "Alla fine del primo gioco completato",
  },
  {
    nome: "giocamizi-punti",
    tipo: "localStorage",
    scopo:
      "I punti di Mizi: nei giochi a punti (il salto di Mizi, la missione sul ghiaccio, Vesti Mizi) somma i punti di ogni partita finita, per ogni bimbo del profilo (il nome serve solo a tenerli separati) o, senza profilo, in un unico salvadanaio, e i «buoni amore» vinti ogni 1000 punti, con la data in cui sono stati usati. Non scadono, non c'è nessuna classifica e non vengono inviati a nessuno.",
    durata: "Finché non cancelli i dati del browser. Con «Cancella i miei dati» nel Profilo i nomi spariscono e i punti restano, senza nome",
    necessario: true,
    chi: "noi",
    quando: "Alla fine della prima partita a un gioco a punti",
  },
  {
    nome: "mizi.form-proposto-2",
    tipo: "localStorage",
    scopo:
      "Ricorda che l'invito a iscriversi alle novità è già comparso, così non te lo riproponiamo a ogni partita.",
    durata: "Finché non cancelli i dati del browser",
    necessario: true,
    chi: "noi",
    quando: "Quando l'invito compare la prima volta",
  },
  {
    nome: "mizi.consenso-statistiche",
    tipo: "localStorage",
    scopo:
      "Ricorda la scelta che hai fatto nel banner (accetta o rifiuta le statistiche), così non te lo richiediamo a ogni visita. Puoi cambiarla da questa pagina.",
    durata: "Finché non cancelli i dati del browser o cambi scelta",
    necessario: true,
    chi: "noi",
    quando: "Quando scegli nel banner del primo ingresso",
  },
  {
    nome: "giocamizi-preferiti",
    tipo: "localStorage",
    scopo:
      "I posti per la festa che salvi col cuoricino. Restano solo sul tuo dispositivo: non ci arrivano e non servono a profilarti.",
    durata: "Finché non li togli o cancelli i dati del browser",
    necessario: true,
    chi: "noi",
    quando: "Quando tocchi il cuoricino «Salva» su un posto",
  },
  {
    nome: "giocamizi-profilo",
    tipo: "localStorage",
    scopo:
      "Il profilo che crei sul telefono: il tuo nome, nome ed età dei bimbi, l'email e se hai acceso la posta di Mizi. Serve a salutarti per nome e a proporti i giochi giusti per l'età. Resta solo sul tuo dispositivo: l'email ci arriva solo se accendi la posta di Mizi, e mai insieme ai nomi.",
    durata: "Finché non tocchi «Cancella i miei dati» nel Profilo o cancelli i dati del browser",
    necessario: true,
    chi: "noi",
    quando: "Quando completi il benvenuto sul telefono",
  },
  {
    nome: "giocamizi-benvenuto-rimandato",
    tipo: "localStorage",
    scopo: "Ricorda che hai scelto «Più tardi» nel benvenuto, così non te lo riproponiamo per 7 giorni.",
    durata: "7 giorni",
    necessario: true,
    chi: "noi",
    quando: "Quando tocchi «Più tardi»",
  },
  {
    nome: "giocamizi-pagine-visita · giocamizi-bentornata",
    tipo: "sessionStorage",
    scopo:
      "Contano le pagine aperte in questa visita (chi arriva da un motore di ricerca vede il benvenuto solo dalla seconda pagina) e ricordano che il saluto «Bentornata» è già comparso. Niente nomi, niente identificativi.",
    durata: "Finché chiudi la scheda o l'app",
    necessario: true,
    chi: "noi",
    quando: "A ogni visita dal telefono",
  },
  {
    nome: "giocamizi-giornata-mamma · giocamizi-giornata-opzioni",
    tipo: "localStorage",
    scopo:
      "Il gioco per adulti «Una giornata da mamma»: ricorda i livelli finiti, i minuti raccolti, i disegni trovati, l'abito scelto, musica ed effetti e il nome che dai all'assistente, se lo cambi. Resta solo sul tuo dispositivo e non viene inviato a nessuno.",
    durata: "Finché non cancelli i dati del browser",
    necessario: true,
    chi: "noi",
    quando: "Quando apri il gioco la prima volta",
  },
  {
    nome: "giocamizi-arcade-boss · giocamizi-arcade-natale · giocamizi-arcade-opzioni",
    tipo: "localStorage",
    scopo:
      "I giochi per adulti «Giorgia vs the World», «Christmas Edition» e «La corsa verso casa»: ricordano record, livelli finiti, abito scelto, difficoltà, musica ed effetti. Resta solo sul tuo dispositivo e non viene inviato a nessuno.",
    durata: "Finché non cancelli i dati del browser",
    necessario: true,
    chi: "noi",
    quando: "Quando giochi la prima volta",
  },
  {
    nome: "giocamizi-percorso-genitori",
    tipo: "sessionStorage",
    scopo:
      "Tiene le risposte al percorso per i genitori «sotto pressione» mentre lo compili, per non perderle se la pagina si ricarica, e ricorda (giocamizi-percorso-genitori-dati) che hai già lasciato i tuoi dati, così il profilo si riapre senza chiederli di nuovo. Restano solo nel tuo browser: le risposte non le riceviamo.",
    durata: "Finché chiudi la scheda, o subito con «Cancella le mie risposte»",
    necessario: true,
    chi: "noi",
    quando: "Quando rispondi alla prima domanda del percorso",
  },
  {
    nome: "giocamizi-novita-chiusa",
    tipo: "localStorage",
    scopo:
      "Ricorda che hai chiuso (o aperto) la novità nella barretta in basso del telefono, così non ricompare per 30 giorni. Contiene solo il nome della novità e la data.",
    durata: "30 giorni",
    necessario: true,
    chi: "noi",
    quando: "Quando chiudi la novità con la X o tocchi il suo bottone",
  },
  {
    nome: "giocamizi-app-chiusa",
    tipo: "localStorage",
    scopo:
      "Ricorda che hai chiuso la barretta «Scarica Giocamizi sul tuo telefono», così non ricompare per 30 giorni.",
    durata: "30 giorni",
    necessario: true,
    chi: "noi",
    quando: "Quando chiudi la barretta con la X",
  },
  {
    nome: "giocamizi-senza-rete",
    tipo: "localStorage",
    scopo:
      "Ricorda che hai scelto «Scarica i giochi» e quale versione hai sul dispositivo, per aggiornarla quando esce un gioco nuovo. Insieme, nella memoria del browser restano i file dei giochi (pagine, voce di Mizi, disegni): servono a farli funzionare senza connessione. Niente di chi gioca.",
    durata: "Finché tocchi «Togli i giochi dal telefono» o cancelli i dati del browser",
    necessario: true,
    chi: "noi",
    quando: "Solo se tocchi «Scarica i giochi»",
  },
  {
    nome: "sb-wrkderhcbzlppkveknyd-auth-token",
    tipo: "cookie",
    scopo:
      "Ti tiene collegata all'area genitori dopo l'accesso con il link via email. Esiste solo se scegli di creare un account.",
    durata: "Fino a un anno, o finché non esci",
    necessario: true,
    chi: "Supabase (server nell'Unione Europea, Francoforte)",
    quando: "Solo dopo l'accesso all'area genitori",
  },
  {
    nome: "Cookie di Instagram (Meta)",
    tipo: "cookie",
    scopo:
      "Solo nelle pagine con un reel e solo se tocchi «Guarda il reel»: il player ufficiale di Instagram si carica dentro la pagina e Meta può impostare i suoi cookie, secondo la sua informativa. Senza il tuo tocco non viene caricato nulla.",
    durata: "Decisa da Meta",
    necessario: false,
    chi: "Meta Platforms Ireland Ltd. (Instagram), titolare autonomo",
    quando: "Solo dopo il tocco su «Guarda il reel»",
  },
  {
    nome: "_ga",
    tipo: "cookie",
    scopo:
      "Statistiche: Google Analytics distingue i visitatori (senza nome) per contare visite e capire quali giochi piacciono. Configurato senza Google Signals e senza personalizzazione degli annunci.",
    durata: "13 mesi",
    necessario: false,
    chi: "Google Analytics",
    quando: "Solo se accetti dal banner",
  },
  {
    nome: "_ga_SMEEJZQBVJ",
    tipo: "cookie",
    scopo: "Statistiche: mantiene lo stato della sessione di Google Analytics.",
    durata: "13 mesi",
    necessario: false,
    chi: "Google Analytics",
    quando: "Solo se accetti dal banner",
  },
];

/** Servizi esterni che trattano dati per conto del sito (art. 28 GDPR). */
export const FORNITORI = [
  {
    nome: "Vercel Inc.",
    scopo: "Hosting del sito: riceve gli accessi e tiene log tecnici (indirizzo IP) per sicurezza e funzionamento. Con Vercel Web Analytics conta anche le visite in forma aggregata, senza cookie e senza conservare l'indirizzo IP. Per difendere alcune pagine dalle letture automatiche a raffica, il sito registra nei log brevi eventi tecnici con un'impronta non reversibile dell'IP, che cambia ogni giorno, e solo la famiglia del browser.",
    dove: "Sito servito dalla regione di Francoforte; la società è statunitense e aderisce al Data Privacy Framework UE-USA",
  },
  {
    nome: "Supabase",
    scopo:
      "Conserva gli account dell'area genitori (email, progressi, fascia d'età dei bambini), le richieste e le candidature delle attività e le domande fatte alla ricerca con l'AI: queste ultime senza sapere chi le ha scritte, cancellate da sole dopo 12 mesi.",
    dove: "Unione Europea (Francoforte, eu-central-1)",
  },
  {
    nome: "Brevo (Sendinblue SAS)",
    scopo:
      "Invia le email delle novità a chi si iscrive (riceve solo i dati del modulo di iscrizione) e le email di servizio alle attività e alle realtà che chiedono o gestiscono una scheda: conferma della richiesta, link personale, esito. Per queste riceve solo l'email e il nome di chi ha scritto.",
    dove: "Unione Europea (Francia)",
  },
  {
    nome: "Stripe Payments Europe Ltd.",
    scopo:
      "Incassa i contributi facoltativi (ricerca con l'AI per le famiglie, compilazione con l'AI per le attività) con carta, Apple Pay, Google Pay o PayPal, e manda la ricevuta. I dati di pagamento li tratta solo Stripe: il sito riceve l'esito, l'importo e l'email.",
    dove: "Irlanda; possibili trasferimenti verso Stripe Inc. (USA) coperti dal Data Privacy Framework UE-USA",
  },
  {
    nome: "Google Ireland Ltd. (Gemini API)",
    scopo:
      "Due usi. Nella ricerca con l'AI (/cerca) riceve la domanda che scrivi e l'elenco delle pagine del sito che c'entrano, e le mette in ordine: non riceve chi sei, e la pagina chiede di non scrivere nomi, indirizzi o dati dei bambini. Nel pannello di Giorgia legge le pagine pubbliche del sito e dei social di un'attività (testi già pubblici) e propone i campi della scheda, che Giorgia controlla prima di pubblicarli. Può arrivarci direttamente o tramite l'AI Gateway di Vercel (che fa da passaggio, già nostro fornitore di hosting). Con il piano gratuito diretto Google può usare questi testi per migliorare i suoi servizi.",
    dove: "Irlanda; possibili trasferimenti verso Google LLC (USA) coperti dal Data Privacy Framework UE-USA",
  },
  {
    nome: "Google Ireland Ltd. (Google Analytics)",
    scopo:
      "Statistiche di visita, SOLO se acconsenti dal banner: pagine viste e uso dei giochi, senza Google Signals né personalizzazione degli annunci.",
    dove: "Irlanda; possibili trasferimenti verso Google LLC (USA) coperti dal Data Privacy Framework UE-USA",
  },
] as const;

/**
 * Titolari autonomi: servizi che ricevono dati solo per un tuo gesto
 * esplicito e li trattano secondo le proprie informative.
 */
export const TITOLARI_AUTONOMI = [
  {
    nome: "Meta Platforms Ireland Ltd. (Instagram)",
    quando: "se tocchi «Guarda il reel» o «Guarda su Instagram» in una pagina città o in una scheda",
    informativa: "https://privacycenter.instagram.com/policy",
  },
  {
    nome: "Google Ireland Ltd. (YouTube, versione senza cookie)",
    quando: "se tocchi «Guarda su YouTube» in una scheda",
    informativa: "https://policies.google.com/privacy",
  },
  {
    nome: "TikTok Technology Limited",
    quando: "se tocchi «Guarda su TikTok» in una scheda",
    informativa: "https://www.tiktok.com/legal/page/eea/privacy-policy/it",
  },
  {
    nome: "OpenStreetMap Foundation (mappe)",
    quando: "se tocchi «Mostra la mappa» nelle pagine delle feste e delle attività",
    informativa: "https://osmfoundation.org/wiki/Privacy_Policy",
  },
] as const;
