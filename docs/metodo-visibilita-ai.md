# Visibilità nelle risposte AI: il metodo (preso da Profound)

Scritto il 17/12/2026. Giorgia: «studiamola e copiamo la metodologia». Profound
(tryprofound.com) è la piattaforma più usata per misurare come ChatGPT, Gemini, Perplexity,
Claude e Google AI Overviews parlano di un marchio. Qui c'è il suo metodo, letto dalla loro
documentazione pubblica, e com'è rifatto per Giocamizi con quello che abbiamo già. Non si
copiano testi, codice o marchio di Profound: solo il modo di misurare e di decidere.

Strumenti: le domande in `content/seo/domande-ai.json`, la misura con `npm run seo:ai`
(`scripts/seo-visibilita-ai.mjs`), i giri salvati in `content/seo/giri-ai/`, i lettori AI nei
log di Vercel (riga `lettoreAI`, da `middleware.ts`). È il cantiere 13 di `docs/piano-seo.md`.

## 1. Come lavora Profound, in cinque pezzi

| Pezzo di Profound | Cosa fa | Il nostro |
|---|---|---|
| **Answer Engine Insights** (prompt tracking) | Fa ogni giorno le stesse domande ai motori AI, raccoglie risposta e fonti citate, conta i marchi | `npm run seo:ai -- giro` (ChatGPT con la ricerca web, via API) + giri scritti a mano per gli altri motori |
| **Citations** | Quali siti citano le AI, divisi per tipo (nostri, concorrenti, istituzioni, media, social) | Sezione «Chi citano le AI» del rapporto |
| **Agent Analytics** | Dai log del server: quali crawler AI leggono il sito, quanto spesso, quali pagine | `lettoreAI` nei log di Vercel |
| **Prompt Volumes** (ex Conversation Explorer) | Quanto si chiede una cosa alle AI, da un panel di conversazioni vere | Non l'abbiamo: si usano i volumi di Google (`content/seo/parole-chiave.json`) come approssimazione |
| **Agents / Actions** | Dai buchi trovati a un'azione: pagina da scrivere, fonte da contattare | Sezione «Le azioni» del rapporto, poi i cantieri di `docs/piano-seo.md` |

## 2. Le metriche, con le definizioni di Profound

Profound le definisce nel suo glossario e nella pagina «How metrics are calculated». Le
usiamo identiche, così i nostri numeri si leggono come i loro.

- **Visibilità**: risposte che nominano Giocamizi ÷ risposte che nominano almeno un marchio.
  Esempio: compariamo in 5 risposte su 10 con marchi → 50%.
- **Presenza** (nostra aggiunta): risposte che nominano Giocamizi ÷ tutte le risposte. Serve
  perché il nostro elenco di marchi è corto: all'inizio molte risposte nominano marchi che non
  conosciamo ancora, e la visibilità da sola sarebbe troppo generosa.
- **Quota di voce** (Share of Voice): nostre menzioni ÷ menzioni di tutti i marchi. Dice quanto
  spazio occupiamo rispetto agli altri, non solo se ci siamo.
- **Posizione media**: il nostro posto tra i marchi nominati (1 = il primo). Si calcola solo
  sulle risposte in cui compariamo. Il primo posto è quello che viene cliccato e ricordato.
- **Quota di citazioni** (Citation Share): link a giocamizi.it ÷ tutti i link citati. Se le
  fonti citate sono 1.000 e 100 sono nostre: 10%.
