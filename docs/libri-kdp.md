# Libri Giocamizi per Amazon KDP: la procedura unica

Versione 3 dell'8/12/2026. Sostituisce la versione 2 del 22/11 e chiude i buchi trovati nel giro completo
del secondo cervello del 5/12 (documenti che si contraddicevano, passaggi senza un responsabile, approvazioni
non registrate). Copia su Drive: 1 Progetti → 02 Editoria Giocamizi → «00 STANDARD v3 · si parte da qui» (la cartella vecchia «00 STANDARD COMUNI» resta per lo stile e la storia),
«03 PROCEDURA LIBRO · v3».

Il master delle storie è `docs/libri-master-storia.md` (su Drive «05 MASTER STORIA»).
Il brief per ChatGPT è `docs/libri-brief-chatgpt.md` (su Drive «04 BRIEF CHATGPT · v3»).

## Quale documento vale

1. **Questa procedura** decide il flusso: chi fa cosa, in che ordine, dove si salva, chi approva.
2. **«01 STANDARD GLOBALE»** decide lo stile (personaggi, inquadrature, qualità) dove non contraddice questa
   procedura.
3. Superati, non si leggono più: «02 HANDOFF CLAUDE», «03 PROTOCOLLO OPERATIVO», «02 MASTER · Prompt Claude
   copertina», «00 SISTEMA EDITORIALE», il LEGGIMI dei «Libretti di Natale», le procedure v1 e v2.
   Dove dicono altro (autrice unica, retro sfocato o specchiato, ZIP, Mizi «peluche» col ciuffo castano,
   Baloo/Nunito, nomi dei PDF diversi) vale questa procedura.

## In una riga

ChatGPT prepara testo, storyboard, tavole, copertina panoramica e scheda dati, Giorgia approva ogni pezzo e
l'ok si scrive nel registro del volume; Claude impagina con `npm run libro`; Giorgia approva i PDF; Cowork li
carica su Amazon e si ferma prima di pagare o pubblicare; Giorgia pubblica e manda il link.

## Una cartella per volume, sempre uguale

In «02 Editoria Giocamizi · Amazon e Libretti»:

```
Vnn · Titolo/
  01 Soggetto e testo/          Vnn · TESTO (le 12 scene approvate)
  02 Sceneggiatura e storyboard/ Vnn · STORYBOARD (fatto DAL testo approvato)
  03 Illustrazioni Vnn/          bozze delle tavole e della copertina (DRAFT, QC_PASS)
  04 Produzione Claude e prestampa/
    01 INPUT_APPROVATI/          tutto quello che legge il comando (elenco sotto)
    02 SORGENTI_COPERTINA/       fronte ingrandito, prove di copertina
    03 BOZZE_REVIEW/             i due PDF da guardare, il provino
    04 PDF_KDP_FINALI/           i due PDF approvati: SOLO questi vanno su Amazon
    05 PREFLIGHT_E_PROVE/        report del comando, anteprima con le guide
    06 PACCHETTO_CONSEGNA/       Vnn · Scheda KDP
  05 Approvazioni e registro/    Vnn · Registro approvazioni
```

Il V01 è nato prima di questa regola: dall'8/12 ha la sua cartella «V01 · Mizi e la stella che non voleva
accendersi» con dentro le copie dei file approvati. Le vecchie cartelle («02 Amazon KDP · libri cartacei»,
«06 Produzione · impaginati e prove», «04 Storie e testi approvati / Libretti di Natale») restano come storia:
non ci si salva più niente.

### Cosa c'è in «01 INPUT_APPROVATI» quando un volume è pronto

| File | Chi lo fa |
|---|---|
| `Vnn_COVER_FRONT_ART_APPROVED.png` (fronte quadrato a colori) | ChatGPT |
| `Vnn_COVER_WRAP_ART_APPROVED.png` (copertina panoramica: quarta + dorso + fronte in un disegno) | ChatGPT |
| `Vnn_S01_lineart_APPROVED.png` … `Vnn_S12_lineart_APPROVED.png` | ChatGPT |
| `Vnn_personaggi_APPROVED.png` (tavola dei personaggi, solo per controllo) | ChatGPT |
| `Vnn · SCHEDA DATI` (con dedica e quarta date da Giorgia) | ChatGPT |

Nient'altro: niente PDF, niente ZIP, niente file che esistono solo in chat.

## Le codifiche

