"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { componenti } from "@/games/componenti";
import { registraPartita } from "@/lib/giochi/partite";
import { registraNellAlbum, type EsitoAlbum, type GiocoBreve } from "@/lib/giochi/album";
import { conPunti, puntiPartita, registraPunti, type EsitoPunti } from "@/lib/giochi/punti";
import { ContestoPartita, type Partita } from "@/components/game-shell/partita";
import { DopoIlGioco } from "@/components/form/DopoIlGioco";

/**
 * Monta il gioco e raccoglie il risultato.
 * L'avanzamento viene registrato in locale (l'album di Mizi e il conto per
 * proporre il form al momento giusto) e inviato al server solo se c'è una
 * sessione: i giochi restano liberi e senza login (piano §2, decisione 1).
 */
export function Giocatore({
  slug,
  titolo,
  eta: etaDelServer,
  etaMin,
  etaMax,
  difficolta,
  demo: demoDelServer,
  giochi,
}: {
  slug: string;
  titolo: string;
  eta: number;
  /** Le età del gioco: servono per rileggere «?eta=» dall'indirizzo. */
  etaMin: number;
  etaMax: number;
  difficolta: 1 | 2 | 3;
  demo: boolean;
  /** Tutti i giochi giocabili: la festa finale ne propone uno. */
  giochi: GiocoBreve[];
}) {
  const Gioco = componenti[slug];

  // La pagina è statica, uguale per tutte le età (5/12/2026: prima il server la rifaceva
  // a ogni visita per leggere «?eta=»), e senza connessione arriva dalla memoria del
  // telefono (public/sw.js). Il gioco arriva disegnato all'età più piccola; se l'indirizzo
  // dice un'altra età, la chiave cambia e si rimonta subito, prima che parli (l'istruzione
  // la legge il guscio solo dopo il suo primo effetto, che si perde con il rimontaggio).
  const [eta, setEta] = useState(etaDelServer);
  const [demo, setDemo] = useState(demoDelServer);
  useEffect(() => {
    const domanda = new URLSearchParams(window.location.search);
    const scelta = Number(domanda.get("eta"));
    if (domanda.has("eta") && Number.isFinite(scelta) && scelta >= etaMin && scelta <= etaMax) setEta(scelta);
    if (domanda.get("demo") === "1") setDemo(true);
  }, [etaMin, etaMax]);

  const [finita, setFinita] = useState(false);
  const [esito, setEsito] = useState<EsitoAlbum | null>(null);
  const [punti, setPunti] = useState<EsitoPunti | null>(null);
  // Quanti livelli ha la partita: lo dice il guscio (GameShell), serve per i punti.
  const livelli = useRef(0);
  const segnaLivelli = useCallback((quanti: number) => {
    livelli.current = quanti;
  }, []);

  const alTermine = useCallback(
    (risultato: { score: number; stars: number }) => {
      registraPartita(slug);
      // Le partite dimostrative (?demo=1, per i reel) non riempiono l'album.
      if (!demo) setEsito(registraNellAlbum(slug, risultato.stars));
      // I giochi a punti: i punti si sommano a quelli del bambino (sul telefono).
      if (!demo && conPunti(slug)) setPunti(registraPunti(slug, puntiPartita(livelli.current, risultato.stars)));
      setFinita(true);

      void fetch("/api/progresso", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ slug, ...risultato }),
      }).catch(() => {
        // Il salvataggio non deve mai disturbare chi sta giocando.
      });
    },
    [slug, demo],
  );

  const azzera = useCallback(() => {
    setEsito(null);
    setPunti(null);
  }, []);
  const partita = useMemo<Partita>(
    () => ({ slug, titolo, eta, giochi, esito, azzera, demo, punti, segnaLivelli }),
    [slug, titolo, eta, giochi, esito, azzera, demo, punti, segnaLivelli],
  );

  if (!Gioco) return null;

  return (
    <ContestoPartita.Provider value={partita}>
      {/* Segno per globals.css: sotto lo schermo di gioco il piè di pagina non si disegna
          e non scarica le sue foto, che il gioco copre comunque. */}
      <span data-schermo-gioco hidden />
      <Gioco
        key={`${slug}-${eta}`}
        age={eta}
        difficulty={difficolta}
        demo={demo}
        onComplete={alTermine}
        aria-label={titolo}
      />
      {/* La proposta arriva a partita finita, mai durante */}
      {finita && <DopoIlGioco />}
    </ContestoPartita.Provider>
  );
}