- **Tono** (Sentiment): Profound lo calcola con un modello. Noi no (regola del sito: i
  numeri non li decide un'AI): il rapporto riporta la frase in cui la risposta ci nomina, e il
  tono si legge a occhio.

**La regola del calcolo** (da non sbagliare): ogni metrica si calcola **motore per motore** e
poi si fa la **media a pesi uguali** tra i motori. Le risposte non si sommano tutte insieme: un
motore con molte risposte peserebbe più degli altri. Un motore che nomina altri marchi e non
noi conta zero nella media. La posizione media fa eccezione: si media solo sui motori in cui
compariamo.

## 3. Quali domande si misurano

Come Profound: **domande vere, scritte come le scrive una persona**, divise per tema e per
persona, sempre le stesse da un giro all'altro.

- **Temi**: le aree in cui Giocamizi vuole essere la risposta (giochi educativi, compiti della
  primaria, stampabili, feste di compleanno, inviti, cosa fare con i bambini, storie, Natale,
  genitori). Ogni tema ha le pagine nostre che dovrebbero essere citate.
- **Persone** (le «personas» di Profound): la mamma della festa, il genitore dei compiti, la
  maestra, il genitore del weekend, quello della sera, il genitore che pensa a sé. Profound ha
  mostrato che un numero medio nasconde se ci vede proprio chi ci interessa.
- **Due tipi di domanda**: «categoria» (non ci nomina: misura se ci consigliano) e «marchio»
  (ci nomina: misura cosa sanno di noi). Solo le prime entrano nella visibilità.
- **Da dove vengono**: dalle ricerche vere di `content/seo/parole-chiave.json`, riscritte come
  domande. Profound usa un panel di conversazioni AI vere; noi non l'abbiamo, e lo diciamo.
- **Stabilità**: una domanda non si riscrive a metà strada, se no i mesi non si confrontano.
  Si aggiunge con «dal», si toglie con «tolta» e la data.

## 4. Come si campiona

- **Ripetizioni**: la stessa domanda dà risposte diverse ogni volta. Profound la fa ogni giorno;
  noi 3 volte a giro (`--ripetizioni`), e il numero va letto come una stima, non come una verità.
- **Motori**: ChatGPT in automatico (API OpenAI con la ricerca web, posizione Italia, nessuna
  istruzione: la domanda come la scrive una persona). Gemini, Perplexity e AI Overviews si
  copiano a mano dal telefono nello stesso formato (`motore`, `risposte` con `testo` e
  `citazioni`) finché non c'è un modo onesto di farlo in automatico. Con Ubersuggest
  (progetto con «brand» configurato) si avrebbero anche Gemini e AI Overviews ogni settimana:
  è una decisione di Giorgia (spende crediti del suo piano).
- **Cadenza**: il primo lunedì del mese, un giro completo; dopo una pagina importante, un giro
  solo sul suo tema (`--solo <tema>`).
- **Cosa si salva**: solo i marchi nominati, le fonti citate e la frase in cui compare
  Giocamizi. Il testo intero delle risposte no (non è nostro e non serve).

## 5. Dal numero all'azione

Profound mette ogni tema in uno di quattro quadranti, incrociando «ci nominano?» e «ci
citano?». Il rapporto lo scrive da solo:

| | Ci citano (link a giocamizi.it) | Non ci citano |
|---|---|---|
| **Ci nominano** | Visibili e citati: si difende (pagina aggiornata, date vere) | Visibili, non citati: serve una pagina che le AI possano citare (risposta in apertura, elenco, FAQ) |
| **Non ci nominano** | Citati, non visibili: la pagina citata non dice abbastanza chi siamo (nome, entità, «Giocamizi» nel testo) | Assenti: serve la pagina giusta e qualcuno che ne parli |

Poi, per ogni tema scoperto, le **fonti che le AI leggono** lì: sono i siti dove deve comparire
il nostro nome (Profound li chiama «citation gaps»). Le strade, in quest'ordine:
1. **La nostra pagina**: c'è? Risponde nelle prime righe? Ha l'elenco o la tabella che si cerca?
   (le leve 2, 3 e 5 della skill `seo-geo-aeo-manager`).
2. **Le fonti terze più citate** (blog di mamme, portali di città, siti di scuole, Reddit,
   YouTube): chiedere un link, proporre la scheda, rispondere dove si discute davvero. Va nel
   cantiere 10 (autorità). Mai link comprati, mai commenti finti.
3. **Gli istituzionali** (Wikipedia, comuni, ministero): solo con fatti veri e fonti; niente
   voci scritte da noi su di noi.

Ricerche pubbliche di Profound da tenere a mente (loro dati, non verificati da noi): Wikipedia
è la fonte più citata da ChatGPT (7,8% delle citazioni, agosto 2024 – giugno 2025), Reddit da
Perplexity (6,6%) e AI Overviews (2,2%); le fonti citate cambiano molto con la lingua della
domanda, quindi le domande si fanno in italiano e con la posizione Italia.

## 6. I lettori: quali AI leggono il sito

Il pezzo «Agent Analytics» di Profound: dai log del server, non da uno script nel browser (i
crawler AI non eseguono JavaScript). Da noi `middleware.ts` scrive nei log di Vercel una riga
`{"lettoreAI": "...", "percorso": "..."}` per ogni pagina letta da un lettore AI dichiarato
(elenco in `lettoreAI`, `lib/protezione/crawler.ts`), compresi `llms.txt`, `robots.txt` e le
sitemap. Tre famiglie, da leggere diversamente:
- **addestramento** (GPTBot, ClaudeBot, CCBot…): il sito entra nella conoscenza dei modelli futuri;
- **ricerca** (OAI-SearchBot, PerplexityBot, Claude-SearchBot): il sito entra nell'indice da cui le AI citano;
- **utente** (ChatGPT-User, Claude-User, Perplexity-User): una persona, in quel momento, ha chiesto
  qualcosa e l'AI ha aperto la nostra pagina. È il segnale più vicino a una visita vera.

Si leggono con il connettore Vercel (`get_runtime_logs` sul progetto, ricerca «lettoreAI»).
Niente IP e niente dati di persone: solo il nome dichiarato e la pagina. Lo user-agent si può
falsificare: è una stima. I log di Vercel durano poco, quindi il conteggio si fa nel giro mensile.

## 7. Il giro del mese (primo lunedì)

1. `npm run seo:ai -- giro` nell'ambiente cloud «Giocamizi» (serve il segreto di rete per
   api.openai.com). Esce `content/seo/giri-ai/<data>-openai.json`.