- Il codice del volume è quello della collana KDP: V01 Stella, V02 Regalo, V03 Nocciola, V04 Schiaccianoci,
  V05 Tobia, V06 Lilla. La vecchia numerazione dei «libretti» (01–05) non si usa più.
- Il numero nella serie su Amazon lo conferma Giorgia nella Scheda KDP di ogni volume (il V01 è il numero 1).
- Età di lettura della collana: 3–7 anni.

## Le fasi, una per una

Ogni fase finisce con un **ok di Giorgia scritto nel registro** del volume. Senza quella riga la fase non
è chiusa e la successiva non parte.

| Fase | Chi | Cosa produce | Dove | Ok di |
|---|---|---|---|---|
| 0. Avvio | Giorgia | messaggio di avvio (spunto, tipo, volume) | chat di ChatGPT | — |
| 1. Testo | ChatGPT | tre soggetti, poi le 12 scene, titolo, tre attività, tre domande | 01 Soggetto e testo | Giorgia |
| 2. Storyboard | ChatGPT | storyboard e matrice delle inquadrature **ricavati dal testo approvato**, scena per scena | 02 Sceneggiatura | Giorgia |
| 3. Personaggi | ChatGPT | tavola dei personaggi del volume | 03 Illustrazioni | Giorgia |
| 4. Tavole | ChatGPT | 12 tavole line art, una alla volta, ognuna confrontata con la tavola dei personaggi | 03 Illustrazioni, poi copia in 01 INPUT_APPROVATI | Giorgia, tavola per tavola |
| 5. Copertina | ChatGPT | fronte quadrato, poi la panoramica che lo allarga a sinistra | 03 Illustrazioni, poi copia in 01 INPUT_APPROVATI | Giorgia |
| 6. Dedica e quarta | Giorgia (ChatGPT può proporre la quarta) | tre righe di dedica, tre paragrafi di quarta | nella scheda dati | Giorgia |
| 7. Scheda dati | ChatGPT | la scheda compilata parola per parola dai testi approvati | 01 INPUT_APPROVATI | — |
| 8. Consegna | ChatGPT | nota «AAAA-MM-GG HH:MM · ChatGPT · Vnn INPUT COMPLETI» | 0 Bacheca | — |
| 9. Impaginazione | Claude | interno, copertina, provino, report; proposta di Scheda KDP | 03 BOZZE_REVIEW, 05 PREFLIGHT, 06 PACCHETTO | — |
| 10. Approvazione dei PDF | Giorgia | sì o correzioni (pagina per pagina, copertina compresa) | registro | Giorgia |
| 11. PDF finali | Claude | copia dei PDF approvati, senza toccarli | 04 PDF_KDP_FINALI | — |
| 12. Amazon | Cowork, con Giorgia accanto | account, scheda, caricamento, anteprima KDP | kdp.amazon.com | Giorgia |
| 13. Copia di prova e pubblicazione | Giorgia | ordina la copia, la guarda, pubblica | KDP | Giorgia |
| 14. In vendita | Claude | link in `vetrina.amazon`, pagina /libri aggiornata | repo | — |

Regole che valgono per tutte le fasi:

- **Testo e storyboard devono raccontare la stessa storia.** Lo storyboard si fa dal testo approvato. Se
  cambia l'uno, si rifà l'altro e si riapprovano tutti e due. (Il V03 aveva un testo e uno storyboard
  diversi: è il motivo di questa regola.)
- **Le bozze stanno in «03 Illustrazioni»**, con DRAFT nel nome; ChatGPT le controlla da solo (personaggi,
  scritte, inquadratura) e le rinomina QC_PASS; solo dopo l'ok di Giorgia una copia va in INPUT_APPROVATI
  con APPROVED nel nome. Al massimo tre tentativi per immagine, poi in Bacheca «Vnn BLOCCATA Sxx» e si
  decide con Giorgia.
- **Ogni ok si chiede a ogni passo.** Nessun documento può dire «non fermarti per le approvazioni».

## Le misure delle immagini

- Tavole interne: quadrate, nero su bianco, nessun testo. Meglio 2550 px di lato; sotto i 2213 px il comando
  le ingrandisce da solo e lo scrive nel report.
- Fronte: quadrato, a colori, almeno 1254 px. Zone libere: terzo alto a sinistra calmo per il titolo,
  angolo alto a destra per il logo, fascia chiara in basso al centro-destra per la firma, niente di
  importante a meno di un ventesimo dal bordo.
