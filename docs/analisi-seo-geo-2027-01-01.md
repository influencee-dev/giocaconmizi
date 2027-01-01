# Analisi SEO e GEO di giocamizi.it · 1 gennaio 2027

Le correzioni qui sotto sono nel commit di questa analisi. Coda dei cantieri: `docs/piano-seo.md`.

## Come è stata misurata

- **Sito vero**: 25 pagine lette l'1/1 con il connettore Vercel (i modelli principali e quelle con ricerche grandi), più robots.txt, quattro rami della sitemap e tre indirizzi che rispondono 404. Il resto del sito è stato controllato dal codice e dai registri, non pagina per pagina.
- **Google**: Ubersuggest, Italia, letto l'1/1/2027 (stime, non visite vere). Search Console non è collegata.
- **Risposte AI**: giro del 30/12/2026, ChatGPT (gpt-5.5), 75 risposte (`content/seo/giri-ai/2026-12-30-openai.json`).
- **Lettori AI**: log di Vercel, ultime 95 righe del 31/12 e dell'1/1 (un campione).
- **Non eseguito in questa sessione**: `npm run build`, `npm run verifica` e `seo:copertura` sul sito intero. La rete della sessione blocca npm. Le 69 pagine di giochi, competenze, `/per-insegnanti` e `/storie` sono state rese con React e controllate con `scripts/verifica/jsonld.mjs` e con `seo:copertura`.

## I numeri

| Misura | Valore | Fonte |
|---|---|---|
| Ricerche in cui il sito compare | 54 | Ubersuggest, dato di novembre 2026 |
| Visite stimate da Google | 19 al mese | Ubersuggest, dato di novembre 2026 |
| Posizione migliore | 2ª per «numeri decrescente», 5ª per «numeri crescente» | Ubersuggest, dicembre 2026 |
| Autorità · siti che ci linkano | 1 su 100 · nessuno rilevato | Ubersuggest |
| Risposte AI che ci nominano | 0 su 69 | giro ChatGPT del 30/12 |
| Lettori AI nel campione | ByteDance 49, Apple 36, ChatGPT ricerca 7 (solo robots.txt), Claude 2, OpenAI 1 | log di Vercel |

## Quello che funziona

- Canonical, robots, sitemap per rami, un solo H1 e JSON-LD leggibile su tutte le pagine del campione; nessuna immagine senza alt.
- Le schede della directory portano le prime posizioni: 11ª «parco avventura dei peloritani», 12ª «allegropolis», 15ª «ludoteca all'arrembaggio» (Ubersuggest).
- `robots.txt` e il middleware non bloccano nessun lettore AI: ChatGPT non entra perché non ci conosce, non perché lo fermiamo.

## I problemi, in ordine

| # | Problema | Pagina | Impatto | Fatica | Chi |
|---|---|---|---|---|---|
| 1 | Nessun sito ci linka e ChatGPT non trova il sito nemmeno per nome | tutto il sito | alto | media | Giorgia (Search Console, Bing) e siti terzi |
| 2 | Le schede dei giochi portavano solo al catalogo e all'età: nessun link ad altri giochi, competenze o classi | 53 giochi | alto | bassa | Claude · corretto |
| 3 | Il nome «Giocamizi» non c'era nel testo di quasi nessuna pagina del campione | giochi, storie, listing, insegnanti | alto | bassa | Claude · corretto |
| 4 | Il sito si chiamava «Gioca con Mizi» in llms.txt, nelle FAQ delle città e in alcune pagine | llms.txt, 110 testi delle città, altre pagine | alto | bassa | Claude · corretto |
| 5 | Sei link verso pagine che non esistono (ortografia, scienze, tempo, alfabeto, fonetica, comprensione) | /per-insegnanti | alto | bassa | Claude · corretto |
| 6 | La pagina per le scuole era povera (109 parole) e non nominava la ricerca vera, «giochi lim» (480 al mese) | /per-insegnanti | alto | bassa | Claude · corretto |
| 7 | Titoli senza le parole cercate | le doppie, maggiore/minore, causa ed effetto, decine e unità, parti della pianta | alto | bassa | Claude · corretto |
| 8 | La pagina meglio posizionata non aveva esempi da citare | /giochi/numeri-in-ordine | medio | bassa | Claude · corretto |
| 9 | Un gioco online senza scheda di testo né FAQ | /giochi/cosa-manca | medio | bassa | Claude · corretto |
| 10 | Nessuna risposta in apertura né FAQ sulla pagina delle favole (12.100 al mese) | /storie | medio | bassa | Claude · corretto |
| 11 | Descrizioni oltre i 155 caratteri, tagliate da Google | 19 giochi, hub della directory | medio | bassa | Claude · corretto |
| 12 | «Ludoteche Napoli»: Google mostra /feste/napoli (20ª) e non /ludoteche/napoli; «ludoteche salerno» mostra una scheda sola | feste e listing | medio | media | co-work: dall'1/1 le pagine feste linkano i listing, si rimisura a fine gennaio |
| 13 | Pagina corta, senza FAQ né briciole | /coding | medio | bassa | co-work, turno SEO |
| 14 | 779 kB di HTML | /biglietti | medio | media | co-work, turno biglietti |
| 15 | Le statistiche di visita vere sono spente | tutto il sito | medio | bassa | Giorgia (Vercel Analytics) |
| 16 | Ricerche senza pagina: asilo nido 49.500, doposcuola 2.400, addizioni in colonna 1.900 | guide | medio | alta | routine articoli |

## Le AI: dove non ci siamo e chi citano

Tutti e nove i temi sono «assenti» (ChatGPT, 30/12). Le fonti più citate, tema per tema:

| Tema | Chi citano al posto nostro |
|---|---|
| Giochi educativi | boopaboo.com, oomiland.com, smarties.co, oplaland.com |
| Compiti della primaria | risorsedidattiche.net, wordwall.net, cosepercrescere.it |
| Da stampare | cosepercrescere.it, jeux-a-imprimer.fr, pianetabambini.it, portalebambini.it |
| Feste nelle città | 1000salti.it, bambinopoli.it, casinadiraffaello.it, dammiuncinque.com |
| Inviti | canva.com, faq.whatsapp.com, greetingsisland.com |
| Cosa fare con i bambini | agricoltura.regione.emilia-romagna.it, napolianewcity.it |
| Storie | fiabolando.it, ilgomitolo.net, onedayquiz.com, semillita.app |

I siti da contattare con la bozza pronta sono su Drive, «2026-12-30 · Visibilità AI · siti da contattare»: niente è stato spedito.
