"use client";

import { aggiornaSeServe } from "@/lib/giochi/offline";
import { Download, Share, SquarePlus, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { consensoStatistiche } from "@/components/legal/analytics";
import Link from "@/components/ui/Collegamento";

/**
 * La barretta «Scarica Giocamizi sul tuo telefono»: fissa in basso, SOLO sul
 * telefono (sotto i 768 px). Giocamizi è una web app (app/manifest.ts +
 * public/sw.js): si aggiunge alla schermata Home e si apre a tutto schermo,
 * senza passare dagli store.
 *
 * - Android/Chrome: il bottone apre la finestra di installazione del browser.
 * - iPhone/iPad (Safari): Apple non lo permette dal sito, quindi spieghiamo i
 *   due tocchi (Condividi → Aggiungi alla schermata Home).
 * - Altri browser: le istruzioni dal menu.
 *
 * LA NOVITÀ (25/11/2026, richiesta di Giorgia): al posto dell'invito a
 * scaricare l'app, la barretta mostra prima la novità del momento (NOVITA qui
 * sotto: oggi il test per i genitori). Chi la chiude con la X, o è già nella
 * sua pagina, rivede la barretta «Scarica Giocamizi» di sempre (il tutorial
 * «Come mettere Giocamizi sul telefono» la racconta). La novità compare anche
 * dentro l'app installata. Per cambiarla basta cambiare NOVITA: un id nuovo la
 * fa ricomparire anche a chi aveva chiuso quella vecchia.
 *
 * La novità chiusa ritorna dopo un giorno negli articoli e dopo tre giorni
 * altrove (pausaNovita). La barretta dell'app invece: non compare se l'app è
 * già aperta come app, se l'hai chiusa (per 30 giorni,
 * ricordato in localStorage, vedi lib/contenuti/legal.ts), finché c'è il banner dei
 * cookie, dentro i giochi e il pannello, e dove la pagina ha già una sua barra
 * fissa in basso ([data-barra-fissa], es. la scheda di un locale).
 */

export const CHIAVE_APP_CHIUSA = "giocamizi-app-chiusa";
export const CHIAVE_NOVITA_CHIUSA = "giocamizi-novita-chiusa";

/** La novità del momento, nella barretta in basso del telefono. */
export const NOVITA = {
  id: "test-sotto-pressione",
  // Scritta qui e non importata da lib/famiglia/sotto-pressione.ts: quel file ha
  // tutte le domande del test e finirebbe in ogni pagina. Se il test torna bozza,
  // mettere attiva: false.
  attiva: true,
  titolo: "E tu che mamma diventi sotto pressione?",
  sotto: "Il test · 10 minuti · gratis",
  href: "/genitori/sotto-pressione?utm_source=sito&utm_medium=barra-novita&utm_campaign=test-sotto-pressione",
  bottone: "Fai il test",
  /** Dove non serve: nella pagina stessa della novità. */
  nascostaSu: [/^\/genitori\/sotto-pressione/],
};

/**
 * La novità chiusa con la X RICOMPARE (26/11/2026, richiesta di Giorgia): dopo
 * un giorno negli articoli (/guide/…), dove si legge con calma e il test è più
 * vicino a quello che si sta leggendo, e dopo tre giorni nel resto del sito.
 */
const UN_GIORNO = 24 * 60 * 60 * 1000;
export function pausaNovita(percorso: string): number {
  return /^\/guide\//.test(percorso) ? UN_GIORNO : 3 * UN_GIORNO;
}
function novitaChiusa(percorso: string): boolean {
  try {
    const d = JSON.parse(window.localStorage.getItem(CHIAVE_NOVITA_CHIUSA) ?? "null") as { id?: string; t?: number } | null;
    return !!d && d.id === NOVITA.id && Date.now() - Number(d.t ?? 0) < pausaNovita(percorso);
  } catch {
    return false;
  }
}
const TRENTA_GIORNI = 30 * 24 * 60 * 60 * 1000;
const NASCOSTA = [/^\/giochi\/[^/]+\/gioca/, /^\/admin\//, /^\/la-tua-scheda\//, /^\/biglietti\/crea/, /^\/biglietti\/vedi/, /^\/natale\/letterina-babbo-natale/, /^\/accedi/, /^\/aggiungi-attivita/];

interface EventoInstallazione extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type Piattaforma = "ios" | "android" | "altro";

function chiusaDaPoco(): boolean {
  try {
    const t = Number(window.localStorage.getItem(CHIAVE_APP_CHIUSA) ?? 0);
    return Number.isFinite(t) && Date.now() - t < TRENTA_GIORNI;
  } catch {
    return false;
  }
}

function giaApp(): boolean {
  return window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

function piattaforma(): Piattaforma {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "altro";
}

export function BarraApp() {
  const percorso = usePathname() ?? "/";
  const [pronta, setPronta] = useState(false);
  const [chiusa, setChiusa] = useState(true);
  const [novitaVia, setNovitaVia] = useState(true);
  const [installata, setInstallata] = useState(false);
  const [banner, setBanner] = useState(true);
  const [altraBarra, setAltraBarra] = useState(false);
  const [richiesta, setRichiesta] = useState<EventoInstallazione | null>(null);
  const [os, setOs] = useState<Piattaforma>("altro");
  const [aiuto, setAiuto] = useState(false);

  // Una volta sola: service worker, piattaforma, stato salvato, eventi del browser.
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        /* senza service worker il sito funziona uguale */
      });
    }
    // Chi tiene i giochi sul telefono li riceve aggiornati dopo una pubblicazione nuova.
    const riallinea = window.setTimeout(() => void aggiornaSeServe(), 4000);
    setOs(piattaforma());
    setChiusa(giaApp() || chiusaDaPoco());
    setInstallata(giaApp());
    setBanner(consensoStatistiche() === null);
    setPronta(true);

    const suRichiesta = (e: Event) => {
      e.preventDefault();
      setRichiesta(e as EventoInstallazione);
    };
    const suInstallata = () => setChiusa(true);
    const suConsenso = () => setBanner(false);
    window.addEventListener("beforeinstallprompt", suRichiesta);
    window.addEventListener("appinstalled", suInstallata);
    window.addEventListener("giocamizi-consenso", suConsenso);
    return () => {
      window.clearTimeout(riallinea);
      window.removeEventListener("beforeinstallprompt", suRichiesta);
      window.removeEventListener("appinstalled", suInstallata);
      window.removeEventListener("giocamizi-consenso", suConsenso);
    };
  }, []);

  // A ogni pagina: c'è già un'altra barra fissa in basso?
  useEffect(() => {
    setAltraBarra(document.querySelector("[data-barra-fissa]") !== null);
    setAiuto(false);
    // A ogni pagina si ricontrolla: la novità chiusa ieri torna negli articoli.
    setNovitaVia(novitaChiusa(percorso));
  }, [percorso]);

  const posto = pronta && !banner && !altraBarra && !NASCOSTA.some((r) => r.test(percorso));
  const conNovita = posto && NOVITA.attiva && !novitaVia && !NOVITA.nascostaSu.some((r) => r.test(percorso));
  const visibile = posto && (conNovita || !chiusa);
  if (!visibile) return null;

  const chiudiNovita = () => {
    try {
      window.localStorage.setItem(CHIAVE_NOVITA_CHIUSA, JSON.stringify({ id: NOVITA.id, t: Date.now() }));
    } catch {
      /* senza spazio la novità tornerà alla prossima visita */
    }
    setNovitaVia(true);
  };

  if (conNovita)
    return (
      <>
        <div aria-hidden className="h-20 md:hidden" />
        <div
          role="region"
          aria-label="La novità di Giocamizi"
          style={{ bottom: "var(--barra-schede, 0px)" }}
          className="fixed inset-x-0 z-30 px-3 pb-3 md:hidden"
          data-barra-app
          data-novita={NOVITA.id}
        >
          <div className="flex items-center gap-3 rounded-[1.4rem] bg-notte py-2 pl-2 pr-1.5 text-white shadow-[0_14px_40px_-12px_rgba(31,36,48,0.6)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/mizi/mizi-faccia.webp" alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-xl bg-rosa object-cover" />
            <p className="min-w-0 flex-1 text-sm font-extrabold leading-tight">
              {NOVITA.titolo}
              <span className="block text-xs font-bold text-white/70">{NOVITA.sotto}</span>
            </p>
            <Link
              href={NOVITA.href}
              onClick={chiudiNovita}
              className="flex shrink-0 items-center rounded-2xl bg-giallo px-3.5 py-2.5 text-sm font-black text-notte"
              style={{ minHeight: 0 }}
              data-apri-novita
            >
              {NOVITA.bottone}
            </Link>
            <button
              type="button"
              onClick={chiudiNovita}
              aria-label="Non ora"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/70 hover:text-white"
              style={{ minHeight: 0, minWidth: 0 }}
              data-chiudi-novita
            >
              <X className="h-5 w-5" strokeWidth={2.6} aria-hidden />
            </button>
          </div>
        </div>
      </>
    );
  if (installata) return null;

  const chiudi = () => {
    try {
      window.localStorage.setItem(CHIAVE_APP_CHIUSA, String(Date.now()));
    } catch {
      /* senza spazio la barra tornerà alla prossima visita */
    }
    setChiusa(true);
  };

  const installa = async () => {
    if (richiesta) {
      await richiesta.prompt();
      const { outcome } = await richiesta.userChoice;
      setRichiesta(null);
      if (outcome === "accepted") setChiusa(true);
      return;
    }
    setAiuto((a) => !a);
  };

  return (
    <>
      {/* Spazio in fondo alla pagina, così la barra non copre il piè di pagina. */}
      <div aria-hidden className="h-20 md:hidden" />
      <div
        role="region"
        aria-label="Installa Giocamizi sul telefono"
        style={{ bottom: "var(--barra-schede, 0px)" }}
        className="fixed inset-x-0 z-30 px-3 pb-3 md:hidden"
        data-barra-app
      >
        {aiuto && (
          <div className="mb-2 rounded-[1.4rem] bg-white p-4 text-notte shadow-[0_14px_40px_-12px_rgba(31,36,48,0.45)]" role="dialog" aria-label="Come installare Giocamizi">
            <p className="font-black">Due tocchi e Mizi è sul tuo telefono</p>
            {os === "ios" ? (
              <ol className="mt-2 flex flex-col gap-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-crema font-black">1</span>
                  Tocca <Share className="h-4 w-4 shrink-0 text-azzurro" strokeWidth={2.6} aria-label="Condividi" /> <b>Condividi</b> nella barra di Safari
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-crema font-black">2</span>
                  Scegli <SquarePlus className="h-4 w-4 shrink-0" strokeWidth={2.6} aria-hidden /> <b>Aggiungi alla schermata Home</b>
                </li>
              </ol>
            ) : (
              <ol className="mt-2 flex flex-col gap-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-crema font-black">1</span>
                  Apri il menu del browser (i tre puntini <b>⋮</b>)
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-crema font-black">2</span>
                  Tocca <b>Installa app</b> o <b>Aggiungi a schermata Home</b>
                </li>
              </ol>
            )}
            <p className="mt-2 text-xs text-notte-tenue">Gratis, niente store, niente pubblicità. Si apre a tutto schermo come un&apos;app.</p>
          </div>
        )}
        <div className="flex items-center gap-3 rounded-[1.4rem] bg-notte py-2 pl-2 pr-1.5 text-white shadow-[0_14px_40px_-12px_rgba(31,36,48,0.6)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/app/icona-192.png" alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-xl" />
          <p className="min-w-0 flex-1 text-sm font-extrabold leading-tight">
            Scarica Giocamizi sul tuo telefono
            <span className="block text-xs font-bold text-white/70">Gratis · come un&apos;app</span>
          </p>
          <button
            type="button"
            onClick={installa}
            className="flex shrink-0 items-center gap-1.5 rounded-2xl bg-giallo px-3.5 py-2.5 text-sm font-black text-notte"
            style={{ minHeight: 0 }}
            data-installa
          >
            {!aiuto && <Download className="h-4 w-4" strokeWidth={2.8} aria-hidden />}
            {richiesta ? "Installa" : aiuto ? "Ok" : "Scarica"}
          </button>
          <button
            type="button"
            onClick={chiudi}
            aria-label="Non ora"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/70 hover:text-white"
            style={{ minHeight: 0, minWidth: 0 }}
            data-chiudi-app
          >
            <X className="h-5 w-5" strokeWidth={2.6} aria-hidden />
          </button>
        </div>
      </div>
    </>
  );
}