- **Copertina panoramica** (regola del 29/11, confermata qui):
  - un solo disegno continuo, largo circa il doppio dell'altezza (tra 1,9 e 2,1 volte), altezza di almeno
    850 px: il comando la ingrandisce a 300 dpi e la ritaglia sulla misura esatta (17,32 × 8,75 pollici);
  - metà destra = il fronte approvato, identico; metà sinistra = la quarta, che continua la stessa scena;
  - vietati sfocatura, specchio, due pannelli accostati, stacchi al centro;
  - zone libere nella quarta: in alto un'area calma per il testo, in basso a sinistra per il tondo con la
    foto, in basso a destra per il codice a barre (5 × 3 cm);
  - nessun testo, logo, foto o codice a barre dentro il disegno: li mette il comando;
  - stile disegnato come il fronte del V01, mai fotorealistico o «peluche»; composizione e colori diversi
    da un volume all'altro.
- Nessuna immagine con personaggi protetti. Mizi: pinguina blu notte e bianca, caschetto marrone, niente
  fiocco. Tobia capibara, Lilla axolotl, Nocciola renna col naso marrone e senza collare rosso.

## Il registro delle approvazioni

Un foglio Google per volume, «Vnn · Registro approvazioni», in «05 Approvazioni e registro» (modello in
«00 STANDARD v3»). Una riga per ogni ok:

`data · cosa (testo, storyboard, personaggi, S01…, fronte, panoramica, dedica, quarta, PDF interno,
PDF copertina, Scheda KDP, copia di prova) · file e versione · esito (approvato / da rifare / approvato con
nota) · nota di Giorgia · chi l'ha scritto`

