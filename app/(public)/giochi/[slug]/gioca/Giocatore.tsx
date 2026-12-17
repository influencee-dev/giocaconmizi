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
  etaMin,
  etaMax,
  difficolta,
  giochi,
}: {
  slug: string;
  titolo: string;
  /** Le età del gioco: servono per rileggere «?eta=» dall'indirizzo. */
  etaMin: number;
  etaMax: number;
  difficolta: 1 | 2 | 3;
  /** Tutti i giochi giocabili: la festa finale ne propone uno. */
  giochi: GiocoBreve[];
}) {
  const Gioco = componenti[slug];

  // L'età scelta dall'hub e la partita dimostrativa arrivano nell'indirizzo
  // («?eta=», «?demo=1») e si leggono qui: la pagina è uguale per tutti e sta
  // in cache (anche senza connessione, public/sw.js). Il gioco parte solo dopo
  // averle lette, così non si monta prima all'età sbagliata.
  const [eta, setEta] = useState(etaMin);
  const [demo, setDemo] = useState(false);
  const [pronto, setPronto] = useState(false);
  useEffect(() => {
    const domanda = new URLSearchParams(window.location.search);
    const scelta = Number(domanda.get("eta"));
    if (domanda.has("eta") && Number.isFinite(scelta) && scelta >= etaMin && scelta <= etaMax) setEta(scelta);
    if (domanda.get("demo") === "1") setDemo(true);
    setPronto(true);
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
  // Un attimo, fino alla lettura dell'indirizzo: lo spazio resta, niente salti.
  if (!pronto) return <div className="min-h-[70vh]" aria-busy="true" />;

  return (
    <ContestoPartita.Provider value={partita}>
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
