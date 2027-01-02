// Le pagine locali "Festa di compleanno per bambini a [città]" (/feste).
// Ogni città = una voce qui: pagina, sitemap e llms.txt si aggiornano da soli.
//
// REGOLE (valgono per ogni città nuova):
// - solo locali REALI trovati con la ricerca web, mai inventati;
// - link esterni solo ai siti ufficiali trovati davvero (rel nofollow);
// - descrizioni fedeli a ciò che le fonti dicono, senza promesse nostre;
// - niente personaggi protetti da copyright nelle NOSTRE descrizioni;
// - il reel Instagram si aggiunge solo con l'URL vero del post (campo reel).
// - un posto che NON risulta fare feste (parco acquatico, parco avventura senza
//   pacchetti compleanno) si inserisce con `festa: false`: entra nella directory,
//   non nella pagina delle feste. Mai scrivere «organizza feste» senza una fonte.
//
// Città già provate e SCARTATE (meno di 2 locali solidi con segnali recenti):
// non ritentarle prima di qualche mese. Pescara, Sassari, Barletta, Pistoia,
// Terni, Matera, L'Aquila, Potenza, Marsala, Faenza, Legnano, Avellino
// (entro il 13/11/2026); Cinisello Balsamo, Torre del Greco, Olbia (14/11/2026);
// Giugliano in Campania (15/11/2026); Andria (un solo locale, scheda senza data)
// e Pesaro (solido solo Fantasilandia a Montelabbate; Enjoy Park e Baboom senza
// segnali recenti) il 16/11/2026.
// Alessandria (17/11/2026): Giocherellando Park e Giocolandia non hanno un sito
// ufficiale, solo recensioni e una pagina Facebook. Da verificare prima di
// usarlo: Il Bosco Sospeso, parco avventura a Cenadi (CZ), con pagina feste ma
// eventi fermi al 2018.
// Brindisi (18/11/2026): solo Gommalandia Park (pagina Facebook, niente sito);
// gli altri nomi vengono da un elenco con numeri di telefono finti.
// Guidonia Montecelio (19/11/2026): solido solo Jungle Park (Collefiorito);
// Atlantic Park ha solo la pagina Facebook e il sito indicato è di un'altra
// struttura. Attenzione: «Il Borgo dei Piccoli» esce nelle ricerche di molte
// città ma è a Bologna.
// Il 20/11/2026: Gela, Lamezia Terme, Massa e Trani (nessun locale con un sito
// suo); Quartu Sant'Elena (solido solo Freedom Party, salafestequartu.it;
// Festalandia ha schede vecchie di anni); Viareggio (solo il parco Bim Bum Bam
// a Torre del Lago, all'aperto e senza sito trovato); Cuneo (in città solo sale
// di oratori e circoli: i parchi al coperto col sito, Michiland e Jump Jump,
// sono a Genola e a Roccabruna).
// Il 21/11/2026: Fano, Crotone e Teramo (solo schede di elenchi o blog vecchi di
// anni); Carrara e Molfetta (nomi senza una sede confermata in città); Mantova
// (col sito c'è solo il Bowling, a Borgo Virgilio); Moncalieri (Casa Zoe senza
// sito suo; PlayZone è a La Loggia); Siena (Children's House, via Mentana, ha
// il sito ma pagine ferme al 2018-2019; il parco Nemo col sito aggiornato è a
// Barberino Tavarnelle, in provincia di Firenze).
// Il 22/11/2026: Rho (solo una pagina di recensioni su una ludoteca in un centro
// commerciale); Foligno (solida solo Sala Foligno, via Roma, che affitta le
// sale; la ludoteca Neverland è a Trevi e ha pagine di due anni fa). A Gallarate
// «La Baia dei Pirati» ha ancora il sito, ma una scheda la dà chiusa: non inserita.
// Gallarate NON ha una pagina sua: la Ludoteca Wonderland (via Piceni) è nella
// pagina di Busto Arsizio dal 22/11/2026 (La Tana di Ninì, viale Milano, è stata
// tolta il 5/12/2026: nessuna traccia online, content/directory-tolte.json). Per aprire Gallarate serve un altro locale solido, non questi.
// Il 23/11/2026: Vittoria e Caltanissetta (nessun locale con un sito suo: solo
// Facebook, Instagram o schede di elenchi; bowling e fattorie della zona sono a
// San Cataldo e a Mazzarino); Afragola (col sito c'è solo Afragola Park, statale
// Sannitica); Castellammare di Stabia (due locali col sito e con le feste,
// L'Acchiappasogni in traversa Pozzillo e Nuvoletta Bianca in via Plinio il
// Vecchio, ma nessun segnale recente: sul primo l'ultimo avviso datato è del
// 2020/21, il secondo ha pagine di negozio di prova).
// Il 25/11/2026: Velletri, Anzio, Marano di Napoli, Sanremo e Bisceglie (solo
// Facebook, elenchi o locali di altri comuni); Cerignola, Modica e Agrigento
// (siti senza un anno 2025/2026); Bitonto e Civitavecchia (un solo locale
// solido: Galleria Devanna, Aquafelix). Tivoli e Chieti NON aperte: solidi solo
// musei e siti archeologici (Villa Adriana, Santuario di Ercole Vincitore;
// Museo Universitario, La Civitella), nessuna sala feste: la pagina feste
// resterebbe vuota. Junior Village (Tivoli) ha il sito ma nessun segnale recente.
// Il 26/11/2026: Scandicci, Bagheria, Battipaglia, Acerra, Nettuno (nessun
// locale per feste con un sito suo); Portici, Cava de' Tirreni, Montesilvano,
// Manfredonia, Ladispoli (siti senza segnali 2025/2026 o solo social); San
// Severo (cinque locali, nessuno col sito). Ercolano: solido solo La Fabbrica
// del Divertimento (via Madonnelle); Valle del Vesuvio fa feste ma senza date
// recenti: riprovare quando pubblica un evento con l'anno.
// Il 27/11/2026: Lecco, Crema, Vercelli, Senigallia (nessun locale col sito
// suo); Lodi, Saronno, Macerata, Jesi, Frosinone (un locale col sito ma senza
// segnale 2025/2026); Cantù, Ascoli Piceno (solo social); Bassano del Grappa,
// Merano (parchi in altri comuni); Rovereto (Tana dei Papà, solida, non fa
// feste). Biella aperta lo stesso giorno, col secondo locale (piscina Rivetti).
// Rieti: un solo locale solido (La Casa di Mommi e Pippi): si apre col secondo. Nelle città già
// aperte fanno feste ma senza date recenti: La Giostra di Giocla (Salerno),
// Disneylandia, Obabaluba, Les Enfants (Siracusa), AttivaMente Lab, Baby Space
// (Novara), Spazio Bimbi (Treviso): riprovare più avanti.
// Il 28/11/2026: Campi Bisenzio (solido solo Hidron, via di Gramignano, con
// listino compleanni 2026: si apre col secondo locale); Cologno Monzese (Il
// Passatempo, Giungla Park, Divertilandia: siti senza date 2025/2026); Empoli
// (Jungle Empoli senza date; Festilandia è a Vinci); Mazara del Vallo, Monopoli
// (un locale, senza date); Paderno Dugnano, Aversa, Campobasso, Acireale,
// Chioggia (solo social o elenchi); Sesto Fiorentino, Rivoli, Sassuolo (nessun
// locale in città); Imperia (parco a Pontedassio); Cascina (già sotto Pisa).
// Rieti: ancora un solo locale. Da provare: Vibo Valentia, Nuoro, Gorizia,
// Belluno, Sondrio.
// Il 29/11/2026: Gorizia aperta (piscina comunale e Kinemax; Kids WOW, via De
// Morelli, fa feste ma il sito non ha date 2025/2026). Scartate: Vibo Valentia
// (La Bacchetta Magica senza date), Sondrio (Family Hub di Forme senza date),
// Belluno (la piscina non fa feste), Nuoro, Enna (nessun locale col sito),
// Oristano (Bubble Bobble solo Facebook). Campi Bisenzio e Rieti: ancora un
// solo locale (a Campi, Spazio Reale ha il sito ma niente feste).
// Il 30/11/2026, nessuna città nuova su 15 provate: Corigliano-Rossano, Ardea,
// Paternò, Capannori, Marino (nessun locale col sito suo); Scafati (solo MyPlace,
// senza date); Misterbianco (Family Party e LMX senza date; Funny Island è già
// sotto Catania); Casalnuovo di Napoli (Jungle Party fermo al 2024); San Benedetto
// del Tronto (Kinder Park senza date; Babyboing è a Grottammare); Martina Franca,
// Seregno (solo social); Settimo Torinese (1000 Salti di via Col del Lys senza
// date); Corato, Nichelino (nomi di altri comuni). Da riprovare per prima: Lissone
// (solida Funnyland, via Bottego 80, compleanni 2026: si apre col secondo locale).
// Scartata come scheda il 30/11: la Galleria Comunale d'Arte di Cagliari (laboratori
// per famiglie senza data sul sito).
// Il 7/12/2026 aperte Lissone (Funnyland, MAC), Campi Bisenzio (Hidron, Teatrodante)
// ed Ercolano (Fabbrica del Divertimento, Parco Archeologico). Space Jump (via Cimabue
// 41) è a Lissone ma sta nella pagina di Monza: non duplicato. Cernusco sul Naviglio
// ancora con un solo posto (il Cineteatro Agorà solo su portali). Scartati: Kids
// Festival di Lecce (edizione 2026/27 non pubblicata), Museo del Violino e Ala Ponzone
// a Cremona (anno non scritto), Teatro Rendano e Acquario a Cosenza, Campi Flegrei a
// Pozzuoli (famiglie ferme al 2022); a Salerno Teatro delle Arti solo su portali; a
// Sesto San Giovanni, Aprilia, Pomezia e Casoria niente di solido (di riserva le
// biblioteche Manzù di Aprilia e Tognazzi di Pomezia).
// Il 16/12/2026 aperta Pomigliano d'Arco (Il Regno del Divertimento, Mondadori Bookstore: negozio di
// catena con la pagina eventi ufficiale e laboratori per bambini datati 2026); 6 posti nuovi a San Donà
// di Piave, Montebelluna, Villafranca di Verona, Lissone (biblioteche), Sesto San Giovanni (Parco Nord) e
// Rovereto (Museo della Guerra, con i compleanni). Non aperte: Spoleto (Happy Park ancora senza anno),
// Torre Annunziata, San Giorgio a Cremano, Maddaloni (solo social e portali), Eboli (Ludoteca Simba senza
// anno), Caltagirone (Parco Schifaldi fermo al 2023; di riserva i presepi), Modugno (Babaluba senza anno),
// Barcellona Pozzo di Gotto (Wonderland: personaggi protetti, nessun anno vero). Di riserva: MAV di
// Ercolano (pagina feste senza data). Senigallia: Ludoland ha il sito ma nessun anno.
// Il 17/12/2026 aperte Faenza (MIC, con i compleanni; Teatro Masini/Accademia Perduta) e Siena (Museo
// dei Fisiocritici: feste nella relazione 2025, nessuna pagina dedicata; Santa Maria della Scala); 4 posti
// nuovi a Bollate (Teatro LaBolla), Rozzano (Cinema Teatro Fellini), Civitanova Marche (rassegna di Proscenio
// Teatro all'Annibal Caro) e Aprilia (Mondadori Bookstore). Non aperte: Pescara, Quartu, Empoli, Matera,
// L'Aquila, Foligno, Chieti, Viareggio; Terni (BCT, CAOS) e Pistoia (Zoo, Pistoia Musei) hanno già il
// secondo posto: si aprono con un locale feste con l'anno. A Siena Sbirulino (feste senza anno) di riserva.
// Il 18/12/2026 8 posti nuovi a Faenza (Palazzo Milzetti, piscina Nuoto Sub Faenza), Campi Bisenzio (Museo
// di Gonfienti), Ercolano (MAV, festa: false: la pagina feste è vecchia e senza data), Rovereto (piscina Leno
// 2001), Civitanova Marche (Disco Bowling, con le feste), Villafranca di Verona (Museo Nicolis) e Cremona
// (Museo San Lorenzo). Non aperte, solo posti senza feste: Terni (BCT, CAOS; Le Coccinelle senza anno),
// Pistoia (Zoo, Pistoia Musei), Monfalcone (Teatro Bonezzi; Kinemax senza anno), Casale Monferrato (Biblioteca
// Luzzati), Legnago (Teatro Salieri). Scartate: Verbania, Termoli, Chiavari. Di riserva: Villa Campolieto a
// Ercolano, Cineteatro Agorà a Cernusco (date senza anno), Kids Festival di Lecce (programma 2026/27 annunciato).
// Il 19/12/2026 aperta Valsamoggia (museo della Rocca dei Bentivoglio, con i compleanni; L'Oasi dell'Infanzia,
// festa: false: festeggia solo i bambini iscritti); 9 posti nuovi a Genova (Galata, Acquario), Prato (MetRagazzi),
// Padova (Planetario, con i compleanni), Verona (Fondazione Aida), Taranto (MArTA), Bari (Petruzzelli), Trieste
// (Museo di Storia Naturale), Cagliari (Tuttestorie). Non aperte: Fonte Nuova (Bubble Park con listino 2026, manca
// il secondo posto), Camaiore (Jump Around senza anno), Aosta, Venaria Reale, San Donato Milanese, Cisterna di
// Latina, Marcianise, Piombino, Massafra, Milazzo, Mascalucia, Augusta, Avola, Comiso. Piste: Segrate (Happy Day
// Ludoteca, listino 2026/27, manca il secondo posto), Guidonia (piscina comunale senza anno), Nichelino (Higher
// Parks senza anno). Parma e Foggia: niente di nuovo (Pilotta di riserva, date mancanti).
// Il 20/12/2026 9 posti nuovi: Ravenna e Modena (planetari), Venezia (Museo di Storia Naturale), Brescia (Teatro
// Grande), Livorno (laboratori del Goldoni 2026/27; la rassegna famiglie resta senza), Reggio Emilia (Palazzo dei
// Musei), Messina (Teatro dei 3 Mestieri, festa: false: le feste sul sito senza pagina né anno), Parma (Museo d'Arte
// Cinese), Perugia (Morlacchi, laboratori durante gli spettacoli). Città nuove: nessuna cercata oggi. Di riserva:
// Museo della Città di Rimini (festival senza date ed età), MEIS di Ferrara (offerta solo scuole). Scartati: POST di
// Perugia (fermo a dicembre 2025), Museo di Storia Naturale di Ferrara (chiuso per lavori), Centro Teatrale Bresciano.
// Il 21/12/2026 8 posti nuovi: Arezzo (piscina Chimera), Pordenone (Teatro Verdi, bambini e famiglie), Rimini
// (Sciroppo di teatro), Bergamo (Accademia Carrara, con i compleanni), Udine (Civici Musei), Pisa (Museo di Storia
// Naturale a Calci), Vicenza (piscine comunali), Ancona (Museo Archeologico Nazionale: offerta 2026 soprattutto per
// le scuole, giornate per famiglie a giugno e settembre). Di riserva: Sala Ragazzi della biblioteca di Como (solo la
// vetrina di Natale con l'anno), Kids Festival di Lecce (date 2026/27 non uscite). Scartati: Teatro delle Arti di
// Salerno (niente sito suo), Città del Teatro di Cascina (date solo su TicketOne), Piana delle Orme di Latina.
// Il 27/12/2026 13 posti nuovi, nessuna città nuova cercata: Catania (Officine Culturali ai Benedettini), Firenze
// (Museo Stibbert, con il compleanno al museo: l'unico anno sul sito è l'offerta didattica 2026/27), Torino (Munlab
// a Cambiano), Bologna (Opificio Golinelli: date 2026, calendario 2027 non ancora uscito), Cagliari (Cada Die Teatro),
// Parma (Teatro del Cerchio), Monza (Musei Civici), Reggio Emilia (Casa Cervi a Gattatico), Asti (Museo
// Paleontologico), Como (Museo del Cavallo Giocattolo a Grandate, con i compleanni), Lucca (Villa Reale di Marlia),
// Caserta (Teatro Civico 14 a Casagiove), Grosseto (Parco della Maremma). Di riserva: MiraLAB del Castello di
// Miramare a Trieste (campus 2026, ma il sito rispondeva 503: da rileggere). Scartati: Technotown a Roma (dai 12
// anni), Teatro del Buratto a Milano e Museo del Patrimonio Industriale a Bologna (nessun anno 2026), Teatro Manzoni
// di Monza, Museo Castromediano di Lecce, Oasi WWF San Silvestro a Caserta e Explorazione a Treviglio (senza anno),
// Sacro Bosco di Bomarzo, Teatro Cagnoni di Vigevano, fattorie di Abbiategrasso e di Salerno (solo elenchi). Nomi
// non ancora verificati: Infini.to e Museo Egizio (Torino), Pietrarsa (Napoli), Bioparco e Mongiovino (Roma), Teatro
// del Piccione (Genova), Ditirammu (Palermo), WOW Spazio Fumetto e Teatro Colla (Milano), MAMbo e Antoniano (Bologna).
// Il 28/12/2026 12 posti nuovi, nessuna città nuova cercata: Roma (Bioparco e Teatro Mongiovino, tutti e due con
// le feste), Milano (Teatro Colla al Silvestrianum; Carlo Colla e Figli in via Montegani: due compagnie diverse),
// Napoli (Museo di Pietrarsa), Torino (Infini.to a Pino Torinese: il sito scrive che NON fa compleanni), Palermo
// (Orto Botanico), Verona (Teatro Ristori: per ora un solo spettacolo per bambini con la data), Venezia (Kids Day
// della Guggenheim), Perugia (Tieffeu: date 2027 non ancora uscite), Trieste (BioMa del WWF a Miramare), Padova
// (Teatro Verdi, «A teatro insieme»). Di riserva: Planetario di Bari (compleanni sì, ma nessun anno scritto), Grotta
// Gigante a Sgonico (solo la Befana 2027; non entra in nessuna categoria), Castello D'Albertis a Genova (attività
// per bambini ferme a maggio 2026), Museo Egizio (date solo in biglietteria), Compagnia dell'Arte a Salerno (titoli
// con personaggi protetti, mancano età e indirizzo). Siti che non si aprivano: MAMbo, Teatro del Piccione, MiraLAB
// di Miramare, Orto Botanico di Padova. Scartati: WOW Spazio Fumetto (chiuso: concessione scaduta), Antoniano
// (lavori), Ditirammu (cartellone vuoto), Cittadella della Scienza di Bari (solo scuole), Museo di Scienze Naturali
// di Brescia (chiuso fino al 31/12/2026), Musei Civici di Padova, MUVE, Jonian Kids di Taranto, Teatro Vittorio
// Emanuele di Messina, Teatro della Brigata di Livorno (nessuna attività per famiglie con l'anno). Brescia, Messina,
// Taranto e Livorno restano senza posti nuovi.
// Il 29/12/2026 aperte Segrate (Happy Day Ludoteca, listino 2026/27; Superbimbi al Teatro Toscanini, sul sito del
// Comune), Monfalcone (Kinemax: sala per le feste, uscite datate 2027, prezzi senza anno non scritti, civico di via
// Grado non confermato; Piccolipalchi al Teatro Comunale) e Bassano del Grappa (Giocalandia, che è a Cassola,
// regolamento 2026/27; Biblioteca Civica, programma datato solo per gli 8-14 anni). 14 posti nuovi: Napoli (Complesso
// La Fenice a Casalnuovo; Museo Madre), Genova (SiRCUS; Castello D'Albertis, ora con un laboratorio di ottobre 2026 e
// i compleanni), Milano (Quattrox4), Brescia (Catena Rossa a Sarezzo), Ferrara (Nuova Terraviva), Reggio Calabria
// (Parco Ecolandia: apre per eventi e gruppi, niente orari fissi), Rovereto (Acropark Alpe Cimbra a Carbonare di
// Folgaria), Rimini (Museo della Città: laboratori datati solo sul sito del Comune), Trento (Teatro San Marco), Firenze
// (Bottega dei Ragazzi degli Innocenti: compleanni NON dichiarati, la pagina vecchia è sparita), Bolzano (Teatro
// Cristallo), Cesena (Museo della Marineria di Cesenatico). Di riserva: Giocalandia Thiene (solida, manca il secondo
// posto: il portale del Comune non si legge), Bubble Park a Fonte Nuova (manca il secondo), Orme nel Parco a Taverna
// (parco avventura con calendario 2026 e compleanni, ma in Sila, lontano da Catanzaro), Teatro Verga di Catania
// (rassegna bambini finita il 20/12/2026, niente date 2027), Planetario di Palermo a Villa Filippina (compleanni sì,
// sito fermo a febbraio 2026), Bellini Kids a Napoli (anno da verificare), Circobotero a Bari (regolamento 2025/26).
// Scartati: Zoo di Pistoia (la pagina compleanni non c'è più), Terni e Vittorio Veneto (nessun locale con feste e
// anno), piscina In Sport di Segrate (sito con link spam: non linkare), Acropark Rio Centa (chiuso dal 2020), MAMbo e
// Teatro del Piccione (siti illeggibili), MiraLAB, Orto Botanico di Padova, Planetario di Bari (ancora senza anno),
// Museo Egizio, Pilotta, Teatro Massimo di Palermo (solo scuole), Museo Civico di Bari, Kids Festival di Lecce (è un
// festival diffuso, non un posto). Città senza posti nuovi: Livorno, Bari, Salerno, Lecce, Siracusa, Latina, Taranto.
// Il 30/12/2026 aperte Thiene (Giocalandia, regolamento 2026/27; Castello di Thiene, festa: false), Fano (Museo del
// Balì a Colli al Metauro, con i compleanni 7-12 anni; Teatro della Fortuna, «Per i più piccoli» 2026/27) e Pesaro
// (Pesaro Musei, «Compleanni al museo»: sede ed età non scritte, segnale di ottobre 2026; «Andar per fiabe» dei Teatri
// di Pesaro, date 2027). 10 posti nuovi: Cosenza (Parco degli Elfi a Marano Principato, chiuso fino a primavera 2027;
// Teatro dell'Acquario, stagione 2026-2027: una data scritta «14 marzo 2026» è un refuso, non riportata), Savona
// (Amatori Nuoto, feste in piscina), Salerno (Isola Verde Acquapark a Pontecagnano, festa: false), Pavia (Campus
// Aquae: le feste sono nominate, senza una pagina sua), Lecce (Centro Nuoto Lecce), La Spezia (Circolo Velico), Bari
// (Teatro Abeliano), Livorno (Nuovo Teatro delle Commedie: anno scritto «.27»), Foggia (Piccolo Teatro Impertinente:
// date solo nelle locandine). Prezzi non scritti dove non avevano l'anno accanto. Di riserva: Compagnia dell'Arte a
// Salerno («C'era una volta 15», date 2027: titoli con personaggi protetti, il Teatro delle Arti non ha un sito),
// Teatro D'Annunzio di Latina (libretto 2026/27 con i ragazzi sul sito del Comune, che rispondeva 503), Acquario e
// Teatro della Regina a Cattolica (solidi, manca un locale con le feste), Wonderwood Spina Verde a Como, Fattoria
// Centofiori a Modena, Parco di Pinocchio a Collodi per Lucca, AsinOlla a Pietra Ligure (30 km da Savona), Bubble
// Park di Cartoceto per Fano (feste sì, nessun anno). ATTENZIONE: bubblepark.it è quel parco di Cartoceto (PU), non
// uno a Fonte Nuova: la pista «Bubble Park a Fonte Nuova» va ricontrollata. Scartati: Rovigo (Rhodigium Nuoto,
// agriturismo Il Bosco, Corte Carezzabella: nessun anno), Schio, Teatro Comunale di Thiene (ancora niente per bambini
// sul sito del Comune), piscina di Lerici, Val di Vara (50 km), Museo dei Bambini di Lecce (nessuna data), Teatro
// Ghirelli di Salerno, Teatro Massimo di Siracusa (fermo al 2024-25), Teatro Giordano di Foggia, Teatro Orfeo di
// Taranto, Politeama di Catanzaro, Mercadante di Altamura, Chiabrera di Savona, Faraggiana di Novara. Il dominio del
// Castello Svevo di Cosenza ospita ora altro: non linkare. I siti dei locali ora si aprono dalla sessione.
// L'1/1/2027 aperte Terni (CAOS, con i «Compleanni al museo» scritti nell'offerta didattica
// 2025/2026: il listino 2026/27 non c'è ancora, la scheda lo dice; bct; Cascata delle Marmore),
// Mantova (JoPark a Pegognaga, chiuso fino a marzo 2027; Madama DoRe al Bibiena) e Lecco (Spazio
// Teatro Invito, che ha solo il «compleanno a teatro» con posti riservati e festeggiato gratis:
// se non basta come festa, mettere festa: false e Lecco resta senza posti da festa; Planetario
// Civico, Palestra dei Ragni, Museo della Seta di Garlate). 9 posti nuovi a Bologna, Verona (2),
// Padova, Firenze, Palermo, Torino, Genova, Cagliari. NON aperte: Pistoia (Wonder Park a
// Serravalle Pistoiese fa feste ma l'anno è solo nel «© 2026»; solidi e senza feste: Teatri di
// Pistoia «RI-Belli Ragazzi 2026/27», Naturart Village, Giardino Zoologico; Bastione Mediceo
// fermo al 2023) e Alessandria (Bianconiglio e Domeniche a Teatro riverificati, manca ancora un
// posto con le feste; Bowling e Fantasy Park senza sito). L'Aquila e Matera non approfondite.
// Scartati: Casa delle Farfalle Monteserra a Viagrande (news «2026» pubblicata nel 2023), MAUTO
// a Torino (attività famiglie senza date), Bowling Mantova (solo «© 2025»), Le Coccinelle a
// Terni (nessun anno vero). Domini da NON linkare, ora siti di scommesse: acquariomessina.it,
// parcoavventuraresinelli.it; il sito dell'EXMA di Cagliari è in manutenzione con link sospetti.
// A Bari, Messina, Taranto, Salerno, Foggia e Latina nessun posto nuovo.
// Il 31/12/2026 aperte Pescara (Museo delle Genti d'Abruzzo, volantino dei compleanni 2026 e Domeniche al Museo
// 2027; Florian Metateatro, rassegna famiglie 2026-2027: il sito giusto è florianteatro.it, il .com è il vecchio),
// Sassari (Cityplex Moderno, «Compleanno al cinema», prezzi senza anno non scritti; Famiglie a Teatro al Teatro
// Astra, 37ª edizione 2026/2027) e Cuneo (Casa del Fiume del Parco fluviale, compleanni 4-11 anni; Officina
// Santachiara di Dispari Teatro, rassegna invernale 2027; Rondò dei Talenti). 6 posti nuovi: Napoli (Lo Zoo di
// Napoli: la pagina dice «feste» e «Party Box '26», mai «compleanno», quindi festa: false), Roma (Museo Civico di
// Zoologia: i laboratori del 5 e 6 gennaio 2027 passano presto, da rinfrescare), Lucca (Parco di Pinocchio a
// Collodi, chiuso dal 7 gennaio al 1° marzo 2027), Modena (Fattoria Centofiori: spazio a noleggio per compleanni;
// l'agriturismo chiude, la didattica resta), Siracusa (Aretusa Park a Melilli, regolamento 2026, festa: false),
// Altamura (Museo dell'Uomo a Palazzo Baldassarre, programmi di ottobre e novembre 2026). Di riserva: Cinema
// Rondinella a Sesto San Giovanni (rassegna del sabato per bambini, ma l'anno 2027 è solo dedotto), Wonderwood
// Spina Verde a Como, Giardino della Minerva a Salerno (orari fino al 31/1/2027, ma laboratori solo per classi),
// Alessandria (Centro Gioco Il Bianconiglio e Domeniche a Teatro al San Francesco, su asmcostruireinsieme.it:
// manca un posto con le feste), Lecco (Planetario Civico e Spazio Teatro Invito: manca un posto con le feste),
// Mantova (Madama DoRe al Teatro Bibiena, 2026/27: manca un posto con le feste; Bowling Mantova senza anno),
// Carrisiland a Cellino San Marco per Brindisi, MAXXI L'Aquila. Scartati: Latina (sito del Comune ancora 503),
// Catanzaro e Pozzuoli (solo portali), Brindisi, L'Aquila, Lodi, Bowling Young Vigevano (nessun anno).
// ATTENZIONE: i domini del Parco Avventura Le Ragnatele di Alghero (parco-avventura.com, leragnatele.com) ospitano
// ora siti di scommesse: non linkare. Terni e Pistoia non cercate (Pescara è riuscita al primo tentativo).
// Il 15/12/2026 aperte Abbiategrasso (I Leprotti, Biblioteca civica Romeo Brambilla) e
// Civitanova Marche (Youngo Cuore Adriatico, Biblioteca Silvio Zavatti; Disco Bowling non
// ricontrollato, non inserito); 5 posti nuovi a Lecce, Cremona (Teatro Ponchielli: ora c'è una
// data per famiglie, 6/1/2027), Ragusa, Benevento, Busto Arsizio (Parco Alto Milanese).
// Altamura (Museo Archeologico Nazionale) di riserva: niente per bambini con l'anno sul sito
// dei musei pugliesi. Non aperte: Pontedera e Fasano (nessun locale con feste e sito proprio),
// Castelfranco Emilia (Komodo: niente pagina feste, l'anno solo nel nome del PDF), Thiene
// (biblioteca con date 2026 ma non scritte per bambini), Spoleto (Happy Park senza anno),
// Limbiate, Città di Castello, Voghera. A Salerno, Cosenza, Pozzuoli e Catanzaro niente di solido.
// Il 14/12/2026 TOLTE su richiesta dei titolari: CH4 Sporting Club (Torino, email del 14/12) e
// Stock a Party (Trieste, chiesto il 5/12 ma rimasta online per errore fino al 14/12). Il testo
// è in content/directory-tolte.json: non rimetterle e non contattarle.
// Il 14/12/2026 aperte Bollate (Riccio nel Parco, Villa Arconati), Castel San Pietro Terme
// (Ludoteca Spassatempo, Biblioteca comunale) e Mirandola (Coopernuoto, Barchessone Vecchio);
// 7 posti nuovi a Trapani, Fiumicino, Collegno, Biella (Cittadellarte, ora con la Bottega
// estiva 2026), Asti, Vigevano, Gorizia. I compleanni a Palazzo Mazzetti (Asti) sono su una
// pagina senza data: scheda senza festa. Non aperte: Segrate, San Giuliano Milanese, Osimo, Lugo
// (niente di solido); Abbiategrasso (solidi I Leprotti, con feste), Pontedera (Museo Piaggio),
// Poggibonsi, Fabriano, San Lazzaro di Savena: un solo posto o nessuno con l'anno scritto.
// Il 13/12/2026 aperte Cernusco sul Naviglio (Enjoy Sport, Biblioteca Penati) e Rozzano
// (Targetti Sporting Club, Biblioteca Cascina Grande). Thiene ancora sospesa: il Teatro Comunale
// ha la stagione 2026/27, ma il sito del Comune non dice che la «Domenica Teatro» è per bambini.
// Rieti (Mommi e Pippi ancora senza anno: la home dice «estate 2025»), Castelfranco Emilia,
// Fasano, Civitanova Marche: ancora un solo posto.
// Il 12/12/2026 nessuna città nuova; 7 posti nuovi a Parma (Teatro delle Briciole, ora con
// date 2026), Reggio Emilia, Livorno (La Ruzzeria), Foggia, Lucca, Viterbo, Pisa. Ciampino NON
// aperta: il menu «2026-2027» del Mondial Bowling sta su una pagina indicizzata più di due anni
// fa, e la Biblioteca Pasolini non ha letture per bambini datate 2026. Scartate: Frascati,
// Cerveteri, Formia, Cassino, Nardò, Scandiano, Mola di Bari (solo elenchi); Fasano (Zoosafari
// solido ma senza feste) e Castelfranco Emilia (Teatro Dadà solido, «La domenica al Dadà
// 2026/27») aspettano un locale con le feste; Ostuni (Ciuchino Birichino senza anno). A Como,
// Siracusa e Ancona nessun posto nuovo.
// L'11/12/2026 aperta Rovereto (Fondazione Museo Civico, con le feste alla Casetta del Bosco
// della Città; Festival dei Piccoli). Il Mart resta nella pagina di Trento. Posti nuovi a
// Monza, Treviso, Varese, Pavia, La Spezia, Savona. Scartate: Thiene (ancora un solo posto
// per famiglie, Giocalandia), Brugherio (Barcobaleno fermo al 2025), Pinerolo, Alba, Bra,
// Feltre, Desenzano, Conegliano (nessun locale per feste col sito suo); Savigliano (Bowling
// 300 e Xcalibur solo su elenchi). Di riserva: Pappagallo Rosso a Treviso (senza anno), Museo
// dell'Ecologia a Cesena (date di Natale senza anno). Caserta e Latina: nessun posto nuovo.
// Il 10/12/2026 aperta Treviglio (Cascina Pezzoli, Teatro Nuovo). Posti nuovi a Bergamo,
// Trento, Vicenza, Bolzano, Piacenza, Novara, Udine. NON aperta Thiene: solida Giocalandia
// (via Marco Corner 1A, feste, regolamento 2026/2027), ma il Teatro Comunale ha solo la
// stagione di prosa (nessuna rassegna per bambini scritta). Scartate: Sciacca, Spinea,
// Arzignano, Cittadella, Seriate (nessun locale col sito suo); Mirano (Bowling Iguazù solo
// Instagram), Mogliano Veneto (Funnyland senza sito), Abano Terme, Jesolo (Sea Life senza
// feste), Brugherio (Barcobaleno senza segnali 2026). A Cesena nessun posto nuovo.
// Il 9/12/2026 aperta Montebelluna (Museo di Storia Naturale e Archeologia, MeVe: tutti e
// due con i compleanni). Posti nuovi a Trieste, Prato, Reggio Calabria, Modena, Perugia,
// Ravenna, Ferrara. NON aperte: Mira (Teatro Villa dei Leoni, rassegna Millemondi, e
// Biblioteca: nessuno dei due fa feste, la pagina feste resterebbe vuota) e Vittorio Veneto
// (Teatro Da Ponte solido, con KIDS dicembre 2026; il secondo era solo una mostra temporanea
// della Galleria Civica). Scartate: Pagani, Monterotondo, Cento, Chieri, Castelfranco Veneto
// (nessun locale col sito suo e un anno 2026); Rozzano (solida solo la Biblioteca Cascina
// Grande); Fermo (solido solo Fermo Musei, con «Fermo Kids»). A Cagliari nessun posto nuovo.
// L'8/12/2026 aperta San Donà di Piave (Fantasypark, MUB). Posti nuovi nelle città grandi
// con poche schede: Genova, Bari, Venezia, Messina, Padova, Brescia, Taranto. Scartate: Rieti
// (La Casa di Mommi e Pippi senza un anno scritto sul sito: il 2026 era solo dedotto; il Teatro
// Flavio Vespasiano ha il Teatro Ragazzi 2026 sul sito del Comune: si apre quando Mommi e Pippi
// scrive l'anno); Civitanova Marche (solo Disco Bowling; il Teatro Annibal Caro ha la stagione
// famiglie 2026/27 solo su AMAT e stampa); Cernusco sul Naviglio (Cineteatro Agorà senza anno);
// Alghero, Settimo Torinese, Grugliasco (siti senza anno 2026). Lunardelli è a Musile di Piave.
// Il 6/12/2026 aperta Villafranca di Verona (32.785 abitanti; Il Dinosauro e Aquamore).
// Scartate: Cernusco sul Naviglio (solido solo Enjoy Sport, via Buonarroti 44, con
// segnale febbraio 2026: si apre col secondo locale; Barcobaleno con campus fermo al
// 2025 e indirizzo incerto); Corsico (solida solo la piscina In Sport di Trezzano;
// Play Party a Buccinasco senza segnali 2026); Canicattì e Adrano (nessun locale col
// sito suo); Pagani (Pegasolandia ancora senza segnali 2026). Scartati come schede:
// Pinacoteca Podesti ad Ancona (solo un evento di settembre 2026 in una notizia del
// Comune), Planet Bowl e Teatro Verdi a Pisa (nessun anno sul sito; date del Verdi solo
// in un elenco), Piccola Compagnia Impertinente a Foggia (stagione 2025/26), Teatro
// Cristallo a Bolzano, Tempio Voltiano a Como (anno non scritto accanto alla data).
// Il 5/12/2026, nessuna città nuova. Riccione (34.401 abitanti) non aperta: Oltremare
// va nella pagina di Rimini, come Aquafan; Fiabilandia (Rivazzurra) ha la pagina
// feste vecchia di oltre due anni. Scartate: Formigine, Francavilla Fontana e
// Lanciano (nessun locale col sito suo); Pagani (Pegasolandia senza segnali 2026,
// da riprovare); Conegliano (di riserva Gaia Park a San Vendemiano). Città aperte
// senza posti nuovi: Reggio Emilia (Esploworld senza date 2026), Arezzo (Peter Pan
// senza anno; di riserva il MUMEC), Grosseto (Le Clarisse senza anno), Busto
// Arsizio (Museo del Tessile chiuso per lavori, Teatro Sociale senza famiglie).
// Il 4/12/2026, nessuna città nuova: Civitanova Marche, San Donà di Piave e Lissone
// hanno ancora un solo posto solido (Disco Bowling, Fantasypark e Funnyland, tutti
// con segnali 2026). Da riprovare: Clion Kids Lab (Porto Potenza Picena) e Candy
// Park (Porto Sant'Elpidio) senza anno sul sito; La Fattoria di Zia Ale (San Donà)
// e PlayCity Lissone senza date 2026. Posti nuovi nelle città grandi con poche
// schede; scartati: sale feste di Brescia, Parma, Prato, Perugia, Reggio Calabria e
// Cagliari trovate solo su elenchi; Livorno (Goldoni senza rassegna famiglie,
// Brigata senza anno; di riserva la ludoteca comunale La Ruzzeria); Ragusa
// (Soffiasogno: anno solo dedotto); Catanzaro, Altamura e Vigevano senza date 2026
// sui siti propri. Di riserva: Teatro delle Briciole a Parma, Centro Pecci a Prato.
// Il 3/12/2026, nessuna città nuova. Provate e scartate: Alghero (Poco Loco, Le
// Ninfe e L'Aquilone hanno un sito ma nessun segnale 2026: da riprovare); Avezzano
// (Many'S fermo al 2022, Happy Smile solo Facebook); Vasto (Bowling Elefante Rosa
// senza sito); Albano Laziale (di riserva la ludoteca comunale «Occhi dei Ragazzi»
// a Pavona, solo pagina del Comune); Gravina in Puglia, Nocera Inferiore, Quarto
// e Carini (nessun locale col sito suo). Città aperte senza posti nuovi: Aprilia,
// Pomezia (Museo Lavinium fermo al 2024), Casoria, Pordenone (Teatro Pileo solo su
// portali), Asti, Pozzuoli. Di riserva: Rocca di Ravaldino a Forlì (date 2026
// diverse tra due pagine del Comune), Polo del Colle del Duomo a Viterbo.
// Il 2/12/2026, nessuna città nuova: posti aggiunti nelle città con meno schede.
// Scartati: Salerno (Teatro delle Arti solo su portali, Ghirelli fermo al 2023/24,
// Giardino della Minerva senza date 2026); Benevento (MU.di.BU. senza sito suo,
// Solot solo adulti); Lecce (Museo dei Bambini: nessun segnale 2026 sul posto;
// Kids Festival di Principio Attivo da riprovare a metà dicembre; OgniBene solo
// sul portale regionale); Biella (Odeon e Museo del Territorio senza date per
// famiglie; Cittadellarte di riserva: domeniche per i 5-11 anni solo 2025);
// Sesto San Giovanni (Biblioteca Canzi: sito dichiarato non aggiornato); Lucca
// (Agorà: solo offerta scuole 2026/27); Cosenza (Villa Rendano e Planetario senza
// segnali 2026 sul sito); Cremona (Ponchielli: Oltreibanchi solo scuole); Novara
// (Coccia senza calendario famiglie con date).
// L'1/12/2026, nessuna città nuova: Lissone (ancora solo Funnyland). Comuni tra
// 35.000 e 45.000 abitanti: Civitanova Marche (solido Disco Bowling, via Pellico;
// La Balena Dispettosa senza date) e San Donà di Piave (solido Fantasypark, via
// Armellina; Circus Sala Feste senza date) si aprono col secondo locale; Rozzano,
// Cesano Maderno, Grugliasco, Monterotondo (un locale col sito ma senza date);
// Terracina, Alcamo, Desio, Schio, Pioltello, Casalecchio di Reno (nessun locale
// col sito suo in città). Non ancora provate: Nocera Inferiore, Gravina in Puglia,
// Alghero, Avezzano, Vasto, Quarto, Carini, Albano Laziale. Scartata come scheda:
// Biblioteca Barrili di Savona (premio al progetto, nessun calendario datato).
// Di riserva nelle città aperte (29/11): Museo del Sannio (Benevento) e Museo
// Lavinium (Pomezia), laboratori 2025 datati solo su cultura.gov.it; Biblioteca
// dei Ragazzi Canzi (Sesto San Giovanni), il sito del Comune dice di non essere
// più aggiornato; Teatro delle Arti (Salerno), stagione solo su siti di eventi.
// Il 2/1/2027, nessuna città nuova: 15 posti nelle categorie «da giornata», per aprire le pagine categoria +
// città (piano-seo §14). Parchi avventura: Monkey Park (Arese, sotto Milano), Antharesworld e Salgari Campus
// (Torino), ViviAvventura (Grottaferrata, sotto Roma), Saltapicchio (Bologna), Vettapark (Genova), Roncola
// (Bergamo), Valle dell'Avventura (Torre del Greco, sotto Napoli: a Napoli è ancora l'unico). Fattorie
// didattiche: Il Giardino di Filly e Agricoltura Nuova (Roma), Fattoria Salvucci (Palidoro, sotto Fiumicino),
// Tenuta Melofioccolo (Napoli), La Fattoria del Gelato e Agrigelateria San Pé (Torino), Cascina Nibai (sotto
// Cernusco sul Naviglio). A Milano manca ancora la seconda fattoria: Cascina Biblioteca (Parco Lambro) non si
// presenta come fattoria didattica e le pagine interne non si leggevano; scartate senza anno 2026/2027 Cascina
// Guzzafame, Femegro, Nascosta, Gaggioli; Sant'Alberto e Linterno non fanno attività per bambini; Campazzo senza
// sito suo; Santa Brera con le attività per bambini spente. Altri scartati: Tree Experience Rescaldina (nessun
// anno), Triton's Park a Monghidoro (date 2025), Cobragor e Casale di Martignano a Roma (solo il copyright),
// La Fattoria degli Animali a Ostia Antica e La Fattoria di Chiara e Arianna (nessun anno: da riprovare dalle
// pagine interne), La Fattorietta e le fattorie di Napoli Crisommola, Cinciallegra, Ilarità, Agripark (solo
// social). Da verificare: Cascina Duc e Fattoria Sociale Paideia (Torino), Tenuta della Mistica e Castel di
// Guido (Roma), FantaPark Adventure a Biassono (ricadrebbe su Monza), Parco Avventura Selvino (Bergamo).
// COME SI VERIFICA: i siti dei locali NON si aprono dalle sessioni (la rete
// ammette solo un elenco di siti). Si leggono con la ricerca web limitata al
// dominio ufficiale del locale (allowed_domains): è il metodo usato dall'inizio.
// Non chiedere a un aiutante di «aprire le pagine»: fallisce e sembra un blocco.
// Prima di aggiungere un locale, cercarne il nome in questo file: lo stesso posto
// sotto due città crea due schede uguali.

import { CITTA_FESTE_SECONDA_META } from "./feste-2";

export interface LocaleFesta {
  nome: string;
  /** Zona o comune, per il GEO: "Lambrate", "Portuense", "Mugnano". */
  zona: string;
  /** Tipo breve: "ludoteca", "parco giochi al chiuso", "sala feste"… */
  tipo: string;
  descrizione: string;
  /** Sito ufficiale, solo se verificato nelle fonti. */
  sito?: string;
  /** Profilo Instagram (URL completo), solo se verificato. */
  instagram?: string;
  /** URL di un reel Instagram da incorporare (caricato solo al tocco). */
  reel?: string;
  /**
   * `false` = dalle fonti NON risulta che organizzi feste di compleanno
   * (parchi acquatici, molti parchi avventura): la scheda sta nella directory
   * ma non nella pagina «Feste a [città]», e la scheda non dice «fa feste».
   */
  festa?: false;
}

export interface CittaFeste {
  slug: string;
  citta: string;
  /** La risposta in due frasi, citabile dalle AI. */
  rispostaBreve: string;
  intro: string;
  locali: LocaleFesta[];
  faq: { domanda: string; risposta: string }[];
  aggiornata: string;
}

export const CITTA_FESTE: CittaFeste[] = [
  {
    slug: "milano",
    citta: "Milano",
    aggiornata: "2027-01-02",
    rispostaBreve:
      "A Milano la festa di compleanno per bambini si fa di solito in una ludoteca o in una sala feste di quartiere, riservata alla festa: MiniMeG, in zona Sempione, ha pacchetti da 4 ore fino a 35 bambini; Festavventura, vicino alla Stazione Centrale, fa vivere un'avventura con gli animatori ai bambini dai 4 ai 10 anni; Tuttotondo, in zona Fiera, è pensato per i più piccoli, fino a 6 anni. Per una festa all'aperto ci sono il parco avventura Tree Experience al Corvetto e, d'estate, Acquatica Park. Conviene prenotare qualche settimana prima e chiedere un preventivo scritto con l'elenco di cosa è incluso.",
    intro:
      "Milano è piena di spazi pensati per i compleanni dei bambini, e il problema di solito non è trovarne uno: è sceglierlo senza girare venti profili Instagram. Qui sotto ci sono ludoteche e sale feste con la loro zona, così parti dalla tua fermata di metro, più un parco avventura e un parco acquatico per chi vuole festeggiare all'aperto. Più giù, in «Tutti i posti per bambini a Milano», trovi anche quelli dove si va senza una festa: musei con laboratori, teatri di marionette, una fattoria didattica e una scuola di circo.",
    locali: [
      {
        nome: "Il Nano Gigante",
        zona: "via Bistolfi",
        tipo: "ludoteca e playground",
        descrizione:
          "Ludoteca e spazio per eventi in via Bistolfi 49 a Milano, legata alla scuola bilingue Il Nano Gigante di via Pitteri. È un ampio open space al chiuso con un grande playground, gonfiabili, giochi interattivi a pavimento e labirinti, dove i bambini passano pomeriggi di gioco e movimento. Organizza feste di compleanno ed eventi: pacchetti, orari ed età vanno chiesti direttamente alla ludoteca.",
        sito: "https://www.ilnanogigante.it/la-ludoteca",
      },
      {
        nome: "Kikolle Lab",
        zona: "zona Solari",
        tipo: "ludoteca creativa",
        descrizione:
          "Laboratori e feste per bambini da 0 a 10 anni in due sedi a Milano: via Cesare da Sesto, zona Navigli-Porta Genova, e via Fratelli Bronzetti. Oltre ai laboratori di arte, movimento, cucina, lingue e STEM, organizza compleanni con animatrici e allestimenti a tema. In via Cesare da Sesto c'è una Play Room di 110 mq per 40-45 persone; in via Bronzetti una Party Room di 70 mq con soppalco per i genitori, una Play Room di 120 mq o tutta la sede, 200 mq per 75 persone. Le feste si fanno anche a casa o all'aperto.",
        sito: "https://www.kikollelab.com/",
      },
      {
        nome: "Festavventura",
        zona: "Stazione Centrale",
        tipo: "sala feste con animazione",
        descrizione:
          "Spazio feste di 220 mq in via Zuretti, vicino alla Stazione Centrale di Milano, sempre in esclusiva. Ha due sale: un living con cucina, per la merenda e per i genitori, e una sala scenografata a giungla o veliero dei pirati, dove gli anim-attori fanno vivere un'avventura ai bambini dai 4 ai 10 anni. Ci sono anche feste baby da 1 a 3 anni e feste disco con DJ. La festa dura 2 ore e mezza; i pacchetti vanno dal solo affitto con pulizie a quelli con animazione, buffet e aperitivo per gli adulti. La torta è un piccolo extra.",
        sito: "https://festavventura.com/",
      },
      {
        nome: "MiniMeG Ludoteca",
        zona: "Sempione",
        tipo: "ludoteca",
        descrizione:
          "Ludoteca e spazio feste di 250 mq in via Andrea Mantegna, zona Sempione a Milano, gestita da Il Mondo di MeG, che fa animazione per bambini. Ci sono un'area gioco con playground e tre sale. Per i compleanni ci sono pacchetti da 4 ore: la sala celeste fino a 15 bambini, sala celeste e sala specchio fino a 35, oppure tutta la location in esclusiva con playground, sempre con salottino per i genitori e bar a consumazione. Le sale si affittano con o senza animazione; su richiesta allestimento, catering e regali di fine festa.",
        sito: "https://www.ilmondodimeg.it/ludoteca/",
      },
      {
        nome: "Effetto Magia",
        zona: "via Morosini",
        tipo: "sala feste con ludoteca",
        descrizione:
          "Sala feste in via Morosini 32, a Milano, con una sala di 165 mq e una ludoteca interna di oltre 50 mq con playground. Organizza feste di compleanno a tema con allestimenti personalizzati, animazione, baby dance, trucca bimbi, noleggio gonfiabili e catering su richiesta. La sala si può anche noleggiare per una festa propria. Propone pacchetti infrasettimanali da 2 ore, fino a 20 bambini, con sala, playground e allestimento, senza cibo. Ci sono anche serate Kiss & Go per bambini e feste disco per ragazzi.",
        sito: "https://www.effettomagia.it/",
      },
      {
        nome: "Mini Club Scooby",
        zona: "Ripamonti",
        tipo: "area giochi attrezzata",
        descrizione:
          "Asilo nido in zona Ripamonti, in via Erice, che affitta i suoi spazi per le feste dei bambini da 1 a 6 anni. Ci sono 200 mq di area gioco attrezzata, un porticato coperto e il giardino per giocare fuori nella bella stagione, più un'area buffet per il rinfresco. Lo staff può organizzare giochi di gruppo, caccia al tesoro e laboratori creativi; decorazioni e palloncini si personalizzano. Gli spazi sono aperti per eventi privati nei weekend e nei giorni festivi, anche per battesimi e comunioni, con preventivo su misura.",
        sito: "https://asilominiclubscoobymilano.it",
      },
      {
        nome: "Spazio Rev",
        zona: "zona sud",
        tipo: "sala in affitto",
        descrizione:
          "Location per feste di bambini a Milano sud, vicino alla Fondazione Prada. Lo spazio si affitta per organizzare la festa da soli; su richiesta il team aggiunge il catering, dagli snack salati alla torta personalizzata, l'allestimento a tema con palloncini e tavoli decorati e l'animazione con mago, truccabimbi e giochi. Le fasce orarie della festa sono la mattina (10–14) e il pomeriggio (15–19), o un altro orario da concordare. Si prenota col modulo sul sito indicando data, età del festeggiato e numero di invitati.",
        sito: "https://www.spaziorev.com/spazio-bambini-milano/",
      },
      {
        nome: "Tuttotondo",
        zona: "zona Fiera, via Biancardi",
        tipo: "ludoteca",
        descrizione:
          "Spazio per bambini di 160 mq in via Biancardi, in zona Fiera a Milano, gestito da un'associazione. Ha un angolo morbido con grandi cuscini per i più piccoli, un playground per arrampicarsi e scivolare, libri, ceste di giochi e divani per i genitori. Per i compleanni lo spazio è in uso esclusivo: si aggiunge solo l'assistenza ai bambini (trucchi, palloncini) oppure il pacchetto con animazione, allestimento a tema e buffet. È pensato per feste fino a 6 anni; per i più grandi si chiede per email, e l'animazione va prenotata 15 giorni prima.",
        sito: "https://www.tuttotondo.org/",
      },
      { nome: "Tree Experience Milano Corvetto", zona: "Milano, parco Cassinis (M3 Porto di Mare)", tipo: "parco avventura con percorsi sugli alberi", descrizione: "Parco avventura nel parco Cassinis, in via Fabio Massimo a Milano, zona Corvetto, vicino alla fermata Porto di Mare della M3. Ha 7 percorsi tra ponti tibetani, liane, reti e carrucole, più la Net Experience e un salto nel vuoto dai 10 anni. Il percorso Kaa è per i bambini dai 3 anni (90 cm al polso col braccio alzato). Non serve prenotare, salvo i gruppi oltre 10; sui percorsi i ragazzi vanno da soli, ma al parco serve un adulto. È aperto tutto l'anno per gruppi, scuole e compleanni.", sito: "https://treeexperience.it/parco-avventura-milano/", },
      { nome: "Acquatica Park", zona: "Milano, Quinto Romano (via Airaghi)", tipo: "parco acquatico", descrizione: "Parco acquatico in via Gaetano Airaghi 61, a Quinto Romano; in auto si esce dalla Tangenziale Ovest a San Siro / Fiera Milano. Nel 2026 è aperto dal 30 maggio al 6 settembre, tutti i giorni dalle 10 alle 19. Per i piccoli ci sono Baby Lagoon, Spray Park e gli scivoli Rainbow, con acqua bassa; per i grandi fiume lento, Crazy River e scivoli. Nel 2026 sotto i 100 cm si entra gratis, da 100 a 140 cm c'è il ridotto. Il pranzo si può portare da casa e c'è il parcheggio. Organizza anche compleanni.", sito: "https://www.acquaticapark.it/", },
      { nome: "MUBA - Museo dei Bambini Milano", zona: "Milano, Rotonda della Besana (via Enrico Besana 12)", tipo: "museo per bambini", descrizione: "Museo dei bambini alla Rotonda della Besana, in via Enrico Besana 12, con mostre-gioco, installazioni interattive, laboratori ed eventi per tutto l'anno, nei feriali e nel weekend. Nell'autunno 2026 propone, tra le altre cose, la mostra-gioco «Connessioni» (3-8 anni) e l'attività guidata «La camera delle meraviglie» (6-11 anni), con turni il sabato e la domenica fino al 29 novembre 2026. Le attività hanno ingressi a orario e posti limitati: si prenota online sul sito del museo, non per telefono o email. Le FAQ del museo dicono che il MUBA non organizza feste di compleanno.", sito: "https://muba.it/", festa: false },
      { nome: "Cascina Battivacco", zona: "Milano, Barona (via Barona 111)", tipo: "fattoria didattica", descrizione: "Cascina agricola dentro la città, in via Barona 111, fattoria didattica accreditata da Regione Lombardia dal 2008. Propone attività diverse in base all'età, da quelle di gioco e scoperta a quelle più formative, con laboratori sensoriali pensati per i più piccoli. D'estate organizza gli «Agri Campus» per bambini dai 4 ai 10 anni: nel 2026 le settimane andavano da metà giugno a metà settembre. Il sito non parla di feste di compleanno.", sito: "https://cascinabattivacco.it/", festa: false },
      { nome: "ADI Design Museum", zona: "Milano, Porta Volta (piazza Compasso d'Oro 1)", tipo: "museo con laboratori per bambini", descrizione: "Museo del design in piazza Compasso d'Oro 1, zona Porta Volta. Con il Junior Design Lab propone laboratori per bambini e ragazzi (il sito indica fasce 3-5 e 6-13 anni); nel weekend le attività sono per le famiglie: i bambini scoprono il rapporto tra uso, forma e funzione, usano il disegno per progettare, costruiscono un piccolo prototipo e lavorano in squadra. Prenotazione obbligatoria. Il sito descrive anche un laboratorio di compleanno di 90 minuti, con visita e laboratorio o solo laboratorio, su temi come «Un robot per ogni occasione» e «Missione Futuro»: la pagina non è datata, quindi conviene chiedere al museo se è attivo.", sito: "https://www.adidesignmuseum.org/" },
      { nome: "Museo Nazionale Scienza e Tecnologia Leonardo da Vinci", zona: "Milano, Sant'Ambrogio (via San Vittore 21)", tipo: "museo della scienza", descrizione: "Museo della scienza e della tecnologia in via San Vittore 21, vicino a Sant'Ambrogio, con laboratori interattivi per bambini e ragazzi. Il Playlab è un'area per bambini dai 3 ai 6 anni, che giocano, inventano e raccontano storie; gli iLAB Leonardo fanno provare il metodo di Leonardo (per esempio «Le macchine di Leonardo», dai 9 anni, un'ora) e gli iLAB Digital STEAM sono per ragazzi dagli 11 ai 13 anni. Dal 15 settembre 2026 è aperto dal martedì al venerdì 9.30-17 e nel weekend 9.30-18.30. Il «Compleanno al Museo» risulta sospeso fino a maggio 2027.", sito: "https://www.museoscienza.org/", festa: false },
      { nome: "Teatro Colla", zona: "Milano, Porta Romana (Teatro Silvestrianum, via Andrea Maffei 19)", tipo: "teatro di marionette per bambini", descrizione: "La compagnia di Gianni e Cosetta Colla recita con marionette, attrici e attori al Teatro Silvestrianum. La stagione 2026/2027 ha dieci spettacoli tratti da fiabe e romanzi classici, fino al 18 aprile 2027: per esempio «La Regina della neve» dal 2 al 17 gennaio e «Biancaneve» dal 12 al 28 febbraio 2027. Si va in scena il venerdì alle 17.30 e il sabato e la domenica alle 15 e alle 17.30; gli spettacoli durano circa un'ora e sono adatti dai 3 ai 10 anni. Nel 2026/27 il biglietto costa 16 euro, 13 fino a 18 anni, e 10 euro per tutti il venerdì. Serve prenotare.", sito: "https://www.teatrocolla.org/", festa: false },
      { nome: "Carlo Colla e Figli – Atelier delle marionette", zona: "Milano, via Montegani 35/1", tipo: "teatro di marionette con spettacoli per famiglie", descrizione: "Una delle compagnie di marionette più antiche d'Italia, con la sua sala in via Montegani. Nella stagione 2026/27 porta all'Atelier «Il gatto con gli stivali», dal 23 gennaio al 28 febbraio 2027: una fiaba in due tempi di 75 minuti, consigliata dai 4 anni. Molte repliche sono la sera alle 20: per i bambini c'è quella della domenica alle 16. Per questo spettacolo, nel 2027, il biglietto per i minori di 18 anni costa 8 euro il giovedì e il venerdì e 10 il sabato e la domenica. Dal 6 al 21 marzo 2027 c'è «C'era una volta... le quattro stagioni».", sito: "https://marionettecolla.org/", festa: false },
      { nome: "Quattrox4 – Scuola di circo", zona: "Milano, via Ezio Andolfato 10 (Precotto)", tipo: "scuola di circo con corsi per bambini e circo in famiglia", descrizione: "Uno spazio di 450 metri quadrati dedicato al circo contemporaneo, vicino alla fermata Precotto della metropolitana. I corsi per bambini del 2026/2027 vanno dal 28 settembre 2026 al 27 maggio 2027, dal lunedì al giovedì, divisi per età: a 3 anni, a 4-5, a 6-7 e a 8-10 anni, con lezioni da 45 a 90 minuti. Chi è nuovo può prenotare una lezione di prova; dai 6 anni serve il certificato medico. «Circo in Famiglia» è un incontro per un bambino dai 4 ai 12 anni e un adulto insieme: nel 2027 il 23 gennaio, il 27 febbraio e il 20 marzo, a 30 euro a coppia; per i piccoli da 12 a 36 mesi c'è un incontro a 25 euro a coppia. D'estate ci sono i campus.", sito: "https://www.quattrox4.com/", festa: false },
      { nome: "Monkey Park", zona: "Arese, via Vismara 7/A, a circa mezz'ora da Milano", tipo: "parco avventura con percorsi sugli alberi e feste di compleanno", descrizione: "Parco avventura in una pineta ad Arese, in via Vismara 7/A, a circa mezz'ora da Milano e a dieci minuti da Rho Fiera, con parcheggio gratuito accanto all'ingresso. Ha 8 percorsi da 1 a 15 metri di altezza, tutti con linea vita continua: non ci si sgancia mai fino alla fine. I percorsi Rosa e Azzurro, a un metro da terra, sono per i bambini dai 2 ai 7 anni circa (90 cm al polso col braccio alzato); Giallo, Verde e Oro sono per chi arriva a 140 cm, dagli 8 anni; Arancio, Rosso e Nero per chi arriva a 160 cm. I genitori possono seguire i bambini da terra e gli accompagnatori non pagano. Servono i guanti da lavoro, che si possono comprare anche al parco. Organizza feste di compleanno in qualsiasi giorno della settimana, con un tavolo riservato nella zona pic-nic: torta e stuzzichini si portano da casa oppure si chiede il catering del parco; niente palloncini né coriandoli. Accoglie anche scuole, oratori e centri estivi. La stagione 2026 è finita: il parco riapre a marzo 2027, con percorsi nuovi.", sito: "https://monkeypark.it/" },
    ],
    faq: [
      {
        domanda: "Quanto costa una festa di compleanno per bambini a Milano?",
        risposta:
          "Dipende da spazio e formula: l'affitto della sola sala costa meno del pacchetto completo con animazione, buffet e torta. Chiedete sempre un preventivo scritto con l'elenco di cosa è incluso: pulizie e allestimento sono le voci che più spesso compaiono a sorpresa.",
      },
      {
        domanda: "Con quanto anticipo bisogna prenotare?",
        risposta:
          "Per i weekend conviene muoversi con 3–4 settimane di anticipo, di più nei mesi di punta (maggio, giugno e il periodo prenatalizio). Per le feste infrasettimanali basta molto meno.",
      },
      {
        domanda: "Ludoteca o sala in affitto: cosa conviene?",
        risposta:
          "La ludoteca con pacchetto completo toglie quasi tutti i pensieri ma costa di più; la sala in affitto costa meno e lascia a voi giochi e merenda. Per i bambini sotto i 5 anni la festa semplice con pochi invitati funziona benissimo anche in casa.",
      },
      {
        domanda: "Dove festeggiare a Milano con bambini piccoli, da 1 a 6 anni?",
        risposta:
          "Tuttotondo, in zona Fiera, è pensato per feste fino a 6 anni e ha un angolo morbido per i più piccoli. Mini Club Scooby, in zona Ripamonti, affitta i suoi spazi per le feste dei bambini da 1 a 6 anni, con il giardino nella bella stagione. Festavventura, vicino alla Stazione Centrale, ha anche le feste baby da 1 a 3 anni.",
      },
      {
        domanda: "Dove si fa una festa all'aperto a Milano?",
        risposta:
          "Al parco avventura Tree Experience, nel parco Cassinis al Corvetto: ha un percorso per i bambini dai 3 anni ed è aperto tutto l'anno anche per i compleanni. D'estate c'è Acquatica Park, a Quinto Romano, che organizza compleanni: nel 2026 è stato aperto dal 30 maggio al 6 settembre. Mini Club Scooby ha un giardino e un porticato coperto.",
      },
      {
        domanda: "Si può fare il compleanno in un museo a Milano?",
        risposta:
          "L'ADI Design Museum descrive sul suo sito un laboratorio di compleanno di 90 minuti: la pagina non ha una data, quindi chiedete al museo se è attivo. Al Museo Nazionale Scienza e Tecnologia il «Compleanno al Museo» risulta sospeso fino a maggio 2027. Il MUBA, il museo dei bambini, scrive nelle sue FAQ che non organizza feste di compleanno: ci si va per le mostre-gioco e i laboratori.",
      },
      {
        domanda: "Cosa fare a Milano con i bambini un pomeriggio, senza una festa?",
        risposta:
          "A teatro: il Teatro Colla ha la stagione 2026/2027 di marionette fino al 18 aprile 2027, per bambini dai 3 ai 10 anni, e la compagnia Carlo Colla e Figli porta nel suo Atelier «Il gatto con gli stivali» dal 23 gennaio al 28 febbraio 2027, con la replica della domenica alle 16. Al museo: il Playlab del Museo Nazionale Scienza e Tecnologia, per i bambini dai 3 ai 6 anni, e le mostre-gioco del MUBA. In movimento: «Circo in Famiglia» alla scuola di circo Quattrox4, per un bambino dai 4 ai 12 anni insieme a un adulto.",
      },
      {
        domanda: "Come gestisco inviti e conferme?",
        risposta:
          "Invito con giorno, orario di inizio e fine, indirizzo e una scadenza per confermare. Su Giocamizi l'invito si crea gratis e chi lo riceve conferma con un tocco su WhatsApp, anche col QR sul biglietto stampato.",
      },
    ],
  },
  {
    slug: "roma",
    citta: "Roma",
    aggiornata: "2027-01-02",
    rispostaBreve:
      "A Roma le feste di compleanno per bambini si fanno in ludoteca, nei parchi giochi al chiuso o — nella bella stagione — negli spazi con giardino: l'offerta è distribuita per quadranti, da Roma Nord alla Portuense a Roma Sud, quindi conviene cercare prima per zona e poi per formula. Le strutture propongono in genere sala, merenda e animazione su prenotazione, spesso con un acconto: chiedete cosa è incluso e fissate una scadenza per le conferme degli invitati.",
    intro:
      "Roma è grande e attraversarla di sabato pomeriggio con dodici bambini al seguito non è un'idea: la festa giusta è prima di tutto quella nel quadrante giusto. Ecco le location di cui i genitori romani parlano, ordinate per zona.",
    locali: [
      {
        nome: "Criollo, il Bistrot del Gelato",
        zona: "Portuense",
        tipo: "gelateria con sala feste",
        descrizione:
          "Gelateria artigianale in via Giuseppe Bagnera 59, nel quartiere Portuense, guidata dalla gelatiera Simona Papagno. Fa gelato naturale anche senza lattosio e senza glutine, prodotti keto e proposte vegane. Per le feste di compleanno la sala, piccola e raccolta, è riservata solo agli invitati; il sito presenta anche corsi per bambini e progetti per le scuole. È aperta dal martedì alla domenica, chiusa il lunedì: per la festa si chiama il numero indicato sul sito.",
        sito: "https://www.criollogelato.it/",
      },
      {
        nome: "DIDI Bimbi",
        zona: "Portuense",
        tipo: "ludoteca",
        descrizione:
          "Ludoteca in zona Portuense, in via Amedeo Avogadro. Per le feste di compleanno mette a disposizione una grande sala per la merenda e i rinfreschi, giochi in scatola per ogni età e lo staff che organizza attività adatte all'età dei bambini. Le formule vanno dalla festa base di due ore, con giochi di movimento e musicali e sculture di palloncini, alla festa magica con spettacolo di magia, alla festa a tema e alla festa calcetto con arbitro. A richiesta trucca bimbi, dj, allestimenti, foto e zucchero filato. I prezzi si concordano col posto.",
        sito: "https://www.didibimbi.it",
      },
      {
        nome: "Ludoteca Il Piccolo Principe",
        zona: "Roma Sud (Castel di Leva)",
        tipo: "ludoteca",
        descrizione:
          "Ampie sale con allestimento e servizio di animazione compresi nella proposta.",
      },
      {
        nome: "Nella Vecchia Fattoria",
        zona: "Roma Nord",
        tipo: "ludoteca con parco",
        descrizione:
          "Ludoteca della scuola Nella Vecchia Fattoria, in via del Casale della Crescenza, a Roma Nord, nel Parco di Veio. Nel weekend ospita feste di compleanno, battesimi e comunioni, per tutta la giornata o in due fasce: 10–14 col brunch o 15–19 per la festa del pomeriggio. Tavoli, sedie e ombrelloni ci sono già, e un cameriere aiuta col buffet e fa le pulizie finali; il buffet si porta da sé o lo preparano loro. L'animazione è obbligatoria: si porta la propria o la consigliano loro. C'è un ampio parco con boschetto ombreggiato e parcheggio interno.",
        sito: "https://www.asilodueponti.com/attivita-extra/feste-per-bambini-roma-nord/",
      },
      {
        nome: "Carosel Park",
        zona: "Cinecittà Est",
        tipo: "parco giochi al chiuso",
        descrizione:
          "Parco divertimenti per bambini in viale Rizzieri, nel quartiere Tuscolana-Cinecittà. All'aperto ci sono giostre: la giostra classica, i seggiolini volanti, il trenino, l'autoscontro, i baby cart e i giochi a premi. Dentro c'è una sala ludica riscaldata di circa 350 mq con scivoli gonfiabili, tappeti elastici, vasche di palline, casette e una struttura di gioco per i bambini dai 3 agli 8 anni. Per le feste di compleanno si affittano le sale con un'area per il buffet o il catering; le mascotte si chiedono a parte.",
        sito: "https://www.parcogiochicinecittaest.com/",
      },
      {
        nome: "Candy Park",
        zona: "Roma",
        tipo: "parco giochi al chiuso",
        descrizione:
          "Parco giochi al coperto in via Silicella 4/6, a Torre Maura, a Roma, per famiglie con bambini da 0 a 9 anni. Ci sono una sala giochi con playground e una sala buffet, in un ambiente climatizzato con ristorazione anche per gli adulti. Organizza compleanni, feste di fine anno scolastico, battesimi e cerimonie. Tra i servizi in più ci sono zucchero filato, regalini di fine festa, allestimenti personalizzati e l'ostia stampata per la torta. Listini e offerte, anche serali, sono sul sito.",
        sito: "https://www.candypark.net/",
      },
      { nome: "EurPark Energy & Adventure", zona: "Roma, EUR (piazza Pakistan)", tipo: "parco avventura con percorsi sugli alberi", descrizione: "Parco avventura dentro Roma, all'EUR. Nell'area Adventure ci sono i percorsi acrobatici sugli alberi, una parete di arrampicata a quattro facce e il tiro con l'arco; nell'area Energy i giochi di squadra, come il laser tag e il calcio balilla umano. Le guide parlano di sei percorsi di difficoltà diversa, con gli istruttori che seguono i bambini. Organizza feste di compleanno per bambini e centri estivi: orari e prenotazioni sono sul sito del parco.", sito: "https://www.eurpark.it/" },
      { nome: "Hydromania", zona: "Roma ovest, vicolo del Casale Lumbroso", tipo: "parco acquatico", descrizione: "Parco acquatico dentro Roma, aperto d'estate: nel 2026 la stagione è andata dal 30 maggio al 6 settembre. Per i più piccoli c'è una zona con tre piscine con giochi, scivoli e rocce con cascate, e un miniclub dove i bambini giocano seguiti dagli animatori. Date, orari e prezzi cambiano ogni anno: si controllano sul sito del parco.", sito: "https://www.hydromania.it/", festa: false },
      { nome: "Aquafelix", zona: "Civitavecchia, sul litorale a nord di Roma", tipo: "parco acquatico", descrizione: "Parco acquatico a Civitavecchia, aperto d'estate: per il 2026 le guide indicano l'apertura tutti i giorni da metà giugno a metà settembre, dalle 10 alle 18:30. Per i bambini c'è un'area dedicata, in parte recintata, con scivoli piccoli, giochi d'acqua, cascate e una piscina bassa, e durante la giornata c'è l'animazione. Orari e regole d'ingresso si controllano sul sito ufficiale.", sito: "https://www.aquafelix.it/", festa: false },
      { nome: "MagicSplash", zona: "Valmontone, a sud-est di Roma, accanto a MagicLand", tipo: "parco acquatico", descrizione: "Il parco acquatico a tema caraibico di MagicLand, a Valmontone: circa 40.000 m² aperti d'estate, con la stagione 2026 inaugurata il 30 maggio. Per i più piccoli ci sono Laguna Tiburon, un'area di giochi d'acqua e spruzzi con il fondo gommato, e Cala Tortuga, con quattro scivoli in miniatura. Nel 2026 sono arrivati anche quattro scivoli nuovi per i più grandi. Calendario e orari si controllano sul sito del parco.", sito: "https://magicland.it/", festa: false },
      { nome: "Explora - Il Museo dei Bambini di Roma", zona: "Roma, Flaminio (via Flaminia 82)", tipo: "museo per bambini", descrizione: "Museo dei bambini in via Flaminia 82, zona Flaminio, per bambini da 0 a 11 anni (fino alla quinta primaria), con attività, eventi e laboratori; dentro c'è il bistrot VIVI-ORA con un menù per bambini. Organizza feste di compleanno di un'ora e 45 minuti, dal martedì alla domenica in più turni, una versione «Superparty» con laboratorio e, per i 6-11 anni, il «Night party» del venerdì sera (in calendario dal 6 novembre al 4 dicembre 2026). Il museo ha aggiornato le tariffe dal 1° giugno 2026: il prezzo della festa va chiesto al momento della prenotazione.", sito: "https://mdbr.it/" },
      { nome: "Teatro Verde", zona: "Roma, Trastevere-Monteverde (Circonvallazione Gianicolense 10)", tipo: "teatro per bambini", descrizione: "Teatro per bambini e ragazzi in Circonvallazione Gianicolense 10, con spettacoli da ottobre a maggio: in settimana per le scuole, il sabato, la domenica e i festivi per le famiglie alle 17 (a volte con replica alle 15). Nel cartellone della stagione 2025/2026, la quarantunesima, ci sono titoli come «Alice, che meraviglia!», «Il Mago di Oz» e «Hansel & Gretel»; ci sono anche corsi di teatro. Per i compleanni propone più formule: «Tanti Auguri a Te» (4-10 anni, circa due ore: il festeggiato vede lo spettacolo con gli amici, fa da presentatore e spegne le candeline sul palco), «Gioca e Crea» (5-8 anni), «Un libro per amico» (3-6 anni) e «Sing-A-Long» (0-48 mesi, con i genitori). Dettagli e prezzi vanno confermati con il teatro.", sito: "https://www.teatroverde.it/" },
      { nome: "Casina di Raffaello", zona: "Roma, Villa Borghese (piazza di Siena)", tipo: "ludoteca", descrizione: "Ludoteca dentro Villa Borghese, con laboratori creativi e letture animate. Ogni sabato e domenica dal 3 ottobre al 29 novembre 2026 propone laboratori per famiglie con bambini dai 2 agli 11 anni; d'estate c'è il centro estivo «Viaggio d'Estate» (5-11 anni). Nella primavera 2026 i laboratori costavano 8 euro a bambino e le letture 3,50 euro. Organizza feste di compleanno per bambini dai 4 agli 11 anni, con un laboratorio creativo di circa un'ora e al massimo 25 partecipanti: data e attività si concordano via email con lo staff, la prenotazione si conferma al contact center 060608.", sito: "https://www.casinadiraffaello.it/" },
      { nome: "Teatro San Carlino", zona: "Roma, Pincio (viale dei Bambini)", tipo: "teatro di burattini", descrizione: "Teatro di burattini a Villa Borghese, in viale dei Bambini al Pincio, con spettacoli per bambini dai 3 ai 10 anni il pomeriggio e la domenica, più spettacoli per le scuole. Nella stagione 2026/2027 sono in cartellone «Pulcinella al servizio di Frankenstein» (dai 5 anni) e «Cenerentola» (dai 4 anni, dal 28 novembre al 19 dicembre 2026). Per i compleanni affitta la sala per feste private, con un'ora in teatro guidati dallo staff; la «Festa TOP» è un'esclusiva per un sabato mattina o un pomeriggio in settimana. Dettagli e prezzi vanno confermati con il teatro.", sito: "https://www.sancarlino.it/" },
      { nome: "Bioparco di Roma", zona: "Roma, Villa Borghese (viale del Giardino Zoologico 20)", tipo: "giardino zoologico con spazi all'aperto, attività per famiglie e feste di compleanno", descrizione: "Il giardino zoologico di Roma, dentro Villa Borghese. Organizza feste di compleanno per bambini dai 4 ai 12 anni, tutti i giorni tranne ad agosto: durano due o tre ore, con due animatori, e hanno un tema a scelta, per esempio la caccia al tesoro, l'orienteering o le olimpiadi degli animali. Merenda e torta non sono comprese: si portano da casa o si concordano con il ristoro del parco; se piove la festa si fa al coperto. Per le feste 2026-2027, dal 26 dicembre al 6 gennaio, ogni giorno si assiste ai pasti degli animali con lo staff, e il 3 gennaio 2027 i bambini preparano con i guardiani una calza per i lemuri.", sito: "https://www.bioparco.it/" },
      { nome: "Teatro Mongiovino", zona: "Roma, Garbatella (via Giovanni Genocchi 15)", tipo: "teatro di marionette per bambini con feste di compleanno", descrizione: "Il teatro della compagnia delle Marionette degli Accettella, vicino alla metro Garbatella. Nella stagione per le famiglie 2026-2027 gli spettacoli sono alle 16.30 nei fine settimana e nei festivi, con l'età scritta per ogni titolo (dai 3 o dai 4 anni); nel 2026-27 il biglietto costa 12 euro per gli adulti e 10 per i bambini da 2 a 10 anni. Il compleanno si fa in due modi: si viene a vedere uno spettacolo e poi si usa per circa due ore il gazebo accanto al teatro, oppure si prenota la festa in esclusiva per bambini dai 4 agli 8 anni, due ore e mezza con un racconto di attori e marionette, un gioco teatrale e la torta.", sito: "https://www.accettellateatro.it/" },
      { nome: "Museo Civico di Zoologia", zona: "Roma, Parioli, via Ulisse Aldrovandi 18", tipo: "museo di scienze naturali con laboratori per bambini", descrizione: "Museo civico di Roma in via Ulisse Aldrovandi 18, dedicato agli animali. È aperto dal martedì alla domenica dalle 9 alle 19, con ultimo ingresso alle 18; chiude il lunedì, il 1° maggio e il 25 dicembre; il 1° gennaio 2027 apre dalle 11 alle 20. Per le famiglie organizza laboratori su prenotazione: martedì 5 gennaio 2027 alle 15:30 «Una calza bestiale: i sensi degli animali», per bambini da 5 a 8 anni, due ore, al massimo 20 partecipanti: una caccia al tesoro tra reperti, immagini, suoni e odori per capire come comunicano gli animali, che finisce con la calza della Befana da riempire di caramelle. Mercoledì 6 gennaio 2027 c'è «Una calza bestiale: museo game», un gioco per esplorare il museo. Per questi laboratori si paga solo il biglietto d'ingresso al museo. Per tutto il 2027 è in calendario anche l'iniziativa didattica «Gli animali a portata di mano». Si prenota al contact center del Comune, tutti i giorni dalle 9 alle 19.", sito: "https://www.museocivicodizoologia.it/it/didattica/didattica_per_tutti", festa: false },
      { nome: "Il Giardino di Filly", zona: "Roma, quartiere Marconi (lungotevere degli Inventori 69)", tipo: "fattoria didattica con feste di compleanno", descrizione: "Fattoria didattica dentro la città, sul lungotevere degli Inventori 69, nel quartiere Marconi. Ci vivono capre, pecore, maialini, conigli, galline, oche, anatre, tacchini e pony, spesso in libertà; la struttura accoglie anche animali recuperati da situazioni di maltrattamento. Si entra senza prenotazione: nel 2026 il sito chiedeva una quota associativa di 5 € a persona, adulti e bambini. Propone laboratori di orto, di cura degli animali e attività con i pony, e percorsi per le scuole. Per i compleanni la festa si fa all'aperto in fattoria, con il giro tra gli animali e il «battesimo della sella» sul pony per il festeggiato e gli invitati. D'estate c'è il centro estivo per bambini fino a 12 anni: nel 2026 partiva l'8 giugno, con settimane fino a fine luglio, tra fattoria, giochi d'acqua, pony e laboratori creativi; a Natale tornano i campi invernali. Aperto dal martedì al venerdì 9:30-13 e 14:30-19:30, sabato e domenica 9:30-19:30; chiuso il lunedì.", sito: "https://www.ilgiardinodifilly.it/fattoria-didattica-roma/" },
      { nome: "Agricoltura Nuova", zona: "Roma sud, Riserva di Decima Malafede (via Valle di Perna 315)", tipo: "fattoria didattica con laboratori per bambini", descrizione: "Cooperativa agricola biologica dentro la Riserva naturale di Decima Malafede, a Roma sud, in via Valle di Perna 315, con una seconda sede in via Castel di Leva 371, vicino al Santuario del Divino Amore. La fattoria didattica accoglie le scuole dell'infanzia e primarie con percorsi a piedi nell'azienda: i bambini danno da mangiare agli animali e visitano le serre, il caseificio e la sala di mungitura; alla visita si può aggiungere un laboratorio con un maestro e un educatore. Sul sito compaiono anche appuntamenti aperti a tutti, come i laboratori creativi con fiaba e passeggiata alle stalle per i bambini più piccoli, e giornate nella riserva: il 3 ottobre 2026, per esempio, un seminario sui funghi con pranzo a buffet in cooperativa. A Valle di Perna ci sono il punto vendita dei prodotti e il ristorante. Il sito non parla di feste di compleanno.", sito: "https://www.agricolturanuova.it/home/fattoria-didattica/", festa: false },
      { nome: "ViviAvventura", zona: "Grottaferrata, ai Castelli Romani, a pochi chilometri da Roma (via John Fitzgerald Kennedy)", tipo: "parco avventura con feste di compleanno", descrizione: "Parco avventura a Grottaferrata, ai Castelli Romani: il sito lo presenta come il primo parco avventura dei Castelli, a 10 minuti da Roma. Occupa circa un ettaro e mezzo con una trentina di querce secolari. Nel listino 2026 ci sono 6 percorsi alti, fino a 15 metri, per chi è alto almeno 1,40 m, e 4 percorsi bassi, fino a 2 metri, per i bambini dai 4 anni e da 1 metro di altezza; in più due pareti di arrampicata di 8 metri. L'ingresso al parco comprende l'area avventura con le tirolesi e i percorsi slack line per bambini, la visita agli animali dell'Allegra Fattoria e l'area pic-nic con tavoli e bracieri. Nel 2026 i percorsi alti costano 20 euro e i bassi 15 euro, per 2 ore. Organizza feste: alla festa base si aggiungono i percorsi avventura, il giro con il pony, l'arrampicata e, come spazio riservato, la casetta sull'albero; il buffet si può portare da casa. Sabato e domenica è aperto dalle 10:30 alle 19; in settimana solo su prenotazione per scuole e gruppi. Da dicembre a febbraio c'è la pausa invernale.", sito: "https://www.viviavventura.it/" },
    ],
    faq: [
      {
        domanda: "Dove si festeggia un compleanno per bambini a Roma?",
        risposta:
          "In ludoteca o parco giochi al chiuso tutto l'anno, e negli spazi con giardino nella bella stagione. L'offerta è distribuita per quadranti — Roma Nord, Portuense, Roma Sud, Cinecittà — quindi partite dalla zona comoda per i vostri invitati.",
      },
      {
        domanda: "Quanto dura una festa in ludoteca?",
        risposta:
          "Le formule più comuni durano dalle due alle tre ore, spesso in fasce fisse (per esempio 10–14 o 15–19). Due ore bastano a qualunque età: un orario di fine chiaro nell'invito è un regalo per tutti i genitori.",
      },
      {
        domanda: "Serve un acconto per prenotare?",
        risposta:
          "Quasi sempre sì, soprattutto per i weekend. Chiedete conferma scritta di data, orario, numero minimo di bambini e di cosa comprende il pacchetto prima di versarlo.",
      },
      {
        domanda: "Come raccolgo le conferme senza impazzire?",
        risposta:
          "Mettete nell'invito una scadenza chiara e un modo per confermare a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma».",
      },
    ],
  },
  {
    slug: "napoli",
    citta: "Napoli",
    aggiornata: "2027-01-02",
    rispostaBreve:
      "A Napoli e nell'hinterland le feste di compleanno per bambini si organizzano nelle ludoteche e nelle sale feste con playground: dall'area del Vomero a Salvator Rosa fino a Mugnano, Casoria e Quarto, le strutture propongono pacchetti con sala, giochi, animazione e spesso mascotte. Il passaparola tra mamme conta molto: prima di prenotare chiedete un preventivo scritto e verificate cosa comprende davvero il pacchetto.",
    intro:
      "A Napoli la festa di compleanno è una cosa seria, e l'offerta di ludoteche e sale feste — in città e nei comuni dell'hinterland — è tra le più ricche d'Italia. Queste sono le strutture di cui le famiglie parlano di più, in città e appena fuori.",
    locali: [
      {
        nome: "Il Regno dei Bambini",
        zona: "Salvator Rosa",
        tipo: "ludoteca e sala feste",
        descrizione:
          "Sala attrezzata con giochi e playground per feste, eventi a tema e intrattenimento, in piena città.",
      },
      {
        nome: "Wonder Park",
        zona: "Mugnano di Napoli",
        tipo: "parco giochi con sala feste",
        descrizione:
          "Parco giochi e ludoteca in corso Italia 53 a Mugnano di Napoli, con aree divise per età. Per i più piccoli ci sono gonfiabili, giostre e una pista go-kart; per i ragazzi un playground con tappeto elastico e attività sportive. Organizza feste di compleanno e feste a tema con animazione: lo staff cura gli addobbi e si può scegliere un buffet con pizze e aperitivi. I genitori hanno un'area bar e caffetteria. Preventivi al telefono o con il modulo del sito.",
        sito: "https://www.wonderparkmugnano.it/",
      },
      {
        nome: "Il Castello Sale Eventi",
        zona: "Casoria",
        tipo: "ludoteca e sala eventi",
        descrizione:
          "Feste per bambini e adulti, primi compleanni, battesimi e feste a tema nell'hinterland nord.",
        sito: "https://www.ilcastelloeventi.net/",
      },
      {
        nome: "Mondo Felice",
        zona: "Quarto",
        tipo: "sala feste con playground",
        descrizione:
          "Playground recente, giochi di ballo su schermo, animazione e mascotte per i gruppi che non stanno mai fermi.",
      },
      { nome: "AcquaFlash", zona: "Licola (Giugliano in Campania), sul litorale a nord di Napoli", tipo: "parco acquatico", descrizione: "Parco acquatico a Giugliano in Campania, nella zona di Licola, con piscine per ogni esigenza, dalla piscina idromassaggio a quella con le onde, e scivoli compresi nel biglietto. Lettini e ombrelloni sono inclusi fino a esaurimento; ci sono spogliatoi, docce, un'area food e un parcheggio custodito. In piscina la cuffia è obbligatoria e non si porta cibo da fuori, salvo quello per neonati o per allergie. Apre d'estate tutti i giorni: date, prezzi e promo per famiglie sono sul sito del parco.", sito: "https://acquaflashpark.it", festa: false },
      { nome: "Città della Scienza", zona: "Napoli, Bagnoli (via Coroglio)", tipo: "museo della scienza", descrizione: "Science centre a Bagnoli, in via Coroglio, con il museo interattivo Corporea e il Planetario, che ha spettacoli anche per i più piccoli. Nei weekend organizza laboratori per fasce d'età 3-6, 7-10 e 10-13 anni (nel 2026, per esempio, il weekend sullo spazio dell'11-12 aprile e la caccia alle uova scientifica di Pasquetta) e d'estate campi per bambini di 5-11 anni. Per i compleanni c'è lo «Science Party», per bambini dai 6 ai 12 anni: visita a Corporea, spettacolo al Planetario di circa 20 minuti e animatori. Il prezzo pubblicato non riporta l'anno: va chiesto.", sito: "https://www.cittadellascienza.it/" },
      { nome: "Teatro dei Piccoli - Le Nuvole", zona: "Napoli, Fuorigrotta (Mostra d'Oltremare, viale Usodimare)", tipo: "teatro per bambini", descrizione: "Teatro per l'infanzia dentro la Mostra d'Oltremare, gestito da Le Nuvole - Casa del Contemporaneo, con stagioni per famiglie e scuole; l'ingresso pedonale è da viale Usodimare. In pineta propone una rassegna all'aperto con laboratori scientifici, tenuti dagli animatori de Le Nuvole un'ora prima dello spettacolo e compresi nel biglietto. A maggio 2026 ha ospitato la rassegna «Maggio all'Infanzia», con biglietto a 3 € e prenotazione obbligatoria. Il sito non parla di feste di compleanno.", sito: "https://www.lenuvole.it/", festa: false },
      { nome: "Edenlandia", zona: "Napoli, Fuorigrotta (viale Kennedy 76)", tipo: "parco divertimenti", descrizione: "Parco divertimenti di Fuorigrotta, in viale Kennedy 76, aperto nel 1965, con più di 20 attrazioni soprattutto per i bambini piccoli e le famiglie: autoscontro per piccoli, tazze, mini avion, il Castello di Lord Sheidon, la giostra a cavalli e il trenino. Durante l'anno ospita eventi a tema: nel 2026 il gioco-festival «Wonka incontra il Cappellaio» (3-26 aprile) e l'Oktober Festival di settembre, con un'«Area Baby» con animazione e laboratorio. Il sito non parla di feste di compleanno.", sito: "https://www.edenlandia.it/", festa: false },
      { nome: "Museo Nazionale Ferroviario di Pietrarsa", zona: "Napoli, via Pietrarsa 15A (al confine con Portici)", tipo: "museo dei treni con laboratori per bambini", descrizione: "Il museo della Fondazione FS, sul mare, nel luogo dove nel 1839 è nata la prima ferrovia italiana, la Napoli-Portici: dentro ci sono locomotive e treni storici. Si arriva in treno, alla fermata Pietrarsa-San Giorgio a Cremano, a pochi passi dall'ingresso. Nell'estate 2026, da luglio a settembre, la domenica ci sono stati laboratori per bambini; dal 28 novembre 2026 al 6 gennaio 2027 i viali del museo ospitano i Mercatini di Natale. Orari e biglietti cambiano con la stagione: sono sul sito.", sito: "https://www.fondazionefs.it/it/esplora-il-museo/visita-pietrarsa.html", festa: false },
      { nome: "Complesso La Fenice", zona: "Casalnuovo di Napoli, via Siviglia 10, a pochi chilometri da Napoli", tipo: "fattoria didattica con parco dei dinosauri e feste di compleanno", descrizione: "Un complesso di 70.000 metri quadrati con tre cose insieme. La fattoria didattica ha oltre cinquanta specie di animali, tra mucche, caprette, pony, asinelli e conigli, con il giro guidato, gli orti e i laboratori. Poi ci sono oltre 25 dinosauri a grandezza naturale, in parte animati, e i percorsi sospesi con i ponti tibetani, su più livelli di difficoltà. Fuori dagli eventi l'ingresso al complesso è gratuito; nel listino 2025-2026 il pass per dinosauri, fattoria con giro guidato e percorsi sospesi costa 12 euro per i bambini e 10 per gli adulti. Le feste di compleanno hanno gli animatori, la caccia al tesoro tra i dinosauri, i percorsi sospesi con le guide e l'allestimento a tema in sala. Nel 2026 il villaggio di Natale è aperto il sabato e la domenica dal 14 novembre al 6 gennaio, con un biglietto a parte.", sito: "https://complessolafenice.it/" },
      { nome: "Museo Madre", zona: "Napoli, via Settembrini 79", tipo: "museo d'arte contemporanea con laboratori per famiglie", descrizione: "Il museo d'arte contemporanea di Napoli, in via Settembrini. Il programma educativo ha workshop gratuiti per bambini, ragazzi e famiglie. Il 30 dicembre 2026, per esempio, c'è un laboratorio per i bambini dai 4 ai 7 anni con le loro famiglie, in tre turni da un'ora al mattino, con al massimo 15 partecipanti per turno: è compreso nel biglietto d'ingresso e si prenota per email. Lo stesso giorno, al pomeriggio, c'è un laboratorio sui tessuti dagli 11 anni, legato a una mostra aperta fino al 22 febbraio 2027. Il museo è aperto il lunedì e dal mercoledì al sabato dalle 10 alle 19.30, la domenica fino alle 20; chiuso il martedì.", sito: "https://www.madrenapoli.it/", festa: false },
      { nome: "Lo Zoo di Napoli", zona: "Napoli, Fuorigrotta, viale J.F. Kennedy 76", tipo: "giardino zoologico con spazi all'aperto e visite guidate", descrizione: "Giardino zoologico a Fuorigrotta, in viale Kennedy 76, accanto a Edenlandia. Nella pagina degli orari 2026 è scritto che lo zoo è sempre aperto: con l'ora solare tutti i giorni dalle 9:30 alle 17; con l'ora legale fino alle 18 dal lunedì al venerdì e fino alle 19 sabato, domenica e festivi. La biglietteria chiude un'ora prima; il 25 dicembre e il 1° gennaio il parco è chiuso. Lo zoo organizza le feste: nella brochure «Zoo Party Box '26» ogni pacchetto comprende 3 ore di festa, l'ingresso al parco per adulti e bambini dai 4 anni, un giro guidato di un'ora e mezza con un operatore scientifico, un'area riservata, bevande, buffet salato di rosticceria, allestimento di base con tovaglie, piatti e bicchieri e una persona al servizio. Nella brochure 2026 i pacchetti vanno da 550 a 1.400 euro secondo la grandezza del buffet; ogni ora in più costa 100 euro. La richiesta si manda dal modulo sul sito almeno una settimana prima; per bloccare la data serve una caparra di almeno 100 euro, che non viene restituita se si annulla; la festa si può spostare fino a 24 ore prima.", sito: "https://www.lozoodinapoli.com/feste/", festa: false },
      { nome: "Tenuta Melofioccolo", zona: "Napoli, Posillipo (via del Marzano 22, traversa di via Manzoni)", tipo: "fattoria didattica con laboratori per famiglie", descrizione: "Fattoria dentro la città, a Posillipo, in via del Marzano 22, iscritta tra le fattorie didattiche della Regione Campania (n. 414). Per i più piccoli ci sono appuntamenti fissi: «Pulcini» e «Spazio Gnomi» per bambini da 12 a 36 mesi, con vasche sensoriali, travasi e gioco libero, e le letture del Punto Lettura per le fasce 0-3 e 3-6 anni. Le famiglie entrano nelle mattine a calendario, di solito dalle 10 alle 12:30: nel 2026-2027 sono in programma la vendemmia (26-27 settembre 2026), Halloween, il Natale (12-13 dicembre 2026), il Carnevale (30 gennaio 2027), la Pasqua e le giornate «Vivi la Fattoria» fino a maggio 2027, più un campo di Pasqua per bambini di 3-8 anni. Per le scuole, dai 2 ai 18 anni, ci sono i percorsi didattici 2026-2027 con merenda, visita agli animali e laboratorio: api, farfalle, formiche, galline, orto, piante officinali, latte (nel 2026-2027 da 8 a 12 € a bambino). Il sito non parla di feste di compleanno.", sito: "https://www.tenutamelofioccolo.com/", festa: false },
      { nome: "Valle dell'Avventura", zona: "Torre del Greco, nella Valle dell'Orso ai piedi del Vesuvio, a pochi chilometri da Napoli (via Giovanni XXIII)", tipo: "parco avventura con feste di compleanno", descrizione: "Parco avventura nella pineta della Valle dell'Orso, a Torre del Greco: percorsi sospesi tra i pini con ponti tibetani, liane e passerelle. I percorsi sono sei: il giallo e l'arancione per i bambini alti da 100 a 140 cm, il verde Young consigliato dagli 8 anni o da 130 cm, il verde, il blu e il rosso da 140 cm; si va da circa un metro e mezzo a 7 metri da terra. Nel listino 2026 l'adulto paga 20 euro, il biglietto Young 15 euro e il bambino 13 euro, con l'imbracatura per un'ora e mezza al massimo. Sabato e domenica è aperto dalle 10 alle 17, con ultimo ingresso alle 15:30; dal lunedì al venerdì solo su prenotazione, per gruppi di almeno 10 persone e per le feste di compleanno. Organizza feste: nella proposta 2026-27 la festa dura al massimo 3 ore e parte da 15 partecipanti, con l'ingresso ai percorsi e un menù oppure la merenda con torta. Nella Valle ci sono anche bar, ristorante e una pineta con tavoli da pic-nic.", sito: "https://www.valleorso.it/valle-avventura/" },
    ],
    faq: [
      {
        domanda: "Dove si festeggia un compleanno per bambini a Napoli?",
        risposta:
          "Nelle ludoteche e sale feste con playground, in città (Vomero, Salvator Rosa, Bagnoli) o nei comuni dell'hinterland (Mugnano, Casoria, Quarto, Giugliano), dove gli spazi sono spesso più grandi e i prezzi più morbidi.",
      },
      {
        domanda: "Cosa comprende di solito il pacchetto festa?",
        risposta:
          "Sala, uso del playground, animazione e spesso mascotte; buffet e torta a volte sono inclusi, a volte no. È la prima cosa da chiarire nel preventivo scritto, insieme al numero minimo di bambini.",
      },
      {
        domanda: "Meglio in città o nell'hinterland?",
        risposta:
          "In città vincono comodità e parcheggi dei quartieri serviti; nell'hinterland vincono gli spazi grandi. Scegliete in base a dove abitano gli invitati: una festa vicina è una festa con più presenti.",
      },
      {
        domanda: "Come mando gli inviti?",
        risposta:
          "Con un biglietto che dica giorno, orario di inizio e fine, indirizzo e come confermare. Su Giocamizi si crea gratis, con la conferma a un tocco su WhatsApp e il QR sul biglietto stampato.",
      },
    ],
  },
  {
    slug: "torino",
    citta: "Torino",
    aggiornata: "2027-01-02",
    rispostaBreve:
      "A Torino le feste di compleanno per bambini si fanno nelle ludoteche e sale giochi della citt\u00e0 e della prima cintura \u2014 da via Bardonecchia a Nichelino, Collegno e Beinasco \u2014 con pacchetti che spesso comprendono sala riservata, gonfiabili, cibo e allestimento. Le formule con animazione durano in genere due ore e mezza; i prezzi partono da circa 150 euro nei giorni feriali e l'affitto di una sala attrezzata si aggira tra i 200 e i 300 euro.",
    intro:
      "A Torino l'offerta vera \u00e8 met\u00e0 in citt\u00e0 e met\u00e0 in prima cintura: Nichelino, Collegno e Beinasco sono a un quarto d'ora e hanno gli spazi pi\u00f9 grandi. Ecco i posti di cui parlano le famiglie torinesi.",
    locali: [
      {
        nome: "1000 Salti",
        zona: "Nichelino",
        tipo: "ludoteca con gonfiabili",
        descrizione:
          "Ludoteca al coperto in via Puccini, a Nichelino, una delle quattro sedi di 1000 Salti. Ha scivoli gonfiabili giganti, playground con tunnel e percorsi morbidi, un'area baby 0–3 anni, calciobalilla e air hockey, per bambini fino a 11 anni. È aperta dal martedì alla domenica, dalle 16 alle 19.30, con ingresso a tempo illimitato e genitori gratis. Per le feste c'è una sala dedicata: il pacchetto comprende cibo, bibite, allestimento e pulizia finale; a parte si aggiungono una mascotte a tema e la torta personalizzata.",
        sito: "https://1000salti.it/nichelino/",
      },
      {
        nome: "Mela Spasso",
        zona: "Collegno",
        tipo: "sala giochi inclusiva",
        descrizione:
          "Sala giochi inclusiva a Collegno, in via Generale Perotti, senza barriere architettoniche: l'hanno aperta due amiche per far giocare insieme tutti i bambini. La sala si prende in uso esclusivo per feste di compleanno ed eventi privati, come battesimi, comunioni, baby shower e feste di classe. Per i compleanni ci sono menù semplici pensati per i più piccoli, mentre il catering per eventi e cerimonie si compone scegliendo le portate. Nel corso dell'anno propone laboratori e workshop tenuti da esperti.",
        sito: "https://melaspasso.it/",
      },
      {
        nome: "Kidsland",
        zona: "via Bardonecchia",
        tipo: "ludoteca",
        descrizione:
          "Ludoteca in via Bardonecchia 63, a Torino (metro Rivoli), con un salone per i giochi e uno per le feste, per bambini dai 3 mesi ai 9 anni. Le feste comprendono l'ingresso all'area giochi, gli inviti, una sala riservata al festeggiato, il catering dolce e salato con bevande e torta in diversi pacchetti, un animatore per tutta la festa e giochi di gruppo e balli. La domenica e il lunedì si può prenotare tutta la struttura in esclusiva. Organizza anche pigiama party, battesimi e baby shower.",
        sito: "https://www.kidsland.to.it/",
      },
      {
        nome: "Baby Luna Park",
        zona: "Torino",
        tipo: "luna park al chiuso",
        descrizione:
          "Luna park per bambini al Parco del Valentino, in viale Ceppi 12, a Torino. Ci sono la giostra dei bimbi, il mini-autoscontro, il bruco-mela, i tappeti elastici, il playground, i gonfiabili e un piccolo ottovolante. Per i compleanni offre due ore sulle giostre e un'area riservata per il catering; su richiesta animazione, mascotte, trucca bimbi, spettacoli di bolle o di magia. Organizza anche feste di classe, baby shower e campi estivi, e durante l'anno eventi a tema. Le tariffe sono sul sito.",
        sito: "https://baby-lunapark.it/",
      },
      {
        nome: "K1 Speed",
        zona: "Beinasco",
        tipo: "kart per bambini",
        descrizione:
          "Pista di kart al coperto in strada Torino, a Beinasco, con zona giochi e realtà virtuale. Le feste per i bambini partono da un minimo di 6 partecipanti: ci sono pacchetti con gara di kart junior, podio e medaglie, e pacchetti senza pista con attività di realtà virtuale e ricarica per la sala giochi. Tutti comprendono un tavolo riservato e un menù con panino o hot dog, patatine e bibita. Per guidare i kart serve un'altezza minima di 125 cm; i prezzi cambiano tra feriali e weekend.",
        sito: "https://www.k1speed.com/it/torino/",
      },
      {
        nome: "+Spazio4",
        zona: "Torino",
        tipo: "salone per feste",
        descrizione:
          "Un salone al chiuso di oltre 200 mq: la scelta per le feste d'inverno coi gruppi numerosi.",
      },
      { nome: "Parco Avventura Tre Querce", zona: "Pino Torinese, sulla collina di Superga", tipo: "parco avventura con percorsi sugli alberi", descrizione: "Parco avventura nel Parco naturale della Collina di Superga, a Pino Torinese. Ha 9 percorsi con oltre 80 passaggi sospesi: i Baby sono per i bambini dai 3 ai 6 anni, gli altri sette sono percorsi aerei di altezza e difficoltà diverse. Organizza feste di compleanno da 10 a 25 partecipanti, con tavoli da pic-nic riservati; cibo e bevande si portano da casa. Fa anche gite scolastiche e uscite per i centri estivi. La stagione 2026 è finita: il parco riapre a Pasqua 2027.", sito: "https://www.p3q.it/", },
      { nome: "Casa del Teatro Ragazzi e Giovani", zona: "Torino, Santa Rita (corso Galileo Ferraris 266)", tipo: "teatro per bambini", descrizione: "Teatro della Fondazione TRG dedicato a bambini e ragazzi, in corso Galileo Ferraris 266. La stagione 2025/26 «Prendersi cura» ha più di 50 spettacoli per tutte le età, anche per i bambini di 0-3 anni: teatro di parola, musica, danza, circo, figura e classici rivisitati, con l'età indicata per ogni spettacolo. Nel libretto famiglie 2025/26 il biglietto intero costava 13 € e il ridotto under 14 7 €. Per il compleanno propone «Una festa spettacolare»: si sceglie uno spettacolo della stagione, si prenotano i posti per tutti gli invitati e il festeggiato riceve gli auguri dagli attori.", sito: "https://casateatroragazzi.it/" },
      { nome: "MAcA - Museo A come Ambiente", zona: "Torino, Borgo Dora-Aurora (corso Umbria 90)", tipo: "museo dell'ambiente", descrizione: "Museo interattivo sull'educazione ambientale in corso Umbria 90, con percorsi su energia, rifiuti e acqua pensati per sperimentare, giocare e scoprire. Nel fine settimana organizza i laboratori «MAcA Kids» per bambini (per esempio «Missione Bombe di Semi!» per i 3-5 anni, il 22 novembre 2026) e laboratori per ragazzi dai 12 anni (come «Perché lo butti?», il 29 novembre 2026, a 7 € a partecipante). Posti limitati, prenotazione richiesta. Il sito non parla di feste di compleanno.", sito: "https://www.acomeambiente.org/", festa: false },
      { nome: "Cascina Falchera", zona: "Torino, Falchera (strada Cuorgnè 109)", tipo: "fattoria didattica", descrizione: "Cascina didattica nella periferia nord di Torino, in strada Cuorgnè 109, con attività stagionali per famiglie: laboratori creativi e di educazione all'aperto per bambini dai 12 mesi ai 10 anni e un laboratorio sulle api per famiglie con bambini di 3-8 anni. D'estate c'è il centro estivo per bambini dai 4 agli 11 anni (nel 2026, 120 € a settimana con il pasto). Per i compleanni affitta una sala interna o un posto all'aperto nel Bosco, con buffet merenda; informazioni e prenotazioni dal lunedì al venerdì, 9-17.", sito: "https://cascinafalchera.it/" },
      { nome: "Munlab Ecomuseo dell'Argilla", zona: "Cambiano (Torino), via Camporelle 50", tipo: "ecomuseo dell'argilla con laboratori per bambini e famiglie", descrizione: "Un ecomuseo dedicato all'argilla dentro una fornace, a Cambiano, dove i laboratori sono guidati dai ceramisti. Nell'autunno 2026 ha proposto «Mun-XMas» per le famiglie, la domenica pomeriggio (8, 15 e 29 novembre): la lettura di una fiaba di Natale e poi un laboratorio, a 22 euro per un bambino con un accompagnatore. Ogni lunedì dalle 17 alle 18 ci sono i laboratori creativi per i bambini della scuola primaria, nel 2026 a 50 euro al mese.", sito: "https://www.munlabtorino.it/", festa: false },
      { nome: "Infini.to – Planetario di Torino", zona: "Pino Torinese (Torino), via Osservatorio 30", tipo: "planetario e museo dello spazio con laboratori per bambini", descrizione: "Il museo dell'astronomia e dello spazio sulla collina di Pino Torinese, con un museo interattivo e il planetario digitale. Ogni primo fine settimana del mese c'è «Lo Spazio ai Bambini»: visita del museo, un cartone animato scientifico nel planetario e il FunLab, un laboratorio di un'ora per i 6-11 anni. Le prossime date sono il 2 e 3 gennaio, il 6 e 7 febbraio e il 6 e 7 marzo 2027. I bambini dai 3 ai 6 anni girano il museo con una guida fatta per loro, il cagnolino Sirio. Il sito scrive che al planetario non si fanno feste di compleanno.", sito: "https://www.planetarioditorino.it/", festa: false },
      { nome: "Museo del Risparmio", zona: "Torino, via San Francesco d'Assisi 8/A", tipo: "museo con laboratori per bambini e famiglie", descrizione: "Un museo in via San Francesco d'Assisi 8/A che avvicina grandi e piccoli all'educazione finanziaria con il gioco e la collaborazione. Con «MdR a misura di Famiglia» ha un calendario di laboratori, eventi e incontri, alcuni per tutta la famiglia e altri per i soli genitori. Lunedì 4 gennaio 2027 alle 11 c'è il laboratorio «Le Monete del Duca – Crea la tua moneta», per famiglie con bambini dai 7 ai 12 anni: i bambini diventano giovani consiglieri del Duca, risolvono sfide e missioni e creano una moneta con nome e valore da portare a casa. I posti sono al massimo 20 e ci si iscrive gratis con il modulo sul sito: per questa data sono già esauriti. Nell'autunno 2026 ha proposto anche «Il gioco del risparmio», per genitori e bambini dagli 8 ai 12 anni. Il museo è aperto tutti i giorni dalle 10 alle 19, tranne il martedì; ogni primo sabato del mese l'ingresso è gratuito. Ci sono anche le app-gioco del museo e una visita virtuale. I laboratori nuovi escono nella pagina degli eventi.", sito: "https://www.museodelrisparmio.it/mdr-a-misura-di-famiglia-2/", festa: false },
      { nome: "Antharesworld", zona: "Candia Canavese, sul lago di Candia, a circa 35 km da Torino", tipo: "parco avventura con percorsi sugli alberi", descrizione: "Parco avventura sulle rive del lago di Candia, dentro il Parco Naturale, in un bosco di tigli e platani: il sito lo dice a 35 km da Torino. Aperto nella primavera del 2003, ha 10 percorsi di difficoltà e altezza crescenti, con 68 attrezzi in tutto; c'è un percorso per i bambini, con passerelle tra gli alberi, cilindri e barili sospesi. Si entra dai 5 anni e i minori di 16 anni vanno accompagnati sui percorsi da un adulto. Prima di salire gli istruttori fanno un briefing e un percorso di pratica; l'ingresso comprende imbragatura e attrezzatura per tre ore, la parete verticale e il Vertical Tree, e la piscina estiva del centro è in omaggio. Lo stesso centro ha piscine, bar ristorante, bungalow e tende, e organizza giornate per scuole, oratori e centri estivi e vacanze per ragazzi dai 7 ai 17 anni (nel 2026 due turni, dal 28 giugno al 10 luglio). Orari e tariffe del parco vanno chiesti alla segreteria. Il sito non parla di feste di compleanno.", sito: "https://www.antharesworld.com/parco-avventura", festa: false },
      { nome: "Salgari Campus", zona: "Torino, corso Chieri 60 (collina, valle del Rio di Reaglie)", tipo: "centro outdoor nel bosco con percorsi acrobatici e feste di compleanno", descrizione: "Parco nel bosco sulla collina di Torino, in corso Chieri 60, nella valle del Rio di Reaglie, a pochi minuti d'auto dal centro. Aperto dal 1989, si presenta come centro di ecologia umana, outdoor e survival, gestito da un'associazione sportiva. Nel bosco attrezzato, oltre 120.000 metri quadrati, ci sono passaggi in corda sospesi tra gli alberi, ponti tibetani, tirolesi, zip line, arrampicata sugli alberi e su pareti, labirinti e tiro con l'arco. Si entra solo su prenotazione. Organizza feste di compleanno con istruttori e animatori outdoor: dal lunedì al venerdì dalle 16:30 alle 19:30, il sabato e la domenica dalle 10:30 alle 13:30 o dalle 14:30 alle 17:30; le attività si concordano in base all'età dei bambini e il buffet lo porta la famiglia, in una delle aree coperte. D'estate fa le settimane avventura (nel 2026 da metà giugno a inizio settembre) e durante l'anno accoglie scuole e gruppi. C'è un piccolo parcheggio per circa 20 auto; ci si arriva anche con gli autobus 30, 61 e 66.", sito: "https://www.salgaricampus.it/organizzazione-feste-natura-torino/" },
      { nome: "La Fattoria del Gelato", zona: "Pianezza (Torino), via Grange 44", tipo: "fattoria didattica con gelateria e feste", descrizione: "Azienda agricola di Pianezza con gelateria artigianale, che fa il gelato con il latte della propria stalla, e fattoria didattica: il sito dice che aderisce alla Rete Regionale delle Fattorie Didattiche. Intorno ci sono un'area giochi, un'area relax e gli animali: vacche, asini, pecore, capre, conigli e il pollaio. Le attività didattiche si fanno da marzo a ottobre e sono pensate per bambini e ragazzi da 0 a 14 anni, divise per età (0-3, 3-6, 6-10 anni): laboratori del gelato, del burro, del formaggio e della lana, i biscotti per gli animali, l'orto dal seme alla pianta, un percorso sensoriale per i più piccoli; nel 2026 il sito segnala laboratori nuovi. Per le scuole c'è la giornata intera, con attività al mattino e pranzo al sacco, e un locale coperto se piove. Per le feste propone un pacchetto con tavolo riservato, torta gelato o semifreddo, un buono gelato per ogni invitato e gli inviti; si possono portare bibite e stuzzichini, non una torta da fuori, e sotto il portico c'è un'area coperta. Il sito non pubblica i prezzi.", sito: "https://www.lafattoriadelgelato.com/fattoriadidattica" },
      { nome: "Agrigelateria San Pé", zona: "Poirino (Torino), Cascina San Pietro 29/A", tipo: "fattoria didattica con gelateria e feste di compleanno", descrizione: "Azienda agricola di Poirino che dal 2001 fa il gelato con il latte e la frutta dei propri terreni e si presenta come prima agrigelateria d'Italia e fattoria didattica. Chi consuma in gelateria entra nel parco: area giochi, con uno spazio a parte per i più piccoli, e gli animali, cioè le asine, le capre, le oche e i cigni neri del laghetto; accanto c'è un teatro all'aperto con gradinate e giochi d'acqua. La fattoria didattica accoglie da oltre vent'anni scuole e gruppi: le proposte per il 2027 comprendono una giornata per gli asili nido, con storia animata, travasi e gioco nel fienile, e per infanzia e primaria un percorso a tappe tra vasche sensoriali dei semi, serra, frutteto e fienile, con il laboratorio del gelato da osservare, la merenda con il gelato e, in più, un laboratorio di giardinaggio o di argilla. Con il maltempo ci sono spazi coperti. Per compleanni, battesimi e comunioni mette a disposizione i locali su prenotazione, con torte, torte gelato, taglieri e panini. Il sito non pubblica i prezzi. Ci sono due parcheggi gratuiti.", sito: "https://agrigelateria.eu/fattoria-didattica/" },
    ],
    faq: [
      {
        domanda: "Quanto costa una festa di compleanno per bambini a Torino?",
        risposta:
          "Dalle fonti pubbliche: i pacchetti al chiuso partono da circa 150 euro per 10 bambini nei giorni feriali, mentre l'affitto di una sala attrezzata per la giornata si aggira tra i 200 e i 300 euro. Il preventivo scritto con l'elenco di cosa \u00e8 incluso resta la regola d'oro.",
      },
      {
        domanda: "Meglio in citt\u00e0 o in prima cintura?",
        risposta:
          "Nichelino, Collegno e Beinasco hanno spazi pi\u00f9 grandi e parcheggio facile, la citt\u00e0 vince per chi si muove coi mezzi. Scegliete in base a dove abitano gli invitati.",
      },
      {
        domanda: "Quanto dura la festa con animazione?",
        risposta:
          "La formula pi\u00f9 diffusa dura due ore e mezza, con un animatore ogni 10\u201312 bambini. Due ore bastano a qualunque et\u00e0: l'orario di fine scritto nell'invito aiuta tutti.",
      },
      {
        domanda: "Come gestisco inviti e conferme?",
        risposta:
          "Invito con giorno, orario di inizio e fine, indirizzo e una scadenza per confermare. Su Giocamizi si crea gratis, con la conferma WhatsApp a un tocco e il QR sul biglietto stampato.",
      },
    ],
  },
  {
    slug: "palermo",
    citta: "Palermo",
    aggiornata: "2027-01-01",
    rispostaBreve:
      "A Palermo le feste di compleanno per bambini si organizzano nelle ludoteche e sale feste della citt\u00e0 \u2014 da via Resuttana a via Di Marzo fino alla Favorita \u2014 con pacchetti che spesso comprendono animazione, gonfiabili, feste a tema con scenografia e perfino la torta personalizzata. Molte strutture lavorano su prenotazione con preventivo gratuito: chiedetelo scritto, con l'elenco di cosa comprende davvero.",
    intro:
      "A Palermo la festa a tema \u00e8 la specialit\u00e0 della casa: scenografie, mascotte e staff che segue i bambini dall'inizio alla fine. Queste sono le strutture di cui le famiglie palermitane parlano di pi\u00f9.",
    locali: [
      {
        nome: "LudoArt",
        zona: "Palermo",
        tipo: "ludoteca e sala feste",
        descrizione:
          "Sala feste che \u00e8 anche ludoteca, con uno staff di educatori professionisti, animatori e insegnanti e spazi colorati e accoglienti.",
        sito: "https://www.festeperbambini.palermo.it/",
      },
      {
        nome: "Party Time Kid's",
        zona: "via Di Marzo",
        tipo: "ludoteca",
        descrizione:
          "Feste a tema e laboratori creativi in spazi ampi, con giochi pensati per tutti.",
        sito: "http://www.partytimekids.it/",
      },
      {
        nome: "Hula Hoop",
        zona: "Palermo",
        tipo: "sala feste a tema",
        descrizione:
          "Feste a tema con scenografia e torta personalizzata: balli, canti, cucina, gonfiabili e laboratori seguiti da uno staff professionale.",
        sito: "https://hulahoopalermo.it/",
      },
      {
        nome: "Che Festa",
        zona: "via Resuttana",
        tipo: "sala feste con baby parking",
        descrizione:
          "Ludoteca e sala feste a Palermo, in via Resuttana, per bambini fino a 12 anni. Al coperto ci sono un parco giochi con scivoli, gonfiabili e un percorso di gioco, e un baby parking per i più piccoli con casetta, giochi morbidi e vasca con le palline. Organizza compleanni e feste a tema con animazione, giochi e balli: data, tema, orari e allestimento si concordano prima con lo staff. In ludoteca si fanno anche laboratori di pittura, giochi di gruppo e musica; su richiesta noleggia gonfiabili per feste all'aperto.",
        sito: "https://www.chefesta.org/",
      },
      {
        nome: "Toy Park",
        zona: "Palermo",
        tipo: "parco divertimenti",
        descrizione:
          "Il pacchetto festa del parco: gioco nel padiglione, sala feste dedicata e una coordinatrice in sala che segue il gruppo.",
        sito: "https://www.toypark-palermo.com/feste-a-tema-per-compleanni-parco-divertimenti-a-palermo-toy-park-dettaglio.asp?ID=3",
      },
      {
        nome: "Holiday Party House",
        zona: "Palermo",
        tipo: "location con animazione",
        descrizione:
          "Location per feste dell'agenzia Holiday Animazione in viale Michelangelo 57, a Palermo, accanto al ponte di viale Lazio. Ha 500 mq interni climatizzati, un'area kids coperta, un parco gonfiabili e due spazi esterni per il picnic party. I pacchetti comprendono rosticceria e bevande analcoliche, animatore con musica e giochi, sculture di palloncini, addobbo del tavolo torta e mascotte; la festa dura circa due ore e mezza. Nel fine settimana ci sono anche turni al mattino e la sera. Prezzi da chiedere.",
        sito: "https://www.holidayanimazione.com/organizzazione-feste-palermo",
      },
      {
        nome: "Dueffe Animazione",
        zona: "Favorita e Villabate",
        tipo: "animazione con sale convenzionate",
        descrizione:
          "Agenzia di animazione per feste che lavora a Palermo e nella Sicilia occidentale, con sale convenzionate in città e in provincia. Tra queste la Caffetteria Silvio Massaro dentro il bowling della Favorita, in viale del Fante, con sala per adulti e bambini, e la Sala Feste Joungo a Villabate, con spazio verde e area gonfiabili. Altre sale sono in via del Bersagliere, via Zappalà, via La Marmora e a Casteldaccia. Il preventivo per sala e animazione è gratuito e si chiede su WhatsApp o per telefono.",
        sito: "https://dueffeanimazione.it/sale-feste-bambini-palermo/",
      },
      { nome: "Museo delle Marionette Antonio Pasqualino", zona: "Palermo, Kalsa (piazzetta Antonio Pasqualino 5)", tipo: "museo delle marionette con teatro per bambini", descrizione: "Museo delle marionette e dell'opera dei pupi in piazzetta Antonio Pasqualino 5, una traversa di via Butera, a Palermo. Oltre alle collezioni e agli spettacoli di opera dei pupi, propone attività per le scuole, letture e laboratori per bambini sulle sue collezioni. La domenica pomeriggio c'è la rassegna «Teatro al Museo», teatro d'immagine e di figura per bambini e famiglie: la stagione 2025/26 è andata dal 12 ottobre 2025 al 19 aprile 2026, con spettacoli come «Pinocchio» con la sabbia e «Un'Odissea». Nella stagione 2025/26 il biglietto costava 10 euro intero e 8 euro ridotto per bambini e studenti, l'abbonamento a 7 spettacoli 35 euro.", sito: "https://www.museodellemarionette.it/", festa: false },
      { nome: "Piccolo Teatro Patafisico", zona: "Palermo, Complesso Pietro Pisani (via Gaetano La Loggia 5)", tipo: "teatro e corsi per bambini", descrizione: "Teatro per le nuove generazioni con sede operativa nel Complesso Pietro Pisani, in via Gaetano La Loggia 5, a Palermo. Durante l'anno tiene corsi per bambini e ragazzi divisi per età: laboratori teatrali dai 4 anni (4-6, 6-8 e 8-11 anni), circo per i più piccoli, inglese, taekwondo e canto. Ogni autunno organizza PataPùm, festival di teatro per bambini dai 2 anni, famiglie e scuole, con spettacoli e laboratori: l'edizione 2025 si è tenuta dal 2 al 5 ottobre 2025. Orari e quote dei corsi vanno confermati con il teatro, perché sulle pagine del sito non coincidono.", sito: "https://www.piccoloteatropatafisico.it/", festa: false },
      { nome: "Orto Botanico dell'Università di Palermo", zona: "Palermo, via Lincoln 2", tipo: "orto botanico con laboratori per bambini", descrizione: "L'orto botanico storico dell'Università, accanto a Villa Giulia e a pochi minuti a piedi dalla stazione Centrale, con alberi monumentali come il grande ficus e il bambù gigante. I bambini sotto i 6 anni entrano gratis e c'è un biglietto per le famiglie. Visite guidate e laboratori, come la caccia al tesoro tra le piante, si prenotano con CoopCulture e sono pensati soprattutto per le classi della primaria. Alla Zagara d'autunno, dal 23 al 25 ottobre 2026, c'era uno spazio per i più piccoli con laboratori sulla germinazione e la cura delle piante.", sito: "https://ortobotanico.unipa.it/it", festa: false },
      { nome: "Bioparco di Sicilia", zona: "Carini, via Amerigo Vespucci 420, in provincia di Palermo", tipo: "giardino zoologico con spazi all'aperto e aree picnic", descrizione: "Un giardino zoologico a Carini, in via Amerigo Vespucci 420, nato nel 1999 come «La Terra dei Dinosauri» e oggi dedicato all'educazione e alla conservazione della biodiversità. Ospita oltre 80 specie e più di 300 animali, nessuno prelevato in natura. Oltre al giardino zoologico ci sono il giardino botanico, il rettilario, il percorso «The last call» e la Fattoria, dove galline, oche, anatre e conigli girano liberi. La visita dura due o tre ore; si può pranzare al sacco nelle aree picnic e ci sono punti di ristoro. I bambini sotto i 2 anni non pagano e c'è un biglietto ridotto dai 2 ai 10 anni non compiuti. Durante l'anno organizza giornate a tema per le famiglie: nel 2026 Halloween si è festeggiato il 31 ottobre, l'1 e il 2 novembre. Secondo il calendario 2027 pubblicato sul sito il parco è chiuso in gennaio e riapre il 27 febbraio 2027; in piena estate l'orario è 10:00-18:30. Cani e altri animali non possono entrare. I biglietti si comprano anche online; i gruppi da 20 persone in su prenotano dal sito.", sito: "https://www.bioparcodisicilia.it/tariffe-orari/", festa: false },
    ],
    faq: [
      {
        domanda: "Dove si festeggia un compleanno per bambini a Palermo?",
        risposta:
          "Nelle ludoteche e sale feste della citt\u00e0 (via Resuttana, via Di Marzo, zona Favorita) o nelle sale convenzionate con le agenzie di animazione, fino a Villabate. Quasi tutte lavorano su prenotazione con preventivo gratuito.",
      },
      {
        domanda: "Cosa comprende il pacchetto festa a tema?",
        risposta:
          "Nelle strutture pi\u00f9 complete: scenografia del tema scelto, animazione, gonfiabili, laboratori e a volte la torta personalizzata e le mascotte. Verificate per iscritto cosa \u00e8 incluso e cosa si paga a parte.",
      },
      {
        domanda: "C'\u00e8 un posto adatto ai pi\u00f9 piccoli?",
        risposta:
          "S\u00ec: diverse sale seguono feste dal primo compleanno (da 1 a 10 anni) e alcune offrono anche il baby parking. Per i piccolissimi contano pi\u00f9 gli spazi morbidi e un orario corto che le attrazioni.",
      },
      {
        domanda: "Come mando gli inviti?",
        risposta:
          "Con un biglietto che dica giorno, orario di inizio e fine, indirizzo e come confermare. Su Giocamizi si crea gratis, con la conferma WhatsApp a un tocco e il QR \u00abInquadra e conferma\u00bb sul biglietto stampato.",
      },
    ],
  },
  {
    slug: "genova",
    citta: "Genova",
    aggiornata: "2027-01-02",
    rispostaBreve:
      "A Genova il compleanno dei bambini si festeggia in ludoteca \u2014 dal centro a Sampierdarena \u2014 o nelle sale di quartiere e parrocchiali, molto usate e pi\u00f9 economiche: la sala di via Donghi a San Fruttuoso \u00e8 tra le pi\u00f9 richieste. I pacchetti delle strutture attrezzate partono da circa 220 euro nei giorni feriali (260 nel weekend) per la fascia 15:30\u201318:30, spesso con addobbi e pulizie inclusi.",
    intro:
      "Genova \u00e8 la citt\u00e0 delle due vie: la ludoteca attrezzata con gonfiabili e playground, oppure la sala di quartiere o parrocchiale da allestire in proprio, che costa meno e lascia fare a modo vostro. Qui trovate entrambe.",
    locali: [
      {
        nome: "Ludoteca Bim Bum Bam",
        zona: "centro (via Santa Maria in Via Lata)",
        tipo: "ludoteca",
        descrizione:
          "Ampio playground, gonfiabili colorati e zone per i giochi di movimento, con personale che organizza le feste di compleanno.",
      },
      {
        nome: "L'isola che c'\u00e8",
        zona: "Genova",
        tipo: "sala feste",
        descrizione:
          "Tra le poche con prezzi pubblici: pacchetto feriale da 220 euro e weekend da 260, fascia 15:30\u201318:30, con tovaglie, frigorifero, addobbi, pulizie e smaltimento inclusi; 5 euro per ogni bambino oltre i compresi, fino a 30.",
        sito: "https://www.lisolachecegenova.it/feste/",
      },
      {
        nome: "Capriole sulle Nuvole",
        zona: "centro storico, San Fruttuoso e Voltri",
        tipo: "animazione con sale in pi\u00f9 quartieri",
        descrizione:
          "Servizio di animazione per feste di compleanno a Genova e provincia. Gli animatori vanno nella location scelta dalla famiglia, come una ludoteca, una sala, un ristorante o uno stabilimento balneare; il sito elenca anche sale in affitto per quartiere. Nelle feste ci sono animatori in costume, truccabimbi, palloncini modellabili, giochi di movimento, caccia al tesoro, baby dance e il momento della torta e dei regali. Per i bimbi da 0 a 3 anni c'è il baby party di due ore, con un piccolo castello gonfiabile. Si prenota per telefono o WhatsApp.",
        sito: "https://www.compleannogenova.it",
      },
      { nome: "Parco Avventura Righi", zona: "Genova, Righi (sulle alture della città)", tipo: "parco avventura con percorsi sugli alberi", descrizione: "Parco avventura in via Carso, sulle colline del Righi, a 10 minuti di funicolare dal centro di Genova. Ha undici percorsi tra gli alberi con ponti tibetani, carrucole e reti; il percorso Cip e Ciop, con 7 piattaforme, è per i bambini dai 3 ai 6 anni. I minorenni vengono con un adulto e la prenotazione è sempre obbligatoria. Organizza feste di compleanno da 10 bambini in su, tutti i giorni, con tavoli, panche e gazebo riservati; ci sono anche barbecue per gruppi e famiglie e un centro estivo.", sito: "https://parcoavventuragenova.it/", },
      { nome: "La Città dei Bambini e dei Ragazzi", zona: "Genova, Porto Antico (Ponte Spinola)", tipo: "museo interattivo per bambini", descrizione: "Museo interattivo per bambini dai 2 ai 12 anni a Ponte Spinola, nel Porto Antico di Genova, gestito insieme all'Acquario. Ha oltre quaranta installazioni da toccare e provare dedicate ai cinque sensi e alla scienza; nei fine settimana e nei festivi lo staff propone i Science Snack, brevi attività di 15-20 minuti comprese nel biglietto. La prenotazione della data e della fascia oraria è obbligatoria e i biglietti si comprano online o alla biglietteria dell'Acquario. Organizza feste di compleanno per le fasce 2-4 e 5-12 anni, con un operatore dedicato, accesso ai giochi e uno spazio riservato per la torta; il cibo non è compreso.", sito: "https://www.cittadeibambini.net/" },
      { nome: "Teatro della Tosse", zona: "Genova, centro storico (piazza Renato Negri 6)", tipo: "teatro con rassegna per famiglie", descrizione: "Teatro storico del centro di Genova, in piazza Renato Negri 6. Nella stagione 2026/27 ha la rassegna «La Tosse in Famiglia»: spettacoli per bambini e famiglie la domenica pomeriggio, ognuno preceduto da un laboratorio diverso. Alcune date si tengono al Teatro del Ponente, a Voltri. Per la stagione famiglie c'è un carnet da dieci ingressi, valido fino a maggio 2027.", sito: "https://teatrodellatosse.it/", festa: false },
      { nome: "Galata Museo del Mare", zona: "Genova, Darsena, Calata Ansaldo De Mari 1", tipo: "museo con laboratori e feste di compleanno", descrizione: "Il museo del mare nella Darsena di Genova, con sale dedicate alla navigazione e alle navi, dai velieri ai transatlantici. Per le famiglie propone laboratori con visita: il sabato e la domenica pomeriggio, da settembre a febbraio, un gioco-laboratorio in famiglia, e nelle vacanze di Natale un laboratorio dove si costruisce una pallina per l'albero con dentro una piccola nave. Organizza compleanni a tema marinaro: una caccia al tesoro travestiti da pirati per i 4-10 anni e una battaglia navale per gli 11-13 anni. Fino al 28 febbraio 2027 c'è la mostra «On the Move».", sito: "https://www.galatamuseodelmare.it/" },
      { nome: "Acquario di Genova", zona: "Genova, Porto Antico, Ponte Spinola", tipo: "acquario, museo della vita marina", descrizione: "L'acquario del Porto Antico di Genova, aperto tutto l'anno, con orari che cambiano secondo il giorno e la stagione. L'ingresso è a numero limitato: conviene comprare il biglietto online e prenotare l'orario. Su prenotazione, con un biglietto a parte, ci sono esperienze in più, come l'incontro con i pinguini dai 6 anni e il percorso dietro le quinte. I bambini da 0 a 3 anni entrano gratis.", sito: "https://www.acquariodigenova.it/", festa: false },
      { nome: "SiRCUS – Centro delle Arti del Circo", zona: "Genova, piazzetta Cambiaso 1 (centro storico)", tipo: "scuola di circo con corsi per bambini e ragazzi", descrizione: "La scuola di circo dell'associazione Sarabanda, nata nel 1996, la stessa che organizza il festival Circumnavigando. I corsi sono per bambini e ragazzi dai 3 ai 15 anni, in gruppi divisi per età: giocoleria, equilibrismo, acrobatica e discipline aeree come tessuto, trapezio e cerchio. Le lezioni si tengono al TIQU, il Teatro Internazionale di Quartiere. I corsi ripartono ogni ottobre e ci si può iscrivere durante l'anno; per il 2026/2027 la scuola ha annunciato a giugno 2026 le iscrizioni da settembre. La lezione di prova è gratuita, su prenotazione; d'estate c'è anche una proposta di circo per bambini. Giorni, orari e prezzi si chiedono alla scuola.", sito: "https://www.sarabanda-associazione.it/", festa: false },
      { nome: "Castello D'Albertis – Museo delle Culture del Mondo", zona: "Genova, corso Dogali 18", tipo: "museo in un castello con laboratori per bambini e compleanni", descrizione: "La casa-castello del capitano Enrico Alberto D'Albertis, donata alla città nel 1932: nelle sale ci sono oggetti arrivati dai cinque continenti, un salotto turco e una biblioteca. Per i compleanni il museo propone «Un compleanno in viaggio con il Capitano D'Albertis»: una caccia al tesoro nelle sale per i bambini da 4 a 10 anni, oppure una visita a enigmi per i 10-13 anni, con ingresso e attività compresi; il prezzo si chiede al museo. L'11 ottobre 2026, per la giornata delle famiglie al museo, ha ospitato un laboratorio gratuito di improvvisazione teatrale per i 6-10 anni. Dal 29 settembre 2026 al 18 aprile 2027 è aperto dal martedì alla domenica dalle 10 alle 18.30.", sito: "https://www.museidigenova.it/it/castello-dalbertis-museo-delle-culture-del-mondo" },
      { nome: "Teatro Garage – Sala Diana", zona: "Genova, via Paggi 43b", tipo: "teatro con rassegna per famiglie", descrizione: "Il Teatro Garage fa i suoi spettacoli alla Sala Diana, in via Paggi 43b a Genova. Nella stagione in corso ha una sezione per i più piccoli, «Ti racconto una fiaba, teatro per famiglie», la domenica alle 17. Domenica 17 gennaio 2027 c'è «Due principi per due principesse» della Compagnia Liberitutti, una libera reinterpretazione di un'opera di Mozart pensata per avvicinare i bambini alla lirica. Domenica 14 febbraio 2027 tocca a uno spettacolo tratto da un'antica fiaba popolare: la storia di una principessa guerriera che ribalta il ruolo femminile delle fiabe classiche. Per gli spettacoli della rassegna il biglietto è unico, 8 euro nelle date del 2027, fuori abbonamento. I biglietti si comprano online, all'ufficio del teatro in via Repetto 18 r cancello nei pomeriggi indicati sul sito, oppure alla biglietteria della Sala Diana, che apre un'ora prima dello spettacolo. L'età consigliata non è indicata sulle pagine degli spettacoli.", sito: "https://www.teatrogarage.it/spettacoli_tg/", festa: false },
      { nome: "Vettapark Genova Pegli", zona: "Genova, Pegli, località La Vetta (viale Giorgio Modugno, accesso da via Ungaretti)", tipo: "parco avventura con feste di compleanno", descrizione: "Parco avventura a Genova Pegli, in località La Vetta. Ha 7 percorsi aerei sospesi divisi per difficoltà: i tre Junior (verde, giallo e blu) e una zipline con due teleferiche in fila sono per i bambini dai 4 anni e da 110 cm di altezza; il rosso, con una super zipline che attraversa il parco, è da 140 cm; il nero è dai 10 anni e da 150 cm. Tutti i percorsi hanno la linea vita continua; i bambini dai 4 ai 6 anni salgono insieme a un adulto pagante. C'è anche il laser game. Per i compleanni il festeggiato è ospite, i gruppi di almeno 10 bambini hanno lo sconto con prenotazione obbligatoria e si sta circa due ore e mezza sui percorsi, istruzioni comprese; si può avere un tavolo riservato, anche già allestito, e le bevande si prendono al chiosco bar. Accoglie gite scolastiche, centri estivi, oratori e gruppi scout. Il parco è in pausa invernale e riapre a marzo 2027.", sito: "https://www.vettapark.it/" },
    ],
    faq: [
      {
        domanda: "Quanto costa una festa di compleanno per bambini a Genova?",
        risposta:
          "Dalle fonti pubbliche: una sala feste attrezzata parte da circa 220 euro nei feriali e 260 nel weekend per tre ore, addobbi e pulizie inclusi. Le sale di quartiere e parrocchiali costano sensibilmente meno ma vanno allestite in proprio.",
      },
      {
        domanda: "Le sale parrocchiali si possono affittare?",
        risposta:
          "S\u00ec, ed \u00e8 una tradizione genovese molto viva: l'affitto si concorda direttamente con la parrocchia. La sala di via Donghi a San Fruttuoso \u00e8 tra le pi\u00f9 richieste; a Voltri c'\u00e8 una saletta attrezzata in via Montanella.",
      },
      {
        domanda: "Ludoteca o sala da allestire?",
        risposta:
          "La ludoteca include giochi, personale e pulizie; la sala libera costa meno e lascia a voi merenda e giochi. Sotto i 5 anni una festa semplice in sala piccola, con pochi invitati, funziona benissimo.",
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta:
          "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp gi\u00e0 scritta, e sul biglietto stampato c'\u00e8 il QR \u00abInquadra e conferma\u00bb.",
      },
    ],
  },
  {
    slug: "bologna",
    citta: "Bologna",
    aggiornata: "2027-01-02",
    rispostaBreve:
      "A Bologna le feste di compleanno per bambini si fanno nei parchi gioco al coperto e nelle ludoteche \u2014 da Casteldebole al centro \u2014 oppure, per chi preferisce l'aria aperta, negli agriturismi con animazione alle porte della citt\u00e0. Dalle fonti pubbliche, una festa in ludoteca costa in genere tra i 100 e i 200 euro, mentre gli spazi pi\u00f9 grandi con pacchetto completo arrivano a 200\u2013500 euro per due\u2013tre ore: per i weekend conviene prenotare almeno quattro settimane prima.",
    intro:
      "Bologna ha due anime anche nelle feste: i grandi spazi al coperto con gonfiabili per l'inverno, e il verde appena fuori porta per la bella stagione. Ecco i posti di cui parlano le famiglie bolognesi.",
    locali: [
      {
        nome: "Il Borgo dei Piccoli",
        zona: "Casteldebole",
        tipo: "parco giochi al coperto",
        descrizione:
          "Parco giochi al coperto di 300 mq in via Caduti di Casteldebole, a Bologna, dedicato al gioco libero per i bambini da 1 a 9 anni, con scivoli e giochi gonfiabili. L'ingresso va prenotato. Per i compleanni c'è una saletta già allestita, con l'uso dell'area giochi; nel servizio sono comprese bibite e qualche stuzzichino, e su richiesta c'è il catering. Le feste si fanno al pomeriggio, la domenica mattina e, su prenotazione, la sera. Propone anche la serata pizza, con pizza al metro e bibite, e le cene di fine anno scolastico.",
        sito: "https://ilborgodeipiccoli.it/",
      },
      {
        nome: "Magic World",
        zona: "Budrio",
        tipo: "sale feste al chiuso",
        descrizione:
          "Parco giochi al chiuso e climatizzato nella zona di Budrio, gestito da un'associazione di promozione sociale. Per giocare ci sono gonfiabili, salterelli, playground, piscina di palline, area baby e un campetto da calcio. Al piano terra due sale per bambini da 1 a 10 anni, al primo piano una sala solo per i bimbi da 1 a 5 anni. Organizza feste di compleanno e feste a tema, come Carnevale e Halloween; su richiesta prepara buffet dolci e salati. Per gli adulti c'è una zona relax con bar.",
        sito: "https://magicworldaps.it/",
      },
      {
        nome: "Il Mondo di Makam\u00f2",
        zona: "via San Rocco",
        tipo: "ludoteca in affitto",
        descrizione:
          "Ludoteca nel centro di Bologna, in via San Rocco, con oltre 120 mq di spazi. Dal martedì al venerdì, dalle 17.30 alle 21.30, accoglie i bambini da 6 mesi a 3 anni con i genitori e quelli da 3 a 6 anni; c'è anche l'Aperibimbo su prenotazione. Per giocare ci sono playground, vasca delle palline, gonfiabile, libri, puzzle e giochi da tavolo, e colori per dipingere. Nel fine settimana gli spazi si affittano per feste di compleanno ed eventi privati, in fasce di tre ore: si può prendere solo la struttura oppure lasciare a loro anche il buffet.",
        sito: "https://www.ilmondodimakamo.it/ludoteca-bologna/",
      },
      {
        nome: "Luna Farm",
        zona: "zona FICO",
        tipo: "parco divertimenti",
        descrizione:
          "Parco divertimenti a tema contadino, al coperto e climatizzato, dentro Grand Tour Italia (ex FICO) in via Paolo Canali a Bologna. Ha giostre accessibili da 90 cm di altezza, il playground Labirintolo, videogiochi e realtà virtuale, e un punto ristoro. Per i compleanni ci sono quattro salette private: il pacchetto comprende giostre illimitate, saletta e pizza, popcorn e bibite analcoliche a volontà per due ore e mezza, a costo fisso fino a 15 partecipanti. Le feste si fanno nei giorni di apertura: il calendario è sul sito.",
        sito: "https://lunafarm.it/",
      },
      { nome: "Parco Avventura Cavaioni", zona: "Bologna, parco Cavaioni (sui colli)", tipo: "parco avventura con percorsi sugli alberi", descrizione: "Parco avventura dentro il parco Cavaioni, sui colli di Bologna, a 10 minuti dal centro. Su 4.000 mq ci sono 180 piattaforme sugli alberi e 22 percorsi: 7 per i bambini da 100 cm di altezza e 9 per ragazzi e adulti da 140 cm. Per il «Compleanno avventura» si sta 3 ore sui percorsi, servono almeno 5 biglietti della stessa tariffa e gli accompagnatori che non salgono entrano gratis. Il buffet si porta da casa, con tavolo riservato e frigo su richiesta; l'area picnic resta aperta dopo i percorsi. Riapre a marzo 2027.", sito: "https://www.cavaionipark.it/", },
      { nome: "Teatro Testoni Ragazzi - La Baracca", zona: "Bologna, Bolognina (via Matteotti 16)", tipo: "teatro per bambini", descrizione: "Teatro per bambini e ragazzi della compagnia La Baracca, in via Matteotti 16 in Bolognina, riaperto con la stagione 2024/25 dopo i lavori. La stagione per le famiglie ha spettacoli per età precise (per esempio «Cikeciak», per 1-4 anni) e laboratori teatrali; a marzo ospita il festival internazionale per la prima infanzia «Visioni di futuro, visioni di teatro» (edizione 2026). Il sito non parla di feste di compleanno.", sito: "https://www.testoniragazzi.it/", festa: false },
      { nome: "Fondazione Villa Ghigi", zona: "Bologna, colli (via San Mamolo 105)", tipo: "laboratori nella natura", descrizione: "Fondazione che gestisce il Parco Villa Ghigi, sui colli, in via San Mamolo 105, e propone attività di educazione alla natura per scuole, bambini e famiglie: i «Sabati nel Parco» (bambini di 2-6 anni con un genitore e di 5-11 anni, su prenotazione), laboratori settimanali al LEA Villa Scandellara (2-5 anni con un adulto e 5-10 anni) e centri estivi nel parco. A maggio 2026 ha organizzato la festa dei giardini Diverdeinverde, con laboratori gratuiti per bambini e famiglie. Il sito non parla di feste di compleanno.", sito: "https://www.fondazionevillaghigi.it/", festa: false },
      { nome: "Fantateatro", zona: "Bologna, San Vitale (sede in via Brini 29; spettacoli al Teatro Dehon)", tipo: "compagnia teatrale per bambini", descrizione: "Compagnia teatrale bolognese per bambini e famiglie, con la stagione di spettacoli al Teatro Dehon (2025/2026), rassegne estive al Teatro Duse, proposte per le scuole e un'Academy di corsi. Organizza feste di compleanno in due formule: con animazione (giochi, laboratori creativi, trucco per i bambini, letture animate) oppure con uno spettacolo vero dei suoi attori. Si possono fare al chiuso o all'aperto, anche a casa.", sito: "https://www.fantateatro.it/" },
      { nome: "Opificio Golinelli", zona: "Bologna, via Paolo Nanni Costa 14", tipo: "centro di arte e scienza con laboratori per bambini", descrizione: "La sede di Fondazione Golinelli, in via Paolo Nanni Costa, con un centro per le mostre e i laboratori di arte e scienza. Da febbraio a giugno 2026, il sabato e la domenica, ha proposto i laboratori «Opus Mundi» per bambini e ragazzi dai 2 ai 13 anni, divisi per età: una visita guidata alla mostra e poi un'attività creativa tra arte, scienza e tecnologia. Nel 2026 un laboratorio costava 10 euro, 8 con la Card Cultura, e alcune date erano gratuite. Il calendario nuovo si controlla sul sito.", sito: "https://www.fondazionegolinelli.it/", festa: false },
      { nome: "Museo del Cielo e della Terra", zona: "San Giovanni in Persiceto, vicolo Baciadonne 1, nella città metropolitana di Bologna", tipo: "planetario e museo di scienza con attività per famiglie", descrizione: "Museo di scienza e ambiente della Città Metropolitana di Bologna, aperto nel 2000 a San Giovanni in Persiceto e diviso in più sedi: l'Area Astronomica con il planetario e l'osservatorio (vicolo Baciadonne), l'Orto Botanico «Ulisse Aldrovandi», il Laboratorio dell'Insetto (via Marzocchi 15) e Fisica Experience (piazza Carducci). Il planetario apre il venerdì sera dalle 21 alle 23 e, nelle domeniche in calendario, alle 15.30; il venerdì sera, con il cielo sereno, l'osservatorio è a ingresso gratuito con il Gruppo Astrofili Persicetani. Nel calendario di gennaio 2027 ci sono, al planetario, «Favole nel cielo d'inverno» (domenica 10 gennaio 2027) e «In viaggio tra i pianeti con l'astronave» (domenica 24 gennaio 2027) e, al Laboratorio dell'Insetto, un appuntamento sugli insetti domenica 17 gennaio 2027. Fisica Experience apre il sabato mattina e la domenica pomeriggio; l'Orto Botanico è sempre aperto a ingresso libero. I bambini fino a 3 anni entrano gratis e dai 4 ai 14 anni pagano il ridotto. I biglietti si comprano in prevendita online o alla cassa il giorno dell'evento, se restano posti. Il sito non parla di feste di compleanno.", sito: "https://www.museocieloeterra.org/eventi/", festa: false },
      { nome: "Parco Avventura Saltapicchio", zona: "Bargi di Camugnano, sul lago di Suviana, nell'Appennino bolognese, a circa un'ora d'auto da Bologna", tipo: "parco avventura con percorsi sugli alberi", descrizione: "Parco avventura dentro il Parco regionale dei Laghi di Suviana e Brasimone, sulla sponda orientale del lago di Suviana, a Bargi di Camugnano. Ha 13 percorsi con oltre 60 giochi: 2 di pratica, 3 Baby, 3 intermedi e 5 per adulti. Per salire bisogna avere compiuto 5 anni ed essere alti almeno 1 metro: i percorsi Baby sono per i bambini da 1 metro a 1,40 m, quelli per adulti per ragazzi e adulti sopra 1,40 m; il biglietto intermedio lo assegnano gli istruttori. Nel parco c'è il chiosco Arché, bar e ristorante. La stagione 2026 è cominciata il 4 aprile: il parco apre nei fine settimana e nei festivi, di norma dalle 10 alle 18, e ad agosto 2026 è stato aperto tutti i giorni dall'8 al 23. I gruppi di almeno 10 persone possono prenotare una giornata dedicata e c'è una proposta per le scuole.", sito: "https://www.parcoavventurasaltapicchio.com/", festa: false },
    ],
    faq: [
      {
        domanda: "Quanto costa una festa di compleanno per bambini a Bologna?",
        risposta:
          "Dalle fonti pubbliche: una festa in ludoteca costa in genere 100\u2013200 euro, mentre gli spazi pi\u00f9 grandi con pacchetto completo (animazione, buffet, pulizie) vanno dai 200 ai 500 euro per due\u2013tre ore.",
      },
      {
        domanda: "Con quanto anticipo prenotare?",
        risposta:
          "Per ludoteche e spazi privati nel weekend, almeno quattro settimane prima. Per le feste infrasettimanali i margini sono molto pi\u00f9 morbidi.",
      },
      {
        domanda: "C'\u00e8 un'alternativa alla ludoteca classica?",
        risposta:
          "S\u00ec: nella bella stagione gli agriturismi con animazione alle porte della citt\u00e0, e per gruppi numerosi i parchi divertimento con pacchetti all inclusive. Anche il museo pu\u00f2 essere una festa: alcuni propongono percorsi e laboratori su prenotazione.",
      },
      {
        domanda: "Come gestisco inviti e conferme?",
        risposta:
          "Invito con giorno, orario di inizio e fine, indirizzo e una scadenza per confermare. Su Giocamizi si crea gratis, con la conferma WhatsApp a un tocco e il QR \u00abInquadra e conferma\u00bb sul biglietto stampato.",
      },
    ],
  },
  {
    slug: "firenze",
    citta: "Firenze",
    aggiornata: "2027-01-01",
    rispostaBreve:
      "A Firenze le feste di compleanno per bambini si organizzano nelle ludoteche \u2014 dall'Oltrarno a via Pisana \u2014 nei saloni attrezzati in citt\u00e0 o nei grandi spazi con gonfiabili della piana, come Calenzano e Campi Bisenzio. Dalle fonti pubbliche i pacchetti partono da circa 150 euro nei feriali per 10 bambini; le sale pi\u00f9 richieste lavorano il sabato e la domenica pomeriggio e vanno prenotate con almeno una settimana d'anticipo.",
    intro:
      "A Firenze la festa si divide tra centro e piana: le ludoteche storiche dentro la citt\u00e0, i capannoni climatizzati con gonfiabili appena fuori. Ecco i posti di cui parlano le famiglie fiorentine.",
    locali: [
      {
        nome: "Ludoteca Nidiaci",
        zona: "Oltrarno (Santo Spirito)",
        tipo: "ludoteca con giardino",
        descrizione:
          "Ludoteca comunale di Firenze, con un giardino dove si fanno anche laboratori all'aperto. È aperta dal lunedì al venerdì dalle 16 alle 19 e il sabato dalle 9:30 alle 12:30; all'ingresso serve l'iscrizione gratuita. Ogni mese ha un programma di laboratori di pittura, clowneria, letture e giochi; c'è una stanza morbida per i bambini da 0 a 3 anni, dove si entra senza scarpe, e i libri si prendono in prestito per una settimana. Per i bambini dai 6 agli 11 anni c'è uno spazio compiti il martedì, mercoledì e venerdì pomeriggio e il sabato mattina.",
        sito: "https://educazione.comune.fi.it/system/files/2026-04/maggio%202026.pdf",
        festa: false,
      },
      {
        nome: "La Mondolfiera",
        zona: "via dell'Anconella",
        tipo: "ludoteca",
        descrizione:
          "Ludoteca comunale di Firenze in via dell'Anconella 3, seguita dall'Ufficio attività educative nei Quartieri del Comune. La mattina, lunedì, mercoledì e venerdì dalle 9:30 alle 12:30, le attività sono soprattutto per i bambini da 0 a 3 anni; il pomeriggio, dal lunedì al venerdì dalle 16 alle 19, per quelli da 3 a 11 anni. Ogni mese c'è un programma di laboratori, letture, giochi motori e uscite all'aperto nel parco. Si entra senza scarpe, con calzini antiscivolo, e dentro non si mangia. La prenotazione è consigliata.",
        sito: "https://educazione.comune.firenze.it/riscossioneonline/system/files/2026-04/aprile%2026%20Mondolfiera_compressed-1.pdf",
        festa: false,
      },
      {
        nome: "Klab Kids",
        zona: "Firenze",
        tipo: "saloni per feste",
        descrizione:
          "Asilo nido e scuola dell'infanzia in via del Ferrone 5, a Firenze, che il fine settimana apre i suoi spazi alle feste. Ci sono due saloni per oltre 70 persone, uno dei quali dà su uno spazio con giochi e pavimento antitrauma, e anche spazi esterni. Il noleggio comprende l'uso della cucina per sporzionare e le pulizie. Su richiesta pensa ad animazione (giochi di gruppo, baby dance, trucca bimbi, palloncini), addobbi e rinfresco. Sale aperte sabato e domenica dalle 15.30 alle 19.30, da prenotare almeno una settimana prima.",
        sito: "https://www.klabkids.it/feste/",
      },
      {
        nome: "Fantasyland",
        zona: "Calenzano",
        tipo: "parco giochi al coperto",
        descrizione:
          "Parco giochi al coperto nel centro commerciale Le Palme Blu, a Calenzano: oltre 700 mq climatizzati con gonfiabili, playground, giochi e laboratori, per bambini sotto i 12 anni e fino a 140 cm; è anche ludoteca e baby parking. Per i compleanni c'è una sala e il pacchetto comprende 10 bambini, con un costo per ogni bambino in più. Il buffet si porta da casa oppure lo organizza la struttura; si può chiedere l'addobbo con i palloncini. Dentro c'è un bar con tavoli per gli accompagnatori.",
        sito: "https://www.fantasylandpark.it/",
      },
      {
        nome: "Stargate Lasergame",
        zona: "Firenze e Prato",
        tipo: "lasergame",
        descrizione:
          "Arena di laser game a Calenzano, in via Arsiero Salvanti 59, tra Firenze e Prato, aperta solo su prenotazione. Le feste sono pensate dai 6 anni in su e comprendono la partita di laser game, fino a 24 giocatori per turno, o il calcio balilla umano, fino a 14, più sala giochi e biliardo. I pacchetti per numero di invitati comprendono inviti, tavola apparecchiata, pizze anche senza glutine, patatine, bibite e un dolce, con l'assistenza dello staff. Non si affittano solo spazi e tavoli. Prezzi nel PDF sul sito.",
        sito: "https://www.lasergamefirenze.com/compleanni-cxrn",
      },
      { nome: "Tree Experience Vincigliata", zona: "Vincigliata (Fiesole), a una decina di minuti da Firenze", tipo: "parco avventura con percorsi sugli alberi", descrizione: "Parco avventura in via Vincigliata 21, a Fiesole, a circa 10 minuti di macchina dal centro di Firenze. Ha 8 percorsi sugli alberi con ponti tibetani, liane, reti e carrucole, più la Net Experience, il softair e un salto nel vuoto da 15 metri dai 10 anni. Il percorso Kaa è per i bambini dai 3 anni (90 cm al polso col braccio alzato); il Pitone chiede 1,40 m. Fa feste di compleanno e centro estivo, ed è aperto tutto l'anno per gruppi e compleanni: prezzo e numero di bambini si chiedono al parco.", sito: "https://treeexperience.it/parco-avventura-vincigliata/", },
      { nome: "Parco Avventura Il Gigante", zona: "Pratolino (Vaglia), a nord di Firenze", tipo: "parco avventura con percorsi sugli alberi", descrizione: "Parco avventura lungo via Bolognese, all'altezza di Villa Demidoff, prima di Pratolino (Vaglia), a circa 10 minuti da Firenze: si entra dal parcheggio davanti alla villa. Ha 18 percorsi sugli alberi, di cui 12 adatti ai bambini dai 3 anni; i più facili chiedono 100 cm di altezza. Il biglietto vale due ore e mezzo e non serve prenotare, tranne per gruppi e compleanni. Per le feste ci sono 15 tavoli da pic-nic da riservare gratis e il catering del bar del parco, oppure il rinfresco si porta da sé. Il calendario delle aperture è sul sito.", sito: "https://parcoavventurailgigante.it/", },
      { nome: "MUS.E Musei Civici Fiorentini", zona: "Firenze, piazza della Signoria (Palazzo Vecchio)", tipo: "museo con laboratori per bambini", descrizione: "La Fondazione MUS.E cura le attività per bambini e famiglie nei Musei Civici Fiorentini, a partire dal Museo di Palazzo Vecchio in piazza della Signoria, e poi al Museo Novecento, a Palazzo Medici Riccardi e in altri musei della città. Propone visite animate e laboratori per famiglie, il programma Pollicino Verde per i bambini dai 3 ai 6 anni e, nell'estate 2026, campi estivi tra arte, gioco e inglese per i 6-10 anni. Nel maggio 2026 ha organizzato «Firenze dei Bambini», tre giorni dedicati a Pinocchio con laboratori per i bambini da 0 a 12 anni.", sito: "https://musefirenze.it/", festa: false },
      { nome: "Museo Stibbert", zona: "Firenze, via Federigo Stibbert 26", tipo: "museo con armature, parco e compleanno al museo", descrizione: "Il museo delle armature di Frederick Stibbert, con il suo parco, sulla collina di Montughi. Per il «Compleanno al museo» i bambini dai 6 ai 10 anni scoprono in una sala le differenze tra le armature e poi fanno per gioco l'investitura a cavaliere; dopo la visita la festa continua nel parco oppure, su richiesta, con una merenda in caffetteria. Si fa il sabato e la domenica su prenotazione, per gruppi fino a 25 bambini, con almeno due genitori presenti, e dura circa un'ora e mezza. Il museo ha anche visite guidate e laboratori per famiglie e un'offerta didattica per l'anno scolastico 2026/27. I costi si chiedono al museo.", sito: "https://www.museostibbert.it/" },
      { nome: "Museo degli Innocenti – Bottega dei Ragazzi", zona: "Firenze, piazza della Santissima Annunziata 13", tipo: "museo con laboratori per bambini e famiglie", descrizione: "La Bottega dei Ragazzi è la parte del Museo degli Innocenti pensata per i bambini: laboratori su arte, storia e diritti in cui si impara facendo, come nelle botteghe del Rinascimento. Sono per i bambini dai 3 anni, divisi tra 3-5 e 6-10 anni, e per le famiglie; nelle vacanze di scuola ci sono i campus per i 6-10 anni. Il programma 2026/2027 ha già le date per le famiglie del 23 gennaio, del 27 febbraio e del 20 marzo 2027, con due laboratori per ogni giornata. Per i laboratori di Natale del 7 e 8 dicembre 2026 il prezzo era 18 euro, 30 per due laboratori o per fratelli. Il museo è aperto tutti i giorni dalle 10 alle 19.", sito: "https://www.museodeglinnocenti.it/bottegadeiragazzi/", festa: false },
      { nome: "Planetario Fondazione Scienza e Tecnica", zona: "Firenze, via Giuseppe Giusti 29", tipo: "planetario e museo con laboratori per bambini e feste di compleanno", descrizione: "Il museo e il planetario digitale della Fondazione Scienza e Tecnica, in via Giuseppe Giusti 29. Tutti i fine settimana ci sono laboratori e visite aperti alle famiglie, con un programma nuovo ogni mese e prenotazione obbligatoria; il planetario si visita solo su prenotazione. A gennaio 2027 il calendario ha appuntamenti divisi per età: domenica 10 gennaio «Asteroidi, stelle cadenti e comete» (dai 7 anni, alle 14:30) e «L'ABC dello zodiaco» (3-6 anni, alle 16); domenica 17 gennaio «Storie stellari» (3-6 anni); domenica 24 gennaio «I segreti di Orione baby» (3-6 anni); domenica 31 gennaio «Pianeti a colori» (3-6 anni). Per i bambini dai 4 anni in su c'è il «Compleanno con la Scienza»: un viaggio spaziale nel planetario digitale, poi un'attività in laboratorio e le candeline. Il museo è aperto dal martedì alla domenica ed è chiuso il lunedì. I biglietti si comprano anche online; il compleanno si prenota per telefono o per email ai recapiti scritti sulla pagina dedicata.", sito: "https://www.fstfirenze.it/compleanno-la-scienza/" },
    ],
    faq: [
      {
        domanda: "Quanto costa una festa di compleanno per bambini a Firenze?",
        risposta:
          "Dalle fonti pubbliche: i pacchetti nei grandi spazi della piana partono da circa 150 euro nei feriali e 170 nel weekend per 10 bambini, con 8\u201310 euro per ogni bambino in pi\u00f9. In citt\u00e0 il noleggio dei saloni attrezzati include spesso cucina e pulizie.",
      },
      {
        domanda: "Quando si fanno le feste nelle ludoteche fiorentine?",
        risposta:
          "Quasi sempre nel weekend: diverse sale lavorano solo il sabato e la domenica pomeriggio, su prenotazione. Muovetevi con almeno una settimana d'anticipo, di pi\u00f9 nei mesi di punta.",
      },
      {
        domanda: "E per i ragazzi pi\u00f9 grandi?",
        risposta:
          "Il lasergame \u00e8 il classico degli 8\u201312 anni: partite fino a 24 giocatori e festa in sala dedicata. Funziona bene anche come festa mista con i genitori.",
      },
      {
        domanda: "Come mando gli inviti?",
        risposta:
          "Con un biglietto che dica giorno, orario di inizio e fine, indirizzo e come confermare. Su Giocamizi si crea gratis, con la conferma WhatsApp a un tocco e il QR \u00abInquadra e conferma\u00bb sul biglietto stampato.",
      },
    ],
  },
  {
    slug: "bari",
    citta: "Bari",
    aggiornata: "2026-12-30",
    rispostaBreve:
      "A Bari le feste di compleanno per bambini si fanno nelle ludoteche e sale feste della citt\u00e0 \u2014 da Poggiofranco a via Amendola \u2014 e nei comuni alle porte, come Valenzano: i pacchetti comprendono in genere animazione, buffet a fasce di prezzo e spesso anche addobbi e pulizie. Molte strutture seguono anche battesimi e feste a tema: chiedete un preventivo scritto con l'elenco di cosa \u00e8 incluso.",
    intro:
      "A Bari la sala feste \u00e8 un'istituzione: animazione, buffet e addobbi arrivano quasi sempre in pacchetto, e il passaparola pesa pi\u00f9 di qualunque pubblicit\u00e0. Ecco i posti di cui parlano le famiglie baresi.",
    locali: [
      {
        nome: "Ludoteca Il Cappellaio Matto",
        zona: "via Nicola Angelini",
        tipo: "ludoteca",
        descrizione:
          "Feste con animazione, pi\u00f9 campi estivi e baby parking durante l'anno.",
      },
      {
        nome: "Giardino dei Bimbi",
        zona: "via Amendola",
        tipo: "sala feste",
        descrizione:
          "Scuola dell'infanzia in via Amendola, a Bari, che organizza anche feste per bambini. Nei suoi spazi si festeggiano compleanni a tema, battesimi, carnevale e altre ricorrenze. Si può scegliere un buffet per 25 bambini, con addobbi colorati, palloncini e animazione; la scuola aiuta a scegliere gli allestimenti. Il preventivo si chiede per telefono.",
        sito: "https://www.scuolagiardinodeibimbi.net",
      },
      {
        nome: "Baby Stars",
        zona: "Poggiofranco",
        tipo: "ludoteca",
        descrizione:
          "Struttura interna di 400 mq per bambini da 0 a 10 anni, con compleanni e feste a tema.",
      },
      {
        nome: "Play Planet",
        zona: "Bari",
        tipo: "sala feste",
        descrizione:
          "Tra le sale pi\u00f9 spaziose della guida cittadina, con animatore e spesso catering e pulizie inclusi.",
      },
      { nome: "Teatro Casa di Pulcinella", zona: "Bari, Arena della Vittoria", tipo: "teatro di burattini per bambini", descrizione: "Teatro stabile di burattini e marionette fondato nel 1988 dalla compagnia Granteatrino, dentro l'Arena della Vittoria, a Bari. Ha una stagione per famiglie con spettacoli il sabato e la domenica, in genere alle 18, divisi per età dai 3 ai 10 anni: in cartellone per l'autunno 2026 ci sono «Il brutto anatroccolo», «Melina» e spettacoli di Natale fino al 20 dicembre 2026. Nella stagione 2026/27 il biglietto della maggior parte degli spettacoli costa 8 euro. Fa anche spettacoli per le scuole e, su richiesta, uno spettacolo dedicato al festeggiato per i compleanni.", sito: "https://casadipulcinella.it/" },
      { nome: "Teatro Kismet", zona: "Bari, strada San Giorgio Martire 22/F", tipo: "teatro con rassegna per famiglie", descrizione: "Teatro dei Teatri di Bari in strada San Giorgio Martire 22/F. La stagione 2026/27 ha un filone pomeridiano, «Famiglie a teatro», con dieci spettacoli da novembre ad aprile, ognuno con l'età consigliata (dai 3 agli 8 anni); tra questi «Ninì e la balena» il 13 dicembre 2026 e «Grammatica della fantasia» il 24 gennaio 2027. I biglietti si comprano al botteghino o online.", sito: "https://www.teatridibari.it/", festa: false },
      { nome: "Teatro Petruzzelli – Concerti per famiglie", zona: "Bari, centro, Teatro Petruzzelli", tipo: "teatro con concerti per famiglie", descrizione: "Il teatro d'opera di Bari ha una rassegna di concerti per famiglie, di circa un'ora alle 18, con musica classica e colonne sonore di film per ragazzi: nel 2026 sono stati otto, sei con l'orchestra e due con il coro, e il biglietto costava 1 euro fino ai 13 anni e 5 euro per gli altri. Per il 2027 è annunciata una data il 10 gennaio. Nel 2026 ha messo in scena anche un'opera per ragazzi.", sito: "https://www.fondazionepetruzzelli.it/", festa: false },
      { nome: "Nuovo Teatro Abeliano – A teatro con mamma e papà", zona: "Bari, via Padre Massimiliano Kolbe 3 (Japigia)", tipo: "teatro con rassegna per famiglie", descrizione: "Il teatro del Gruppo Abeliano, a Japigia. «A teatro con mamma e papà» è la sua rassegna di teatro ragazzi, con gli spettacoli pensati per tutta la famiglia. Da gennaio ad aprile 2027 ha sei appuntamenti, tutti di domenica alle 18: il 10 gennaio 2027 uno spettacolo sulla Befana, poi il 28 febbraio, il 7 e il 21 marzo, il 4 e il 18 aprile 2027, con fiabe classiche come quella della principessa e del ranocchio e quella di Pinocchio. Si può fare l'abbonamento a tutti e sei gli spettacoli oppure comprare il biglietto singolo. Il botteghino è aperto dal martedì al venerdì dalle 18 alle 19.30 e nei giorni di spettacolo; i biglietti si comprano anche online. L'età consigliata non è scritta: per i più piccoli conviene chiederla al botteghino.", sito: "https://www.nuovoteatroabeliano.com/rassegna-mammapapa/", festa: false },
    ],
    faq: [
      {
        domanda: "Dove si festeggia un compleanno per bambini a Bari?",
        risposta:
          "Nelle ludoteche e sale feste della citt\u00e0 (Poggiofranco, via Amendola, via Nicola Angelini) o nei comuni alle porte come Valenzano. Quasi tutte propongono il pacchetto completo con animazione e buffet.",
      },
      {
        domanda: "Cosa comprende il pacchetto festa a Bari?",
        risposta:
          "In genere animazione, buffet a fasce di prezzo per bambino e spesso addobbi, palloncini e pulizie. I prezzi pubblicati online invecchiano in fretta: fate sempre confermare tutto nel preventivo scritto.",
      },
      {
        domanda: "Le sale fanno anche battesimi e altre feste?",
        risposta:
          "S\u00ec, \u00e8 la norma: molte strutture seguono battesimi, comunioni e feste a tema oltre ai compleanni, con gli stessi spazi e lo stesso staff.",
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta:
          "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp gi\u00e0 scritta, e sul biglietto stampato c'\u00e8 il QR \u00abInquadra e conferma\u00bb.",
      },
    ],
  },
  {
    slug: "catania",
    citta: "Catania",
    aggiornata: "2026-12-27",
    rispostaBreve:
      "A Catania la festa di compleanno per bambini si fa quasi sempre in una sala feste o ludoteca con playground: in citt\u00e0 ci sono spazi grandi con area baby e sala per i genitori, e appena fuori \u2014 San Gregorio, Misterbianco, Acireale \u2014 parchi giochi al chiuso e ville con spazi all'aperto. I pacchetti comprendono spesso allestimento e catering: fatevi dare un preventivo scritto con l'elenco di cosa \u00e8 incluso.",
    intro:
      "A Catania la sala feste \u00e8 una cosa seria: playground, gonfiabili e buffet arrivano quasi sempre in pacchetto, e molte famiglie scelgono tra citt\u00e0 e hinterland soprattutto in base al parcheggio. Ecco i posti di cui si parla di pi\u00f9.",
    locali: [
      {
        nome: "Nila Party Family",
        zona: "via Ingegnere",
        tipo: "sala feste con playground",
        descrizione:
          "Sala feste con playground in via Ingegnere, a Catania, aperta tutti i pomeriggi e la mattina su appuntamento. È un centro di attività al coperto con area baby 0–3 anni, tappeti elastici, un galeone dei pirati, il campetto da calcetto e basket e la realtà virtuale. Per i compleanni la sala è riservata e ci sono molti pacchetti a tema, dal torneo di calcio al pigiama party, ai laboratori di gioielli; lo staff cura anche l'allestimento. Offre pure baby parking, aperiparking e il centro estivo.",
        sito: "https://nilapartyfamily.it/",
      },
      {
        nome: "La Bacchetta Magica",
        zona: "via Quieta",
        tipo: "ludoteca e sala feste",
        descrizione:
          "Ludoteca con sala feste in via Quieta, a Catania. La sala è un unico ambiente colorato con playground, zona snack e una sala medievale con palco e trono per il festeggiato. Durante la festa gli animatori propongono baby dance con bolle di sapone, trucca bimbi, il toro meccanico e tanti giochi; alla fine ci sono palloncini modellabili e braccialetti luminosi per tutti. C'è uno spazio ampio per i genitori. Durante l'anno offre anche post-scuola, doposcuola, nido, baby parking e grest estivo. Il sabato apre solo per gli eventi.",
        sito: "https://www.labacchettamagicact.it",
      },
      {
        nome: "Party Time",
        zona: "via Generale Cascino",
        tipo: "sala feste",
        descrizione:
          "Cinquecento metri quadri con due sale per le feste, gonfiabili, playground e un'area con animazione anche per i pi\u00f9 grandi.",
      },
      {
        nome: "PoWow",
        zona: "San Gregorio di Catania",
        tipo: "ludoteca e sala eventi",
        descrizione:
          "Centro di animazione ed eventi in via Giovanni Grasso, a San Gregorio di Catania. Ha sala interna e sala esterna, gonfiabili, playground, nursery e campo di calcetto, più il parcheggio. Per i compleanni il team propone un pacchetto su misura che comprende animazione, mascotte, allestimenti a tema, catering e regalini finali; a richiesta ci sono spettacoli di magia e bolle di sapone, face painting, crêpes preparate davanti agli ospiti e torte a tema. Organizza anche feste spa ed eventi scolastici.",
        sito: "https://powow.it",
      },
      {
        nome: "Funny Island",
        zona: "Misterbianco",
        tipo: "parco giochi al chiuso",
        descrizione: "Parco giochi al coperto e sala feste a Misterbianco, alle porte di Catania. C'è un grande playground con un vulcano per arrampicarsi, gonfiabili, campo da calcetto e scivoli di grandi dimensioni. Per le feste di compleanno ci sono sale a tema riservate e pacchetti su misura; torte e richieste particolari si fanno su preventivo. All'interno c'è una pizzeria con pizza, hamburger e hot dog. L'ingresso giornaliero non si prenota; info e prenotazioni delle feste su WhatsApp. Gli orari cambiano con la stagione.",
        sito: "https://www.funny-island.com/",
      },
      {
        nome: "Villa Anzalone",
        zona: "Acireale (Capomulini)",
        tipo: "parco con spazi all'aperto",
        descrizione:
          "Parco divertimenti e ludoteca con spazi all'aperto e una pista ciclabile privata; feste per bambini da 1 a 12 anni.",
        sito: "https://villaanzalone.it",
      },
      { nome: "Monti Rossi Etna Adventure Park", zona: "Nicolosi, sull'Etna, a pochi chilometri da Catania", tipo: "parco avventura con percorsi sugli alberi", descrizione: "Parco avventura nella pineta dei Monti Rossi di Nicolosi, in via Goethe, su un cono vulcanico spento dell'Etna a pochi chilometri da Catania. Ha nove percorsi sospesi tra gli alberi, divisi per difficoltà, con moschettoni che impediscono lo sgancio, l'arrampicata sull'albero Up2Tree, slackline, un sentiero natura e un'area pic-nic. C'è un piccolo punto ristoro con bibite e snack. Fa laboratori per scuole e gruppi ed eventi privati per gruppi numerosi: per una festa chiedete direttamente al parco.", sito: "https://montirossietnaadventurepark.understory.io/it", festa: false },
      { nome: "Ludum Science Center", zona: "Catania, via Guido Gozzano 2", tipo: "museo della scienza", descrizione: "Museo della scienza interattivo per bambini e ragazzi, nella nuova sede di via Guido Gozzano 2, a Catania (prima era a Misterbianco). Ha oltre cento esperimenti da provare in sei aree tematiche, un insettario e un planetario, con laboratori didattici e science show. Nei fine settimana organizza pomeriggi a tema per famiglie con laboratori, sfide con i mattoncini e spettacoli scientifici: nel 2026 ci sono stati, tra gli altri, il Lego Day del 10-11 gennaio, il weekend sulla mente del 28 febbraio-1 marzo e «Dalla Terra... alla Luna!» il 26 aprile. Dal lunedì al venerdì apre solo su prenotazione (9:30-17:30); nel weekend gli orari cambiano secondo le attività.", sito: "https://www.museodellascienza.com/", festa: false },
      { nome: "Officine Culturali al Monastero dei Benedettini", zona: "Catania, piazza Dante 32", tipo: "laboratori per bambini al monastero, al museo e all'orto botanico", descrizione: "Officine Culturali ha sede al Monastero dei Benedettini, in piazza Dante, e organizza laboratori per bambine e bambini nei luoghi dell'Università di Catania. Nell'autunno 2026 ha proposto «Mani in pasta», quattro domeniche mattina dall'11 ottobre al 29 novembre tra il Museo di Archeologia, l'Orto Botanico e il Monastero, per i 5-9 anni: argilla da modellare, colori naturali, pane da impastare e una piccola serra. Nel 2026 un laboratorio costava 10 euro, 34 euro tutti e quattro. Si prenota online, i posti finiscono presto.", sito: "https://www.officineculturali.net/", festa: false },
    ],
    faq: [
      {
        domanda: "Dove si festeggia un compleanno per bambini a Catania?",
        risposta:
          "In citt\u00e0 nelle sale feste con playground (via Ingegnere, via Quieta, via Generale Cascino) oppure nell'hinterland: San Gregorio, Misterbianco e Acireale hanno parchi giochi al chiuso e spazi all'aperto, in genere pi\u00f9 comodi col parcheggio.",
      },
      {
        domanda: "Cosa comprende il pacchetto festa a Catania?",
        risposta:
          "Quasi sempre lo spazio giochi con l'animazione, e spesso allestimento e catering. Le aree baby per i piccolissimi e la sala per i genitori sono frequenti: chiedete il preventivo scritto con l'elenco completo.",
      },
      {
        domanda: "Meglio in citt\u00e0 o fuori?",
        risposta:
          "In citt\u00e0 si arriva senza macchina ma gli spazi sono pi\u00f9 contesi; fuori (Misterbianco, San Gregorio, Acireale) si trovano parchi pi\u00f9 grandi, spazi all'aperto e parcheggio. Col bel tempo, che a Catania \u00e8 la norma, l'aperto vince spesso.",
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta:
          "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp gi\u00e0 scritta, e sul biglietto stampato c'\u00e8 il QR \u00abInquadra e conferma\u00bb.",
      },
    ],
  },
  {
    slug: "verona",
    citta: "Verona",
    aggiornata: "2027-01-01",
    rispostaBreve:
      "A Verona si pu\u00f2 scegliere tra la sala feste privata per i pi\u00f9 piccoli, il bowling in zona Fiera con pacchetti da circa 25 \u20ac a bambino e perfino il compleanno al museo: il Children's Museum e il Museo Archeologico Nazionale organizzano feste su prenotazione (al museo archeologico 190 \u20ac fino a 20 bambini). Verso il lago di Garda ci sono trattorie con ludoteca dove i grandi mangiano e i bimbi giocano.",
    intro:
      "Verona \u00e8 una delle poche citt\u00e0 dove il compleanno si pu\u00f2 fare al museo. Tra Fiera, San Marco e il lago le formule sono molto diverse tra loro: conviene partire da che festa volete \u2014 scatenata, per piccolissimi o \u00abda grandi\u00bb \u2014 e poi scegliere il posto.",
    locali: [
      {
        nome: "121 Bimbi",
        zona: "via San Marco",
        tipo: "sala feste privata",
        descrizione:
          "Sala feste privata dentro l'impianto CSS Sport di via San Marco 121, a Verona, pensata per bambini dai 2 ai 6 anni. Ospita fino a 50 persone, con un'area gonfiabili e giochi (al massimo 20 bambini insieme) e un'area buffet con tavoli, panche e frigorifero. Si festeggia un compleanno alla volta, per un massimo di 3 ore; la data si blocca con un acconto e si lascia un deposito per la pulizia. Animazione e catering si possono chiedere come servizi aggiuntivi. C'è un ampio parcheggio.",
        sito: "https://www.csssport.com/121bimbi",
      },
      {
        nome: "Bowling Verona",
        zona: "viale della Fiera",
        tipo: "bowling con sala feste",
        descrizione:
          "Bowling con 14 piste, biliardi, sala arcade e bar in viale della Fiera, a Verona. I compleanni si fanno da 8 a 25 invitati, con due ore di prenotazione: comprendono una partita di bowling, il rinfresco con pizzette, patatine e panzerotti, una bibita a testa, la torta e un tavolo riservato. Non si possono portare cibi o bevande da fuori, né coriandoli o glitter. Per i ragazzi il locale consiglia il weekend, quando apre dal pomeriggio; si prenota con il modulo o per telefono.",
        sito: "https://www.bowlingverona.com",
      },
      {
        nome: "Children's Museum Verona",
        zona: "via Santa Teresa",
        tipo: "museo per bambini",
        descrizione:
          "Museo pensato per i bambini in via Santa Teresa, a Verona. Il «Compleanno al museo» si fa dal martedì al venerdì nel pomeriggio, nella Party Room, con un operatore. Ci sono tre pacchetti: solo la sala; sala e visita al museo; sala, visita e uno Science Show, con esperimenti. Cibo e bevande non sono inclusi: la merenda e la torta si portano da casa. Con la visita servono almeno 15 bambini, e c'è un numero massimo di partecipanti. Si prenota col modulo sul sito e si versa un acconto; il regolamento va firmato e rimandato.",
        sito: "https://www.cmverona.it/famiglie/compleanno/",
      },
      {
        nome: "Museo Archeologico Nazionale",
        zona: "centro storico",
        tipo: "museo",
        descrizione:
          "\u00abCompleanno al museo\u00bb per bambini dai 5 ai 12 anni: 190 \u20ac fino a 20 bambini, con l'ingresso di due adulti compreso, da prenotare con almeno una settimana di anticipo.",
        sito: "https://manverona.cultura.gov.it",
      },
      {
        nome: "Trattoria da Maick",
        zona: "Castelnuovo del Garda",
        tipo: "trattoria con ludoteca",
        descrizione:
          "Trattoria con ludoteca e spazi dedicati ai pi\u00f9 piccoli: la formula dove i grandi stanno a tavola e i bimbi giocano accanto.",
        sito: "https://www.trattoriadamaick.it",
      },
      { nome: "Caneva Aquapark", zona: "Lazise, sul lago di Garda (a circa 25 km da Verona)", tipo: "parco acquatico", descrizione: "Parco acquatico a Lazise, sul lago di Garda, aperto d'estate: nel 2026 dal 23 maggio al 13 settembre, in genere dalle 10 alle 18 e fino alle 19 nei fine settimana e in piena estate. I bambini sotto i 100 cm entrano gratis e non hanno bisogno del biglietto; da 100 a 140 cm c'è il ridotto. Prezzi e orari cambiano secondo il periodo: controllateli prima di partire.", festa: false },
      { nome: "Fondazione Aida – Teatro Stimate", zona: "Verona, Teatro Stimate, via C. Montanari 1", tipo: "teatro per bambini", descrizione: "La compagnia di teatro ragazzi di Verona ha una stagione per famiglie la domenica alle 16.30 al Teatro Stimate. Nella stagione 2026/27 ci sono, tra gli altri, «La Regina delle Nevi» (dai 4 anni) il 20 dicembre 2026 e spettacoli di burattini a marzo e aprile 2027. C'è una tessera famiglia con 6 o 12 ingressi; i posti vanno prenotati in anticipo, per email o per telefono.", sito: "https://www.fondazioneaida.it/", festa: false },
      { nome: "Teatro Ristori", zona: "Verona, via Teatro Ristori 7", tipo: "teatro con spettacoli per bambini e ragazzi", descrizione: "Un teatro nel centro di Verona che dalla stagione 2026/27 ha «Ristori Young», un percorso di spettacoli per i più giovani. Il primo per i bambini è «Viaggio al centro della Terra», dal romanzo di Jules Verne, con la musica suonata dal vivo: domenica 21 febbraio 2027 alle 17, consigliato dai 6 anni. La biglietteria è aperta il mercoledì e il venerdì dalle 17 alle 19.30 e nelle due ore prima degli spettacoli.", sito: "https://www.teatroristori.org/", festa: false },
      { nome: "King Rock", zona: "Verona, Palazzina, via Ca' di Mazzè 21", tipo: "palestra di arrampicata con corsi per bambini e feste di compleanno", descrizione: "Palestra di arrampicata e boulder a Verona, in zona Palazzina, con tre sale boulder, quasi 200 vie con la corda e una saletta boulder dedicata ai bambini. I corsi per bambini e ragazzi durano quattro mesi e partono dai 4 anni: Baby (4 anni) e Kids o Ragnetti (5-6 anni) sono di gioco-arrampicata, con 15 lezioni una volta a settimana; poi ci sono i gruppi Under 11 (7-10 anni), Under 14 (11-13 anni) e Under 20 (14-19 anni), con 15 o 30 lezioni da due ore, formati in base all'esperienza. Ci sono anche la prima esperienza di arrampicata in famiglia, mini corsi privati, lezioni singole e il gruppo agonistico. Per il compleanno la palestra propone un'ora e mezza di arrampicata con gli istruttori: i bambini provano la corda nella sala Vertical, su pareti alte circa 12 metri con l'imbracatura, e poi il boulder, senza corda e con i materassi alla base. Dopo si può affittare per circa un'ora un tavolo nella saletta del bar e portare il proprio rinfresco. Sul sito c'è la promozione annuale della stagione 2026/27. Iscrizioni ai corsi e feste si concordano con la segreteria; per le feste c'è un volantino da scaricare.", sito: "https://www.kingrock.it/attivita-bambini-e-ragazzi/compleanni/" },
      { nome: "Parco Natura Viva", zona: "Bussolengo, località Quercia, in provincia di Verona", tipo: "parco faunistico con spazi all'aperto, safari e laboratori per bambini", descrizione: "Parco faunistico a Bussolengo, in località Quercia, con un percorso a piedi e un safari, aperto in tutti i giorni di apertura del parco. Durante la giornata gli esperti tengono brevi incontri sulla vita degli animali; ci sono le aree a tema sui dinosauri e le specie estinte e sui predatori, e le esperienze ravvicinate con suricati, tapiri e cammelli. Dal 5 dicembre 2026 al 6 gennaio 2027 il parco propone il programma di Natale, con laboratori guidati da un biologo (sulla comunicazione tra animali e sulla preparazione di piccoli doni per gli animali), giochi e storie sulla natura, trucco a tema per i bambini, l'incontro con chi si occupa delle renne, quiz, tombola e spettacoli di magia. D'estate organizza i centri estivi e ha proposte per gruppi e scuole. Si può entrare anche con il cane. Il parco è aperto dalle 10 alle 17.30, con ultimo ingresso alle 16.30; i giorni di apertura cambiano con la stagione e vanno guardati nel calendario del sito. I biglietti si comprano online. Il sito non parla di feste di compleanno.", sito: "https://www.parconaturaviva.it/", festa: false },
    ],
    faq: [
      {
        domanda: "Dove si festeggia un compleanno per bambini a Verona?",
        risposta:
          "In una sala feste privata (via San Marco), al bowling in zona Fiera, al museo \u2014 il Children's Museum e il Museo Archeologico fanno i compleanni su prenotazione \u2014 oppure verso il lago, nelle trattorie con ludoteca.",
      },
      {
        domanda: "Quanto costa una festa di compleanno a Verona?",
        risposta:
          "Il bowling parte da circa 25 \u20ac a bambino con almeno 8 invitati; il Museo Archeologico Nazionale chiede 190 \u20ac fino a 20 bambini. Per le sale private il prezzo dipende dal pacchetto: fatevi dare un preventivo scritto.",
      },
      {
        domanda: "Come funziona il compleanno al museo?",
        risposta:
          "Si prenota con anticipo (al Museo Archeologico almeno una settimana prima) e il museo organizza attivit\u00e0 e giochi a tema per il gruppo; l'archeologico accoglie bambini dai 5 ai 12 anni, fino a 20 per festa.",
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta:
          "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp gi\u00e0 scritta, e sul biglietto stampato c'\u00e8 il QR \u00abInquadra e conferma\u00bb.",
      },
    ],
  },
  {
    slug: "venezia",
    citta: "Venezia",
    aggiornata: "2026-12-28",
    rispostaBreve:
      "A Venezia la maggior parte delle feste di compleanno per bambini si fa in terraferma, tra Mestre e dintorni: trampoline park con sala privata (pacchetto base 120 \u20ac nei feriali, 150 \u20ac nel weekend), ristoranti per eventi con area giochi e perfino il compleanno in fattoria. In centro storico gli spazi sono pochissimi (la ludoteca comunale di Castello \u00e8 chiusa dal 2022), quindi chi abita in laguna di solito festeggia oltre il ponte.",
    intro:
      "Venezia \u00e8 un caso a parte: in laguna gli spazi per le feste sono rari e piccoli, cos\u00ec il grosso dei compleanni si festeggia a Mestre e dintorni, dove c'\u00e8 di tutto \u2014 dal trampoline park alla fattoria. Ecco le opzioni di cui parlano le famiglie veneziane.",
    locali: [
      {
        nome: "Joy Zone Jump",
        zona: "Mestre (Porte di Mestre)",
        tipo: "trampoline park",
        descrizione:
          "Trampoline park nel centro commerciale Porte di Mestre, in via Don Federico Tosatto 22. Per i compleanni ci sono sale private per tre ore fino a 25 persone, con pacchetti che vanno dalla sola sala, con ingressi al parco scontati e calzini compresi, a quello con dieci ingressi da due ore e cibo e bevande. Per gruppi numerosi c'è una doppia sala fino a 50 persone. Non si portano cibi da casa, tranne la torta con scontrino e lista degli allergeni. La disponibilità si chiede con il modulo sul sito.",
        sito: "https://www.joyzone-jump.com/sale_feste/feste.html",
      },
      {
        nome: "Mida Eventi",
        zona: "Mestre",
        tipo: "ristorante per eventi",
        descrizione:
          "Ristorante per eventi a Mestre, in via Ca' Marcello 6/8, a pochi passi dalla stazione. Per le feste dei bambini la sala si può dividere in un'area giochi e un'area tavoli, con cucina interna: si sceglie un buffet a tema oppure un menù concordato, con giochi e animazione. Ha un ampio plateatico esterno ed è raggiungibile in autobus o in auto, con parcheggio anche per disabili. Il costo dipende dalla sala, dall'intrattenimento e dal numero di invitati: il preventivo si chiede su WhatsApp o con il modulo.",
        sito: "https://www.midaevents.it",
      },
      {
        nome: "Il Selgaro",
        zona: "Mestre",
        tipo: "agriturismo",
        descrizione:
          "Agriturismo a Zelarino, alle porte di Mestre, riconosciuto dalla Regione Veneto come fattoria didattica. Ha un'azienda agricola con allevamenti, un ristorante con prodotti a km 0, alloggi e centri estivi. Per il compleanno dei bambini propone truccabimbi, bolle di sapone e caccia al tesoro, in una sala al coperto riscaldata d'inverno o all'aperto se il tempo lo permette, con un buffet dolce e salato fatto coi prodotti dell'azienda. Per gli eventi si possono avere in esclusiva fattoria, laghetto, cortile e sala con impianto audio e video.",
        sito: "https://www.ilselgaro.com/",
      },
      {
        nome: "Il Giardino delle Ciliegie",
        zona: "Cazzago di Pianiga",
        tipo: "spazio per l'infanzia",
        descrizione:
          "Centro per l'infanzia a Cazzago di Pianiga, in via Monte Rosa 7, con asilo nido, ludoteca, doposcuola e corsi. Per i compleanni affitta gli spazi della ludoteca il sabato e la domenica dalle 15 alle 19: una stanza con i giochi, una per il buffet e una cucina con frigo. Fino a 15 bambini con i loro adulti, una festa alla volta, con un'operatrice presente; si sceglie solo lo spazio o lo spazio con animazione. Il buffet lo portano le famiglie e servono calzini antiscivolo. Meglio prenotare tre settimane prima.",
        sito: "https://www.ilgiardinodelleciliegie.it",
      },
      { nome: "Caribe Bay", zona: "Jesolo, sul litorale veneziano", tipo: "parco acquatico", descrizione: "Parco acquatico a tema caraibico a Jesolo, aperto d'estate: nel 2026 tutti i giorni dal 30 maggio al 13 settembre. Per le famiglie con bambini piccoli c'è Pirates' Bay, una baia con la spiaggia di sabbia bianca e le attrazioni per i bambini. I bambini fino a 100 cm entrano gratis e tra 100 e 140 cm pagano il ridotto. Dal 2026 dal parco si arriva anche al minigolf a tema, con 24 buche, su prenotazione.", sito: "https://www.caribebay.it/", festa: false },
      { nome: "M9 - Museo del '900", zona: "Mestre, via Giovanni Pascoli 11", tipo: "museo con laboratori per bambini", descrizione: "Museo del Novecento nel centro di Mestre, in via Giovanni Pascoli 11. Per scuole e famiglie propone laboratori divisi per età (tinkering, robotica, arte), camp nelle vacanze e giornate a tema. Organizza compleanni: un laboratorio di un'ora e mezza, oppure laboratorio e taglio della torta in uno spazio riservato, con almeno 10 bambini. Il catalogo delle attività educative 2026/27 è sul sito.", sito: "https://www.m9museum.it/" },
      { nome: "Museo di Storia Naturale Giancarlo Ligabue", zona: "Venezia, Santa Croce 1730, Fontego dei Turchi", tipo: "museo con laboratori per bambini", descrizione: "Il museo di scienze naturali sul Canal Grande, alla fermata San Stae del vaporetto, con collezioni che vanno dai dinosauri alla laguna. Le attività per famiglie si prenotano online tutto l'anno, per gruppi da 1 a 4 adulti con bambini e ragazzi fino a 14 anni, con il biglietto del museo compreso. D'estate c'è un camp per i 7-11 anni: nel 2026 c'è stato.", sito: "https://msn.visitmuve.it/", festa: false },
      { nome: "Collezione Peggy Guggenheim – Kids Day", zona: "Venezia, Dorsoduro 701 (Palazzo Venier dei Leoni)", tipo: "museo con laboratori per bambini", descrizione: "Il museo di arte moderna sul Canal Grande. Ogni domenica alle 15 c'è il Kids Day, per bambini dai 4 ai 10 anni: una breve visita guidata e poi un laboratorio d'arte, in italiano, per un'ora e mezza. Per i bambini è gratuito, ma bisogna prenotare online; i genitori intanto visitano il museo con il loro biglietto. Tra le date già sul sito ci sono il 3 e il 10 gennaio 2027.", sito: "https://www.guggenheim-venice.it/it/", festa: false },
    ],
    faq: [
      {
        domanda: "Dove si festeggia un compleanno per bambini a Venezia?",
        risposta:
          "Quasi sempre in terraferma: a Mestre e dintorni ci sono trampoline park, ristoranti per eventi, ludoteche e perfino un agriturismo per il compleanno in fattoria. In centro storico gli spazi sono pochissimi: la ludoteca comunale di Castello è chiusa dal 2022.",
      },
      {
        domanda: "Quanto costa una festa di compleanno a Venezia?",
        risposta:
          "Il trampoline park di Mestre pubblica i prezzi del pacchetto base: 120 \u20ac nei feriali e 150 \u20ac nel weekend per 4\u20139 invitati, con la sala privata per tre ore. Altrove il prezzo dipende da sala, men\u00f9 e animazione: chiedete il preventivo scritto.",
      },
      {
        domanda: "E se abito in centro storico?",
        risposta:
          "Gli spazi in laguna sono pochi e piccoli, quindi molte famiglie attraversano il ponte: Mestre si raggiunge in pochi minuti di treno o tram, e quasi tutte le location sono vicine alle fermate.",
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta:
          "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp gi\u00e0 scritta, e sul biglietto stampato c'\u00e8 il QR \u00abInquadra e conferma\u00bb.",
      },
    ],
  },
  {
    slug: "messina",
    citta: "Messina",
    aggiornata: "2026-12-20",
    rispostaBreve:
      "A Messina la festa di compleanno per bambini si fa nei parchi giochi con gonfiabili e playground \u2014 i pi\u00f9 grandi sono lungo la costa, da Galati Marina a Torre Faro \u2014 oppure in ludoteca in centro citt\u00e0. Per i pi\u00f9 grandi c'\u00e8 anche il lasergame con la caccia al tesoro. Quasi tutti propongono pacchetti con animazione e sale a tema: fatevi elencare per iscritto cosa \u00e8 compreso.",
    intro:
      "A Messina le feste si dividono tra la costa \u2014 dove stanno i parchi giochi grandi, col giardino e le strutture sportive \u2014 e il centro, con le ludoteche storiche. Ecco i posti di cui parlano le famiglie messinesi.",
    locali: [
      {
        nome: "Festilandia",
        zona: "Galati Marina",
        tipo: "sala feste con giardino",
        descrizione:
          "Sale a tema e animatori al centro sportivo Il Limoneto, sulla statale 114: oltre 100 mq per le feste, con giardino, spettacoli di magia e mascotte.",
        sito: "https://festilandia.it",
      },
      {
        nome: "Neverland Park",
        zona: "Messina",
        tipo: "parco giochi con gonfiabili",
        descrizione:
          "Si presenta col playground pi\u00f9 grande della provincia: gonfiabili, strutture sportive per calcio, basket e pallavolo, salterelli e area baby.",
        sito: "https://www.neverlandpark.it",
      },
      {
        nome: "Ludoteca Anima e Corpo",
        zona: "centro citt\u00e0",
        tipo: "ludoteca",
        descrizione:
          "Feste di compleanno con animazione, gonfiabili e mascotte; il sabato anche feste a tema.",
      },
      {
        nome: "Baby Planet (Mister Alex)",
        zona: "via Croce Rossa",
        tipo: "area giochi",
        descrizione:
          "Area giochi per bambini in via Croce Rossa, a Messina, di Mister Alex, che fa animazione per feste da oltre 30 anni; d'estate c'è anche Mister Alex Summer a Torre Faro, vicino a Capo Peloro. Oltre al parco giochi si occupa di allestimenti per feste con scenografie a tema, animazione per bambini e adulti, noleggio di gonfiabili e costumi, mascotte, spettacoli di magia e macchine per le bolle. Sul sito si scarica il modulo per comporre la festa scegliendo tema, animazione e servizi.",
        sito: "https://misteralex.it/",
      },
      {
        nome: "Underworld Lasergame",
        zona: "Messina",
        tipo: "lasergame ed escape room",
        descrizione:
          "Lasergame ed escape room con due sedi a Messina: in centro (Galleria Vittorio Emanuele) e a Tremestieri. I pacchetti compleanno comprendono una o due partite da 30 minuti nell'arena e un menù a scelta con bibite (pizza, hamburger o rustici); i pacchetti più ricchi aggiungono invito digitale, zona torta allestita e, nel fluo party, trucco e gadget fluo. Come extra ci sono la caccia al tesoro (in centro), il laser maze (a Tremestieri), le escape room e le animatrici, obbligatorie per i gruppi fino a 12 anni. Non si possono portare cibi da fuori.",
        sito: "https://www.lasergamemessina.it",
      },
      { nome: "Parco Avventura dei Peloritani", zona: "Messina, Monti Peloritani (SP 50 bis)", tipo: "parco avventura con percorsi sugli alberi", descrizione: "Parco avventura in una pineta dei Monti Peloritani, lungo la strada provinciale 50 bis, a circa mille metri di quota. Ha percorsi sospesi divisi per età e altezza: il più facile è per i 4-6 anni, e fino a 10 anni i bambini usano una linea di vita continua. Organizza compleanni nel parco e affitta tavoli da picnic. La stagione 2026 è partita il 12 aprile; nei mesi freddi apre su prenotazione.", sito: "https://www.parcoavventuradeipeloritani.com/" },
      { nome: "Teatro dei 3 Mestieri", zona: "Messina, Tremestieri, S.S. 114 km 5,600", tipo: "teatro per famiglie", descrizione: "Una piccola sala teatrale di 69 posti nella zona sud di Messina. Ha una rassegna per famiglie con spettacoli di figura e laboratori, come quello per costruire pupazzi, e tiene corsi di teatro divisi per età, dai 4-7 anni in su, e corsi di musica per bambini: quelli del 2026/27 sono cominciati a fine settembre.", sito: "https://www.teatrodei3mestieri.it/", festa: false },
    ],
    faq: [
      {
        domanda: "Dove si festeggia un compleanno per bambini a Messina?",
        risposta:
          "Nei parchi giochi con gonfiabili lungo la costa (Galati Marina, e d'estate Torre Faro) o nelle ludoteche del centro. Dai 7-8 anni in su piace molto anche il lasergame con la caccia al tesoro.",
      },
      {
        domanda: "Cosa comprende il pacchetto festa a Messina?",
        risposta:
          "Di solito la sala o l'area riservata, l'animazione e spesso gli allestimenti a tema; gonfiabili e mascotte sono frequenti. I dettagli cambiano molto da locale a locale: chiedete il preventivo scritto.",
      },
      {
        domanda: "E per i bambini pi\u00f9 grandi, verso i 10 anni?",
        risposta:
          "Il lasergame \u00e8 l'opzione che funziona quasi sempre: partita, caccia al tesoro e, volendo, animazione. In alternativa i parchi con strutture sportive, dove la festa diventa un torneo.",
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta:
          "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp gi\u00e0 scritta, e sul biglietto stampato c'\u00e8 il QR \u00abInquadra e conferma\u00bb.",
      },
    ],
  },
  {
    slug: "padova",
    citta: "Padova",
    aggiornata: "2027-01-01",
    rispostaBreve:
      "A Padova si festeggia in playroom in citt\u00e0 \u2014 con l'area giochi riservata e la sala buffet separata \u2014 ma il grosso delle feste si fa nella cintura: Legnaro, Albignasego, Maser\u00e0, Limena e Curtarolo hanno ludoteche e parchi con gonfiabili, sale fino a 50 invitati e perfino un castello a tema medievale. Molte strutture offrono anche catering e feste a domicilio: fatevi mettere tutto nel preventivo.",
    intro:
      "A Padova la mappa delle feste \u00e8 a cerchi: in citt\u00e0 le playroom raccolte, nella cintura i capannoni coi gonfiabili e i parchi a tema. In mezzo c'\u00e8 di tutto, dal castello medievale al parco spaziale: ecco i posti di cui parlano le famiglie padovane.",
    locali: [
      {
        nome: "Blank Space",
        zona: "via Belzoni",
        tipo: "playroom",
        descrizione:
          "Playroom per bambini e famiglie in via Belzoni, a Padova, vicina ai bus 7, 9, 15 e 42 e a parcheggi della zona. Per la festa di compleanno si ha tutta la playroom in uso esclusivo; è pensata per feste di bambini da 1 a 4 anni. Buffet e decorazioni si portano da casa, oppure si chiede il servizio di partner esterni; su richiesta si organizzano laboratori creativi sul tema della festa. Le date libere sono nel calendario sul sito; d'estate gli orari cambiano.",
        sito: "https://www.blankspacepadova.it/feste-di-compleanno-a-blank-space/",
      },
      {
        nome: "Gi\u00f2 Party",
        zona: "Legnaro",
        tipo: "sala feste",
        descrizione:
          "Ludoteca con sala feste a Legnaro, vicino a Padova, aperta tutto l'anno. La sala interna è al coperto, di 90 mq, accoglie fino a 50 invitati e resta riservata alla festa per tutta la fascia prenotata. Fuori ci sono il giardino, i gonfiabili e il trampolino per la bella stagione, con spazi esterni fino a 100 persone. Buffet e allestimenti si possono portare da sé; a parte si chiedono allestimenti a tema, animazione e consigli per il catering. C'è il parcheggio. Date, fasce orarie e tariffa del giorno si vedono nel calendario online.",
        sito: "https://gioparty.com",
      },
      {
        nome: "La Valle Incantata",
        zona: "Albignasego",
        tipo: "ludoteca",
        descrizione:
          "Ludoteca e centro ricreativo per bambini fino a 12 anni in via Leonino da Zara, ad Albignasego. Ci sono gonfiabili al chiuso e un parco giochi esterno nel verde. Si organizzano feste di compleanno con lo spazio e i giochi a disposizione, feste a tema, baby parking, serate a tema e il centro estivo; c'è anche un servizio di feste a domicilio con catering. Apre dal lunedì al venerdì il pomeriggio e nel weekend a pranzo e il pomeriggio: prezzi e disponibilità si chiedono al posto.",
        sito: "https://valleincantata.it",
      },
      {
        nome: "All'Arrembaggio",
        zona: "Maser\u00e0 di Padova",
        tipo: "ludoteca e parco giochi",
        descrizione:
          "Ludoteca e parco giochi in via Volta 4 a Maserà di Padova, con gonfiabili e giochi per varie età e uno spazio bimbi 12-36 mesi al mattino. Le feste si fanno ogni pomeriggio dalle 16 alle 19, o il venerdì e sabato sera su prenotazione, in una sala climatizzata e addobbata con un tavolo riservato; d'estate c'è il parco esterno di 600 mq con piscina. Su richiesta ci sono animazione, baby dance, trucca bimbi, magia e palloncini. Il personale sorveglia i bambini e c'è un'area relax. C'è anche il baby sitting S.O.S. Tate.",
        sito: "https://www.allarrembaggio.com/",
      },
      { nome: "Teatro ai Colli", zona: "Padova, via Monte Lozzo 16", tipo: "teatro per bambini", descrizione: "Teatro in via Monte Lozzo, a Padova, che accanto alla stagione di prosa ha una rassegna per bambini e famiglie, «Famiglie a Teatro». La stagione 2026/2027 ha 15 spettacoli la domenica alle 16.30, dal 29 novembre 2026 al 4 aprile 2027, con compagnie di teatro ragazzi di tutta Italia. Nella stagione 2026/2027 il biglietto costa 8 euro e l'abbonamento ai 15 spettacoli 100 euro. I biglietti si comprano online sul sito del teatro o in biglietteria; per le scuole c'è anche una programmazione al mattino.", sito: "https://www.teatroaicolli.it/", festa: false },
      { nome: "MUSME - Museo di Storia della Medicina", zona: "Padova, centro (via San Francesco 94)", tipo: "museo con laboratori per bambini", descrizione: "Museo interattivo di storia della medicina in via San Francesco 94, nel centro di Padova. Il sabato pomeriggio propone i laboratori EsperiMUSME per i bambini dai 6 agli 11 anni, oltre a visite guidate e attività per famiglie (a dicembre 2026, per esempio, il laboratorio «TEXERE»). Organizza compleanni: un'ora di laboratorio o di visita guidata, poi un'ora per torta e regali nel chiostro.", sito: "https://www.musme.it/" },
      { nome: "Planetario di Padova", zona: "Padova, via Alvise Cornaro 1", tipo: "planetario (museo della scienza) con feste di compleanno", descrizione: "Un planetario con spettacoli sotto la cupola per il pubblico, le scuole e le famiglie: a dicembre 2026, per esempio, uno spettacolo di favole del cielo di circa mezz'ora, adatto ai bambini della primaria, e film sul Sistema Solare in versione per famiglie. Per i compleanni c'è un saluto a sorpresa alla fine di uno spettacolo, oppure una presentazione riservata fino a 75 minuti, con l'atrio per buffet e torta. La prenotazione si conferma pagando in anticipo.", sito: "https://www.planetariopadova.it/" },
      { nome: "Teatro Verdi – A teatro insieme", zona: "Padova, via dei Livello 32", tipo: "teatro con attività per bambini durante gli spettacoli", descrizione: "Il teatro storico di Padova, del Teatro Stabile del Veneto. Con «A teatro insieme», mentre i genitori guardano lo spettacolo in sala, i bambini dai 3 ai 10 anni fanno un laboratorio teatrale e creativo nella sala prove, con la merenda. Nella stagione 2026/2027 succede di domenica alle 16: il 24 gennaio, il 28 febbraio, il 14 marzo e il 18 aprile 2027. Il laboratorio è gratuito per i figli di chi ha il biglietto dello spettacolo e va prenotato.", sito: "https://www.teatrostabileveneto.it/teatro-verdi-padova", festa: false },
      { nome: "Butterfly Arc - Casa delle Farfalle", zona: "Montegrotto Terme, via degli Scavi 21 bis, in provincia di Padova", tipo: "casa delle farfalle con spazi all'aperto, laboratori e feste di compleanno", descrizione: "Parco ai piedi dei Colli Euganei, a Montegrotto Terme, fatto di due parti. La Casa delle Farfalle è una serra tropicale dove le farfalle volano libere tra ambienti che ricreano le foreste di Amazzonia, Africa e Asia; ci sono anche draghi barbuti, grandi insetti tropicali e pappagallini. Il Bosco delle Fate è un parco alberato di 6.000 metri quadrati dedicato alle leggende popolari, con pitture di orchi, folletti e fate, un labirinto di pietre, caprette, coniglietti e tartarughe. Nel parco ci sono un'area giochi, zone picnic anche coperte e un chiosco aperto nei fine settimana e nei festivi; il sabato, la domenica e i festivi si fanno i laboratori tattili. Per la visita il sito consiglia almeno un'ora e mezza; la prenotazione non serve e i percorsi sono accessibili. Per i compleanni ci sono due pacchetti, fino a 30 partecipanti: quello base con visita guidata, laboratorio tattile e sala privata, e quello a tema, che aggiunge l'allestimento della sala; a richiesta animazione, truccabimbi o caccia al tesoro. Il parco dista 8 minuti a piedi dalla stazione di Terme Euganee e ha il parcheggio gratuito. A febbraio 2027 ospita una giornata del corso per guide naturalistiche.", sito: "https://www.butterflyarc.it/compleanni-info-e-prezzi/" },
    ],
    faq: [
      {
        domanda: "Dove si festeggia un compleanno per bambini a Padova?",
        risposta:
          "In citt\u00e0 nelle playroom con sala riservata (zona Portello/via Belzoni), oppure nella cintura: Legnaro, Albignasego, Maser\u00e0, Limena e Curtarolo hanno ludoteche, parchi a tema e sale fino a 50 invitati.",
      },
      {
        domanda: "Quanti invitati pu\u00f2 ospitare una sala a Padova?",
        risposta:
          "Le playroom cittadine sono pensate per gruppi raccolti; nella cintura si sale: a Legnaro la sala interna arriva a 50 invitati e gli spazi esterni a 100 persone.",
      },
      {
        domanda: "Si pu\u00f2 fare la festa a casa con l'animazione?",
        risposta:
          "S\u00ec: alcune ludoteche della cintura, come quella di Albignasego, portano a domicilio animazione e catering. Per i gonfiabili in giardino serve solo lo spazio (e un piano B al coperto se piove).",
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta:
          "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp gi\u00e0 scritta, e sul biglietto stampato c'\u00e8 il QR \u00abInquadra e conferma\u00bb.",
      },
    ],
  },
  {
    slug: "trieste",
    citta: "Trieste",
    aggiornata: "2026-12-28",
    rispostaBreve:
      "A Trieste per la festa di compleanno si affitta la sala: la citt\u00e0 funziona pi\u00f9 a sale per feste \u2014 da 50 a 200 mq, spesso con animazione da aggiungere \u2014 che a ludoteche col pacchetto tutto compreso. Le eccezioni ci sono: una ludoteca da circa mille metri quadri in via Capodistria e la sala della parrocchia con l'area esterna, che resta l'opzione pi\u00f9 economica. Prenotate presto: le sale buone nel weekend vanno via settimane prima.",
    intro:
      "Trieste ha un suo modo di fare le feste: si affitta la sala \u2014 grande, media o parrocchiale \u2014 e ci si costruisce sopra la festa, con l'animazione scelta a parte. Ecco gli spazi di cui parlano le famiglie triestine.",
    locali: [
      {
        nome: "Villa Rinascita (parrocchia San Marco)",
        zona: "via dei Modiano",
        tipo: "sala parrocchiale con esterno",
        descrizione:
          "Sala feste e area esterna di Villa Rinascita, della parrocchia di San Marco Evangelista, in via dei Modiano a Trieste. Si prenota tutti i giorni tranne la domenica, al mattino, al pomeriggio o alla sera, per compleanni di bambini e ricorrenze di famiglia. Fuori c'è un terreno in ghiaia, un'area verde e un campo da calcio; dentro c'è un forno a microonde per scaldare i cibi, i servizi e una rampa d'accesso. Parcheggio ampio. Non si accettano feste per adolescenti e diciottesimi; si prenota solo per email o telefono, seguendo il regolamento.",
        sito: "https://feste.parrocchiasanmarco.trieste.it",
      },
      {
        nome: "Sala SpaceLab",
        zona: "Trieste",
        tipo: "sala feste",
        descrizione:
          "Open space con giochi e pavimento interattivo, climatizzato; su richiesta arriva gi\u00e0 allestito.",
      },
      { nome: "Hangar Teatri", zona: "Trieste, via Luigi Pecenco 10", tipo: "teatro per bambini", descrizione: "Teatro di via Pecenco, a Trieste, con spettacoli per bambini e famiglie la domenica mattina, divisi per età: percorsi per i più piccoli dai 2 ai 6 anni e spettacoli consigliati dai 6 anni in su. Per l'appuntamento dedicato alla fascia 2-6 anni di domenica 6 dicembre 2026 il biglietto costa 6 euro. Organizza anche corsi di teatro per bambini e ragazzi per l'anno 2026/2027 e, nell'estate 2026, il festival TACT ha avuto una domenica dedicata alle famiglie.", sito: "https://www.hangarteatri.com/", festa: false },
      { nome: "Immaginario Scientifico (TS)", zona: "Trieste, Porto Vecchio (Magazzino 26)", tipo: "museo della scienza con feste di compleanno", descrizione: "Museo della scienza dell'Immaginario Scientifico al Magazzino 26 del Porto Vecchio di Trieste, con exhibit che si possono toccare e provare. Organizza compleanni per bambini dai 7 agli 11 anni, solo su prenotazione: prima un'attività dedicata al festeggiato e agli invitati, poi tempo libero per esplorare il museo e sperimentare con gli exhibit. Dal 1° maggio 2026 il museo è aperto dal martedì alla domenica dalle 10 alle 18, chiuso il lunedì. Nell'estate 2026 ha proposto le «Piccole serate al museo» per bambini dagli 8 ai 12 anni senza genitori, il 7 agosto e il 4 settembre, a 22 euro a bambino.", sito: "https://www.immaginarioscientifico.it/sedi/trieste" },
      { nome: "Teatro La Contrada", zona: "Trieste, Teatro Bobbio (via del Ghirlandaio 12) e Teatro dei Fabbri", tipo: "teatro con rassegna per famiglie", descrizione: "Il teatro stabile di Trieste ha una stagione per l'infanzia e la gioventù, con produzioni proprie e compagnie ospiti. La rassegna per famiglie «Ti racconto una fiaba» va in scena la domenica alle 11, tra il Teatro Bobbio di via del Ghirlandaio e il Teatro dei Fabbri; la stagione 2026/27 è partita l'8 novembre con «I musicanti di Brema». Per le scuole c'è la rassegna «A teatro in compagnia».", sito: "https://www.contrada.it/", festa: false },
      { nome: "Museo Civico di Storia Naturale di Trieste", zona: "Trieste, via dei Tominz 4", tipo: "museo con laboratori per bambini", descrizione: "Il museo di storia naturale del Comune di Trieste, dove sono esposti due dinosauri trovati al Villaggio del Pescatore. Per bambini e famiglie propone laboratori e visite: il 3 novembre 2026, per esempio, un laboratorio per i 6-10 anni in cui ogni bambino ha dipinto e modellato un dinosauro di ceramica, e nel 2026 una serie di visite gratuite. Fino al 31 dicembre è aperto dal mercoledì alla domenica, dalle 10 alle 17.", sito: "https://museostorianaturaletrieste.it/", festa: false },
      { nome: "BioMa – Biodiversitario Marino di Miramare", zona: "Trieste, viale Miramare 345 (ex Scuderie del Castello di Miramare)", tipo: "museo del mare con attività per bambini", descrizione: "Il museo dell'Area Marina Protetta di Miramare, gestita dal WWF, nelle ex Scuderie del castello: un percorso tra gli ambienti della riserva, con più di 150 specie. Si visita senza prenotare, con l'audioguida. Lungo il percorso c'è una caccia al tesoro per i bambini dai 7 ai 13 anni; i più piccoli la fanno con i genitori. Nelle vacanze organizza giornate per i bambini dai 6 ai 10 anni con biologi e naturalisti: nel 2026 il 28, 29 e 30 dicembre, a 50 euro al giorno.", sito: "https://www.ampmiramare.it/", festa: false },
    ],
    faq: [
      {
        domanda: "Dove si festeggia un compleanno per bambini a Trieste?",
        risposta:
          "Quasi sempre in una sala affittata \u2014 via Milano, la sala parrocchiale di via dei Modiano \u2014 oppure nella grande ludoteca di via Capodistria, che fa anche feste a domicilio.",
      },
      {
        domanda: "Qual \u00e8 l'opzione pi\u00f9 economica a Trieste?",
        risposta:
          "La sala parrocchiale con area esterna: si affitta lo spazio e si porta il resto da casa. In generale a Trieste conviene separare le voci \u2014 sala, torta, animazione \u2014 e aggiungere solo quello che serve.",
      },
      {
        domanda: "L'animazione \u00e8 compresa nella sala?",
        risposta:
          "Spesso no: a Trieste molte sale si affittano vuote o semi-allestite e l'animazione si sceglie a parte. Chiedete sempre cosa \u00e8 compreso: allestimento, pulizie finali e kit per il taglio della torta fanno la differenza.",
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta:
          "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp gi\u00e0 scritta, e sul biglietto stampato c'\u00e8 il QR \u00abInquadra e conferma\u00bb.",
      },
    ],
  },
  {
    slug: "brescia",
    citta: "Brescia",
    aggiornata: "2026-12-29",
    rispostaBreve:
      "A Brescia la festa di compleanno per bambini si fa in ludoteca o in una sala affittata: in centro c'\u00e8 perfino il parco scientifico con la sala da 100 \u20ac per la mezza giornata (animazione esclusa, fino a una trentina di bambini), e per i pi\u00f9 grandi il lasergame da 17 \u20ac a partecipante. In Valtrompia, a Concesio, la ludoteca col ristorante fa stare comodi anche i genitori.",
    intro:
      "Brescia alterna due formule: la sala da riempire a modo vostro \u2014 come quella del parco scientifico in centro \u2014 e il pacchetto completo delle ludoteche. Ecco i posti di cui parlano le famiglie bresciane.",
    locali: [
      {
        nome: "AmbienteParco",
        zona: "Largo Torrelunga (centro)",
        tipo: "parco scientifico con sala feste",
        descrizione:
          "Parco scientifico dentro un parco pubblico nel centro storico di Brescia, in Largo Torrelunga, protetto dalle mura venete. All'aperto ci sono due aree gioco, una fino a 8 anni e una fino a 12, aperte tutti i giorni dalle 8.30 alle 22. La sala feste nell'edificio storico ospita una trentina di bambini con gli adulti, da lunedì a sabato, con tavoli, sedie e bagni riservati, ed è accessibile. Non ha frigorifero e non c'è animazione: la festa si organizza in autonomia. Accanto c'è il bar ristorante Mondo Liquido.",
        sito: "https://ambienteparco.it/giochi-nel-verde/",
      },
      {
        nome: "LaserGame Brescia",
        zona: "Brescia",
        tipo: "lasergame",
        descrizione:
          "Arena di lasergame in via Vergnano, a Brescia, con feste di compleanno per ragazzi dai 7 ai 17 anni e un minimo di 6 giocatori. Il pacchetto semplice comprende sala con tavolo, doppia partita e 2 ore e mezza di spazio, con buffet portato da casa; quello con buffet incluso dura 3 ore e mezza. Su preventivo c'è la festa con locale riservato e partite illimitate. Addobbi e torta si portano da sé, ma niente coriandoli o brillantini. Prenotazioni per telefono tutti i giorni nel pomeriggio, anche via WhatsApp.",
        sito: "https://lasergame-brescia.com",
      },
      {
        nome: "Ape e Maia",
        zona: "Concesio",
        tipo: "ludoteca con ristorante",
        descrizione:
          "Ludoteca con ristorante e area bar per i genitori; nei feriali l'ingresso \u00e8 7 \u20ac con la merenda inclusa.",
        sito: "https://www.apeemaia.it",
      },
      {
        nome: "Mago Mim\u00f9",
        zona: "San Zeno Naviglio",
        tipo: "parco giochi al chiuso",
        descrizione:
          "Parco giochi al coperto a San Zeno Naviglio, alle porte di Brescia, accanto al ristorante Cresta Alta. Dentro ci sono un playground con scivolo, reti e palline, una pista per macchinine e biciclette, un campo di calcetto, una casetta con torre per il gioco libero, un'area per i più piccoli con costruzioni giganti e i biliardini. Per i compleanni ha salette dedicate e feste tutto compreso con catering e torte; su richiesta trucca bimbi, palloncini e baby dance. Per i genitori c'è un angolo bar. Gli orari cambiano con la stagione: sono sul sito.",
        sito: "https://www.magomimu.it/",
      },
      { nome: "Museo di Santa Giulia – famiglie", zona: "Brescia, centro storico (Museo di Santa Giulia)", tipo: "museo con laboratori per famiglie", descrizione: "La Fondazione Brescia Musei organizza laboratori per bambini e famiglie al Museo di Santa Giulia, nel centro storico di Brescia, e negli altri musei civici della città. Per le feste di Natale 2026 c'è il programma «Il Museo per il tuo Natale»: sabato 12 dicembre 2026 alle 15.30, per esempio, «Aspettando Santa Lucia» propone due laboratori in parallelo, uno per i bambini dai 3 ai 5 anni e uno dai 6 agli 11, a 8 euro per i bambini e 8 euro per gli adulti. Durante le vacanze c'è il Winter Camp «Avventure di Natale» per i 6-11 anni, dalle 8.30 alle 15.30: nel 2026 costa 50 euro per il 23 e 24 dicembre e 85 euro dal 28 al 31 dicembre, con sconti per il secondo figlio. Le attività si prenotano al Centro Unico Prenotazioni della Fondazione.", sito: "https://www.bresciamusei.com/", festa: false },
      { nome: "Teatro Telaio", zona: "Brescia (Teatro Borsoni e Teatro Colonna; sede in via Villa Glori 10/B)", tipo: "teatro con rassegna per famiglie", descrizione: "Compagnia di teatro per ragazzi di Brescia che da quasi trent'anni cura la rassegna «Storie Storie Storie»: spettacoli per famiglie la domenica alle 16, soprattutto al Teatro Borsoni e al Teatro Colonna, con uno «Speciale Piccolissimi» per gli 0-3 anni. Tiene anche corsi di teatro per bambini e, dal 18 al 28 febbraio 2027, il festival TRAME per le nuove generazioni.", sito: "https://www.teatrotelaio.it/", festa: false },
      { nome: "Teatro Grande", zona: "Brescia, corso Zanardelli 9", tipo: "teatro con attività per famiglie", descrizione: "Il teatro d'opera storico di Brescia. Con «Il Grande per i Piccoli» (nel 2026 il 14 novembre) il teatro si riempie di laboratori, angoli gioco e letture per i più piccoli, e il pomeriggio si chiude con uno spettacolo in Sala Grande, con un biglietto ridotto sotto gli 11 anni. Propone anche una visita-gioco a caccia di tesori nel teatro e un progetto d'opera per i ragazzi dai 6 ai 14 anni.", sito: "https://teatrogrande.it/", festa: false },
      { nome: "Catena Rossa alla Porta delle Fate", zona: "Sarezzo, via Massimo D'Azeglio 51, in Val Trompia, a pochi chilometri da Brescia", tipo: "fattoria didattica nel bosco con giornate per famiglie e feste", descrizione: "Una fattoria didattica su cinque ettari recintati di boschi, prati e castagneti, sulla collina di Cagnaghe: si entra solo su prenotazione. Non è un allevamento: si coltivano erbe officinali, aromatiche e l'orto, e gli animali che si incontrano sono stati accolti lì. Nelle giornate per le famiglie c'è una caccia al tesoro sui sentimenti tra gli alberi e si costruiscono le capanne. La titolare fa animazione per le feste di compleanno, alla fattoria oppure nel posto scelto dalla famiglia. Per i bambini della primaria c'è il camp d'inverno: il 23, 28, 29 e 30 dicembre 2026 e il 4 e 5 gennaio 2027, dalle 8 alle 17, a 35 euro al giorno con il pranzo portato da casa. Non c'è ristorante.", sito: "https://www.catenarossa.it/" },
    ],
    faq: [
      {
        domanda: "Dove si festeggia un compleanno per bambini a Brescia?",
        risposta:
          "In centro nella sala del parco scientifico (da riempire a modo proprio), nelle ludoteche in citt\u00e0 e nell'hinterland \u2014 San Zeno Naviglio, Concesio \u2014 o al lasergame per i pi\u00f9 grandi.",
      },
      {
        domanda: "Quanto costa una festa di compleanno a Brescia?",
        risposta:
          "La sala di AmbienteParco parte da 100 \u20ac per la mezza giornata senza animazione; il lasergame da 17 \u20ac a partecipante con minimo 6. Nelle ludoteche il prezzo dipende dal pacchetto: fatevi dare un preventivo scritto.",
      },
      {
        domanda: "Sala vuota o pacchetto completo?",
        risposta:
          "La sala da autogestire costa meno e lascia scegliere tutto, ma torta, animazione e pulizie restano a voi. Il pacchetto della ludoteca costa di pi\u00f9 e pensa a tutto. Con tanti invitati piccoli, il pacchetto di solito vince.",
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta:
          "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp gi\u00e0 scritta, e sul biglietto stampato c'\u00e8 il QR \u00abInquadra e conferma\u00bb.",
      },
    ],
  },
  {
    slug: "taranto",
    citta: "Taranto",
    aggiornata: "2026-12-19",
    rispostaBreve:
      "A Taranto la festa di compleanno per bambini si fa in sala feste: tra viale Jonio, il Rinascimento e la zona Lama ci sono sale con gonfiabili, playground e animatori, quasi sempre con buffet su ordinazione e formule da concordare di persona. Molte lavorano solo su appuntamento e i prezzi non sono pubblicati: telefonate presto e fatevi scrivere il preventivo.",
    intro:
      "A Taranto le sale feste funzionano col passaparola e il primo appuntamento: si va, si vede la sala, si concorda tutto \u2014 animazione s\u00ec o no, buffet s\u00ec o no. Ecco gli indirizzi di cui parlano le famiglie tarantine.",
    locali: [
      {
        nome: "Magic Park",
        zona: "via Livio Andronico",
        tipo: "sala feste con playground",
        descrizione:
          "Due sale feste con zona gonfiabili e playground, animatori per i bambini e buffet su ordinazione, con men\u00f9 anche per gli adulti.",
      },
      {
        nome: "Tata Susina",
        zona: "viale del Rinascimento",
        tipo: "sala feste e ludoteca",
        descrizione:
          "Sala feste e ludoteca che durante l'anno fa anche doposcuola e babysitting.",
      },
      {
        nome: "Joya's Party",
        zona: "viale Jonio",
        tipo: "sala feste",
        descrizione: "Sala feste per bambini con parcheggio esterno e pacchetti buffet.",
      },
      {
        nome: "Nuvolandia Party",
        zona: "via Fogazzaro",
        tipo: "sala feste",
        descrizione:
          "Feste con o senza animazione e con o senza buffet: tutto si concorda al primo appuntamento, e si riceve solo su appuntamento.",
      },
      {
        nome: "Mam\u00e0",
        zona: "Leporano",
        tipo: "spazio per l'infanzia",
        descrizione:
          "Spazio per l'infanzia nel centro storico di Leporano, vicino al castello Muscettola, che è anche asilo nido e ludoteca Montessori bilingue. La sala eventi si usa per feste di compleanno e altri eventi: la struttura è di 170 mq, con sale interne, una playroom tutta in legno e senza plastica, un giardino per il taglio della torta e una terrazza panoramica. Per informazioni su date e servizi della festa si scrive o si chiama la struttura.",
        sito: "https://mamainfanzia.it/sala-eventi",
      },
      { nome: "Teatro Crest - Auditorium TaTÀ", zona: "Taranto, Tamburi (via Grazia Deledda)", tipo: "teatro con rassegna per famiglie", descrizione: "Compagnia teatrale che gestisce l'Auditorium TaTÀ, in via Grazia Deledda, ai Tamburi. La rassegna per famiglie «favole&TAmburi» ha spettacoli la domenica alle 18 da ottobre a marzo; nella stagione 2026/27 ci sono, tra gli altri, «La fabbrica del tempo» il 6 dicembre e «Il più piccolo di tutti» il 14 febbraio 2027. Per un compleanno si possono prenotare i posti per uno spettacolo e il taglio della torta nel foyer.", sito: "https://www.teatrocrest.it/" },
      { nome: "MArTA – Museo Archeologico Nazionale di Taranto", zona: "Taranto, via Cavour 10", tipo: "museo con laboratori per bambini", descrizione: "Il museo archeologico nazionale di Taranto, a pochi passi dalla stazione. Fino al 10 gennaio 2027 c'è la mostra «L'arte della vittoria», su atleti e gare nel Mediterraneo antico, con un percorso per i 6-14 anni accompagnati da un adulto: storie raccontate col kamishibai, copie di attrezzi sportivi antichi da toccare e giochi ispirati al salto in lungo e al lancio del disco. I minori di 18 anni entrano gratis.", sito: "https://museotaranto.cultura.gov.it/", festa: false },
    ],
    faq: [
      {
        domanda: "Dove si festeggia un compleanno per bambini a Taranto?",
        risposta:
          "Nelle sale feste della citt\u00e0 \u2014 viale Jonio, viale del Rinascimento, via Livio Andronico, zona Lama \u2014 o appena fuori, a Leporano. Quasi tutte uniscono gonfiabili, animazione e buffet su ordinazione.",
      },
      {
        domanda: "Quanto costa una festa di compleanno a Taranto?",
        risposta:
          "I prezzi quasi mai sono pubblicati online: si concordano al primo appuntamento in base a invitati, animazione e buffet. Fatevi mettere tutto per iscritto, pulizie e torta comprese.",
      },
      {
        domanda: "Serve prenotare molto prima?",
        risposta:
          "S\u00ec, specie per i weekend: molte sale ricevono solo su appuntamento e le date buone partono settimane prima. Meglio muoversi con un mese d'anticipo.",
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta:
          "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp gi\u00e0 scritta, e sul biglietto stampato c'\u00e8 il QR \u00abInquadra e conferma\u00bb.",
      },
    ],
  },
  {
    slug: "prato",
    citta: "Prato",
    aggiornata: "2026-12-19",
    rispostaBreve:
      "A Prato la festa di compleanno per bambini si fa nel grande parco al coperto dell'Omnia Center \u2014 oltre 1000 mq climatizzati e cinque salette, col prezzo della sala che include l'ingresso per 10 bambini \u2014 oppure in una sala in centro: ce n'\u00e8 una da 100 mq da 150 \u20ac per 5 ore e una associativa in autogestione con un contributo. Prenotate il weekend con anticipo.",
    intro:
      "A Prato la scelta \u00e8 tra il parco giochi al coperto, dove la festa si aggancia agli scivoli e ai gonfiabili, e la sala in centro da allestire a modo vostro. Ecco i posti di cui parlano le famiglie pratesi.",
    locali: [
      {
        nome: "Il Paese dei Saltas\u00f9",
        zona: "Omnia Center",
        tipo: "parco giochi al coperto",
        descrizione:
          "Oltre 1000 mq interamente al coperto e climatizzati, per bambini fino a 10 anni: cinque salette per le feste, col prezzo della sala che include l'ingresso al parco per 10 bambini, e servizio catering. Nei feriali il biglietto \u00e8 9 \u20ac.",
        sito: "https://www.ilpaesedeisaltasu.it/il-paese-dei-saltasu.php",
      },
      {
        nome: "Happy Party Space",
        zona: "via Tiepolo (centro)",
        tipo: "sala feste",
        descrizione:
          "Sala per feste di 100 mq in via Giovan Battista Tiepolo, nel centro di Prato fuori dalla ZTL, gestita da una party planner. Accoglie fino a 60 persone, ha aria condizionata, riscaldamento, frigo e forno; le pulizie sono comprese nell'affitto. Si può affittare vuota e portare tutto da fuori, oppure chiedere allestimento, animazione di tre ore, catering, torta e foto. Ci sono laboratori per bambini come pittura, collane, slime, pizza, biscotti e cupcake, e feste a pacchetto per tema. Le tariffe per fascia oraria sono sul sito.",
        sito: "https://www.happypartyplanner.it",
      },
      {
        nome: "Centro Ideale",
        zona: "centro",
        tipo: "sala associativa",
        descrizione:
          "Associazione culturale che mette a disposizione una sala in autogestione con un contributo alle spese, oppure attivit\u00e0 ludico-educative curate dal centro.",
      },
      {
        nome: "Parco Giocagi\u00f2",
        zona: "Prato",
        tipo: "parco giochi",
        descrizione:
          "Parco giochi con spazio gioco e ludoteca, cucina, bar e gelateria artigianale.",
      },
      { nome: "Museo del Tessuto – laboratori", zona: "Prato, via Puccetti 3", tipo: "museo con laboratori per famiglie", descrizione: "Il Museo del Tessuto di Prato, in via Puccetti 3, propone laboratori per bambini con un adulto e campi durante le vacanze, prenotabili sullo shop online del museo. A dicembre 2026, legati alla mostra «Sneaker Revolution», ci sono «Sneaker Birichine», laboratorio di musica e movimento per i 3-6 anni sabato 12 dicembre dalle 16.30 alle 18.30, e «Impronta che lasci!», laboratorio di stampa per i 6-10 anni il 19 dicembre, a 10 euro per un bambino con un adulto. Dal 28 al 30 dicembre 2026 c'è il Campus Kids Art per i 7-10 anni, dalle 8.30 alle 16.30, a 80 euro per i tre giorni, pasti esclusi, con al massimo 20 bambini.", sito: "https://www.museodeltessuto.it/", festa: false },
      { nome: "Centro Pecci", zona: "Prato, viale della Repubblica 277", tipo: "museo con laboratori per bambini", descrizione: "Il Centro per l'arte contemporanea Luigi Pecci propone «Centro Pecci Family»: laboratori del sabato pomeriggio, dalle 16 alle 18, per famiglie con bambini dai 3 ai 6 e dai 7 agli 11 anni, guidati dagli educatori del museo, nella stagione 2026/27. Si prenota con il modulo sul sito e si paga in biglietteria. Ci sono anche incontri per famiglie con bambini da 0 a 3 anni e un campus estivo per i 6-11 anni.", sito: "https://www.centropecci.it/", festa: false },
      { nome: "Teatro Metastasio – MetRagazzi", zona: "Prato, Teatro Metastasio e Teatro Magnolfi", tipo: "teatro con rassegna per famiglie", descrizione: "Il teatro stabile di Prato ha una stagione per bambini e ragazzi, MetRagazzi, con spettacoli per le famiglie nel fine settimana alle 17 e repliche per le scuole al mattino. Nella stagione 2026/27 ci sono, tra gli altri, «Pop» (5-10 anni) sabato 19 dicembre 2026, «Il giardino dipinto» (4-8 anni) domenica 4 aprile 2027 e «Tana» (1-5 anni) domenica 18 aprile 2027.", sito: "https://www.metastasio.it/", festa: false },
    ],
    faq: [
      {
        domanda: "Dove si festeggia un compleanno per bambini a Prato?",
        risposta:
          "Al parco al coperto dell'Omnia Center, con le salette dedicate, oppure in una sala in centro \u2014 da 150 \u20ac per 5 ore quella privata, con un contributo associativo quella in autogestione.",
      },
      {
        domanda: "Quanto costa una festa di compleanno a Prato?",
        risposta:
          "La sala privata in centro parte da 150 \u20ac per 5 ore; al parco coperto il prezzo della saletta include l'ingresso per 10 bambini (biglietto feriale 9 \u20ac). La sala associativa chiede un contributo alle spese.",
      },
      {
        domanda: "Meglio il parco coperto o la sala?",
        risposta:
          "Col gruppo vivace e sotto i 10 anni vince il parco: i giochi sono gi\u00e0 l\u00ec e la saletta serve solo per torta e regali. La sala conviene per le feste a tema, dove volete scegliere voi attivit\u00e0 e allestimento.",
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta:
          "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp gi\u00e0 scritta, e sul biglietto stampato c'\u00e8 il QR \u00abInquadra e conferma\u00bb.",
      },
    ],
  },
  {
    slug: 'reggio-calabria',
    citta: 'Reggio Calabria',
    aggiornata: "2026-12-29",
    rispostaBreve:
      'A Reggio Calabria la festa di compleanno per bambini si fa in una sala feste con gonfiabili e playground — ce ne sono in città e verso nord, fino a Catona — oppure in un locale col parco giochi dove i grandi mangiano e i bambini giocano. Molte sale propongono temi a scelta e il catering su richiesta: fatevi elencare per iscritto cosa è compreso.',
    intro:
      'A Reggio le feste si dividono tra le sale con gonfiabili, dove si sceglie il tema, e i locali col parco giochi, dove la festa diventa anche una cena per i grandi. Ecco i posti di cui parlano le famiglie reggine.',
    locali: [
      {
        nome: 'Funny Club',
        zona: 'via Tirrenica',
        tipo: 'locale con parco giochi e sala feste',
        descrizione:
          "Ludoteca e locale con sala principale, terrazza per le sere d'estate e una sala riservata per le feste private.",
        sito: 'https://ludotecafunnyclub.it/feste-eventi/',
      },
      {
        nome: 'Space Party',
        zona: 'via Caserma',
        tipo: 'sala feste',
        descrizione:
          'Sala di 150 mq con playground e gonfiabili: si sceglie fra diversi temi e si può chiedere il catering.',
      },
      {
        nome: "L'Oasi del Divertimento",
        zona: 'Catona',
        tipo: 'ludoteca e sala eventi',
        descrizione:
          'Gonfiabili, ludoteca e baby parking, con la sala da affittare per le feste private.',
      },
      {
        nome: 'Neverland Parco Giochi Ludoteca Party',
        zona: 'via Nazionale',
        tipo: 'parco giochi e ludoteca',
        descrizione:
          'Parco giochi e ludoteca che ospita le feste dei bambini e anche eventi per gli adulti.',
      },
      { nome: "Planetario Pythagoras", zona: "Reggio Calabria, via Margherita Hack (ex Salita Zerbi)", tipo: "planetario scientifico con spettacoli per bambini", descrizione: "Planetario di Reggio Calabria in via Margherita Hack (ex Salita Zerbi), nel parco Mirella Carbone. Sotto la cupola propone spettacoli sul cielo, attività per le scuole e incontri di astronomia aperti a tutti. Il sito indica uno spettacolo della domenica pensato soprattutto per i bambini, «Un viaggio tra i miti delle costellazioni», solo su prenotazione; a spettacolo iniziato non si può più entrare. Nell'estate 2026 ha organizzato il programma «Stelle d'Estate 2026», con serate di osservazione del cielo all'aperto. Date e orari degli spettacoli vanno chiesti alla segreteria.", sito: "https://www.planetariumpythagoras.com/", festa: false },
      { nome: "Museo Archeologico Nazionale di Reggio Calabria", zona: "Reggio Calabria, piazza De Nava 26", tipo: "museo con laboratori per bambini", descrizione: "Il museo archeologico statale di piazza De Nava, aperto dal martedì alla domenica. L'ufficio didattica propone visite e laboratori per bambini e famiglie: per le Giornate Europee del Patrimonio del 26 settembre 2026 ha organizzato due laboratori di scavo simulato, uno per i 6-11 anni e uno sui dinosauri per i 3-5 anni, con al massimo 10 bambini per turno.", sito: "https://museoarcheologicoreggiocalabria.cultura.gov.it/", festa: false },
      { nome: "Parco Ecolandia", zona: "Reggio Calabria, via Scopelliti (Arghillà)", tipo: "parco ludico e ambientale con spazi all'aperto e minigolf", descrizione: "Un parco ludico e ambientale dentro un ex forte ad Arghillà, a nord della città. Ha due aree gioco: una in un boschetto di cipressi con le giostrine per i più piccoli, l'altra con un piccolo percorso sospeso, una teleferica, gli specchi deformanti e i tubi per parlarsi da lontano. Ci sono anche un minigolf a nove buche, un percorso vita e un villaggio di tende dove i gruppi possono dormire. Il parco apre soprattutto per eventi e su prenotazione per gruppi e scuole: nel 2026 ha un catalogo didattico per le classi e a dicembre 2026 ha proposto un percorso di Natale per i bambini dai 3 ai 12 anni, il 6, l'8, il 13 e il 20. Prima di andare conviene guardare sul sito quando è aperto.", sito: "https://www.parcoecolandia.it/", festa: false },
    ],
    faq: [
      {
        domanda: 'Dove si festeggia un compleanno per bambini a Reggio Calabria?',
        risposta:
          'Nelle sale feste con gonfiabili e playground (via Caserma, verso nord fino a Catona) o nei locali col parco giochi come quello di via Tirrenica, dove i grandi possono anche cenare.',
      },
      {
        domanda: 'Cosa comprende una festa in sala a Reggio Calabria?',
        risposta:
          "Di solito la sala, i gonfiabili e il playground; temi, catering e animazione si aggiungono su richiesta. I prezzi online sono rari: chiedete un preventivo scritto con l'elenco completo.",
      },
      {
        domanda: "Si può festeggiare all'aperto?",
        risposta:
          "Sì, e col clima di Reggio succede spesso: alcuni locali hanno terrazze e spazi esterni per le sere d'estate. Tenete comunque una sala al coperto come piano B.",
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta:
          "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma».",
      },
    ],
  },
  {
    slug: 'modena',
    citta: 'Modena',
    aggiornata: "2026-12-31",
    rispostaBreve:
      "A Modena la festa di compleanno per bambini si fa nella grande ludoteca al coperto di Modena Est — 1.300 mq di gonfiabili e playground per i bambini fino a 10 anni — oppure in posti diversi dal solito: l'ippodromo ha una sala compleanni con gonfiabili e spazio all'aperto, e a Campogalliano il Museo della Bilancia organizza le feste per i bambini dai 6 ai 10 anni.",
    intro:
      "Modena ha una delle ludoteche al coperto più grandi della zona, ma anche alternative originali per chi vuole una festa diversa: il compleanno all'ippodromo o al museo. Ecco i posti di cui parlano le famiglie modenesi.",
    locali: [
      {
        nome: 'Oplà',
        zona: 'Modena Est (via Gasparini)',
        tipo: 'ludoteca al coperto',
        descrizione:
          "Centro ludico-motorio al coperto in via Gasparini, a Modena est: 1.300 mq di aree gioco per bambini da 0 a 10 anni, con gonfiabili, playground e spazi divisi per età. Servono la tessera, fatta sul posto, e le calze antiscivolo. Propone multisport, yoga e ginnastica dolce, e un'area ristoro per la merenda e l'aperitivo dei genitori. Per le feste di compleanno e i pizza party ci sono pacchetti completi; col servizio «Ci pensa Oplà» il catering, torta compresa, lo preparano loro. Si possono aggiungere palloncini e gadget. Il lunedì è chiuso.",
        sito: "https://www.oplamodena.it/",
      },
      {
        nome: 'Ippodromo Ghirlandina',
        zona: 'Modena',
        tipo: "sala compleanni all'ippodromo",
        descrizione:
          "Ippodromo nel verde alle porte di Modena che ospita anche compleanni di bambini. La sala interna per le feste è attrezzata con gonfiabili e c'è un'area dove travestirsi e fare foto con lo sfondo virtuale. Fuori si possono organizzare attività all'aperto, come il battesimo della sella e l'area giochi, e vedere da lontano i cavalli nei paddock. Due locali sono attrezzati per il catering e c'è un parcheggio interno accessibile. La festa si può fare anche in una giornata di corse.",
        sito: "https://ippodromoghirlandina.it",
      },
      {
        nome: 'Museo della Bilancia',
        zona: 'Campogalliano',
        tipo: 'museo',
        descrizione:
          "Museo degli strumenti di misura a Campogalliano, nel Municipio. Organizza feste di compleanno per bambini dai 6 ai 10 anni: gli esperti del museo guidano attività di gioco e di scoperta e c'è una sala dove allestire un piccolo rinfresco. Si scelgono due proposte, per esempio la caccia alla bilancia tra le sale, i circuiti elettrici, i giochi di equilibrio, gli esperimenti con l'acqua, le battaglie robotiche o gli insetti da vicino. La festa dura circa tre ore; prezzi, orari e prenotazioni si chiedono agli uffici del museo.",
        sito: "https://www.museodellabilancia.it",
      },
      {
        nome: 'Casa Matilda Ludoteca',
        zona: 'Piumazzo (Castelfranco Emilia)',
        tipo: 'ludoteca e baby parking',
        descrizione:
          'Ludoteca e baby parking per i bambini dai 3 ai 10 anni, che si può riservare per le feste a tema.',
      },
      { nome: "Teatro Pavarotti-Freni", zona: "Modena, centro (corso Canalgrande 85)", tipo: "teatro per bambini", descrizione: "Il Teatro Comunale Pavarotti-Freni, il teatro dell'opera di Modena in corso Canalgrande, ha una rassegna per ragazzi e famiglie chiamata «Musica su Misura», con musica, teatro, opera e danza. La stagione 2026/2027 va dal 13 dicembre 2026 a maggio 2027 e ogni spettacolo ha un'età consigliata, per esempio dai 3 ai 7 anni per «Il più furbo» e dai 5 anni per «Pierino e il lupo». Si apre domenica 13 dicembre 2026 alle 17.30 con «I salvatori della mezzanotte», opera per bambini dai 7 anni, e si chiude domenica 16 maggio 2027 alle 17.30 con «Jack e il fagiolo magico», per i 7-12 anni; nei giorni dopo ci sono le repliche per le scuole. Per «I salvatori della mezzanotte» il biglietto costa 5 euro per i ragazzi (8 euro con l'itinerario didattico) e 15 euro intero per gli adulti. I biglietti si comprano in biglietteria o online.", sito: "https://www.teatrocomunalemodena.it/", festa: false },
      { nome: "Teatro Storchi", zona: "Modena, centro (largo Garibaldi 15)", tipo: "teatro con rassegna per famiglie", descrizione: "Al Teatro Storchi, Emilia Romagna Teatro ha da molte stagioni la rassegna per famiglie «La domenica non si va a scuola», con spettacoli la domenica pomeriggio alle 16.30; nella stagione 2026/27 c'è, tra gli altri, «AiAiAi Pinocchio!» della Compagnia Artemis Danza, il 29 novembre 2026. Il teatro ha anche un cartellone di spettacoli al mattino per le scuole.", sito: "https://modena.emiliaromagnateatro.com/", festa: false },
      { nome: "Civico Planetario «F. Martino»", zona: "Modena, viale Jacopo Barozzi 31", tipo: "planetario (museo della scienza) con spettacoli per bambini", descrizione: "Il planetario comunale di Modena, dove si entra solo durante le attività guidate dal personale, senza visite libere. In calendario ci sono incontri sotto la cupola, alcuni per famiglie con bambini dai 7 anni, laboratori per le scuole e corsi di astronomia: l'ultimo del 2026 è andato dal 27 ottobre al 15 dicembre.", sito: "https://www.planetariodimodena.it/", festa: false },
      { nome: "Fattoria Centofiori", zona: "Modena, strada Pomposiana 292 (Marzaglia)", tipo: "fattoria didattica con spazio per feste di compleanno", descrizione: "Fattoria Centofiori è una fattoria didattica alle porte di Modena, nella casa rossa al centro del Polo Ambientale di Marzaglia, un'area di riequilibrio ecologico con un bosco abitato da animali selvatici. La gestisce dal 2011 la Cooperativa sociale Giovani Ambiente Lavoro, che coltiva ortaggi biologici e porta avanti progetti sociali. All'area verde si entra liberamente per passeggiare e osservare la natura. Per i bambini la fattoria propone laboratori per famiglie ispirati all'educazione all'aperto, laboratori naturalistici e artistici per le scuole, eventi a tema, passeggiate con guide ambientali e le giornate con la Regione Emilia-Romagna come Fattorie Aperte e la Giornata dell'alimentazione, che nel 2026 è stata annunciata il 22 ottobre. A marzo 2026 il sito ha presentato la Naturoteca, un servizio per i bambini da 3 a 10 anni, e la caccia alle uova di Pasqua. Per i compleanni la fattoria dà uno spazio a noleggio per compleanni e feste: come funziona e quanto costa si chiede alla sezione didattica. Il sito avvisa che l'agriturismo, cioè la parte di ristorazione, chiude.", sito: "https://www.fattoriacentofiori.it/didattica/" },
    ],
    faq: [
      {
        domanda: 'Dove si festeggia un compleanno per bambini a Modena?',
        risposta:
          "Nella grande ludoteca al coperto di Modena Est, in una ludoteca più raccolta, oppure in un posto insolito: la sala compleanni dell'ippodromo o il Museo della Bilancia a Campogalliano.",
      },
      {
        domanda: "Qual è l'opzione per i più piccoli?",
        risposta:
          "La ludoteca al coperto con la zona baby da 0 a 3 anni: i piccolissimi giocano in un'area separata dai grandi, e la festa resta tranquilla per tutti.",
      },
      {
        domanda: 'Esiste una festa di compleanno diversa dal solito?',
        risposta:
          "Sì: il compleanno al museo (dai 6 ai 10 anni) o all'ippodromo, con la sala attrezzata e lo spazio all'aperto. Sono formule da prenotare con anticipo.",
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta:
          "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma».",
      },
    ],
  },
  {
    slug: 'parma',
    citta: 'Parma',
    aggiornata: "2026-12-27",
    rispostaBreve:
      'A Parma la festa di compleanno per bambini si fa nei parchi giochi al coperto — il più grande supera i 1.600 mq, con pacchetti tutto compreso o sale da noleggiare — o nelle ludoteche con playground e laboratori creativi, dove si può personalizzare il pacchetto. Ci sono anche sale più raccolte per le feste a tema: chiedete un preventivo scritto con tutto incluso.',
    intro:
      "Parma offre un po' di tutto: il parco indoor enorme per le feste scatenate, la ludoteca coi laboratori per chi preferisce fare, e la sala a tema per i più piccoli. Ecco i posti di cui parlano le famiglie parmigiane.",
    locali: [
      {
        nome: 'Divertilandia',
        zona: 'via Anselmi',
        tipo: 'parco giochi al coperto',
        descrizione:
          'Parco indoor di circa 1.600 mq: si sceglie tra il pacchetto tutto compreso e il noleggio delle sale riservate già allestite.',
      },
      {
        nome: 'Sofiland',
        zona: 'via Rastelli',
        tipo: 'ludoteca con playground',
        descrizione:
          'Pacchetti festa personalizzabili con playground, laboratori creativi e animazione; nel playground scivoli e una mini città per il gioco di ruolo.',
        sito: 'https://ludotecasofiland.it',
      },
      {
        nome: 'Magicomondo',
        zona: 'Parma',
        tipo: 'parco giochi con gonfiabili',
        descrizione:
          "Gonfiabili, playground e feste di compleanno, con un'area dedicata ai bimbi da 0 a 3 anni.",
        instagram: 'https://www.instagram.com/magicomondoparma/',
      },
      { nome: "Teatro Regio – Regio Young", zona: "Parma, centro (strada Garibaldi)", tipo: "teatro per bambini", descrizione: "Il Teatro Regio di Parma, il teatro d'opera della città in strada Garibaldi, ha una stagione per bambini e ragazzi chiamata Regio Young, con spettacoli musicali e d'opera e repliche per le famiglie e per le scuole. Nella stagione 2026/2027 c'è, tra gli altri, «Piccolo Orso e la montagna di ghiaccio», fiaba musicale sullo scioglimento dei ghiacciai per i 6-14 anni, con due repliche per le famiglie sabato 5 dicembre 2026 alle 15 e alle 18; a febbraio 2027 c'è «Opera meno 9», viaggio musicale per famiglie in attesa. Nel listino della stagione il biglietto di «Piccolo Orso» costa 10 euro intero e 8 euro ridotto fino a 15 anni. I biglietti per gli spettacoli famiglie sono in vendita dall'8 settembre 2026 in biglietteria e dal 9 settembre online.", sito: "https://teatroregioparma.it/", festa: false },
      { nome: "Teatro delle Briciole", zona: "Parma, Teatro al Parco (Parco Ducale 1)", tipo: "teatro con rassegna per famiglie", descrizione: "Il teatro per ragazzi di Solares Fondazione delle Arti, al Teatro al Parco nel Parco Ducale, con tre sale, un'area cinema all'aperto e un grande foyer. Oltre alle rassegne per le scuole propone spettacoli e laboratori per bambini e famiglie: dal 9 al 19 dicembre 2026 c'è «Conta che ti racconto…», con narrazioni teatrali e laboratori creativi.", sito: "https://www.solaresdellearti.it/", festa: false },
      { nome: "Museo d'Arte Cinese ed Etnografico", zona: "Parma, viale San Martino 8", tipo: "museo con laboratori per bambini", descrizione: "Un museo di arte e oggetti dalla Cina e da altri paesi del mondo. Propone laboratori di ceramica per bambini e genitori e attività per le scuole: nella primavera 2026, per esempio, un corso di ceramica per i 6-14 anni, da aprile a giugno.", sito: "https://museocineseparma.org/", festa: false },
      { nome: "Teatro del Cerchio", zona: "Parma, via G. Belli 6/a", tipo: "teatro per bambini con stagione ragazzi e corsi", descrizione: "Il Teatro del Cerchio è un teatro di Parma, in via Belli, con una stagione pensata per i ragazzi: gli spettacoli cominciano alle 17. Nella stagione 2026-27 ci sono, per esempio, «Le palline di Natale» il 27 dicembre 2026 e «Cenerentola è il tuo tempo!» il 3 gennaio 2027. Ha anche una scuola di teatro con corsi per bambini e ragazzi e la «Piccola Scuola». D'estate organizza la rassegna gratuita per famiglie «Spazi d'Ozio». Biglietti e prenotazioni si chiedono al teatro.", sito: "https://www.teatrodelcerchio.it/", festa: false },
    ],
    faq: [
      {
        domanda: 'Dove si festeggia un compleanno per bambini a Parma?',
        risposta:
          'Nei parchi giochi al coperto (il più grande in via Anselmi), nelle ludoteche con laboratori creativi come quella di via Rastelli, o nelle sale feste a tema più raccolte.',
      },
      {
        domanda: 'Pacchetto tutto compreso o sala in affitto?',
        risposta:
          'Il pacchetto toglie ogni pensiero ma costa di più; il noleggio della sala allestita costa meno e lascia a voi buffet e torta. Molti parchi offrono entrambe le formule.',
      },
      {
        domanda: 'Ci sono feste adatte ai più piccoli?',
        risposta:
          "Sì: diverse strutture hanno un'area dedicata ai bimbi da 0 a 3 anni, separata dai giochi dei più grandi.",
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta:
          "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma».",
      },
    ],
  },
  {
    slug: "reggio-emilia",
    citta: "Reggio Emilia",
    aggiornata: "2026-12-27",
    rispostaBreve: "A Reggio Emilia una festa di compleanno per bambini si fa al Bowling 2000 di Cella, che organizza feste con bowling e laser game per bambini e ragazzi dai 4 ai 18 anni, oppure in fattoria: con gli asini dell'Asineria al Mauriziano o tra gli animali di Fattoria Alex a Quattro Castella. Se scegliete una festa all'aperto, chiedete sempre qual è il piano B in caso di pioggia: all'Asineria, per esempio, con il maltempo l'attività con gli asini viene annullata.",
    intro: "Reggio Emilia è una città a misura di bambino, con una lunga tradizione educativa e una campagna che comincia a pochi minuti dal centro. Per il compleanno si può scegliere tra una sfida al laser game o un pomeriggio in fattoria con gli animali.",
    locali: [
      { nome: "Bowling 2000 – Laser Game Revolution", zona: "Cella (Reggio Emilia)", tipo: "lasergame", descrizione: "Bowling a Cella, in via Vistola 13 a Reggio Emilia, con sala giochi, bar e pizzeria con due sale per feste. Organizza compleanni per bambini e ragazzi dai 4 ai 18 anni, con pacchetti da un'ora e mezza a tre ore che uniscono bowling, videogiochi o laser game e pizza. Per i più piccoli ci sono spondine e bocce leggere. Il laser game è un labirinto di 200 metri quadrati, dai 9-10 anni e almeno 120 cm di altezza. La torta si può portare con lo scontrino, altri cibi no. Aperto venerdì sera, sabato e domenica pomeriggio.", sito: "https://www.bowling2000.it/" },
      { nome: "Asineria Asini di Reggio Emilia", zona: "Mauriziano (Reggio Emilia)", tipo: "fattoria didattica, spazi all'aperto", descrizione: "Nella fattoria «L'asino dell'Ariosto» e nel vicino Palazzo Vecchio del Mauriziano ci sono aree verdi recintate e sale a uso esclusivo per i compleanni; su richiesta si aggiungono circa due ore di animazione con gli asini, nella stagione del «Compleanno con raglio» (in primavera-estate e da settembre a fine ottobre). Servono scarpe chiuse e, se piove, l'attività con gli asini viene annullata.", sito: "https://www.asinidireggioemilia.it/" },
      { nome: "Fattoria Alex", zona: "Quattro Castella", tipo: "fattoria didattica, spazi all'aperto", descrizione: "Fattoria sulle colline reggiane che organizza compleanni all'aperto con animazione, contatto con gli animali e laboratori a scelta, come le erbe aromatiche o la caccia al tesoro. Per i mesi freddi c'è un salone riscaldato da circa 35 persone.", sito: "https://fattoriaalex.it/" },
      { nome: "I Teatri di Reggio Emilia – Famiglie", zona: "Reggio Emilia, Teatro Ariosto e Teatro Cavallerizza (viale Allegri)", tipo: "teatro per bambini", descrizione: "La Fondazione I Teatri di Reggio Emilia ha una Stagione Famiglie con spettacoli la domenica al Teatro Cavallerizza e al Teatro Ariosto, ciascuno con l'età consigliata (per esempio 3-8 o 6-10 anni). Per la stagione 2026/2027 l'abbonamento a cinque spettacoli costa 35 euro per gli adulti e 30 euro sotto i 12 anni; abbonamenti e biglietti si comprano su Vivaticket e in biglietteria. Accanto alla stagione c'è la rassegna «1,2,3 stella» per bambini e ragazzi dai 2 ai 14 anni, e al Teatro Municipale Valli ci sono visite guidate dietro le quinte per bambini dagli 8 anni.", sito: "https://www.iteatri.re.it/", festa: false },
      { nome: "Centro Internazionale Loris Malaguzzi", zona: "Reggio Emilia, viale Ramazzini 72/A", tipo: "centro con laboratori e atelier per bambini e famiglie", descrizione: "Il centro di Reggio Children, con atelier stabili aperti a famiglie, bambini e scuole: la creta, i segreti della carta, l'atelier Raggio di Luce, gli ingranaggi e i paesaggi digitali. Una domenica al mese, da settembre a maggio, apre a bambini e famiglie con «Bambini al Centro». Il sito indica la chiusura invernale dal 24 dicembre 2026 al 6 gennaio 2027.", sito: "https://www.reggiochildren.it/centro-internazionale-loris-malaguzzi/", festa: false },
      { nome: "Palazzo dei Musei", zona: "Reggio Emilia, via Spallanzani 1", tipo: "museo con laboratori per bambini", descrizione: "La sede principale dei Musei Civici, in centro, con collezioni di storia naturale, archeologia e arte. Con «Il Museo dei ragazzi» propone laboratori per bambini tra le collezioni, in cicli di sabati pomeriggio: l'ultimo del 2026 dal 15 novembre al 19 dicembre.", sito: "https://musei.comune.re.it/", festa: false },
      { nome: "Museo Cervi – Casa Cervi", zona: "Gattatico (Reggio Emilia), via Fratelli Cervi 9", tipo: "museo con letture e incontri per famiglie e biblioteca per ragazzi", descrizione: "Casa Cervi è il museo nella casa contadina dei sette fratelli Cervi, a Gattatico, e ha una biblioteca per ragazzi, «Il Mappamondo». Con la rassegna «In famiglia a Casa Cervi» propone letture, spettacoli e animazioni per bambini, ragazzi e famiglie: nel 2026, per esempio, il 15 marzo c'è stato un incontro con un'illustratrice. D'estate ci sono le letture gratuite «Fili d'erba… Intrecci di storie» per i 3-10 anni, nel 2026 anche il 31 agosto, con prenotazione obbligatoria. Per le scuole e la cittadinanza c'è la proposta educativa 2026-2027.", sito: "https://www.istitutocervi.it/", festa: false },
    ],
    faq: [
      { domanda: "Dove festeggiare a Reggio Emilia con bambini piccoli?", risposta: "Per i più piccoli la fattoria è la scelta più tranquilla: l'Asineria al Mauriziano e Fattoria Alex a Quattro Castella propongono compleanni con il contatto diretto con gli animali, in spazi verdi e con una sala per quando fa freddo o piove." },
      { domanda: "Che cosa proporre a una festa per ragazzi più grandi?", risposta: "Bowling e laser game piacciono molto anche ai ragazzi delle medie: il Bowling 2000 di Cella organizza feste per bambini e ragazzi dai 4 ai 18 anni, unendo gioco e pizza. Chiedete al momento della prenotazione quanto dura la partita di laser game e da che età è consigliata." },
      { domanda: "Si può fare una festa in fattoria anche in autunno o in inverno?", risposta: "Dipende dalla struttura: all'Asineria il «Compleanno con raglio» segue un calendario stagionale e con la pioggia l'attività con gli asini salta, mentre Fattoria Alex mette a disposizione un salone riscaldato per i mesi freddi. In ogni caso conviene concordare prima un'alternativa al coperto." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "perugia",
    citta: "Perugia",
    aggiornata: "2026-12-28",
    rispostaBreve: "A Perugia la festa di compleanno per bambini si fa nei parchi giochi al coperto e nelle sale feste, come Partyland a Balanzano (330 mq, feste di quattro ore) o la sala a tema sport di FestePerugia (450 mq, dai 3 ai 12 anni); nella bella stagione c'è la Città della Domenica, con pacchetti compleanno all'aperto. Alcune sale lavorano a turni fissi e il weekend si riempie presto: bloccate la data qualche settimana prima e chiedete subito se pulizie, buffet e uso esclusivo sono inclusi.",
    intro: "Perugia è una città a misura di famiglia, con sale feste e parchi giochi al coperto sparsi tra i quartieri e le frazioni lungo la E45. Per i mesi caldi c'è poi la Città della Domenica, uno dei parchi divertimenti per famiglie più antichi d'Italia, aperto negli anni Cinquanta.",
    locali: [
      {
        nome: "Partyland",
        zona: "Balanzano (Perugia)",
        tipo: "parco giochi al coperto",
        descrizione: "Parco giochi al coperto di 330 mq a circa 2 km dalle uscite E45 di Balanzano e Ponte San Giovanni, con parcheggio gratuito. Le feste durano quattro ore a turni fissi, con pulizie incluse; nell'area giochi si entra senza scarpe.",
        sito: "https://partyland.fun/",
      },
      {
        nome: "FestePerugia – All Music Hall",
        zona: "Perugia, via Ruggero D'Andreotto",
        tipo: "sala feste",
        descrizione: "La Sala Stadium, pensata per bambini dai 3 ai 12 anni, è di 450 mq a tema sport, con mini calcio, mini volley, mini basket, un tappeto elastico e un grande calciobalilla. La Sala Party (320 mq) ha un'area baby con cavalcabili e scivolo e una zona mini-disco.",
        sito: "https://www.festeperugia.it/",
      },
      {
        nome: "Città della Domenica",
        zona: "Perugia, a circa 6 km dal centro",
        tipo: "parco divertimenti",
        descrizione: "Parco storico immerso nel verde a pochi chilometri dal centro, con aree a tema fiabesco e western. Propone pacchetti compleanno con area riservata e, in alcune formule, animazione pomeridiana con giochi e caccia al tesoro; il parco apre solo in alcuni mesi dell'anno, quindi verifica le date della stagione.",
        sito: "https://www.cittadelladomenica.it/",
      },
      {
        nome: "Etoile Baby Play Room",
        zona: "Torgiano, località Signoria",
        tipo: "ludoteca e sala feste",
        descrizione: "Ludoteca di circa 200 mq per bambini da 0 a 12 anni, con pavimento antitrauma, che organizza compleanni e feste a tema. Le feste si fanno in esclusiva dal venerdì alla domenica, mentre negli altri giorni è aperta al pubblico con ludoteca, baby parking e aiuto compiti.",
        sito: "https://etoilebaby.it/",
      },
      { nome: "Fontemaggiore – Teatro Brecht", zona: "Perugia, San Sisto (Teatro Brecht, viale San Sisto 93)", tipo: "teatro per bambini", descrizione: "Fontemaggiore, centro di produzione teatrale di Perugia, cura la rassegna «Teatro di Domenica» per bambini e famiglie al Teatro Brecht, in viale San Sisto 93. Nella stagione 2026/2027 gli spettacoli della domenica iniziano alle 17: a dicembre 2026, per esempio, c'è «A Christmas Carol» (13 dicembre), recitato in inglese ma pensato per un pubblico di tutte le età. Nella stagione 2026/2027 il biglietto unico costa 7,50 euro in biglietteria, più 1 euro di prevendita se si compra online; nei giorni di spettacolo la biglietteria apre alle 16. Fontemaggiore organizza anche spettacoli al mattino per le scuole.", sito: "https://fontemaggiore.it/", festa: false },
      { nome: "Galleria Nazionale dell'Umbria", zona: "Perugia, Palazzo dei Priori (corso Vannucci 19)", tipo: "museo con laboratori per bambini", descrizione: "La pinacoteca nazionale dell'Umbria, dentro Palazzo dei Priori, propone attività per famiglie con una visita tematica e un laboratorio creativo, su prenotazione. Per le Giornate Europee del Patrimonio, il 26 e 27 settembre 2026, ha organizzato una visita con laboratorio di pittura per i 5-12 anni, in cui ogni bambino dipinge il proprio ritratto. Nel museo c'è un Baby Pit Stop UNICEF.", sito: "https://gallerianazionaledellumbria.it/", festa: false },
      { nome: "Teatro Morlacchi – Mentre i grandi sono a teatro", zona: "Perugia, piazza Morlacchi 13", tipo: "teatro per famiglie", descrizione: "Il teatro del Teatro Stabile dell'Umbria, nel centro di Perugia. Nella stagione 2026/27, in quattro serate, mentre i genitori guardano lo spettacolo i bambini dai 6 ai 12 anni fanno un laboratorio nel teatro.", sito: "https://teatrostabile.umbria.it/", festa: false },
      { nome: "Tieffeu – Teatro di Figura", zona: "Perugia, via del Castellano 2/a", tipo: "teatro di burattini e di figura per bambini", descrizione: "Il teatro di figura di Perugia, con burattini, pupazzi e attori. Organizza una rassegna nazionale di teatro per ragazzi: nella prima parte della stagione 2026/2027 gli spettacoli sono stati la domenica alle 17.30, dall'11 ottobre al 13 dicembre 2026, con l'età consigliata scritta per ogni titolo, dai 3 o dai 4 anni. Nel 2026/27 il biglietto costa 7 euro per tutti. Si prenota per telefono. Le date del 2027 non erano ancora sul sito a fine dicembre 2026.", sito: "https://www.tieffeu.com/", festa: false },
    ],
    faq: [
      {
        domanda: "Quali sono i posti più adatti per una festa di compleanno per bambini a Perugia?",
        risposta: "Per l'inverno funzionano bene i parchi giochi al coperto e le sale feste, come Partyland a Balanzano o FestePerugia; nella bella stagione la Città della Domenica offre pacchetti compleanno all'aperto. Se cerchi uno spazio raccolto per i più piccoli, a Torgiano c'è la ludoteca Etoile Baby."
      },
      {
        domanda: "Con quanto anticipo conviene prenotare la sala?",
        risposta: "Per il sabato e la domenica è meglio muoversi con qualche settimana di anticipo, perché alcune sale, come Partyland, lavorano a turni fissi e le date del weekend vanno via in fretta. In settimana di solito c'è più scelta."
      },
      {
        domanda: "Cosa chiedere prima di confermare la location?",
        risposta: "Chiedi quante ore dura la festa, se le pulizie e il buffet sono inclusi, se la sala è in uso esclusivo e quali regole valgono nell'area giochi (per esempio se si entra senza scarpe). Così eviti sorprese il giorno della festa."
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»."
      },
    ],
  },
  {
    slug: "livorno",
    citta: "Livorno",
    aggiornata: "2026-12-30",
    rispostaBreve: "A Livorno una festa di compleanno per bambini si fa volentieri all'Acquario, con formule per 4-6 e 7-12 anni e un'attività guidata di un'ora e mezza, o al Museo di Storia Naturale del Mediterraneo, con un laboratorio scientifico per gruppi fino a 30 persone. Per giocare e muoversi c'è il fun center di Porta a Mare con sale feste e playground, e sulle colline una fattoria didattica affitta aula, giardino e parco giochi. Al museo le feste si fanno solo il giovedì e la domenica da settembre a maggio: fissate la data con anticipo.",
    intro: "Livorno offre alle famiglie un mix raro: feste educative tra acquario e museo di scienze naturali, un grande centro di divertimento al porto e spazi verdi in collina. Che il festeggiato ami il mare, gli esperimenti o correre all'aria aperta, c'è un posto adatto a ogni età e a ogni stagione.",
    locali: [
      {
        nome: "Acquario di Livorno",
        zona: "Terrazza Mascagni",
        tipo: "museo",
        descrizione: "Propone feste di compleanno per bambini dai 4 ai 12 anni, con due formule divise per fascia d'età: una guida accompagna il gruppo in un'attività educativa di circa un'ora e mezza lungo il percorso espositivo, poi si passa in una sala dedicata per il taglio della torta. Il gruppo va da un minimo di 12 a un massimo di 40 bambini.",
        sito: "https://www.acquariodilivorno.it"
      },
      {
        nome: "Museo di Storia Naturale del Mediterraneo",
        zona: "Via Roma (Villa Henderson)",
        tipo: "museo",
        descrizione: "Museo di storia naturale di Livorno, nella settecentesca Villa Henderson in via Roma. Si può festeggiare il compleanno il giovedì e la domenica dalle 16 alle 18.30, da settembre a maggio, con uno spazio interno ed esterno e un'ora di attività scientifica con gli educatori della cooperativa Itinera: visita ad alcune sale e laboratorio con un lavoretto da portare a casa. Al massimo 30 persone tra bambini e adulti. La domenica ci sono anche i laboratori «Giocando s'impara». La data si concorda per email.",
        sito: "https://musmed.provincia.livorno.it"
      },
      {
        nome: "Wappy Livorno",
        zona: "Porta a Mare",
        tipo: "sala feste con playground",
        descrizione: "Centro di divertimento per famiglie nel complesso di Porta a Mare, con playground, bowling, autoscontri, realtà virtuale e sale per feste ed eventi pensate per bambini, ragazzi e adulti. La festa si può scegliere e prenotare direttamente online.",
        sito: "https://wappy.fun/livorno/"
      },
      {
        nome: "Limone nel Verde",
        zona: "Colline di Livorno",
        tipo: "fattoria didattica, spazi all'aperto",
        descrizione: "Fattoria didattica biologica che affitta i suoi spazi per le feste: un'aula di 120 mq ricavata da un'antica stalla, un parco giochi attrezzato, un campetto di calcetto, un grande gazebo e un giardino fiorito. Tavoli, sedie e riscaldamento in inverno sono compresi, mentre animazione e rinfresco restano a cura della famiglia.",
        sito: "https://limonenelverde.it"
      },
      { nome: "Ludoteca La Ruzzeria", zona: "Livorno, via Stenone 14", tipo: "ludoteca", descrizione: "Una delle tre ludoteche del servizio ludotecario del Comune di Livorno, per i bambini dai 3 ai 14 anni (sotto gli 8 anni con un adulto), con la tessera del servizio. Ogni mese pubblica un programma di laboratori creativi, giochi da tavolo e giochi tra genitori e bambini, come il programma di marzo 2026.", sito: "https://comune.livorno.it/it/vivere/la-ruzzeria", festa: false },
      { nome: "Teatro Goldoni – laboratori per bambini e ragazzi", zona: "Livorno, via Goldoni 83", tipo: "teatro con laboratori per bambini e ragazzi", descrizione: "Il teatro storico di Livorno, con la stagione di opera, prosa e concerti. Ogni anno organizza laboratori di teatro per i 6-10 anni e per i ragazzi dagli 11 ai 14, il lunedì e il giovedì pomeriggio: quelli del 2026/27 sono partiti il 28 settembre 2026. Ha anche un coro di voci bianche.", sito: "https://www.goldoniteatro.it/", festa: false },
      { nome: "Nuovo Teatro delle Commedie – Teatro ragazzi", zona: "Livorno, via Giuseppe Maria Terreni 5", tipo: "teatro con rassegna per famiglie", descrizione: "Un teatro in centro a Livorno con una rassegna di teatro ragazzi la domenica alle 17. Nella stagione in corso ci sono spettacoli il 10, il 17, il 24 e il 31 gennaio 2027 e il 7 febbraio 2027: quello del 10 gennaio, la storia di due sorelle che litigano, è dai 4 anni in su; quello del 24 gennaio è una fiaba classica raccontata da una sola attrice, per i bambini dai 5 ai 10 anni. C'è un biglietto ridotto per i bambini fino a 12 anni e un abbonamento famiglia, per un adulto con un bambino. La prenotazione o la prevendita sono sempre consigliate, per telefono o per email.", sito: "https://nuovoteatrodellecommedie.it/", festa: false },
    ],
    faq: [
      {
        domanda: "Dove festeggio a Livorno se il tempo è brutto?",
        risposta: "L'Acquario, il Museo di Storia Naturale del Mediterraneo e Wappy a Porta a Mare sono al coperto; anche Limone nel Verde, pur essendo in campagna, ha un'aula di 120 mq riscaldata in inverno, così la festa non dipende dal meteo."
      },
      {
        domanda: "Qual è la soluzione più adatta in base all'età?",
        risposta: "L'Acquario ha formule separate per 4-6 anni e 7-12 anni, mentre il laboratorio del Museo funziona bene con i bambini che amano scoprire e costruire. Per i più grandi che vogliono muoversi, Wappy unisce playground e attrazioni come bowling e autoscontri; per i più piccoli è prezioso il giardino recintato di una fattoria didattica."
      },
      {
        domanda: "Quanto prima devo prenotare?",
        risposta: "Il prima possibile, soprattutto per sabato e domenica. Al Museo le feste si tengono solo il giovedì e la domenica da settembre a maggio e la data si concorda via email; all'Acquario serve un gruppo di almeno 12 bambini, quindi conviene contare gli invitati prima di fissare."
      },
      {
        domanda: "Come raccolgo le conferme?",
        risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»."
      }
    ]
  },
  {
    slug: "ravenna",
    citta: "Ravenna",
    aggiornata: "2026-12-20",
    rispostaBreve: "A Ravenna la festa di compleanno per bambini si fa nei parchi giochi al coperto con gonfiabili, come Neverland Park alle Bassette (700 mq, con un'area per i bimbi da 0 a 3 anni), nelle sale feste con playground in città e a Marina Romea, oppure per i più grandi con il pacchetto compleanno di Mirabilandia. Molti pacchetti arrivano a circa 20 bambini fratelli compresi: fate la lista degli invitati prima di prenotare.",
    intro: "Ravenna unisce una città raccolta e i lidi a pochi minuti, e questo si vede anche nelle feste: si sceglie tra i parchi gioco coperti della periferia, le sale feste vicino al mare e il grande parco divertimenti a Savio.",
    locali: [
      { nome: "Neverland Park", zona: "Ravenna, zona commerciale Le Bassette", tipo: "parco giochi al coperto", descrizione: "Parco giochi coperto di 700 mq con gonfiabili, labirinti, tappeti elastici, un piccolo campo da calcio e un'area dedicata ai bimbi da 0 a 3 anni. Ha una sala feste e organizza compleanni di mattina, di pomeriggio o di sera; il pacchetto comprende fino a 20 bambini, fratelli inclusi.", sito: "https://www.neverlandparkravenna.it/" },
      { nome: "Cucina Retrò", zona: "Marina Romea (Ravenna)", tipo: "sala feste con playground", descrizione: "Locale dedicato esclusivamente ai compleanni dei bambini, con sale per le feste e circa 200 mq di aree gioco, tra cui una ludoteca coperta con playground, piscina di palline e scivolo; i genitori possono seguire i bimbi dal tavolo grazie ai monitor. Il buffet è preparato in giornata dalla cucina e in stagione si gioca anche all'aperto.", sito: "https://cucinaretro.it/" },
      { nome: "L'isola di Sophie", zona: "Ravenna, via Agro Pontino", tipo: "sala feste con playground", descrizione: "Ristorante pizzeria con area giochi e sala feste in via Agro Pontino 2 a Ravenna, aperto da poco. Il PlayPark ha una struttura soft play su più livelli, uno scivolo gonfiabile, la piscina di palline e un'area baby per i più piccoli; i genitori stanno al bar o ai tavoli a due passi. Per i compleanni ci sono tre pacchetti con buffet, tutti con l'ingresso al parco per 20 bambini; la torta la porta la famiglia. La data si blocca con una caparra online. Gli orari non sono ancora pubblicati: chiedeteli al telefono.", sito: "https://lisoladisophie.it/", },
      { nome: "Mirabilandia", zona: "Savio di Ravenna", tipo: "parco divertimenti", descrizione: "Grande parco divertimenti a Savio di Ravenna. Per gruppi di almeno 10 persone c'è il pacchetto compleanno: ingresso gratuito per il festeggiato, ingresso scontato per gli invitati e pranzo al ristorante New York Deli con primo, secondo, contorno, bibita e torta di compleanno, più attrazioni e spettacoli del parco. Per gruppi fino a 9 persone si può avere la torta al ristorante, con consumazione. La festa va prenotata con almeno 4 giorni di anticipo con il modulo sul sito.", sito: "https://www.mirabilandia.it/" },
      { nome: "CerviAvventura", zona: "Cervia, via Forlanini (a circa 25 km da Ravenna)", tipo: "parco avventura con percorsi sugli alberi", descrizione: "Parco avventura dentro il Parco Naturale di Cervia, in via Forlanini a Milano Marittima, gestito dalla cooperativa Atlantide. Ha percorsi sospesi tra gli alberi per tutte le età: prima di partire un istruttore spiega come muoversi e dà imbragatura e caschetto. Si entra dai 4 anni e da un metro di altezza; servono scarpe chiuse e abiti sportivi. Apre a stagione, dalla primavera a settembre: date, orari e biglietti si controllano sulla pagina del parco.", sito: "https://shop.atlantide.net/circuito-amaparco/cerviavventura/", festa: false },
      { nome: "Ravenna Teatro - Teatro Rasi", zona: "Ravenna, Teatro Rasi (via di Roma 39)", tipo: "teatro con rassegna per famiglie", descrizione: "Ravenna Teatro ha nella Stagione dei Teatri 2026/27 un cartellone per famiglie e scuole, al Teatro Rasi di via di Roma e in altre sale della città: spettacoli la domenica pomeriggio con l'età consigliata, fino a «Flowers» per i 3-8 anni il 16 maggio 2027. Per chi ha dagli 8 anni c'è la lettura a puntate di «Pinocchio» al Ridotto del Rasi, una domenica sera al mese da novembre a marzo.", sito: "https://ravennateatro.com/", festa: false },
      { nome: "Planetario di Ravenna", zona: "Ravenna, viale Santi Baldini 4", tipo: "planetario (museo della scienza) con spettacoli per bambini", descrizione: "Il planetario comunale vicino ai Giardini Pubblici, con spettacoli sotto la cupola e serate di osservazione del cielo. Per i bambini propone appuntamenti a tema, come i piccoli laboratori di scienza dai 5 anni e le favole del cielo dai 6 anni; nel 2026 ha seguito anche l'eclissi di sole del 12 agosto. Si prenota per telefono o per email.", sito: "https://www.planetarioravenna.it/", festa: false },
    ],
    faq: [
      { domanda: "Quanti bambini posso invitare in un parco giochi al coperto?", risposta: "Dipende dal locale, ma a Ravenna è frequente un pacchetto fino a circa 20 bambini: a Neverland Park, per esempio, il conteggio comprende anche i fratelli. Fai la lista completa prima di prenotare e chiedi come vengono contati i più piccoli." },
      { domanda: "Si può festeggiare al mare anche fuori stagione?", risposta: "In buona parte dell'anno sì: a Marina Romea Cucina Retrò ha sale e aree gioco al coperto dedicate ai compleanni ed è aperto da febbraio a novembre, con il gioco all'aperto nella bella stagione. Verificate sempre date e orari con il locale prima di fissare." },
      { domanda: "Che cosa conviene per i bambini più grandi?", risposta: "Per chi ama le attrazioni c'è Mirabilandia, che offre un pacchetto compleanno per gruppi di almeno 10 persone, da prenotare almeno 3 giorni prima. Ricorda che il parco è stagionale: controlla il calendario di apertura prima di fissare la data." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "cagliari",
    citta: "Cagliari",
    aggiornata: "2027-01-01",
    rispostaBreve: "A Cagliari la festa di compleanno per bambini si fa soprattutto nelle sale feste con playground e gonfiabili, in città e nell'hinterland: a Sestu c'è una sala di circa 200 mq con uno scivolo gonfiabile alto 6 metri, a Monserrato una sala di 160 mq con un giardino di 200 mq. Le sale lavorano spesso a turni pomeridiani: fissate la data con qualche settimana d'anticipo, soprattutto per il weekend.",
    intro: "Cagliari e i comuni vicini hanno diverse sale feste pensate per i più piccoli, con playground, gonfiabili e spazi per il buffet, e alcune hanno anche un giardino per le giornate di sole. Ecco qualche indirizzo da cui partire per organizzare una festa serena, dentro la città o a pochi minuti di strada.",
    locali: [
      { nome: "Edoland", zona: "Cagliari", tipo: "sala feste con playground", descrizione: "Sala feste per bambini a Cagliari con playground gigante, gonfiabile con scivoli, trono per il taglio della torta e spazi per ogni età. Ogni festa dura 4 ore. Un'assistente di sala aiuta con bevande, buffet e ordine degli spazi e dei bagni; il catering si concorda su misura. La sala è climatizzata, con frigo, pulizie finali e smaltimento dei rifiuti compresi, e c'è un ampio parcheggio. Tra gli extra popcorn, zucchero filato e musica.", sito: "https://edoland.it/" },
      { nome: "Il Castello Incantato", zona: "Monserrato", tipo: "sala feste con playground", descrizione: "Sala feste per bambini in via Decio Mure 34 a Monserrato. Il locale di 160 mq ha zona buffet, trono per il festeggiato, playground con vasca di palline e zona discoteca. Fuori c'è un giardino di 200 mq con un grande castello gonfiabile e un tappeto elastico, una zona per i più piccoli e spazi per i genitori. Organizza compleanni e feste a tema con animatori, e l'evento si personalizza dall'animazione al buffet. La disponibilità della sala si chiede su WhatsApp.", sito: "https://ilcastelloincantatocagliari.it/" },
      { nome: "Happy", zona: "Sestu", tipo: "sala feste con playground", descrizione: "Sala feste di circa 200 mq con playground, salterello, piscina di palline e scivolo gonfiabile alto 6 metri. È attrezzata per il catering con due frigoriferi e un forno a microonde.", sito: "https://www.happysalafestesestu.com/" },
      { nome: "Teatro delle Saline", zona: "Cagliari, piazzetta Billy Sechi", tipo: "teatro per bambini", descrizione: "Teatro in piazzetta Billy Sechi 3-4, a Cagliari, gestito dalla compagnia Akròama, che da anni propone la rassegna domenicale Famiglie a Teatro. Nella primavera 2026 gli spettacoli erano la domenica alle 17, preceduti da un breve momento di racconto, con biglietti da 9,50 € intero e 7,50 € ridotto. Per l'autunno 2026 il sito ha pubblicato il programma da ottobre a dicembre: alle 17 un pre-spettacolo di circa 15 minuti, alle 17.30 lo spettacolo. Il teatro ospita anche le matinée di teatro ragazzi per le scuole.", sito: "https://www.teatrodellesaline.it/", festa: false },
      { nome: "Museo Archeologico Nazionale di Cagliari", zona: "Cagliari, piazza Arsenale 1", tipo: "museo con laboratori per famiglie", descrizione: "Museo archeologico statale in piazza Arsenale 1 a Cagliari, parte dei Musei Nazionali di Cagliari. Nell'offerta educativa 2026 ci sono laboratori pensati per la scuola primaria e per le famiglie: in uno si scopre il mosaico di età romana e ogni partecipante realizza un piccolo mosaico su legno, in un altro si cercano i reperti del museo e si chiude con un cruciverba. Nel 2026 laboratori e visite guidate sono gratuiti su prenotazione, da chiedere per email. Nel museo c'è anche un Baby Pit Stop UNICEF, uno spazio tranquillo per allattare e cambiare i più piccoli.", sito: "https://museinazionalicagliari.cultura.gov.it/", festa: false },
      { nome: "Tuttestorie – libreria per ragazzi", zona: "Cagliari, via Orlando 4", tipo: "libreria per ragazzi con laboratori", descrizione: "Una libreria per bambini e ragazzi nel centro di Cagliari che durante l'anno scolastico organizza laboratori per età, dagli 0-2 ai 6-12 anni, alcuni gratuiti. Organizza anche il festival di letteratura per ragazzi Tuttestorie: l'edizione 2026 si è tenuta dal 7 all'11 ottobre.", sito: "https://www.tuttestorie.it/", festa: false },
      { nome: "Cada Die Teatro – La Vetreria", zona: "Pirri (Cagliari), via Italia 63", tipo: "teatro per bambini e ragazzi con scuola di teatro", descrizione: "Cada Die Teatro lavora al Teatro La Vetreria di Pirri, a Cagliari. La sua Scuola d'Arti Sceniche ha corsi per bambini e ragazzi: per l'anno 2026/2027 un laboratorio di gioco, corpo e voce per i 6-10 anni il mercoledì pomeriggio e «Il gioco del Teatro» per i 10-14 anni il martedì. La compagnia cura anche «Capitani Coraggiosi», la stagione di teatro dedicata all'infanzia e alla gioventù, che nel 2026 ha avuto spettacoli a gennaio e febbraio. Posti, quote e iscrizioni si chiedono al teatro.", sito: "https://www.cadadieteatro.com/", festa: false },
      { nome: "Il Planetario de L'Unione Sarda", zona: "Cagliari, piazza L'Unione Sarda (ingresso viale dei Giornalisti 28)", tipo: "planetario con spettacoli scientifici, laboratori per bambini e feste di compleanno", descrizione: "Un planetario in piazza L'Unione Sarda, a Cagliari, con due sale: la Sala Universo, con quattro schermi, dove si fanno i laboratori e i corsi, e la Sala Planetario con il cielo stellato. Tutti gli spettacoli sono commentati dal vivo da un divulgatore scientifico; nel programma del mese una stella segna gli spettacoli pensati per i bambini e un cerchio scuro i laboratori per bambini, e ci sono anche le osservazioni del cielo. Su prenotazione apre tutti i giorni per gruppi di almeno 15 persone, scuole e feste di compleanno, con spettacoli personalizzati. Per i bambini dai 6 ai 12 anni c'è il corso «Il Piccolo Astronomo», tenuto dal direttore del planetario: quattro lezioni con un adulto accompagnatore, l'ultima all'aperto con il telescopio, al massimo 20 bambini. L'edizione di Natale è partita lunedì 28 dicembre 2026 e finisce a gennaio 2027; la quota era di 210 euro con un telescopio compreso, o di 90 euro senza. Per informazioni e prenotazioni si chiama o si scrive al planetario; le iscrizioni ai corsi si fanno con il modulo sul sito.", sito: "http://www.planetariounionesarda.it/" },
    ],
    faq: [
      { domanda: "Meglio una sala in città o nell'hinterland?", risposta: "Dipende da dove abitano gli invitati: in città c'è per esempio Edoland, mentre a Monserrato e Sestu si trovano spazi ampi con playground e gonfiabili. Guardate soprattutto il parcheggio e i tempi di strada per le famiglie." },
      { domanda: "Ci sono sale con uno spazio all'aperto?", risposta: "Sì: Il Castello Incantato a Monserrato ha un giardino di 200 mq con castello gonfiabile e tappeto elastico. Con il clima di Cagliari uno spazio esterno è prezioso da primavera all'autunno, ma chiedete sempre cosa succede in caso di maltempo." },
      { domanda: "Posso portare il mio buffet?", risposta: "Molte sale sono attrezzate per accogliere il catering: Happy a Sestu, per esempio, mette a disposizione frigoriferi e microonde. Le regole su cibo, torta e bevande cambiano da sala a sala, quindi chiedetele al momento della prenotazione." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "foggia",
    citta: "Foggia",
    aggiornata: "2026-12-30",
    rispostaBreve: "A Foggia la festa di compleanno per bambini si fa soprattutto nelle ludoteche con sala feste di città, oppure in spazi con giardino come l'Officina del Gioco, che ha 1000 mq all'aperto con gonfiabili e aree salto. Ogni ludoteca ha le sue regole (in una l'area giochi è fino ai 9 anni): chiedete subito quanti bambini comprende la formula e prenotate con largo anticipo.",
    intro: "Foggia ha una rete vivace di ludoteche di quartiere che d'inverno diventano il punto di riferimento per i compleanni dei più piccoli. Con la bella stagione, invece, si cercano spazi con giardino dove i bambini possano correre e saltare all'aperto.",
    locali: [
      { nome: "Ludoteca I Sogni di Luca", zona: "Foggia, via Paolo Telesforo", tipo: "ludoteca e sala feste", descrizione: "Ludoteca in via Paolo Telesforo 76, a Foggia, con giochi moderni e tradizionali, laboratori artistici e percorsi di avventura. Organizza feste di compleanno il pomeriggio, la sera e la domenica mattina: i pacchetti della sala comprendono 15 bambini, buffet merenda per 40 persone tra grandi e piccoli e la torta. Su richiesta ci sono allestimento personalizzato sul tema scelto, animazione, trucca bimbi, scatola regalo per i bambini e angolo dolci. Si prenota dal sito, per telefono, su WhatsApp o sui social.", sito: "https://ludotecaisognidiluca.it/" },
      { nome: "La Città dei Giochi", zona: "Foggia, viale Manfredi", tipo: "ludoteca e sala feste", descrizione: "Si presenta come sala feste dedicata ai bambini e alle loro famiglie, con compleanni, spazi per il gioco libero e laboratori creativi. Le formule più complete includono la sala per due ore, animazione e buffet.", sito: "https://lacittadeigiochi.it/" },
      { nome: "L'Officina del Gioco (As.So.Ri.)", zona: "Foggia, via Benedetto Biagi", tipo: "ludoteca e sala feste", descrizione: "Ludoteca con un giardino di 1000 mq all'aperto con giochi, aree salto e gonfiabili, dove si organizzano feste personalizzate con allestimento e catering. Per i più grandi c'è un formato a parte con arena laser, sfide di ballo e calcetto al coperto.", sito: "https://asdassoriets.it/officina-del-gioco/" },
      { nome: "Biblioteca dei Ragazzi – la Magna Capitana", zona: "Foggia, biblioteca regionale la Magna Capitana (viale Michelangelo 1)", tipo: "biblioteca per bambini e ragazzi", descrizione: "La Biblioteca dei Ragazzi è la sezione per bambini e ragazzi della biblioteca regionale la Magna Capitana di Foggia, che ha riaperto la sede di viale Michelangelo il 1° settembre 2026. I bambini e i genitori scelgono i libri dagli scaffali insieme a un bibliotecario, e la prenotazione è obbligatoria. Durante l'anno ci sono letture e laboratori gratuiti con prenotazione: nell'estate 2026, per esempio, la rassegna «Aperto per ferie» dal 20 giugno al 18 luglio, e alla riapertura di settembre 2026 le storie del «Carretto delle storie» e le letture in più lingue del progetto MammaLingua. La biblioteca organizza anche il Buck Festival di letteratura per ragazzi, la cui 16ª edizione era in preparazione nel giugno 2026.", sito: "https://lamagnacapitana.regione.puglia.it/SebinaOpac/.do?sysb=ragazzi", festa: false },
      { nome: "Teatro dei Limoni", zona: "Foggia, via Giardino 21", tipo: "teatro con rassegna per famiglie", descrizione: "Teatro indipendente di Foggia con una stagione serale e una per le famiglie: nella stagione 2026/27 ci sono fiabe e storie per i più piccoli, come «La gatta con gli stivali» dal 5 all'8 dicembre 2026 e «Viaggio nel paese delle meraviglie» dal 2 al 6 gennaio 2027. Tiene anche laboratori di teatro per i 6-10 e gli 11-13 anni. Agli spettacoli si entra con la tessera annuale da socio.", sito: "https://www.teatrodeilimoni.it/", festa: false },
      { nome: "Piccolo Teatro Impertinente", zona: "Foggia, via Castiglione 49", tipo: "teatro con rassegna per famiglie", descrizione: "Il teatro della Piccola Compagnia Impertinente. La stagione di teatro per le famiglie 2026/27 ha spettacoli nel fine settimana per età diverse: il 20 e 21 febbraio 2027 uno di teatro di carta adatto già da 1 anno, il 20 e 21 marzo 2027 uno sulla scienza dai 6 anni, il 17 e 18 aprile 2027 uno spettacolo-laboratorio dagli 8 anni; a dicembre e per l'Epifania c'è stato uno spettacolo-laboratorio dai 4 anni. Dopo lo spettacolo c'è la merenda offerta. La compagnia tiene anche il laboratorio di teatro «I bambini fanno storie», stagione 2026/27: per i 3-5 anni il giovedì dalle 16 alle 17.30, per i 6-11 anni un pomeriggio a settimana dalle 17 alle 19 oppure il sabato mattina dalle 10 alle 12. Orari degli spettacoli e prezzi si chiedono al teatro.", sito: "https://piccolacompagniaimpertinente.com/", festa: false },
    ],
    faq: [
      { domanda: "Dove fare una festa di compleanno per bambini a Foggia?", risposta: "Le scelte più comuni sono le ludoteche con sala feste in città, ad esempio in via Paolo Telesforo e in viale Manfredi. Se la festa è nella bella stagione, l'Officina del Gioco in via Benedetto Biagi ha un ampio giardino con gonfiabili." },
      { domanda: "Fino a che età vanno bene le ludoteche di Foggia?", risposta: "Dipende dal locale: ai Sogni di Luca, per esempio, l'area giochi è riservata ai bambini fino ai 9 anni. Per i più grandi alcune strutture propongono formati dedicati, come l'arena laser e il calcetto al coperto dell'Officina del Gioco." },
      { domanda: "Cosa chiedere prima di prenotare la sala?", risposta: "Quanti bambini sono compresi nella formula e come si contano quelli in più, cosa include il buffet (e se è pensato anche per gli adulti), quanto dura la festa e se l'allestimento a tema è compreso. Meglio fissare la data con qualche settimana di anticipo, soprattutto nei fine settimana." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "rimini",
    citta: "Rimini",
    aggiornata: "2026-12-29",
    rispostaBreve: "A Rimini la festa di compleanno per bambini si fa soprattutto nelle ludoteche con sala feste e nei parchi giochi al coperto tra Marina Centro e Viserba, mentre nei dintorni ci sono un bowling con play park a Cerasolo di Coriano e un parco giochi all'aperto a Igea Marina. Molte formule durano circa tre ore: Tiny Rimini propone pacchetti fino a 20 bambini, Chibia ha uno spazio coperto di circa 1000 mq con un'area baby per i bimbi da 0 a 3 anni. Prenota con qualche settimana di anticipo, soprattutto per il weekend, e chiedi subito cosa è compreso tra buffet, torta e animazione.",
    intro: "Rimini non è solo spiaggia d'estate: tutto l'anno ci sono spazi pensati per far festa con i bambini, dalle ludoteche vicino al mare ai grandi parchi gonfiabili al coperto. E se cerchi qualcosa di diverso, a pochi chilometri trovi anche bowling e parchi giochi all'aperto nei comuni vicini.",
    locali: [
      { nome: "Tiny Rimini", zona: "Rimini, Marina Centro", tipo: "ludoteca e sala feste", descrizione: "Ludoteca e spazio feste a Marina Centro, in viale Flavio Gioia, vicino al lungomare e alla pista ciclabile, con laboratori e bar interno. Ogni festa dura tre ore e gli adulti accompagnatori entrano gratis. Le formule vanno dal solo spazio con accesso ai giochi, alla formula con buffet e bevande, fino alla festa completa con allestimento per un massimo di 20 bambini; c'è anche la sala riservata solo a una festa. A parte si aggiungono animazione di due ore, truccabimbi, baby dance, magia e torte a tema.", sito: "https://www.tinyriminikids.it/" },
      { nome: "Chibia Parco Giochi", zona: "Rimini, Viserba", tipo: "parco giochi al coperto", descrizione: "Area coperta di circa 1000 mq con gonfiabili, uno scivolo alto 7 metri, percorsi a ostacoli e un'area baby recintata per i bimbi da 0 a 3 anni. Per le feste allestisce uno spazio dedicato, prepara il buffet e include l'accesso a tutti i giochi del parco.", sito: "https://www.chibiaparcogiochirimini.it/" },
      { nome: "Bowling Seventies", zona: "Cerasolo (Coriano)", tipo: "sala feste con playground", descrizione: "Centro divertimenti a Cerasolo (Coriano), vicino a Rimini, aperto dal 1970: 9 piste da bowling, biliardo, sala giochi, cocktail bar e cucina. Per i bambini c'è il Play Park, area morbida con scivoli, gonfiabili e labirinti, e lo short bowling con piste corte e palle leggere dai 4 anni. I pacchetti compleanno sono divisi per età (0-6, 7-10 e 11-17 anni) e comprendono decorazioni, buffet, animatori, il nome del festeggiato sullo schermo della pista e la torta della pasticceria interna. Il truccabimbi è a richiesta.", sito: "https://bowling-seventies.com/" },
      { nome: "Parcogiochi Paperopolis", zona: "Igea Marina (Bellaria Igea Marina)", tipo: "parco divertimenti", descrizione: "Parco giochi all'aperto nato negli anni Settanta in viale Ennio a Igea Marina, vicino al mare, con parcheggio nelle vicinanze. Ci sono reti e tappeti elastici, gonfiabili, autoscontri, due circuiti go-kart, bumper boats, trenino, minigolf, sala giochi e giro in pony. Le feste di compleanno durano tre ore, al pomeriggio sotto il pergolato o sul prato, oppure di sera da concordare; si può scegliere la festa fai da te o quella allestita dal parco, con molti extra. Da metà marzo apre su prenotazione per le feste, d'estate anche la sera.", sito: "https://paperopolis.it/" },
      { nome: "Aquafan", zona: "Riccione, a pochi chilometri da Rimini", tipo: "parco acquatico", descrizione: "Grande parco acquatico di Riccione, aperto d'estate dalle 10 alle 18.30. Per i più piccoli, fino a 1,40 m di altezza, ci sono la piscina dell'Elefante, con l'acqua alta al massimo 50 cm e tre mini scivoli adatti anche a 3–4 anni, e l'Antarctic Baby Beach con due mini scivoli; c'è anche un'area pic-nic. Nel 2026 i bambini fino a 100 cm entravano gratis e i biglietti online costavano meno che alle casse. Ombrelloni e lettini si noleggiano, anche online. Giorni di apertura e orari sono nel calendario del parco.", sito: "https://www.aquafan.it/", festa: false },
      { nome: "Oltremare", zona: "Riccione, viale Ascoli Piceno 6", tipo: "parco tematico con animali e feste di compleanno", descrizione: "Parco tematico di Riccione dedicato alla natura e agli animali, riaperto nel 2026 come «Oltremare 2.0» giovedì 2 aprile. Il cuore della visita sono gli incontri dal vivo con i delfini (Dolphins World), i rapaci (Raptors World) e i pappagalli (Parrots World); le dimostrazioni con i delfini sono comprese nel biglietto, mentre la foto con i delfini si paga a parte. Nel 2026 il parco è aperto tutti i giorni dal 2 aprile al 13 settembre, poi la domenica di ottobre, il 31 ottobre e l'1 novembre e dal 5 all'8 dicembre; l'orario ordinario è dalle 10 alle 17.30. Il sabato e la domenica organizza compleanni per bambini dai 4 agli 11 anni, con almeno 15 bambini e una sala riservata dalle 15 alle 18. Calendario, orari e prezzi vanno controllati sul sito prima di andare.", sito: "https://www.oltremare.org/" },
      { nome: "Sciroppo di teatro – Teatro degli Atti", zona: "Rimini, via Cairoli 42 (Teatro degli Atti)", tipo: "teatro per famiglie", descrizione: "La rassegna per famiglie del Teatro Galli, con spettacoli la domenica al Teatro degli Atti per bambini dai 4 anni. Per la stagione 2026/27 sono annunciate tre date: 21 febbraio, 21 marzo e 4 aprile 2027. I pediatri distribuiscono buoni per il biglietto ridotto.", sito: "https://teatrogalli.it/", festa: false },
      { nome: "Museo della Città «Luigi Tonini»", zona: "Rimini, via Luigi Tonini 1", tipo: "museo con laboratori per bambini", descrizione: "Il museo civico di Rimini, nel centro storico. Domenica 22 novembre 2026, per il Festival del Mondo Antico, ha ospitato due laboratori per bambini: uno al mattino per i 3-7 anni e uno al pomeriggio, da piccoli detective nel Rinascimento, per i 5-8 anni, tutti e due gratuiti e su prenotazione. Le visite guidate per il pubblico si prenotano online. Il museo non ha un calendario fisso per le famiglie: i laboratori arrivano con i festival e le giornate speciali, e conviene guardare le notizie del Comune prima di andare.", sito: "https://www.museicomunalirimini.it/", festa: false },
    ],
    faq: [
      { domanda: "Qual è il posto giusto in base all'età?", risposta: "Per i più piccoli funzionano bene i parchi giochi al coperto con un'area baby dedicata, come quello di Viserba con lo spazio per i bimbi da 0 a 3 anni. Dai 4–5 anni in su piacciono gonfiabili e short bowling, mentre per i ragazzi più grandi alcuni locali propongono pacchetti teen con bowling o biliardo." },
      { domanda: "Cosa è compreso di solito nel pacchetto festa?", risposta: "Dipende dalla formula: alcuni spazi offrono solo la sala e i giochi, e buffet, torta e decorazioni li porti tu; altri includono buffet, bevande, allestimento e animazione. Prima di prenotare chiedi sempre per quanti bambini vale il pacchetto, quanto dura e se lo spazio è riservato solo a voi." },
      { domanda: "Quanto prima conviene prenotare?", risposta: "Per il sabato e la domenica è meglio muoversi con qualche settimana di anticipo, perché le fasce del pomeriggio sono le più richieste. Se hai una data fissa, blocca prima il locale e poi manda gli inviti." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "salerno",
    citta: "Salerno",
    aggiornata: "2026-12-30",
    rispostaBreve: "A Salerno la festa di compleanno per bambini si fa soprattutto in ludoteche con sala feste e playground al coperto, tra il centro e la zona orientale della città. Il Dipark, per esempio, ha un playground diviso in due aree separate (1–4 e 5–11 anni) e cinque sale attrezzate per le feste, e Marachella in centro ha un parco giochi coperto e una sala per le feste a tema. Prenota con qualche settimana di anticipo, soprattutto per il weekend, e chiedi sempre cosa è compreso nella formula.",
    intro: "Salerno è una città a misura di famiglia, dove tra il lungomare e i quartieri più nuovi non mancano spazi coperti pensati per far giocare i bambini anche quando il tempo non aiuta. Ecco i posti da cui partire per una festa al coperto, dai più piccoli fino ai ragazzi.",
    locali: [
      { nome: "Dipark", zona: "Salerno, zona orientale", tipo: "ludoteca e sala feste", descrizione: "Centro gioco al coperto in viale Antonio Bandiera, a Salerno, su due piani climatizzati per 1200 mq. Ha un playground su tre livelli con scivoli, reti, tunnel e pareti di roccia, con aree separate per 1-4 e 5-11 anni, uno spazio relax per i genitori, una caffetteria e due parcheggi, uno gratuito. È aperto tutti i pomeriggi senza prenotazione, con tariffa a tempo. Per i compleanni ci sono sale dedicate, animazione, spettacoli dal vivo e oltre 20 feste a tema, e c'è anche una sala spettacoli.", sito: "https://www.dipark.it/" },
      { nome: "Marachella", zona: "Salerno, centro", tipo: "ludoteca e sala feste", descrizione: "Nido e ludoteca nel centro di Salerno con un parco giochi al coperto interamente rivestito per la sicurezza dei più piccoli e una sala feste per compleanni e feste a tema. Il servizio di ludoteca accoglie bambini dai 5 ai 12 anni.", sito: "https://www.marachellaludoteca.it" },
      { nome: "Isola Verde Acquapark", zona: "Pontecagnano Faiano, via Lago Trasimeno, a pochi chilometri da Salerno", tipo: "parco acquatico", descrizione: "Un parco acquatico a Pontecagnano Faiano. Per i più piccoli ci sono la nave dei pirati, il vulcano, il fungo e il castello dei bambini, e dal 2025 un'area tutta per loro con scivoli, giochi d'acqua, piscine basse, pavimento antiscivolo e punti d'ombra. Per i grandi ci sono gli scivoli veloci e quello a più piste; per riposarsi il fiume lento, gli idromassaggi e l'acquagym. Nel 2026 il parco ha rinnovato due dei suoi scivoli. Ci sono self-service, bar, animazione, parcheggio custodito, spogliatoi, docce e infermeria. La cuffia è obbligatoria, non si prenota (i gruppi avvisano una settimana prima) e in caso di maltempo il biglietto non viene rimborsato. È un parco estivo: date di apertura, orari e tariffe della stagione si controllano sul sito prima di partire.", sito: "https://www.acquaparkisolaverde.it/", festa: false },
    ],
    faq: [
      { domanda: "Che tipo di locale scelgo in base all'età?", risposta: "Per i bambini fino a 10–11 anni le ludoteche con playground sono la scelta più comoda: al Dipark, per esempio, piccoli e grandi giocano in aree separate. Marachella accoglie in ludoteca i bambini dai 5 ai 12 anni: chiedete sempre fino a che età è pensata la formula festa." },
      { domanda: "Si può fare la festa a casa con l'animazione di una ludoteca?", risposta: "Sì, alcune strutture lo prevedono: il Dipark, ad esempio, propone anche feste a domicilio con animazione e laboratori creativi. Chiedi in anticipo di quanto spazio hanno bisogno gli animatori e cosa portano loro." },
      { domanda: "Con quanto anticipo conviene prenotare?", risposta: "Per sabato e domenica meglio muoversi con qualche settimana di anticipo, perché le sale feste si riempiono presto. Prima di confermare chiedi quanti bambini sono previsti nella formula, quanto dura la festa e se torta e merenda sono comprese." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "ferrara",
    citta: "Ferrara",
    aggiornata: "2026-12-29",
    rispostaBreve: "A Ferrara una festa di compleanno per bambini si organizza soprattutto in ludoteche e sale feste di quartiere, e nei parchi giochi al coperto. Per esempio, la sala del Bosco delle Meraviglie in via dell'Aeroporto ospita circa 60 persone tra adulti e bambini per 4 ore in esclusiva, mentre alla Nuova Darsena ha aperto nel 2026 Youngo, con sale riservate per le feste. Per i fine settimana conviene prenotare con largo anticipo e chiedere sempre cosa è incluso: animazione, gonfiabili e buffet spesso si aggiungono a parte.",
    intro: "Ferrara è una città a misura di bambino, raccolta e pianeggiante, dove spostarsi tra un quartiere e l'altro è semplice anche con tanti piccoli invitati. Per i compleanni si può scegliere tra ludoteche con sala feste, parchi giochi coperti con gonfiabili e il nuovo spazio giochi della Nuova Darsena.",
    locali: [
      { nome: "Il Bosco delle Meraviglie", zona: "Ferrara, via dell'Aeroporto", tipo: "ludoteca e sala feste", descrizione: "Ludoteca con sala compleanni pensata per bambini da 1 a 10 anni, allestita a tema bosco con giochi e tappetone morbido. La sala si affitta in esclusiva per 4 ore e accoglie circa 60 persone tra adulti e bambini, con tavoli buffet e bagno con fasciatoio.", sito: "https://www.boscomeraviglie.it/" },
      { nome: "Youngo Nuova Darsena", zona: "Ferrara, centro commerciale Nuova Darsena (via Darsena)", tipo: "sala feste con playground", descrizione: "Sala giochi dentro il centro commerciale Nuova Darsena, in via Darsena 73 a Ferrara. Ha videogiochi arcade (corse, basket, air hockey, simulatori) e un playground per i più piccoli con scivoli, tunnel, palline e percorsi. Per i compleanni ci sono sale ampie e personalizzabili, con spazio festa riservato, accesso alle attrazioni, servizi inclusi e assistenza dello staff; la brochure delle feste si scarica dal sito. Aperto tutti i giorni dalle 11, sabato e festivi dalle 10, fino alle 21.", sito: "https://youngoshop.it/portfolios/nuova-darsena-ferrara/" },
      { nome: "Baby Park Happy Days", zona: "Ferrara, via del Commercio", tipo: "parco giochi al coperto", descrizione: "Centro ricreativo al coperto in via del Commercio 77 a Ferrara, gestito da un'associazione culturale. Ci sono gonfiabili, saltarelli, un playground e un campetto da calcio. Organizza feste a tema e compleanni, oltre a baby shower e comunioni, con animatori. Tra i servizi extra ci sono truccabimbi, buffet e travestimenti. Il sito indica l'apertura dalle 15:30; la disponibilità della sala si verifica con il modulo del sito o al telefono.", sito: "https://babyparkhappydays.it/" },
      { nome: "Teatro Comunale di Ferrara", zona: "Ferrara, corso Martiri della Libertà", tipo: "teatro per bambini", descrizione: "Il teatro comunale di Ferrara, in corso Martiri della Libertà, ha una stagione di Teatro Ragazzi con spettacoli per le scuole e una rassegna domenicale per le famiglie. Nella stagione 2026/27 gli spettacoli per famiglie sono la domenica alle 16.30, con biglietto ridotto fino ai 14 anni; alcune recite si tengono nella Sala Estense. Ogni spettacolo indica l'età consigliata: quello di Natale del 13 dicembre 2026, per esempio, è pensato per i 5-10 anni.", sito: "https://www.teatrocomunaleferrara.it/", festa: false },
      { nome: "Palazzo dei Diamanti", zona: "Ferrara, centro (Palazzo dei Diamanti)", tipo: "museo con laboratori per bambini", descrizione: "Palazzo dei Diamanti è la sede delle grandi mostre d'arte di Ferrara. Per la mostra «Da Monet a Van Gogh a Kandinsky», aperta dal 19 settembre 2026 al 10 gennaio 2027, c'è un programma per scuole e famiglie: «Dentro lo sguardo» è una visita animata con laboratorio per famiglie con bambini dai 6 agli 11 anni, nelle sale e sulla passerella sul giardino, con kit su luce, movimento, colore e forma. Per i ragazzi dai 12 ai 15 anni c'è un percorso a parte, che per la mostra 2026/2027 costa 7 euro con ingresso gratuito, mentre gli adulti accompagnatori pagano il biglietto ridotto di 14 euro. Durante la mostra 2026/2027 il palazzo è aperto tutti i giorni dalle 9.30 alle 19.30; conviene comprare il biglietto online.", sito: "https://www.palazzodiamanti.it/", festa: false },
      { nome: "Teatro Nucleo - Teatro Julio Cortázar", zona: "Ferrara, Pontelagoscuro (via della Ricostruzione 40)", tipo: "teatro con rassegna per famiglie", descrizione: "Compagnia storica di Ferrara che gestisce il Teatro Julio Cortázar a Pontelagoscuro e organizza la stagione Totem. Il programma «Totem Kids» ha spettacoli al mattino per le scuole e al pomeriggio per le famiglie, come «Bob & Singer: Salviamo il Natale!» per i 3-8 anni il 4 e 5 dicembre 2026. I bambini sotto i 6 anni entrano gratis.", sito: "https://www.teatronucleo.org/", festa: false },
      { nome: "Nuova Terraviva", zona: "Ferrara, via delle Erbe 29", tipo: "spazi all'aperto con orti, animali e compleanni nella natura", descrizione: "Un pezzo di campagna a due passi dal centro storico: l'associazione cura l'area verde comunale di via delle Erbe, con gli orti e gli animali. Per i compleanni dei bambini propone giochi di gruppo e giochi di una volta, le fiabe, il ponte tibetano, la casetta sull'albero e un cammino con le lanterne. I campi estivi del 2026 sono andati dall'8 giugno all'11 settembre, dal lunedì al venerdì, per i bambini dai 3 ai 13 anni: orto, cura degli animali e laboratori di acquerello, creta, lana, falegnameria e cucina. Nel 2026 una settimana costava 150 euro per i 6-13 anni e 160 per i 3-5 anni, con pranzo e merenda. Si fanno anche battesimi, comunioni e cresime.", sito: "https://www.nuovaterraviva.org/" },
    ],
    faq: [
      { domanda: "Quali sono i posti più adatti per una festa di compleanno per bambini a Ferrara?", risposta: "Dipende dall'età: per i più piccoli funzionano bene le ludoteche con sala feste, per chi ha voglia di muoversi i parchi giochi al coperto con gonfiabili, e per i più grandi gli spazi con videogiochi e sale riservate come quello alla Nuova Darsena." },
      { domanda: "Con quanto anticipo conviene prenotare la sala?", risposta: "Per sabato e domenica è meglio muoversi con qualche settimana di anticipo, soprattutto nei mesi freddi, quando le sale al chiuso sono le più richieste. Nei giorni feriali di solito c'è più disponibilità." },
      { domanda: "Cosa conviene chiedere prima di confermare la festa?", risposta: "Quante ore dura l'affitto, quante persone può ospitare lo spazio, se animazione, gonfiabili e buffet sono inclusi o a parte, se si possono portare torta e cibo da casa e se c'è parcheggio vicino per le famiglie." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "latina",
    citta: "Latina",
    aggiornata: "2026-11-15",
    rispostaBreve: "A Latina la festa di compleanno per bambini si fa soprattutto nei parchi giochi al coperto con gonfiabili e trampolini, nelle ludoteche con sala feste del centro e, con la bella stagione, negli spazi verdi dei borghi come Borgo Bainsizza. Ci sono anche formule di nicchia, come le feste a tema moda e spa dai 5 ai 12 anni, o pacchetti con area riservata in esclusiva e torta inclusa. Per le feste nel fine settimana conviene prenotare con qualche settimana di anticipo e chiedere subito cosa comprende il pacchetto (buffet, animazione, aree incluse nel gioco libero).",
    intro: "Latina è una città giovane e a misura di famiglia, dove tra centro, borghi e litorale non mancano gli spazi pensati per far festa con i più piccoli. Si va dai grandi parchi giochi al coperto, perfetti nei mesi freddi, ai giardini e alle piscine della campagna pontina per le feste all'aperto.",
    locali: [
      { nome: "Crazy Park", zona: "Latina, via Coletta", tipo: "parco giochi al coperto", descrizione: "Parco giochi al coperto in via Coletta a Latina, con un'area gonfiabili per i bambini, un trampoline park dai 6 anni in su e una zona di realtà virtuale. C'è un'area food con bar, fasciatoio e guardaroba. Il pacchetto compleanno comprende un'area in esclusiva con assistenza, tovagliato colorato, torta scenografica e gioco libero nell'area comune, escluso il trampoline park. Su richiesta si aggiungono animazione, truccabimbi, magia, zucchero filato e popcorn. Giorni e orari di apertura escono ogni settimana sul profilo Instagram.", sito: "https://www.crazypark.it/" },
      { nome: "Tutti Giù per Terra", zona: "Latina, via dei Marruccini", tipo: "ludoteca e sala feste", descrizione: "Associazione con ludoteca che affitta una sala per i compleanni dei bambini, personalizzabile con tema, decorazioni e animazione. Organizza anche feste a tema con giochi gonfiabili e teatrini.", sito: "https://www.ludotecatuttigiuperterra.com/" },
      { nome: "Angolo Verde Mini Park", zona: "Borgo Bainsizza (Latina)", tipo: "sala feste con playground", descrizione: "Azienda agrituristica a Borgo Bainsizza, alle porte di Latina, aperta dal 2007: 10.000 m² di verde con tavoli all'ombra, barbecue, una zona giochi recintata per i bambini, piscina all'aperto e due campi da beach volley. Le feste si fanno nel parco, a bordo piscina o, d'inverno, nella sala interna di 100 m² con veranda di 50 m², che ha già tavoli, sedie e frigoriferi. Ci sono buffet pronti in tre misure. La piscina apre da giugno a settembre; da ottobre a maggio si va su prenotazione.", sito: "https://www.miniparklangoloverde.it/" },
      { nome: "La Petite", zona: "Latina, via Garigliano", tipo: "sala feste", descrizione: "Sala feste e kids spa a Latina, in via Garigliano, pensata per le feste delle bambine con le amiche. Le formule si chiamano Rituel, Petit e Super: kimono, maschera allo yogurt, skin care e pedicure per bambine, momento dance, angolo tisane e biscotti; nelle formule più ricche ci sono anche il make-up, la sfilata con abiti e accessori e la merenda. La festa dura 2 o 3 ore, in sala esclusiva, con invito digitale e foto ricordo. Ci sono anche momenti di relax con la mamma o la migliore amica. Si prenota su WhatsApp.", sito: "https://www.lapetite.it/" },
      { nome: "Indiana Park Latina", zona: "Latina, strada Cerasella", tipo: "parco avventura con percorsi sugli alberi", descrizione: "Parco avventura alle porte di Latina, aperto nei fine settimana. Ha sette percorsi sugli alberi, divisi per colore in base all'età: IndianaKid è pensato per i bambini da 2 a 6 anni circa. Oltre ai percorsi ci sono il tiro con l'arco e una pista per la mountain bike. Per gruppi e compleanni si chiede direttamente al parco.", festa: false },
    ],
    faq: [
      { domanda: "Dove si può fare una festa di compleanno al chiuso a Latina?", risposta: "Le scelte più comuni sono i parchi giochi al coperto con gonfiabili, trampolini e aree riservate per la festa, oppure le ludoteche con sala in affitto, che spesso includono anche animazione e decorazioni a tema. Sono le soluzioni più comode tra l'autunno e la primavera, quando il meteo è incerto." },
      { domanda: "Si può festeggiare all'aperto?", risposta: "Sì: nella campagna intorno a Latina, ad esempio a Borgo Bainsizza, ci sono strutture con prati, parco giochi, barbecue e piscina, che in genere hanno anche una sala interna di riserva. È una buona idea per le feste di fine primavera e d'estate, magari con un piano B al coperto." },
      { domanda: "Cosa conviene chiedere prima di prenotare?", risposta: "Chiedi quante ore dura la festa, se l'area è riservata solo al vostro gruppo, quali giochi sono inclusi nel gioco libero e cosa comprende il pacchetto tra torta, buffet e animazione. Verifica anche quanto tempo c'è per allestire se porti il rinfresco da casa." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "monza",
    citta: "Monza",
    aggiornata: "2026-12-27",
    rispostaBreve: "A Monza la festa di compleanno per bambini si fa nelle sale dei centri sportivi in città; appena fuori città ci sono il trampoline park di Lissone, i parchi giochi al coperto di Bellusco e la fattoria di Concorezzo. Qualche esempio: il trampoline park di Lissone ha 1.200 m² con un'area feste riservata, mentre il parco al coperto di Bellusco offre 650 m² di gioco per bambini da 0 a 12 anni e un'area party di 150 m² divisa in salette. Prenota con anticipo i weekend d'autunno e d'inverno, quando le feste si spostano al chiuso, e metti i calzini antiscivolo nello zaino.",
    intro: "Monza unisce il verde del Parco e della Villa Reale a una Brianza ricca di spazi pensati per i bambini, tutti a pochi minuti d'auto. Per la festa si può restare in città oppure spostarsi nei comuni vicini, scegliendo tra gioco libero, salti, natura e animali.",
    locali: [
      { nome: "Sport Village Monza", zona: "Monza (zona Binario 7)", tipo: "sala feste", descrizione: "Centro sportivo che affitta per le feste la Sala Arancio, 170 m² con parquet e aria condizionata, e in primavera ed estate un giardino attrezzato con salottini e gazebo. Su richiesta propone allestimenti a tema con un partner.", sito: "https://www.sportvillagemonza.it/" },
      { nome: "Space Jump", zona: "Lissone", tipo: "trampoline park", descrizione: "Trampoline park di 1.200 mq a Lissone, in via Cimabue 41. Ci sono trampolini elastici, ostacoli e altre attrazioni, divisi tra la Space Zone dai 5 anni in su e il Baby Space da 1 a 5 anni. Per i compleanni c'è un'area feste accanto ai giochi, modulabile e senza un numero minimo di invitati, e la sala Space Party da avere in esclusiva, con bagno riservato. Per entrare non serve prenotare, ma le calze antiscivolo sono obbligatorie. C'è un bar con caffetteria per i genitori.", sito: "https://www.spacejump.it/" },
      { nome: "La Foresta Incantata", zona: "Bellusco", tipo: "parco giochi al coperto", descrizione: "Parco giochi al coperto a tema foresta a Bellusco, per bambini da 0 a 12 anni, con 650 mq di gioco: scivoli, tunnel, gonfiabili, piscina di palline, aree morbide e percorsi avventura. Per le feste ci sono salette private, con formule fai da te o tutto incluso con pizza, focaccia e bevande; la torta si può ordinare, e quella da casa richiede il servizio taglio a pagamento. Ci sono anche serate con pizza e animazione. Ambiente climatizzato, bar e area relax per i genitori.", sito: "https://laforestaincantataparcogiochi.com/" },
      { nome: "La Camilla", zona: "Concorezzo", tipo: "fattoria didattica, spazi all'aperto", descrizione: "Agriturismo a Concorezzo, in Brianza, con un parco di oltre 70.000 mq, una fattoria, orti, frutteti e due laghetti. Per le feste di compleanno dei bambini ci sono sale riservate e il giardino: il buffet ha panini farciti, pizzette, succhi e dolci, e la torta si personalizza col pasticcere. All'aperto si fanno giochi di gruppo e si vanno a vedere gli animali della fattoria, come tartarughe, papere, conigli e cavalli. Il Giardino di Pietro ha anche una casetta gioco per i bambini.", sito: "https://www.lacamilla.it/" },
      { nome: "Acquaworld", zona: "Concorezzo, a pochi minuti da Monza", tipo: "parco acquatico al coperto e all'aperto", descrizione: "Parco acquatico in via La Pira a Concorezzo, vicino a Monza, aperto anche d'inverno. Per i bambini ci sono attrazioni come Baby Slide e Mini World, mentre alcune, tra cui Tiki Bay, riaprono a maggio 2027; il venerdì e il sabato alle 17 c'è il baby schiuma party. I bambini sotto gli 80 cm entrano gratis e non si può portare cibo da casa. Organizza compleanni con ingresso e merenda per gli invitati, area riservata in un punto ristoro e festeggiato gratis, da minimo 5 invitati e prenotati almeno 3 giorni prima; la torta si aggiunge a parte.", sito: "https://acquaworld.it/", },
      { nome: "Teatro Binario 7", zona: "Monza, via Filippo Turati 8 (vicino alla stazione)", tipo: "teatro con rassegna per famiglie", descrizione: "Spazio vicino alla stazione di Monza, con stagione teatrale, concerti e una scuola di teatro. Nella stagione 2026/27 la rassegna «Teatro+Tempo Famiglie» ha spettacoli la domenica, di solito alle 16, come «PANdiZENZERO: storie dolci di Natale» il 13 dicembre 2026 per i 3-7 anni e «Moby Dick» il 4 aprile 2027 per i 7-12 anni. Dopo gli spettacoli per famiglie c'è una merenda per i bambini.", sito: "https://teatro.binario7.org/", festa: false },
      { nome: "Musei Civici di Monza – Casa degli Umiliati", zona: "Monza, via Teodolinda 4", tipo: "museo con laboratori per bambini e famiglie", descrizione: "I Musei Civici di Monza sono nella Casa degli Umiliati, in via Teodolinda 4, in centro. Con i «Family Lab» propongono visite con laboratorio per famiglie con bambini da 3 a 11 anni, con attività divise in due fasce d'età. Nel 2027, per esempio, domenica 10 gennaio alle 15:30 c'è «Caccia all'indizio», a 4 euro a persona. Si prenota dal modulo online, per i bambini e per gli adulti: ogni bambino deve avere con sé almeno un adulto.", sito: "https://www.museicivicimonza.it/", festa: false },
    ],
    faq: [
      { domanda: "Che posto scegliere in base all'età?", risposta: "Fino ai 5-6 anni funzionano bene ludoteche e parchi al coperto con un angolo baby e giochi morbidi, dove anche i piccolissimi sono al sicuro. Dai 6-7 anni in su piacciono gli spazi dove ci si muove tanto, come i trampolini, o le feste all'aperto con giochi di gruppo." },
      { domanda: "Posso portare merenda e torta da casa?", risposta: "Dipende dal locale: alcuni propongono formule con sala riservata in cui si porta tutto da casa, altri pacchetti con la merenda già inclusa, e c'è chi non ammette cibo esterno fuori dalle sale. Chiedilo al momento della prenotazione, insieme a eventuali allergie degli invitati." },
      { domanda: "Si può festeggiare all'aperto vicino a Monza?", risposta: "Sì, soprattutto in primavera ed estate: intorno a Monza ci sono fattorie con animali e centri sportivi con giardino che ospitano le feste. Tieni sempre un piano B al coperto, perché il meteo in Brianza cambia in fretta." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "bergamo",
    citta: "Bergamo",
    aggiornata: "2027-01-02",
    rispostaBreve: "A Bergamo la festa di compleanno per bambini si fa soprattutto nei parchi giochi al coperto in città e nei locali per famiglie con playground della provincia, mentre per chi vuole muoversi di più ci sono il parco trampolini di via Guzzanica e, a Capriate San Gervasio, Leolandia. Fantabosco accoglie bambini da 1 a 10 anni, e le feste a Leolandia sono pensate dai 3 anni in su con formule fino a 20 partecipanti. Prenotate con almeno due o tre settimane di anticipo, soprattutto se puntate al sabato o alla domenica.",
    intro: "Bergamo è una città a misura di famiglia, con spazi gioco al coperto a due passi dal centro e tante alternative nei comuni della provincia, dalla Bassa alla zona dei laghi. Che si cerchi un pomeriggio di scivoli e palline per i più piccoli o qualcosa di più movimentato per i grandi, le distanze sono brevi e le opzioni non mancano.",
    locali: [
      { nome: "Fantabosco", zona: "Bergamo, via Tadini", tipo: "parco giochi al coperto", descrizione: "Parco giochi al coperto in via Luigi Tadini 21 a Bergamo, per bambini da 1 a 10 anni; i genitori entrano gratis. Ci sono scivoli a onde, percorsi a ostacoli, vasche di palline, gonfiabili, un'area morbida per i piccoli e un campo da calcio. Per le feste lo staff pensa ad addobbi, gadget e torte a tema, con tavolo riservato; musica, balli e trucco si aggiungono a parte, e si può affittare tutto il parco. Per i genitori area relax, bar e Wi-Fi gratuito. Venerdì e sabato sera c'è il giropizza. Aperto da mercoledì a lunedì; si prenota su WhatsApp.", sito: "https://www.fantaboscobergamo.com/" },
      { nome: "Mi gioco la pizza", zona: "Chiuduno (BG)", tipo: "sala feste con playground", descrizione: "Pizzeria e ristorante per famiglie a Chiuduno, a due minuti dal casello Grumello-Telgate dell'A4, con oltre 200 posti, Wi-Fi gratuito, nursery e ampio parcheggio. Il parco giochi al coperto ha un'area 0-6 anni e uno spazio 6-12 anni con percorso a ostacoli e piscina di palline; per i più grandi due calcio balilla e console. Per le feste di compleanno ci sono pacchetti per gruppi fino a 20, 30 o 40 persone con tavolo allestito, ingresso al parco, buffet e torta personalizzata, oppure una sala esclusiva.", sito: "https://www.migiocolapizza.com/" },
      { nome: "Zero-Gravity Bergamo", zona: "Bergamo, via Guzzanica", tipo: "trampoline park", descrizione: "Parco trampolini con formula festa privata pensata per bambini e ragazzi: comprende assistente dedicato, sala privata, allestimento e accesso alle aree trampolini, con calze antiscivolo per ogni partecipante.", sito: "https://www.zero-gravity.it/" },
      { nome: "Leolandia", zona: "Capriate San Gervasio (BG)", tipo: "parco divertimenti", descrizione: "Parco divertimenti in via Vittorio Veneto 52 a Capriate San Gervasio, con oltre 50 attrazioni per bambini e ragazzi. Per i compleanni ci sono pacchetti in base al numero di invitati: ingresso omaggio per il festeggiato, torta, tavolo riservato per il taglio, piattini e tovaglioli, e la salita sul palco con Leo e Mia, le mascotte del parco. Gli invitati entrano con un biglietto proprio. Esperienza consigliata dai 3 anni. Per una festa su misura c'è il servizio LeoConcierge; i posti al giorno sono limitati.", sito: "https://www.leolandia.it/" },
      { nome: "Parco Avventura Bergamo Torre Boldone", zona: "Torre Boldone, alle porte di Bergamo", tipo: "parco avventura con percorsi sugli alberi", descrizione: "Parco avventura ai piedi della Val Seriana, a Torre Boldone, a pochi minuti dal centro di Bergamo; ci si arriva anche con la linea 5 ATB, la TEB o la pista ciclabile. I percorsi sospesi sono aperti dai 3 anni compiuti e non serve prenotare. Chi non sale entra gratis nell'area parco, con parco giochi e fontana a spruzzi gratuiti e il ristorante Into The Woods. Organizza feste di compleanno per bambini dai 3 anni, con un'area dedicata, staff e proposte per torta e cibo: il preventivo si chiede al parco.", sito: "https://www.parchiavventurabergamo.it/", },
      { nome: "Pandemonium Teatro", zona: "Bergamo, Teatro di Loreto (largo Röntgen 4)", tipo: "teatro con rassegna per famiglie", descrizione: "Centro di produzione teatrale di Bergamo che al Teatro di Loreto, in largo Röntgen 4, cura «Il Teatro delle Meraviglie»: spettacoli per bambini e famiglie la domenica alle 16.30. La stagione 2026/27 va dal 27 settembre 2026 al 4 aprile 2027, con titoli come «Un dono per Lucia» il 13 dicembre. La rassegna ha una seconda sede al Teatro degli Storti di Alzano Lombardo, e gli abbonamenti valgono per tutte e due.", sito: "https://www.pandemoniumteatro.org/", festa: false },
      { nome: "Accademia Carrara", zona: "Bergamo, piazza Giacomo Carrara 82", tipo: "museo con laboratori e feste di compleanno", descrizione: "La pinacoteca di Bergamo ha un calendario di attività nelle sale per bambini e famiglie, di solito per i 6-11 anni, con gli educatori del museo: per esempio il 20 e il 27 dicembre 2026 e il 6 gennaio 2027. D'estate organizza campus creativi. Per i compleanni c'è una festa d'arte: due ore di attività con un educatore, i materiali, uno spazio per merenda e torta e un invito digitale; il catering non è compreso.", sito: "https://lacarrara.it/" },
      { nome: "Parco Avventura Roncola", zona: "Roncola San Bernardo, in Valle Imagna, in provincia di Bergamo (via Canale)", tipo: "parco avventura con feste di compleanno", descrizione: "Parco avventura in un faggeto secolare della Valle Imagna, a Roncola San Bernardo, a circa 1000 metri di altitudine: è il secondo parco di Parchi Avventura Bergamo, aperto nel 2009. I percorsi «Piccoli Esploratori» sono per i bambini dai 3 anni, quelli più alti e impegnativi per ragazzi e adulti. L'ingresso all'area del parco è gratuito: paga solo chi sale sui percorsi, e non serve prenotare. Ci sono l'area pic-nic attrezzata e il chiosco bar, con taglieri e polenta. Organizza feste di compleanno dai 3 ai 14 anni: nella proposta 2026 un'ora di percorsi costa 8 euro nei feriali e 10 nei festivi per i bambini da 3 a 6 anni, 9,50 e 11,50 euro da 7 a 14 anni, con attrezzatura e istruzioni comprese; si può aggiungere la merenda. Accoglie anche scuole, centri estivi e oratori. Con il maltempo il parco può chiudere: giorni e orari sono nel calendario del sito.", sito: "https://www.parchiavventurabergamo.it/il-parco-di-roncola-bergamo/" },
    ],
    faq: [
      { domanda: "Con quanto anticipo conviene prenotare?", risposta: "Almeno due o tre settimane prima, come suggerisce anche Leolandia per i suoi pacchetti; per i weekend e i periodi di festa è meglio muoversi ancora prima, perché sale e fasce orarie sono limitate." },
      { domanda: "Dove festeggiare con bambini molto piccoli?", risposta: "Meglio un parco giochi al coperto con spazi dedicati ai piccoli: Fantabosco accoglie bambini da 1 a 10 anni e Mi gioco la pizza a Chiuduno ha un'area riservata alla fascia 0–6 anni. Leolandia propone le feste dai 3 anni e invita a contattarla per festeggiati più piccoli." },
      { domanda: "E per i bambini più grandi o i ragazzi?", risposta: "Un parco trampolini come Zero-Gravity in via Guzzanica, con sala privata e assistente dedicato, o una giornata a Leolandia sono scelte che piacciono anche ai più grandi. Prima di confermare chiedete sempre le condizioni per spostare o annullare la festa." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "trento",
    citta: "Trento",
    aggiornata: "2026-12-29",
    rispostaBreve: "A Trento la festa di compleanno per bambini si fa soprattutto in uno spazio giochi al coperto come Oki Doki a Trento Sud, che ha una sala apposta per le feste, oppure al museo: il MUSE propone cacce al tesoro e misteri scientifici, e il Mart di Rovereto organizza compleanni creativi il sabato per bambini dai 4 ai 12 anni, fino a 25 invitati. Prenotate per tempo: il MUSE chiede almeno tre settimane di anticipo, e anche per gli altri posti il weekend si riempie presto.",
    intro: "Trento è una città a misura di famiglia, dove la scienza e l'arte sono di casa e si trasformano volentieri in una festa. Tra uno spazio giochi in città e due grandi musei, uno a Trento e uno a Rovereto, c'è la formula giusta sia per i più piccoli sia per chi ama esplorare.",
    locali: [
      { nome: "Oki Doki Family Club", zona: "Trento Sud (via Gramsci)", tipo: "parco giochi al coperto", descrizione: "Area divertimento di circa 300 mq per bambini da 1 a 10 anni, con gonfiabili e una sala compleanni: la festa base dura circa tre ore e accoglie in media 30 persone. Organizza anche feste a domicilio, con animazione, giochi di gruppo e trucca bimbi.", sito: "https://www.okidokitrento.it" },
      { nome: "MUSE – Museo delle Scienze", zona: "Trento (quartiere Le Albere)", tipo: "museo", descrizione: "Museo delle Scienze di Trento, alle Albere. Con «Un compleanno bestiale» si festeggia tra animali, dinosauri, stelle e pianeti, con cacce al tesoro, percorsi a tappe ed enigmi divisi per età: per 0-5 anni c'è un'attività nel Maxi Ooh!, poi proposte per 6-8, 6-10 e il compleanno da detective per 8-10 anni. I compleanni si fanno dal martedì al sabato al pomeriggio, fino a 25 persone, con una sala per il taglio della torta. Si prenota per telefono almeno tre settimane prima; d'estate e durante le feste è sospeso.", sito: "https://www.muse.it/" },
      { nome: "Mart – Museo di arte moderna e contemporanea", zona: "Rovereto", tipo: "museo", descrizione: "Museo di arte moderna e contemporanea in corso Bettini 43 a Rovereto, con attività per famiglie: laboratori creativi, vacanze al museo e percorsi di visita per i più piccoli. Il «compleanno ad arte» si prenota il sabato per un massimo di 25 bambini dai 4 ai 12 anni: due o tre ore di attività ludiche e creative con gli operatori dell'Area educazione. Merenda e addobbi sono a carico delle famiglie. Il museo è chiuso il lunedì.", sito: "https://www.mart.tn.it/" },
      { nome: "Scappo a teatro – Centro Santa Chiara", zona: "Trento, centro (Teatro Sociale e Auditorium Santa Chiara)", tipo: "teatro per bambini", descrizione: "«Scappo a teatro» è la rassegna per famiglie del Centro Servizi Culturali Santa Chiara, arrivata nella stagione 2026/2027 alla 31ª edizione con 16 appuntamenti. Gli spettacoli sono il sabato e la domenica pomeriggio, tra Trento (Teatro Sociale e Auditorium Santa Chiara) e Rovereto. Nella stagione 2026/2027 il biglietto intero costa 6 euro e il ridotto 4 euro, per i bambini dai 3 ai 13 anni e per chi ha la Euregio Family Card; sotto i 3 anni si entra gratis. C'è anche un filone per le scuole.", sito: "https://www.centrosantachiara.it/", festa: false },
      { nome: "Castello del Buonconsiglio", zona: "Trento, via Bernardo Clesio 5", tipo: "museo con laboratori per bambini", descrizione: "Il Castello del Buonconsiglio, in via Clesio a Trento, è il grande castello-museo della città. Per le famiglie propone «esplorAZIONIalCASTELLO», visite guidate pensate per grandi e piccini, con un linguaggio semplice e momenti coinvolgenti, in calendario anche il 29 novembre e il 6 dicembre 2026. Nell'Avvento 2026 c'è stato un laboratorio per famiglie per costruire il proprio calendario dell'Avvento, domenica 29 novembre alle 15. Per le visite per famiglie del 2026 il sito indica 8 euro a nucleo familiare, gratis con la Membership Card OLTRE; la prenotazione è consigliata, online o per telefono.", sito: "https://www.buonconsiglio.it/", festa: false },
      { nome: "Museo Diocesano Tridentino", zona: "Trento, piazza Duomo 18", tipo: "museo con laboratori per bambini", descrizione: "Il museo diocesano di piazza Duomo propone laboratori creativi per famiglie legati alle feste dell'anno: si comincia con una visita nelle sale e si finisce con un lavoro da portare a casa. Nel 2026 ci sono stati, per esempio, «Carnevale in arrivo!» a febbraio, con la maschera fatta da ogni bambino, e il laboratorio di Pasqua a marzo. La prenotazione è obbligatoria, per email.", sito: "https://www.museodiocesanotridentino.it/", festa: false },
      { nome: "Teatro San Marco", zona: "Trento, via San Bernardino 6", tipo: "teatro con rassegna per famiglie", descrizione: "Un teatro in centro a Trento con la rassegna «La famiglia va a teatro»: favole, comicità, magia e musical da vedere insieme, bambini e adulti, in spettacoli di circa un'ora. A gennaio 2027 ci sono quattro sabati alle 16.30, il 9, il 16, il 23 e il 30, per bambini dai 3 o dai 4 anni fino ai 9-10; altre date arrivano fino al 27 febbraio 2027. Nella stagione 2026/2027 il biglietto intero costa 6 euro e il ridotto fino a 12 anni 4 euro; il terzo figlio della stessa famiglia entra gratis. I biglietti si comprano anche online; la cassa apre un'ora prima.", sito: "https://teatrosanmarco.it/", festa: false },
    ],
    faq: [
      { domanda: "Quali sono i posti più adatti ai bambini piccoli?", risposta: "Per i più piccoli funzionano bene gli spazi pensati per la loro età: Oki Doki accoglie bambini da 1 a 10 anni, e al MUSE c'è una formula di compleanno nel Maxi Ooh!, lo spazio sensoriale dedicato alla fascia 0–5 anni." },
      { domanda: "Si può festeggiare in un museo?", risposta: "Sì, ed è una delle specialità della zona: il MUSE di Trento propone feste con cacce al tesoro e attività scientifiche, mentre il Mart di Rovereto organizza il sabato compleanni creativi per bambini dai 4 ai 12 anni, fino a 25 invitati." },
      { domanda: "Con quanto anticipo conviene prenotare?", risposta: "Meglio non aspettare l'ultimo momento: il MUSE chiede almeno tre settimane di anticipo, e per gli spazi giochi conviene muoversi con qualche settimana di anticipo, ancora prima se volete una data precisa nel weekend." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "vicenza",
    citta: "Vicenza",
    aggiornata: "2026-12-21",
    rispostaBreve: "A Vicenza la festa di compleanno per bambini si fa soprattutto in un parco giochi al coperto: Wonderwood Dino Camp, dentro il Centro Commerciale Palladio, ha due salette riservabili ed è pensato per bambini fino a 9-10 anni, mentre Jungle Jump, vicino all'uscita Vicenza Est, organizza feste con buffet e allestimento da scegliere passo dopo passo. Per il weekend conviene prenotare con anticipo e chiedere prima le regole su torta e cibo portati da casa.",
    intro: "Vicenza ha diversi spazi al coperto dove i bambini possono correre e arrampicarsi anche quando il tempo non aiuta. Per la festa di compleanno ci sono due parchi giochi con sale dedicate, comodi da raggiungere dalla città.",
    locali: [
      { nome: "Wonderwood Dino Camp Vicenza", zona: "Vicenza (Centro Commerciale Palladio)", tipo: "parco giochi al coperto", descrizione: "Parco giochi al coperto a tema dinosauri al primo piano del Centro Commerciale Palladio, a pochi minuti dall'uscita A4 Vicenza Est, aperto tutti i giorni con poche eccezioni. Ci sono quattro livelli di scivoli, reti, tunnel e passaggi segreti, una vasca di palline, spazi per i bimbi da 0 a 3 anni, percorsi dai 3 anni e un bar bistrot per i grandi. Per il compleanno ci sono due salette riservate: i pacchetti con merenda comprendono ingresso al parco, spazio riservato, menù e bevande, fino a 40 invitati. Calze antiscivolo anche per gli adulti.", sito: "https://wonderwood.it/vicenza/" },
      { nome: "Jungle Jump Vicenza", zona: "Vicenza Est (via Zamenhof)", tipo: "parco giochi al coperto", descrizione: "Play park al coperto in via Zamenhof 703, a due minuti dall'uscita Vicenza Est, aperto dal martedì alla domenica con ampio parcheggio. Ci sono diverse aree gioco con salti, scivoli e tunnel. Le feste di compleanno si compongono passo dopo passo con il preventivatore online, scegliendo cibo, bevande e allestimento, con il servizio di catering del parco. D'estate organizza centri estivi per bambini dai 3 ai 10 anni. Fa anche cene di classe ed eventi privati, e affitta la sala.", sito: "https://junglejumpvicenza.com/" },
      { nome: "Teatro Astra – Famiglie a Teatro", zona: "Vicenza, contrà Barche 55", tipo: "teatro per bambini", descrizione: "Teatro in contrà Barche, a Vicenza, sede dal 1986 del Centro di produzione teatrale La Piccionaia. Con la rassegna «Famiglie a Teatro» la domenica pomeriggio diventa il momento del teatro dedicato ai bambini e ai genitori. La stagione 2026.27 ha una sezione dedicata alle famiglie, con le prime date da fine novembre 2026. Chi ha l'abbonamento alla stagione ha riduzioni anche sui biglietti di «Famiglie a Teatro».", sito: "http://www.teatroastra.it/", festa: false },
      { nome: "Palladio Museum – laboratori per famiglie", zona: "Vicenza, contra' Porti 11 (Palazzo Barbarano, centro storico)", tipo: "museo con laboratori per bambini", descrizione: "Il Palladio Museum, a Palazzo Barbarano nel centro di Vicenza, è il museo dedicato all'architetto Andrea Palladio e ha un programma per bambini e famiglie, «Palladio Museum Kids». I laboratori «Un architetto in famiglia» durano 90 minuti, si fanno dentro il museo e ognuno ha la sua età consigliata: nel 2026 ci sono stati, per esempio, «Alla finestra» per i bambini dai 3 ai 5 anni (8 febbraio) e un laboratorio per nonni e nipoti dai 5 agli 11 anni (19 aprile). Nell'anno 2025/2026 un laboratorio costava 6 euro, ingresso al museo compreso, oppure 2 euro con la tessera Palladio Museum Kids, che costa 15 euro l'anno. La prenotazione è obbligatoria. Nelle vacanze il museo organizza anche minicamp per i bambini della scuola primaria e un summer camp.", sito: "https://www.palladiomuseum.org/", festa: false },
      { nome: "Gallerie d'Italia – Vicenza", zona: "Vicenza, Palazzo Leoni Montanari (contrà Santa Corona 25)", tipo: "museo con laboratori per bambini", descrizione: "Le Gallerie d'Italia di Vicenza sono il museo di Intesa Sanpaolo a Palazzo Leoni Montanari, in centro. Nel 2026 il museo ha proposto i «Family Lab», visite con laboratorio per famiglie con bambini dai 5 ai 12 anni: «Fotografi del pianeta» tra gennaio e aprile, «L'alfabeto dei numeri» tra giugno e agosto e «Miti a palazzo» tra agosto e settembre, dedicato ai personaggi del mito dipinti nelle sale del palazzo. Nel 2026 i Family Lab erano gratuiti e senza prenotazione. Le date dei prossimi si trovano nella pagina delle iniziative del sito.", sito: "https://gallerieditalia.com/it/vicenza/", festa: false },
      { nome: "Palazzo Chiericati", zona: "Vicenza, piazza Matteotti 37", tipo: "museo con laboratori per bambini", descrizione: "La pinacoteca civica di Vicenza, nei Musei Civici. Con «Buonanotte al Museo» i bambini dai 6 agli 11 anni restano nel palazzo dopo la chiusura, dalle 20 alle 23, tra storie, giochi e laboratori sui quadri della collezione; nell'autunno 2026 le serate sono state quattro, da settembre a dicembre. I Musei Civici organizzano laboratori per bambini anche al Museo Naturalistico Archeologico.", sito: "https://www.museicivicivicenza.it/", festa: false },
      { nome: "Piscine di Vicenza – Palazzetto del Nuoto", zona: "Vicenza, viale Arturo Ferrarin 71", tipo: "piscina con corsi per bambini", descrizione: "Il centro natatorio comunale di viale Ferrarin, con la scuola nuoto per bambini dai 3 ai 7 anni e per ragazzi dai 7 ai 13, corsi per adolescenti e nuoto sincronizzato dai 7 ai 18 anni. D'estate c'è un camp per i 4-16 anni (nel 2026 anche questo); sono già aperte le iscrizioni ai corsi da gennaio a giugno 2027.", sito: "https://www.piscinedivicenza.it/", festa: false },
    ],
    faq: [
      { domanda: "Dove si festeggia un compleanno al coperto a Vicenza?", risposta: "Nei parchi giochi al coperto: Wonderwood Dino Camp, nel Centro Commerciale Palladio, ha due salette per le feste; Jungle Jump, vicino all'uscita Vicenza Est, organizza feste con buffet e allestimento personalizzabili." },
      { domanda: "Si può portare la torta da casa?", risposta: "Dipende dal posto: Wonderwood Dino Camp accetta la torta portata dalla famiglia. Negli altri casi chiedete al momento della prenotazione, perché le regole sul cibo esterno cambiano da struttura a struttura." },
      { domanda: "Fino a che età vanno bene questi posti?", risposta: "Sono pensati soprattutto per i bambini della scuola dell'infanzia e dei primi anni di primaria: Wonderwood indica una fascia fino a circa 9-10 anni." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "bolzano",
    citta: "Bolzano",
    aggiornata: "2026-12-29",
    rispostaBreve: "A Bolzano la festa di compleanno per bambini si fa soprattutto al Kuni Kids Park, il parco giochi al coperto di 500 m² dentro il centro commerciale Twenty, pensato per bambini dai 3 agli 11 anni, con feste senza animazione oppure a tema con lo staff; a pochi minuti, a Pineta di Laives, la Ludoteca Il Bruco mette a disposizione la sua sala nel weekend con pacchetti personalizzabili per bambini da 0 a 12 anni. Prenotate per tempo e, per il Kuni, mettete nello zaino i calzini antiscivolo.",
    intro: "Bolzano è una città bilingue e a misura di famiglia, dove d'inverno fa freddo presto e la festa si sposta volentieri al chiuso. Per il compleanno ci sono un grande parco giochi al coperto in città e una ludoteca appena fuori, a Pineta di Laives, adatta anche ai più piccoli.",
    locali: [
      { nome: "Kuni Kids Park", zona: "Bolzano (centro commerciale Twenty, via Galilei)", tipo: "parco giochi al coperto", descrizione: "Parco giochi al coperto dentro il centro commerciale Twenty di Bolzano, gestito dalla cooperativa sociale Ki.Ba. Project, per bambini dai 3 agli 11 anni. Per il compleanno si può avere la sola sala, con gli amici e due adulti, oppure una festa con animazione seguita dal personale, per gruppi fino a 12 o fino a 18 bambini. I temi cambiano con l'età: principesse e cavalieri, magia, animali, circo, sirene e pirati, dinosauri, spazio, musica e sport. Il catering non è incluso. Si prenota almeno 7 giorni prima, chiamando il parco per la data.", sito: "https://www.kibaproject.it/" },
      { nome: "Ludoteca Il Bruco", zona: "Pineta di Laives", tipo: "ludoteca", descrizione: "Ludoteca a Pineta di Laives, nella zona produttiva Vurza, per bambini da 0 a 12 anni. Ha un'Area Soft per i più piccoli, un playground e una vasca di palline. Dal lunedì al venerdì fa baby sitting dalle 7 alle 18; d'estate c'è l'«Estate al Bruco». Nel weekend la sala si riserva per i compleanni: il pacchetto base comprende 3 ore negli spazi, l'allestimento con le decorazioni portate dalla famiglia, un piccolo buffet e le pulizie finali. Truccabimbi, mago e mascotte sono extra. Conviene prenotare un mese prima.", sito: "https://www.ludotecailbruco.it/" },
      { nome: "Museo di Scienze Naturali Alto Adige", zona: "Bolzano, via Bottai 1 (centro storico)", tipo: "museo con laboratori per bambini", descrizione: "Museo di scienze naturali della Provincia, in via Bottai 1 nel centro di Bolzano, aperto dal martedì alla domenica dalle 10 alle 18, festivi compresi tranne 1 gennaio, 1 maggio e 25 dicembre. Ha una sezione di appuntamenti per bambini e famiglie, con laboratori, conferenze e una settimana di attività in autunno (nel 2025 la «Settimana autunnale»), in italiano e in tedesco. Per i laboratori la prenotazione è obbligatoria: il calendario aggiornato è sul sito.", sito: "https://www.natura.museum/it/", festa: false },
      { nome: "Fondazione Haydn – Family 2026/27", zona: "Bolzano, Teatro Comunale (piazza Verdi 40), Eurac (viale Druso 1) e Museion (piazza Piero Siena 1)", tipo: "concerti e teatro musicale per bambini", descrizione: "La Fondazione Haydn, l'orchestra di Bolzano e Trento, ha un programma «Family» per bambini da 0 a 10 anni e le loro famiglie, con concerti, opere e teatro musicale. A Bolzano gli spettacoli si tengono al Teatro Comunale, all'Eurac e al Museion, ciascuno con la sua fascia d'età: per esempio «Onde», sabato 12 dicembre 2026 all'Eurac, è pensato per i bambini da 0 a 4 anni, e il programma va avanti fino a giugno 2027. Nella stagione 2026/27 il biglietto costa 8 euro per gli adulti e 5 euro per i bambini, e c'è un biglietto famiglia da 20 euro per 4 ingressi con almeno 2 bambini. I biglietti si comprano su haydn.it e alla biglietteria del Teatro Comunale di Bolzano.", sito: "https://www.haydn.it/", festa: false },
      { nome: "Museo Archeologico Alto Adige", zona: "Bolzano, via Museo 43 (centro)", tipo: "museo con laboratori per bambini", descrizione: "Il Museo Archeologico dell'Alto Adige è il museo di Ötzi, l'uomo venuto dal ghiaccio, in via Museo a Bolzano. Nell'estate 2026, dal 1° luglio al 31 agosto, ha aperto la Family Zone, una sala con educatori dove i bambini possono disegnare, sfogliare libri di archeologia e toccare materiali della preistoria, compresa nel biglietto. Alla Lunga notte dei musei del 16 ottobre 2026 ha proposto un laboratorio per bambini su come si disegna un reperto. Nei fine settimana c'è la visita guidata per famiglie «Ötzi e il suo mondo», per genitori con bambini dai 6 agli 11 anni, e c'è un'audioguida per bambini dai 6 ai 10 anni.", sito: "https://www.iceman.it/", festa: false },
      { nome: "Museion", zona: "Bolzano, piazza Piero Siena 1", tipo: "museo con laboratori per bambini", descrizione: "Il museo d'arte moderna e contemporanea di Bolzano, con il programma Museion Art Club Young per bambini e ragazzi. D'estate organizza settimane d'arte per i 6-10 anni, in italiano e in tedesco, con teatro, danza, suono e fotografia (nel 2026 quattro settimane tra giugno e agosto), e per gli 11-14 anni il SummerLab. Si può anche prenotare un laboratorio creativo privato per bambini dai 5 ai 10 anni.", sito: "https://www.museion.it/", festa: false },
      { nome: "Teatro Cristallo", zona: "Bolzano, via Dalmazia 30", tipo: "teatro con spettacoli per bambini e famiglie", descrizione: "Un teatro e centro culturale in via Dalmazia, con spettacoli, corsi e un centro giovani; ha il riconoscimento UNICEF di «Teatro amico dei bambini». Ospita la rassegna «Il teatro è dei bambini»: sabato 9 gennaio 2027 alle 16.30, per esempio, c'è uno spettacolo di un'ora per i bambini dai 4 anni, con biglietti a 9 euro per gli adulti, 6 per i bambini e 3 dal secondo figlio. I biglietti si comprano anche online, e sul sito c'è il libretto della stagione 2026/2027.", sito: "https://teatrocristallo.it/", festa: false },
    ],
    faq: [
      { domanda: "Dove si festeggia un compleanno al coperto a Bolzano?", risposta: "In città c'è il Kuni Kids Park, il parco giochi al coperto del centro commerciale Twenty, per bambini dai 3 agli 11 anni. Appena fuori, a Pineta di Laives, la Ludoteca Il Bruco riserva la sua sala alle feste nel fine settimana." },
      { domanda: "Ci sono feste a tema?", risposta: "Sì: al Kuni Kids Park si può scegliere una festa a tema seguita dallo staff, per esempio principesse e cavalieri, magia, animali, sirene e pirati, dinosauri o spazio. Chi preferisce può anche festeggiare con gli amici senza animazione." },
      { domanda: "E per i bambini molto piccoli?", risposta: "La Ludoteca Il Bruco accoglie bambini da 0 a 12 anni e ha un'Area Soft, mentre il Kuni Kids Park è pensato dai 3 anni in su: con un festeggiato sotto i 3 anni conviene la ludoteca." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "piacenza",
    citta: "Piacenza",
    aggiornata: "2026-12-10",
    rispostaBreve: "A Piacenza la festa di compleanno per bambini si fa al coperto in uno spazio gioco come L'isola che ora c'è, in via Beati, pensato per bambini da 1 a 9 anni con aree separate per età e salette per le feste, oppure in fattoria: a Bosco Gerolo, in Val Trebbia, il compleanno comprende merenda e uso del parco, con la visita agli animali o una caccia al tesoro a richiesta. Prima di andare chiamate per conferma, perché lo spazio gioco può essere riservato a una festa privata o aver raggiunto il limite di ingressi; in campagna, invece, chiedete sempre il piano B per la pioggia.",
    intro: "Piacenza ha il vantaggio di avere la campagna e le colline a pochi minuti dalla città. Per il compleanno si può scegliere tra uno spazio gioco al coperto in città, comodo in ogni stagione, e una fattoria in Val Trebbia per chi vuole festeggiare tra animali e prati.",
    locali: [
      { nome: "L'isola che ora c'è", zona: "Piacenza (via Beati)", tipo: "ludoteca e spazio gioco al coperto", descrizione: "Spazio gioco climatizzato a Piacenza, in via Beati 82, per bambini da 1 a 9 anni: un'area per i piccoli fino a 4 anni, aree per i 5-9 anni e un bar per i genitori. I compleanni si fanno da 1 a 8 anni, nelle salette, e la sera si può prenotare tutta la struttura per feste private o pizzate di classe. Su prenotazione ci sono il truccabimbi e il menù per celiaci. Le calzine antiscivolo sono obbligatorie e i passeggini non entrano. Prima di andare conviene mandare un WhatsApp: il locale può essere riservato alle feste.", sito: "https://www.lisolacheorace.it/" },
      { nome: "Bosco Gerolo Valtrebbia", zona: "Rivergaro (Val Trebbia)", tipo: "agriturismo e fattoria didattica", descrizione: "Agriturismo con fattoria didattica, animali, parco giochi e una sala giochi interna. Per il compleanno in fattoria propone un pacchetto merenda con uno spazio dedicato e l'uso del parco; su richiesta si aggiungono la visita alla fattoria dando da mangiare agli animali, una caccia al tesoro o un laboratorio di cucina o sull'orto.", sito: "https://www.boscogerolovaltrebbia.it/" },
      { nome: "Il Germoglio – Fattoria didattica", zona: "Piacenza, via Bubba 25", tipo: "fattoria didattica", descrizione: "Fattoria didattica della cooperativa sociale Il Germoglio, in via Bubba 25 a Piacenza, dove i gruppi di bambini visitano gli animali e le serre. Accanto ci sono il ristorante «Il Germoglio in Tavola» e una grande area esterna con campo da gioco e tavoli. La pagina «Feste private» propone il compleanno all'aria aperta, in un'area sicura, con un riparo in caso di maltempo; l'ex chiesa di San Giuseppe, ristrutturata nel 2020, ospita feste fino a ottanta persone.", sito: "https://www.ilgermogliopiacenza.it/" },
      { nome: "Teatro Gioco Vita – Teatro per famiglie", zona: "Piacenza, Teatro Filodrammatici (via Santa Franca 33)", tipo: "teatro per bambini", descrizione: "Teatro Gioco Vita, compagnia di teatro di figura e d'ombre di Piacenza, cura la rassegna «A teatro con mamma e papà», giunta nella stagione 2026/2027 alla 32ª edizione. Gli spettacoli sono la domenica pomeriggio da novembre alla primavera, al Teatro Filodrammatici, allo Spazio Rotative e allo Spazio Luzzati. Nella stagione 2026/2027 il biglietto costa 10 euro per gli adulti e 8 euro per i bambini, con riduzioni per fratelli e nonni e carnet; sotto i 3 anni si entra gratis senza posto. I biglietti si comprano in biglietteria o online.", sito: "https://www.teatrogiocovita.it/", festa: false },
      { nome: "Musei di Palazzo Farnese", zona: "Piacenza, piazza Cittadella 29 (Palazzo Farnese)", tipo: "museo con laboratori per bambini", descrizione: "I Musei civici di Palazzo Farnese, in piazza Cittadella a Piacenza, riuniscono pinacoteca, museo archeologico e altre sezioni, tra cui il Piccolo Museo di Storia Naturale. Nel 2026 hanno proposto laboratori per bambini e famiglie: sabato 26 settembre 2026 un laboratorio sui mosaici della sezione romana, con un mosaico da fare con vere tessere di marmo, e domenica 11 ottobre 2026, per la Giornata nazionale delle famiglie al museo, un laboratorio con un archeologo per modellare un elefantino di argilla ispirato agli elefanti di Annibale. Il laboratorio dell'11 ottobre 2026 era gratuito, con biglietto d'ingresso a 2 euro e prenotazione obbligatoria. Per il Natale 2026 il museo annuncia un calendario con visite guidate, mostre e laboratori creativi.", sito: "https://www.palazzofarnese.piacenza.it/", festa: false },
      { nome: "Galleria Ricci Oddi", zona: "Piacenza, via San Siro 13", tipo: "museo con laboratori per bambini", descrizione: "La Galleria d'Arte Moderna Ricci Oddi, in via San Siro, con un nuovo allestimento e, dal 22 novembre 2026, la mostra su Armando Spadini. Il sabato pomeriggio alle 16 propone visite con laboratorio per i bambini dai 5 ai 10 anni, ognuna su un tema legato ai quadri della collezione. Si prenota per email dal lunedì prima dell'attività.", sito: "https://riccioddi.it/", festa: false },
    ],
    faq: [
      { domanda: "Dove si festeggia un compleanno al coperto a Piacenza?", risposta: "In uno spazio gioco come L'isola che ora c'è, in via Beati: ha aree separate per i più piccoli e per i bambini dai 5 ai 9 anni e salette per le feste. Telefonate prima di andare, perché lo spazio può essere riservato a una festa privata o aver raggiunto il limite di ingressi del giorno." },
      { domanda: "Si può festeggiare in fattoria?", risposta: "Sì: a Bosco Gerolo, in Val Trebbia, il compleanno comprende merenda e uso del parco, e a richiesta la visita agli animali, una caccia al tesoro o un laboratorio. Chiedete sempre quale spazio al coperto resta disponibile in caso di pioggia." },
      { domanda: "Fino a che età vanno bene questi posti?", risposta: "L'isola che ora c'è è pensata per bambini da 1 a 9 anni: chi ha già compiuto 10 anni può entrare ma non usare i giochi. La fattoria piace anche ai più grandi, soprattutto con la caccia al tesoro." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "novara",
    citta: "Novara",
    aggiornata: "2026-12-10",
    rispostaBreve: "A Novara la festa di compleanno per bambini si fa nelle sale di un parco come il Parco della Mora, che affitta due sale con tavoli, frigorifero e bagno con fasciatoio affacciate su un parco giochi recintato, oppure al centro per famiglie Agorà, in via Cameri, che ha un'area feste accanto alla ludoteca e si prenota online. Per il weekend muovetevi con anticipo e chiedete sempre cosa è incluso nel prezzo: alla Mora le sale sono attrezzate con tavoli e frigorifero per merenda e torta, e il bar è proprio di fronte.",
    intro: "Novara è una città pianeggiante e comoda da girare, con spazi verdi e centri per le famiglie a pochi minuti da casa. Per il compleanno si può scegliere tra una sala affacciata su un parco giochi all'aperto e una ludoteca al coperto con area feste.",
    locali: [
      { nome: "Parco della Mora", zona: "Novara", tipo: "sala feste", descrizione: "Centro sportivo nel quartiere di Pernate, a Novara, dentro un parco recintato di circa 24.000 m² con giochi per bambini, nuovi da gennaio 2026: altalene, scivoli, castello, tazza girevole e tirolese. Per i compleanni affitta due sale colorate e riscaldate, con frigorifero, tavoli e sedie e un bagno con fasciatoio, a uso privato per il pomeriggio. Una ha una pergola coperta, l'altra un dehor che si affaccia sui giochi. Davanti alle sale c'è il bar, accanto al parco un ampio parcheggio; chi affitta la sala ha uno sconto sul campo da calcetto.", sito: "https://www.parcodellamora.it/" },
      { nome: "Agorà", zona: "Novara (via Cameri)", tipo: "ludoteca", descrizione: "Centro ricreativo per famiglie a Novara con ludoteca, playground, laboratori gratuiti organizzati periodicamente, scuola di musica, scuola di lingue, campus e un ristorante-bar accanto all'area gioco. Le feste di compleanno si fanno nell'area feste adiacente alla ludoteca, con uno spazio riservato: si può portare l'allestimento da casa oppure far apparecchiare il tavolo dallo staff con due colori a scelta. Il centro ha spazi interni ed esterni. Preventivo e richiesta di prenotazione si fanno online.", sito: "https://www.agoranovara.com/" },
      { nome: "Ondaland", zona: "Vicolungo, vicino a Novara", tipo: "parco acquatico", descrizione: "Parco acquatico a Vicolungo, in provincia di Novara, su un'area verde di 220.000 metri quadri. Ci sono discese a corpo libero e su gommoni, show, foam party e musical per i più piccoli, e dieci punti ristoro tra bar, ristoranti e chioschi. L'area Kids ha scivoli a velocità ridotta per bambini fino a 120 cm, zone di gioco a tema, barchette e un parco giochi all'asciutto. Apre d'estate e ora è chiuso fino alla prossima stagione: date e biglietti si controllano sul sito.", sito: "https://www.ondaland.it", festa: false },
      { nome: "Biblioteca civica Carlo Negroni – Sezione 0-18", zona: "Novara, corso Felice Cavallotti 4/6 (Palazzo Vochieri)", tipo: "biblioteca con sezione ragazzi", descrizione: "La biblioteca civica di Novara, in corso Felice Cavallotti 4/6, ha una sezione per bambini e ragazzi da 0 a 18 anni al piano terra di Palazzo Vochieri, accanto all'ingresso, con romanzi, libri di divulgazione, audiolibri, silent book e prestito digitale. La biblioteca coordina in città il progetto Nati per Leggere, con letture ad alta voce per i bambini da 0 a 6 anni. Nel 2026, con il progetto «Cultura per Crescere», ha organizzato letture e laboratori per i bambini dai 2 ai 6 anni, la rassegna Storie Piccine (21-28 marzo 2026) e la Festa delle famiglie (23 maggio 2026). Dal 7 settembre 2026 al 12 giugno 2027 la biblioteca è aperta il lunedì dalle 14.30 alle 19, da martedì a venerdì dalle 9.30 alle 19 e il sabato dalle 8.30 alle 12.30.", sito: "https://biblioteca.comune.novara.it/", festa: false },
      { nome: "Museo Faraggiana Ferrandi", zona: "Novara, via Gaudenzio Ferrari 13 (centro)", tipo: "museo di storia naturale", descrizione: "Il Museo di Storia Naturale Faraggiana Ferrandi è il museo di scienze naturali del Comune di Novara, in via Gaudenzio Ferrari, con sale di animali tra cui quella della fauna africana. Nel 2026 ha ospitato visite guidate in inglese per famiglie con bambini da 1 a 8 anni, il 14 febbraio e il 24 aprile 2026. Il museo è anche tra i luoghi del programma «Novara, Città del Natale», dal 28 novembre 2026 al 6 gennaio 2027. Visite e laboratori per le scuole si prenotano con il museo.", sito: "https://www.comune.novara.it/vivere-comune/luoghi/museo-storia-naturale-faraggiana-ferrandi", festa: false },
      { nome: "Teatro Coccia", zona: "Novara, via Fratelli Rosselli 47", tipo: "teatro con spettacoli per famiglie", descrizione: "Il teatro di tradizione di Novara, con opera, balletto, prosa e musical. Nella stagione ci sono titoli pensati per le famiglie: «Lo Schiaccianoci» il 19 e 20 dicembre 2026, con una lettura adatta anche ai più piccoli, e il musical per la famiglia «Cenerentola» il 17 e 18 aprile 2027. Il teatro produce anche opere per le famiglie.", sito: "https://www.fondazioneteatrococcia.it/", festa: false },
    ],
    faq: [
      { domanda: "Dove si festeggia un compleanno per bambini a Novara?", risposta: "Due formule diverse: le sale del Parco della Mora, affacciate su un parco giochi recintato, oppure l'area feste accanto alla ludoteca del centro Agorà, in via Cameri, che si prenota online." },
      { domanda: "Si può festeggiare con i bambini che giocano all'aperto?", risposta: "Sì: dalle due sale del Parco della Mora si vedono i bambini giocare nel parco, che è interamente recintato. Una sala ha una pergola coperta e l'altra un dehor con ombrelloni; nei mesi freddi chiedete quale resta più riparata." },
      { domanda: "Posso portare merenda e torta da casa?", risposta: "Le sale del Parco della Mora hanno frigorifero, tavoli e sedie pensati per merenda e taglio della torta, e di fronte c'è il bar. Se volete portare cibo da casa chiedetelo al momento della prenotazione, perché le regole sul cibo esterno cambiano da posto a posto." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "arezzo",
    citta: "Arezzo",
    aggiornata: "2026-12-21",
    rispostaBreve: "Ad Arezzo la festa di compleanno per bambini si può fare in uno spazio che affitta le sale e offre l'animazione per le feste private, come Spazio Seme in via del Pantano, il centro artistico accanto alle piscine con due sale che diventano un unico ambiente di circa 220 m², oppure nell'area giochi Moovy Land del centro commerciale Al Magnifico, che ha baby parking e mini club ed è pensata anche per i compleanni. Chiedete prima cosa comprende il prezzo, dall'animazione alla merenda, e prenotate per tempo se puntate al weekend.",
    intro: "Arezzo è una città raccolta, dove il centro storico e i quartieri sono vicini e muoversi con i bambini è facile. Per il compleanno si può scegliere tra un centro artistico con sale ampie e animazione su richiesta e un'area giochi al coperto dentro un centro commerciale, comoda in ogni stagione.",
    locali: [
      { nome: "Spazio Seme", zona: "Arezzo (via del Pantano, accanto alle Piscine Pantano)", tipo: "sala in affitto con animazione", descrizione: "Centro artistico in via del Pantano 36, ad Arezzo, fondato nel 2012. Propone corsi e laboratori per bambini, ragazzi e adulti: teatro, voce e canto, lettura di fiabe, danza, capoeira, yoga e altro. Ha due sale che si uniscono in un unico spazio di 220 metri quadrati, con bar, spazi esterni e spogliatoi attrezzati, e una capienza di 100 posti. Oltre ai corsi offre l'affitto delle sale e l'animazione per feste private: cosa comprende la festa va chiesto direttamente al centro.", sito: "https://www.spazioseme.com/" },
      { nome: "Moovy Land", zona: "Arezzo (centro commerciale Al Magnifico)", tipo: "area giochi al coperto", descrizione: "Il playground per bambini del centro commerciale Al Magnifico, con baby parking e un mini club che propone giochi, attività educative ed eventi. Il centro lo indica come adatto alle feste di compleanno e ai momenti di gioco in sicurezza.", sito: "https://www.almagnifico.it/divertimento/" },
      { nome: "Casa Museo Ivan Bruschi", zona: "Arezzo, corso Italia 14", tipo: "museo con laboratori per bambini", descrizione: "Casa museo dell'antiquariato della Fondazione Ivan Bruschi, in corso Italia nel centro di Arezzo. Da settembre a dicembre 2026 propone i «Pomeriggi per ragazzi»: quattro sabati alle 16.30 con visite a tema, racconti e laboratori creativi tra le sale, dal percorso a indizi «Il mistero della Casa Museo» del 19 settembre al laboratorio del 19 dicembre per costruire un dono ispirato alla collezione. Per il 2026/2027 ha anche percorsi didattici gratuiti per scuole, famiglie e associazioni, dai 4 ai 18 anni. Visite e gruppi si prenotano.", sito: "https://www.fondazioneivanbruschi.it/", festa: false },
      { nome: "Biblioteca Città di Arezzo – Ragazzi", zona: "Arezzo, via dei Pileati 12 (Palazzo Pretorio)", tipo: "biblioteca con letture per bambini", descrizione: "La sezione ragazzi della Biblioteca Città di Arezzo è al primo piano di Palazzo Pretorio, con ingresso da via dei Pileati 12, ed è aperta agli utenti da 0 a 14 anni. Offre prestito, letture animate e percorsi tematici per le scuole. Nel 2026 la biblioteca ha organizzato incontri di Nati per Leggere per i bambini da 0 a 6 anni nella sede decentrata BiblioCoop, a giugno e l'8 e il 10 settembre alle 17, con prenotazione obbligatoria. Per l'estate 2026 ha pubblicato consigli di lettura divisi per classe, dalla primaria alla secondaria di primo grado.", sito: "http://bibliotecarezzo.it/", festa: false },
      { nome: "MUMEC - Museo dei Mezzi di Comunicazione", zona: "Arezzo, via Ricasoli 22", tipo: "museo con laboratori per bambini", descrizione: "Il museo comunale della storia della comunicazione, dalla stampa alla radio e alla fotografia. Ogni anno pubblica percorsi e attività per scuole e famiglie (c'è l'offerta 2026/27), con il «Passaporto del piccolo inventore». Dal 27 ottobre 2026, per un anno, ospita la mostra «La magia della luce», sulle immagini dioramiche e sulle origini della fotografia.", sito: "https://www.comune.arezzo.it/luogo/mumec-museo-dei-mezzi-di-comunicazione-di-arezzo", festa: false },
      { nome: "Palazzetto del Nuoto (Centro Sport Chimera)", zona: "Arezzo, viale Gramsci 7", tipo: "piscina con corsi per bambini", descrizione: "Il centro natatorio di viale Gramsci, con quattro vasche coperte, tra cui una piccola profonda 60 centimetri per i più piccoli. La scuola nuoto ha corsi per età: dai neonati ai 3 anni, anche con un genitore in acqua, poi 4-6 anni e 7-17 anni. I corsi della stagione 2026/27 sono partiti il 14 settembre 2026.", sito: "https://www.centrosportchimera.it/", festa: false },
    ],
    faq: [
      { domanda: "Dove si festeggia un compleanno al coperto ad Arezzo?", risposta: "Due formule diverse: le sale di Spazio Seme, in via del Pantano, che si affittano per le feste private con l'animazione, oppure l'area giochi Moovy Land dentro il centro commerciale Al Magnifico, con baby parking e mini club." },
      { domanda: "Che spazio serve per tanti invitati?", risposta: "Se la lista è lunga conviene uno spazio ampio: le due sale di Spazio Seme si uniscono in un unico ambiente di circa 220 m². Chiedete sempre quanti bambini e adulti sono ammessi e cosa è incluso nell'affitto." },
      { domanda: "Posso portare merenda e torta da casa?", risposta: "Dipende dal posto: chiedetelo al momento della prenotazione, insieme alle regole su allestimento e pulizie, perché cambiano da struttura a struttura." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  {
    slug: "udine",
    citta: "Udine",
    aggiornata: "2026-12-21",
    rispostaBreve: "A Udine la festa di compleanno per bambini si fa in un parco giochi al coperto come il Bianconiglio Playland di via Tricesimo, con gonfiabili, area baby e pacchetti festa tutto compreso fino a tre ore (o la formula «fai da te» in una saletta accanto ai giochi), oppure in uno spazio più raccolto come la Fata dei Lillà, a Cussignacco, dove educatrici e psicomotriciste preparano feste su misura con giochi di movimento e musica, o si affitta solo la sala per bambini fino a 7 anni. Prenotate con anticipo e chiedete quali formule valgono nel weekend.",
    intro: "Udine è una città a misura di famiglia, con spazi per i bambini sparsi tra i quartieri. Per il compleanno si può scegliere tra un grande parco giochi al coperto, comodo con tanti invitati e in ogni stagione, e uno spazio più piccolo dedicato al movimento, pensato soprattutto per i più piccoli.",
    locali: [
      { nome: "Bianconiglio Playland & Cafè", zona: "Udine (via Tricesimo)", tipo: "parco giochi al coperto", descrizione: "Parco giochi al coperto in via Tricesimo, a Udine, con 650 mq di gioco per bambini dai 12 mesi ai 10 anni: gonfiabili giganti, un playground di quattro piani, scivoli e un'area baby riservata ai piccoli fino a 36 mesi. C'è un bar per i genitori. Per il compleanno propone tre pacchetti tutto compreso oppure la formula «fai da te», con animazione e truccabimbi a richiesta. Organizza anche feste di classe e laboratori creativi. In luglio e agosto apre solo su prenotazione.", sito: "https://www.bianconiglio-playland.it/" },
      { nome: "Fata dei Lillà", zona: "Udine (Cussignacco)", tipo: "sala feste con animazione", descrizione: "Associazione di psicomotricità in via Decani di Cussignacco, a Udine, con percorsi di movimento, musica e gioco per bambini da 0 a 10 anni. Le feste sono costruite su misura da educatrici, psicomotriciste e insegnanti di movimento, con giochi musicali, cooperativi e piccoli laboratori, senza mascotte né animatori in costume: un educatore fino a 10 bambini, due fino a 24. Dai 5 anni la festa si può fare senza genitori. Si può anche affittare solo la sala, per bambini fino a 7 anni, con tavoli, frigo e musica: torta e merenda le porta la famiglia.", sito: "https://www.fatadeililla.it/" },
      { nome: "CSS – Contatto TIG in famiglia", zona: "Udine, Teatro Palamostre e Teatro S. Giorgio", tipo: "teatro per bambini", descrizione: "Rassegna domenicale di teatro per bambini e famiglie del CSS Teatro stabile di innovazione del Friuli Venezia Giulia, dentro il progetto «Udine città teatro per le bambine e i bambini». Gli spettacoli si tengono al Teatro Palamostre e al Teatro S. Giorgio; nella stagione 2026/27 ci sono, tra gli altri, «SDENG!» il 22 novembre 2026, «Dorita CosaSenti» il 29 novembre (dai 3 anni), «Pippi Calzelunghe» l'8 dicembre e «Nelle tasche di Mìmi» il 21 marzo 2027, pensato anche per i più piccoli. Nella stagione 2026/27 il biglietto costa 8 euro (6 euro per «Nelle tasche di Mìmi»). Prima di alcuni spettacoli al Palamostre c'è un laboratorio gratuito a cura di Damatrà, un'ora prima dell'inizio.", sito: "https://www.cssudine.it/", festa: false },
      { nome: "Biblioteca Joppi – Sezione Ragazzi", zona: "Udine, Riva Bartolini 3", tipo: "biblioteca con letture per bambini", descrizione: "Sezione per bambini e ragazzi della Biblioteca Civica «Vincenzo Joppi», in Riva Bartolini a Udine. Ogni settimana c'è «L'ora delle storie», con letture per la fascia 0-3 anni insieme ai volontari di Nati per Leggere e per quella 4-6 anni. Nella primavera 2026 ha ospitato letture e filastrocche in friulano per i più piccoli, e a giugno 2026 un laboratorio per bambini dai 5 ai 9 anni dentro il festival «La Notte dei Lettori».", sito: "https://www.comune.udine.it/", festa: false },
      { nome: "Ludoteca comunale di Udine", zona: "Udine, via del Sale 21", tipo: "ludoteca", descrizione: "La Ludoteca del Comune di Udine, in via del Sale 21, è uno spazio di gioco gratuito aperto a tutte le età. Al piano terra c'è un'area morbida con giochi per i bambini da 0 a 36 mesi, e c'è uno spazio per le famiglie con bambini da 0 a 6 anni, con fasciatoio e un angolo per l'allattamento. Nel 2026 propone «Il giovedì dei piccoli», incontri per bambini dai 12 ai 36 mesi. Dal 14 settembre 2026 al 12 giugno 2027 è aperta martedì, mercoledì e venerdì dalle 16 alle 19, giovedì dalle 9.30 alle 12.30 e dalle 16 alle 19, sabato dalle 16 alle 19 e dalle 20.30 alle 23.30. La ludoteca non custodisce i bambini: un adulto deve restare con loro.", sito: "https://www.comune.udine.it/Vivere-il-comune/Luoghi/Ludoteca", festa: false },
      { nome: "Teatro Nuovo Giovanni da Udine", zona: "Udine, via Trento 4", tipo: "teatro con rassegna per famiglie", descrizione: "Il teatro di via Trento ha la rassegna «Teatro Bambino», con spettacoli per famiglie la domenica alle 17, dentro «Udine Città Teatro per le bambine e i bambini»: nella stagione 2026/27, la sedicesima, ci sono 19 appuntamenti dal 25 ottobre 2026 al 15 maggio 2027 in vari teatri della città. Organizza anche laboratori di piccola scenografia per i bambini dai 4 agli 11 anni.", sito: "https://www.teatroudine.it/", festa: false },
      { nome: "Civici Musei di Udine", zona: "Udine, Castello e Casa Cavazzini", tipo: "museo con laboratori per bambini", descrizione: "I musei civici di Udine hanno un servizio didattico con visite, laboratori e attività per famiglie in più sedi: Casa Cavazzini, la Galleria d'Arte Antica e il Museo Archeologico in Castello, il Museo Etnografico e il Museo della Fotografia. Il calendario da ottobre 2026 a gennaio 2027 ha 27 appuntamenti.", sito: "https://www.civicimuseiudine.it/", festa: false },
    ],
    faq: [
      { domanda: "Dove si festeggia un compleanno al coperto a Udine?", risposta: "Al Bianconiglio Playland di via Tricesimo, un parco giochi al coperto con gonfiabili, area baby e pacchetti festa, oppure alla Fata dei Lillà, a Cussignacco, che organizza feste con giochi di movimento e musica e affitta la sala a chi vuole organizzare da sé." },
      { domanda: "Si può portare cibo da casa?", risposta: "Dipende dalla formula: al Bianconiglio, con i pacchetti tutto compreso non si porta cibo da fuori a parte la torta, mentre nella formula «fai da te» il cibo deve essere confezionato o tracciabile, per esempio da panetteria o pasticceria. Alla Fata dei Lillà, se affittate solo la sala, decorazioni, torta e merenda sono a cura della famiglia." },
      { domanda: "E per i bambini più piccoli?", risposta: "Il Bianconiglio ha un'area baby e accoglie bambini da circa un anno; la sala della Fata dei Lillà è pensata per feste fino a 7 anni, e dai 5 anni si può scegliere la formula in cui i genitori accompagnano i bambini e tornano per la torta." },
      { domanda: "Come raccolgo le conferme?", risposta: "Scadenza chiara nell'invito e conferma a un tocco: con l'invito digitale di Giocamizi la conferma parte da WhatsApp già scritta, e sul biglietto stampato c'è il QR «Inquadra e conferma»." },
    ],
  },
  ...CITTA_FESTE_SECONDA_META,
];

/** I soli locali che organizzano feste: quelli della pagina «Feste a [città]». */
export const localiDaFesta = (c: CittaFeste) => c.locali.filter((l) => l.festa !== false);

export function cittaFeste(slug: string): CittaFeste | undefined {
  return CITTA_FESTE.find((c) => c.slug === slug);
}