Lo scrive chi riceve l'ok: ChatGPT per le fasi 1–7, Claude per le fasi 10–14. Claude, prima di impaginare,
controlla che ci siano le righe delle fasi 1–7; se manca una riga, si ferma («Vnn FERMO: manca l'ok di …»).

## Cosa fa Claude, passo per passo

Parte quando in «0 Bacheca» c'è una nota «… · ChatGPT · Vnn INPUT COMPLETI» senza una risposta di Claude su
quel volume, oppure quando Giorgia scrive «fai il Vnn». La routine delle 7:00 lo controlla ogni giorno.

1. Legge questa procedura, il registro del volume e la cartella «01 INPUT_APPROVATI».
2. Scarica in `/tmp/libri/vnn/in/` i file di «01 INPUT_APPROVATI» (file singoli, sotto i 10 MB).
3. Copia `content/libri/_modello.json` in `content/libri/vnn.json` e lo riempie dalla «Vnn · SCHEDA DATI»,
   parola per parola. Non corregge e non completa: se un campo manca o è dubbio, si ferma.
4. `npm run libro -- vnn`.
5. Se il comando si ferma o il report ha «PROBLEMI»: nota «… · Claude · Vnn FERMO» con l'elenco esatto, e
   basta. Non si aggira un controllo.
6. Se passa, controlla a occhio `Vnn_interno_provino.png` e `Vnn_copertina_anteprima_guide.jpg`: il titolo
   non copre il soggetto, la firma si legge, i testi non escono dalla cornice, le tavole sono in ordine, il
   fronte ingrandito è uguale all'originale (occhi, becco, mani), la panoramica non ha stacchi.
7. Carica in «03 BOZZE_REVIEW» i due PDF e il provino; in «05 PREFLIGHT_E_PROVE» il report e l'anteprima
   con le guide; in «02 SORGENTI_COPERTINA» il fronte derivato.
8. Prepara «Vnn · Scheda KDP · DA APPROVARE» in «06 PACCHETTO_CONSEGNA» dal modello: titolo, autrici,
   descrizione (dalla quarta), categorie e parole chiave proposte. Prezzo, ISBN e numero nella serie restano
   da confermare a Giorgia (per il V01: 6,99 €, ISBN gratuito KDP, numero 1).
9. Commit della scheda sul ramo di lavoro (con le verifiche di sempre), nota «… · Claude · Vnn REVIEW» con i
   link, e i due PDF a Giorgia.
10. Quando Giorgia approva: riga nel registro, copia dei due PDF identici in «04 PDF_KDP_FINALI», Scheda KDP
    «APPROVATA», nota «… · Claude · Vnn APPROVATO».

## Il comando

```
npm run libro -- v02                      # cartella di lavoro predefinita /tmp/libri/v02
npm run libro -- v02 --lavoro <cartella>
```

- Ingresso: `content/libri/v02.json`, `content/libri/_collana.json` (firma, crediti, storia, formato) e in
  `<lavoro>/in/` il fronte (nome con `COVER` o `fronte`), la panoramica (nome con `WRAP`) e le dodici tavole
  (`S01` … `S12`).
- Uscita in `<lavoro>/out/`: `Vnn_interno_32p.pdf`, `Vnn_copertina_wrap.pdf`, le anteprime della copertina,
  il provino delle 32 pagine, il fronte e la panoramica derivati se ingranditi, `Vnn_report.txt`.
- Si ferma da solo se: manca la scheda o un suo campo; le scene non sono 12; le tre righe non ricompongono il
  titolo; c'è un dato non definitivo (`[`, `SEGNAPOSTO`, `DA CONFERMARE`, `...`); manca un'immagine; un'immagine
  non è quadrata; manca la panoramica.
- Lo fa il comando, nessuno deve disegnarli: il labirinto di pagina 30 (diverso per ogni volume, nasce dal
  numero del volume), la cornice, il logo in grigio, il colophon. Si approvano guardando il PDF (fase 10).
- PDF e immagini dei libri non entrano nel repo (è pubblico): restano nella cartella di lavoro e su Drive.

## La Scheda KDP e Cowork

- Modello: «00 STANDARD v3 / Modello · Scheda KDP». Una per volume in «06 PACCHETTO_CONSEGNA».
- Decisioni valide per tutta la collana (Giorgia, 5/12/2026): account KDP e pubblicazione a nome di Giorgia
  Palazzo, persona fisica; ISBN gratuito di KDP; Domiziana Bonaccorso coautrice; contenuto generato con l'IA
  dichiarato. Il prezzo si conferma volume per volume.
- Cowork lavora solo dalla Scheda KDP APPROVATA e dai PDF in «04 PDF_KDP_FINALI» (se la cartella è vuota si
  ferma). Non scrive password, dati fiscali o bancari, non paga, si ferma prima di «Ordina copia di prova» e
  di «Pubblica».

## Gli stati di un volume

Scritti nel titolo dell'ultima nota di Bacheca su quel volume:

| Stato | Chi | Vuol dire |
|---|---|---|
| BOZZA | ChatGPT | lavoro in corso (fasi 1–7) |
| BLOCCATA Sxx | ChatGPT | un'immagine non riesce in tre tentativi: decide Giorgia |
| IN PAUSA | Claude o ChatGPT, su decisione di Giorgia | volume fermo (oggi il V02); per riprenderlo basta una nota |
| INPUT COMPLETI | ChatGPT | i file della tabella sono in «01 INPUT_APPROVATI» e il registro ha tutti gli ok |
| FERMO | Claude | il comando o il controllo del registro si è fermato: c'è l'elenco di cosa manca |
| REVIEW | Claude | i due PDF sono in «03 BOZZE_REVIEW» |
| APPROVATO | Claude, dopo il sì di Giorgia | i PDF sono in «04 PDF_KDP_FINALI», la Scheda KDP è approvata |
| PRINT_READY | Giorgia | anteprima KDP e copia di prova viste |
| IN VENDITA | Claude, col link di Giorgia | `vetrina.amazon` scritto, «Compralo su Amazon» sulla pagina /libri |

## La vetrina sul sito (/libri)

I libri si comprano **solo su Amazon** (decisione di Giorgia del 27/11/2026): il sito non vende libri né PDF.
La pagina `/libri` (`app/(public)/libri/page.tsx`, dati da `lib/contenuti/libri.ts`) mostra ogni volume con
`vetrina.pubblico: true` nella sua scheda.

- Copertina per il sito: il fronte rifilato della copertina approvata, in WebP nelle larghezze 480, 640, 800,
  960 e 1440, in `public/immagini/libro-<slug>-copertina-<larghezza>.webp`. È l'unica immagine di un libro che
  va nel repo.
- Finché `vetrina.amazon` è vuoto il libro risulta «In arrivo su Amazon».
- Un volume nuovo entra nella vetrina aggiungendo la sua scheda a `SCHEDE` in `lib/contenuti/libri.ts`.

## Il libro tipo

Copertina morbida, 8,5 × 8,5 pollici, 32 pagine, interno in bianco e nero su carta bianca senza abbondanza,
copertina a colori lucida. Pagine: 1 frontespizio, 2 dedica e crediti, 3 «Questo libro è di»,
4–27 dodici coppie testo + tavola, 28 disegna, 29 racconta, 30 labirinto, 31 «Parliamone», 32 colophon.
Dorso: pagine × 0,002252 pollici, senza testo. Copertina intera 17,32 × 8,75 pollici con 0,125 di abbondanza.

## Stile fisso (decisioni di Giorgia del 22/11 e del 29/11/2026)

- Titolo in copertina: maiuscolo, Londrina Solid Black. Prima riga gialla, le altre crema.
- Testi e firme in copertina: Roboto. Interno: Poppins.
- Firma sul fronte, sempre: «Un libro di Giorgia Palazzo e Domiziana Bonaccorso».
- Quarta: logo, testo di quarta (dalla scheda dati), in basso a sinistra la foto vera di Giorgia e Domiziana
  in un tondo con «La nostra storia» (frasi di Giorgia dalla pagina Chi siamo), a destra il codice a barre. Il
  colore dei testi si sceglie riga per riga dal fondo (blu notte con contorno bianco sul chiaro, crema con
  ombra sullo scuro).
- Logo: l'originale orizzontale con la trasparenza (`scripts/libri/risorse/`). Non si rigenera.
- Pagina 2: dedica piccola in corsivo al centro, crediti in basso.

Cambiare lo stile = cambiare `content/libri/_collana.json` o `scripts/libri/libro.py`, e scriverlo qui.

## Domande ancora aperte (le decide Giorgia)

- **Crediti interni di pagina 2.** Oggi: «Testi: Giorgia Palazzo, con il supporto dell'intelligenza
  artificiale» e «© anno Giorgia Palazzo». Con Domiziana coautrice in copertina e su Amazon, vanno allineati?
- **Dopo la pubblicazione**: pagina autore su Amazon, versione ebook, marketing (cartelle 07 e 08 vuote).
  Fuori da questa procedura finché Giorgia non decide.

## Limiti tecnici

- Connettore Drive: si scarica fino a 10 MB per file, si carica fino a circa 3 MB per file. Il comando
  tiene i PDF sotto i 3 MB. Mai uno ZIP come unico contenitore.
- I documenti Google non si modificano dal connettore: versione nuova con la data, la vecchia «zz_SUPERATO — ».
  Alcuni file creati fuori dal connettore non si possono rinominare né spostare: restano dove sono.
- Il sito KDP non è raggiungibile dalle sessioni: le misure vengono dalla formula pubblica. L'anteprima KDP
  e la copia di prova sono il controllo vero.
- Niente servizi esterni per le immagini: l'ingrandimento è locale (Real-ESRGAN, modello per illustrazioni).

## I disguidi e come sono chiusi

| Cosa è successo | Come è chiuso |
|---|---|
| Due impostazioni nate in due chat | Una sola procedura (questa) e l'elenco dei documenti superati |
| Il fronte approvato stava solo in chat | Il comando legge solo dalla cartella di lavoro, riempita da Drive |
| Fronte a 1254 px | Il comando ingrandisce da solo e lo segnala come derivato |
| Interno chiuso in uno ZIP da 14 MB | File singoli; il comando controlla il peso |
| Segnaposto rimasti nell'interno | La scheda con un dato non definitivo ferma il comando |
| Personaggi cambiati tra le immagini | Tavola dei personaggi prima, confronto a ogni tavola, QC_PASS, provino |
| Carattere del titolo rifiutato | Stile fisso nel codice |
| Titolo sopra il soggetto | Zone libere nel brief; il titolo si adatta; controllo sull'anteprima |
| Retro sfocato o specchiato | Copertina panoramica obbligatoria (29/11) |
| Il V01 sparso in tre cartelle | Una cartella per volume (8/12) |
| Approvazioni sparse tra chat, note e nomi dei file | Un registro per volume; Claude lo controlla prima di impaginare |
| Testo e storyboard del V03 diversi | Lo storyboard si fa dal testo approvato |
| ChatGPT non ha mai scritto «INPUT COMPLETI» | Fase 8 obbligatoria; in alternativa Giorgia scrive «fai il Vnn» |
| Nessuno sapeva a che punto fosse il volume | Stati nei titoli delle note di Bacheca |