2. Gli altri motori a mano, se c'è tempo: stesso formato, file `<data>-<motore>.json`.
3. `npm run seo:ai -- rapporto content/seo/giri-ai/<data>-*.json --md /tmp/rapporto.md`.
4. I lettori AI del mese dai log di Vercel: quante righe per famiglia, le 10 pagine più lette.
5. Il rapporto su Drive in 2 Aree → Sito e SEO («AAAA-MM-GG · Visibilità AI»), i numeri chiave
   nella sezione «Da dove si parte» della skill, una nota in «0 Bacheca».
6. Le azioni diventano righe dei cantieri in `docs/piano-seo.md` (o richieste in «0 Richieste»
   per le parti che possiede un'altra chat). I domini «da guardare» si aprono uno per uno:
   concorrenti in `domande-ai.json`, siti da contattare nel cantiere 10.

## Fonti (lette il 17/12/2026 dalla documentazione pubblica di Profound)

- Glossario: https://help.tryprofound.com/articles/9363559589-profound-glossary
- Come si calcolano le metriche: https://docs.tryprofound.com/cookbook/metrics/how-metrics-are-calculated
- Leggere Answer Engine Insights (quadranti visibile/citato): https://docs.tryprofound.com/answer-engine-insights/interpret
- Prompt tracking (temi, persone, regioni, giri giornalieri): https://www.tryprofound.com/features/answer-engine-insights/prompt-tracking
- Persone: https://www.tryprofound.com/blog/do-answer-engines-customize-responses-to-different-personas
- Citazioni per piattaforma: https://www.tryprofound.com/blog/ai-platform-citation-patterns
- Lingua e citazioni: https://www.tryprofound.com/blog/how-query-language-reshapes-ai-citations
- Prompt Volumes: https://www.tryprofound.com/blog/introducing-prompt-volumes
