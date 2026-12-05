"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "@/components/ui/Collegamento";
import { useSearchParams } from "next/navigation";
import { Biglietto, type DatiBiglietto } from "./Biglietto";
import { CATALOGO_STICKER, catalogoPerTema } from "./stickers";
import { biglietoInPng, datiPerLink, foglioA4, leggiDatiDaLink, linkInvito, numeroWhatsApp } from "@/lib/biglietti/condivisione";
import { FORMATI, frasi, misure, temi, TIPI, type FormatoId, type Tipo } from "@/lib/biglietti/biglietti";
import { VARIANTI, type Variante } from "./Sfondo";
import { Etichette, FOGLIO_A4, MAX_ETICHETTE, nomiOspiti } from "./Etichette";
import { FoglioFestone, PER_FOGLIO, TESTI_FESTONE, bandierine, fogli, type TestoFestone } from "./Festone";
import { FoglioTopper, anniTopper } from "./Topper";
import { FoglioSegnaposto, SEGNAPOSTO_PER_FOGLIO, fogliSegnaposto } from "./Segnaposto";
import { annuncia, MessaggioEsito } from "@/components/ui/Esito";
import { FacciaMizi } from "@/games/_engine/arte";
import { FoglioCaccia, INDIZI_PRONTI, MAX_CARATTERI_INDIZIO, NUMERO_INDIZI, indiziDaStampare } from "./Caccia";

/**
 * Il tool dei biglietti (piano §14.3).
 *
 * Tutto lato client: niente backend, niente login, niente filigrana.
 * Lo stato vive nell'URL, quindi "salva il link" e "arriva già precompilato da
 * una pagina tema" sono la stessa funzione. La foto è l'unica eccezione:
 * resta nel dispositivo (entra nel PNG, mai nel link).
 */

const VUOTO: DatiBiglietto = {
  tipo: "invito",
  tema: "palloncini",
  variante: "chiaro",
  nome: "",
  eta: "",
  frase: "",
  data: "",
  ora: "",
  luogo: "",
  conferma: "",
  firma: "",
  conMizi: false,
  carattere: "tondo",
  stickers: [],
  conQr: false,
};

/** Dove atterrano gli adesivi appena aggiunti: angoli e bordi, mai sul testo. */
const POSTI_LIBERI: [number, number][] = [
  [18, 16], [82, 16], [16, 72], [84, 66], [50, 12], [14, 44], [86, 44], [50, 94],
];

const MASSIMO_STICKER = 6;

/**
 * Studio UX del 14/11/2026: undici riquadri in fila spaventavano. Il biglietto
 * ora va a passi, con Mizi che dice cosa fare; il kit della festa (etichette,
 * festone, topper, segnaposto, caccia) ha la sua pagina, /biglietti/kit-festa,
 * e ci arriva col biglietto già fatto nel link.
 */
const PASSI = [
  { titolo: "Che biglietto è", mizi: "Ciao! Facciamo il biglietto insieme. Prima scegli: invito, auguri o grazie?" },
  { titolo: "Lo sfondo", mizi: "Ora lo sfondo: tocca quello che piace al festeggiato." },
  { titolo: "Le scritte", mizi: "Scrivi il nome: le frasi pronte compaiono già con il nome dentro." },
  { titolo: "Gli adesivi", mizi: "Tocca un adesivo per metterlo, poi spostalo col dito sul biglietto." },
  { titolo: "La foto", mizi: "Se vuoi, metti la foto del festeggiato. Resta sul tuo telefono." },
  { titolo: "I ritocchi", mizi: "Ultimi ritocchi: la forma delle lettere e Mizi nell'angolo." },
  { titolo: "Pronto!", mizi: "Il biglietto è pronto! Scaricalo o mandalo su WhatsApp. Poi, se vuoi, prepariamo il kit della festa." },
] as const;

/** Gli sfondi che si vedono subito; gli altri dietro «Vedi tutti». */
const TEMI_IN_EVIDENZA = ["palloncini", "unicorno", "dinosauri", "calcio", "principessa", "supereroe", "spazio", "sirena"];

export function Editor({ parte = "biglietto" }: { parte?: "biglietto" | "kit" }) {
  const kit = parte === "kit";
  const parametri = useSearchParams();
  const [passo, setPasso] = useState(0);
  const [tutto, setTutto] = useState(false);
  const [tuttiITemi, setTuttiITemi] = useState(false);
  // Chi arriva da una pagina a tema (es. «Biglietti di Natale») ha già tipo e
  // sfondo: si parte dalle scritte, e Mizi lo dice.
  const [sfondoGiaScelto, setSfondoGiaScelto] = useState(false);
  const inizio = useRef<HTMLDivElement>(null);
  const [dati, setDati] = useState<DatiBiglietto>(VUOTO);
  const [formato, setFormato] = useState<FormatoId>("a6");
  const [copiato, setCopiato] = useState(false);
  // I nomi degli invitati per le etichette: restano qui, mai nel link.
  const [ospiti, setOspiti] = useState("");
  const foglioEtichette = useRef<HTMLDivElement>(null);
  const nomi = useMemo(() => nomiOspiti(ospiti), [ospiti]);
  // Il festone usa solo il nome del festeggiato, già nel biglietto.
  const [testoFestone, setTestoFestone] = useState<TestoFestone>("buon-compleanno");
  const fogliFestone = useRef<HTMLDivElement>(null);
  const foglioTopper = useRef<HTMLDivElement>(null);
  const fogliSegnapostoRef = useRef<HTMLDivElement>(null);
  const foglioCaccia = useRef<HTMLDivElement>(null);
  // Gli indizi della caccia al tesoro: restano nel browser, come i nomi degli invitati.
  const [indizi, setIndizi] = useState<string[]>(() => Array(NUMERO_INDIZI).fill(""));
  const fogliDelFestone = useMemo(() => fogli(bandierine(testoFestone, dati.nome)), [testoFestone, dati.nome]);
  const contenitore = useRef<HTMLDivElement>(null);
  const trascinato = useRef<number | null>(null);

  // Precompilazione da querystring: è il link che arriva dalle pagine SEO.
  useEffect(() => {
    const tipo = parametri.get("tipo") as Tipo | null;
    const tema = parametri.get("tema");
    const eta = parametri.get("eta");
    const formatoUrl = parametri.get("formato") as FormatoId | null;
    const varianteUrl = parametri.get("variante") as Variante | null;
    const stato = parametri.get("b");

    if (stato) {
      const salvato = leggiDatiDaLink(stato);
      // Link rovinato: si riparte dal biglietto vuoto senza messaggi d'errore.
      if (salvato) {
        setDati((d) => ({ ...d, ...salvato }));
        // Chi torna con un biglietto già fatto lo ritrova tutto in una pagina.
        setTutto(true);
        return;
      }
    }

    setDati((d) => ({
      ...d,
      tipo: tipo && TIPI.includes(tipo) ? tipo : d.tipo,
      tema: tema && temi.some((t) => t.theme === tema) ? tema : d.tema,
      eta: eta ?? d.eta,
      variante: varianteUrl && VARIANTI.some((v) => v.id === varianteUrl) ? varianteUrl : d.variante,
    }));
    if (formatoUrl && FORMATI.some((f) => f.id === formatoUrl)) setFormato(formatoUrl);
    if (tema && temi.some((t) => t.theme === tema)) {
      setSfondoGiaScelto(true);
      setPasso(2);
    }
  }, [parametri]);

  const [larghezza, altezza] = misure(formato);

  const fraseSuggerite = useMemo(
    () => frasi(dati.tipo, dati.nome || "{nome}", dati.eta || "{eta}", dati.tema),
    [dati.tipo, dati.nome, dati.eta, dati.tema],
  );

  const aggiorna = useCallback(<K extends keyof DatiBiglietto>(chiave: K, valore: DatiBiglietto[K]) => {
    setDati((d) => ({ ...d, [chiave]: valore }));
  }, []);

  /* ---------- Adesivi ---------- */

  const stickers = dati.stickers ?? [];

  const aggiungiSticker = useCallback((id: string) => {
    setDati((d) => {
      const attuali = d.stickers ?? [];
      if (attuali.length >= MASSIMO_STICKER) return d;
      const [x, y] = POSTI_LIBERI[attuali.length % POSTI_LIBERI.length];
      return { ...d, stickers: [...attuali, { id, x, y, s: 1 }] };
    });
  }, []);

  const modificaSticker = useCallback((indice: number, cambio: Partial<{ x: number; y: number; s: number }>) => {
    setDati((d) => ({
      ...d,
      stickers: (d.stickers ?? []).map((st, i) => (i === indice ? { ...st, ...cambio } : st)),
    }));
  }, []);

  const togliSticker = useCallback((indice: number) => {
    setDati((d) => ({ ...d, stickers: (d.stickers ?? []).filter((_, i) => i !== indice) }));
  }, []);

  /* Trascinamento col dito o col mouse, direttamente sull'anteprima. */
  const spostaDalPuntatore = useCallback(
    (e: React.PointerEvent) => {
      const indice = trascinato.current;
      const box = contenitore.current?.getBoundingClientRect();
      if (indice === null || !box) return;
      const x = Math.min(92, Math.max(8, ((e.clientX - box.left) / box.width) * 100));
      const y = Math.min(94, Math.max(6, ((e.clientY - box.top) / box.height) * 100));
      modificaSticker(indice, { x, y });
    },
    [modificaSticker],
  );

  const iniziaTrascinamento = useCallback((e: React.PointerEvent) => {
    const bersaglio = (e.target as Element).closest("[data-sticker]");
    if (!bersaglio) return;
    trascinato.current = Number(bersaglio.getAttribute("data-sticker"));
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    e.preventDefault();
  }, []);

  const fineTrascinamento = useCallback(() => {
    trascinato.current = null;
  }, []);

  /* ---------- Foto ---------- */

  const caricaFoto = useCallback((file: File | undefined) => {
    if (!file) return;
    const lettore = new FileReader();
    lettore.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Ridotta a 600px: abbastanza per la stampa A5, leggera per il browser.
        const lato = Math.min(600, Math.max(img.width, img.height));
        const scala = lato / Math.max(img.width, img.height);
        const tela = document.createElement("canvas");
        tela.width = Math.round(img.width * scala);
        tela.height = Math.round(img.height * scala);
        tela.getContext("2d")?.drawImage(img, 0, 0, tela.width, tela.height);
        setDati((d) => ({ ...d, foto: tela.toDataURL("image/jpeg", 0.85) }));
      };
      img.src = String(lettore.result);
    };
    lettore.readAsDataURL(file);
  }, []);

  /* ---------- Uscite: PNG, link, WhatsApp ---------- */

  const scarica = useCallback(async () => {
    const svg = contenitore.current?.querySelector("svg");
    if (!svg) return;
    const png = await biglietoInPng(svg, larghezza, altezza);
    const link = document.createElement("a");
    link.download = `${dati.tipo}-${dati.nome || "compleanno"}.png`.toLowerCase().replace(/\s+/g, "-");
    link.href = png;
    link.click();
    annuncia("Fatto! Lo trovi nei download.", true);
  }, [altezza, larghezza, dati.nome, dati.tipo]);

  /* Solo per l'A6, il formato di carta: 4 copie su un foglio A4 da ritagliare. */
  const scaricaFoglio = useCallback(async () => {
    const svg = contenitore.current?.querySelector("svg");
    if (!svg) return;
    const png = await foglioA4(svg, larghezza, altezza);
    const link = document.createElement("a");
    link.download = `foglio-a4-${dati.tipo}-${dati.nome || "compleanno"}.png`.toLowerCase().replace(/\s+/g, "-");
    link.href = png;
    link.click();
    annuncia("Fatto! Lo trovi nei download.", true);
  }, [altezza, larghezza, dati.nome, dati.tipo]);

  const scaricaEtichette = useCallback(async () => {
    const svg = foglioEtichette.current?.querySelector("svg");
    if (!svg) return;
    const png = await biglietoInPng(svg, FOGLIO_A4.larghezza, FOGLIO_A4.altezza);
    const link = document.createElement("a");
    link.download = `etichette-${dati.nome || "festa"}.png`.toLowerCase().replace(/\s+/g, "-");
    link.href = png;
    link.click();
    annuncia("Fatto! Lo trovi nei download.", true);
  }, [dati.nome]);

  const scaricaFestone = useCallback(
    async (pagina: number) => {
      const svg = fogliFestone.current?.querySelector(`[data-foglio-festone="${pagina}"]`);
      if (!(svg instanceof SVGSVGElement)) return;
      const png = await biglietoInPng(svg, FOGLIO_A4.larghezza, FOGLIO_A4.altezza);
      const link = document.createElement("a");
      link.download = `festone-${dati.nome || "compleanno"}-${pagina}.png`.toLowerCase().replace(/\s+/g, "-");
      link.href = png;
      link.click();
    annuncia("Fatto! Lo trovi nei download.", true);
    },
    [dati.nome],
  );

  const scaricaTopper = useCallback(async () => {
    const svg = foglioTopper.current?.querySelector("svg");
    if (!svg) return;
    const png = await biglietoInPng(svg, FOGLIO_A4.larghezza, FOGLIO_A4.altezza);
    const link = document.createElement("a");
    link.download = `topper-torta-${dati.nome || "compleanno"}.png`.toLowerCase().replace(/\s+/g, "-");
    link.href = png;
    link.click();
    annuncia("Fatto! Lo trovi nei download.", true);
  }, [dati.nome]);

  const scaricaSegnaposto = useCallback(
    async (pagina: number) => {
      const svg = fogliSegnapostoRef.current?.querySelector(`[data-foglio-segnaposto="${pagina}"]`);
      if (!(svg instanceof SVGSVGElement)) return;
      const png = await biglietoInPng(svg, FOGLIO_A4.larghezza, FOGLIO_A4.altezza);
      const link = document.createElement("a");
      link.download = `segnaposto-${dati.nome || "festa"}-${pagina}.png`.toLowerCase().replace(/\s+/g, "-");
      link.href = png;
      link.click();
    annuncia("Fatto! Lo trovi nei download.", true);
    },
    [dati.nome],
  );

  const scaricaCaccia = useCallback(async () => {
    const svg = foglioCaccia.current?.querySelector("svg");
    if (!svg) return;
    const png = await biglietoInPng(svg, FOGLIO_A4.larghezza, FOGLIO_A4.altezza);
    const link = document.createElement("a");
    link.download = `caccia-al-tesoro-${dati.nome || "festa"}.png`.toLowerCase().replace(/\s+/g, "-");
    link.href = png;
    link.click();
    annuncia("Fatto! Lo trovi nei download.", true);
  }, [dati.nome]);

  const salvaNelLink = useCallback(() => {
    const codificato = datiPerLink(dati);
    const url = `${window.location.pathname}?b=${codificato}`;
    window.history.replaceState(null, "", url);
    void navigator.clipboard?.writeText(window.location.href).catch(() => undefined);
    setCopiato(true);
    annuncia("Link copiato: incollalo dove vuoi per ritrovare il biglietto.");
    window.setTimeout(() => setCopiato(false), 2500);
  }, [dati]);

  const invitoDigitale = useMemo(() => linkInvito(dati), [dati]);
  // Il biglietto passa dal link: niente foto e niente nomi degli invitati.
  const codiceBiglietto = useMemo(() => datiPerLink(dati), [dati]);

  const vaiA = useCallback((n: number) => {
    setPasso(Math.max(0, Math.min(PASSI.length - 1, n)));
    const cima = inizio.current;
    if (cima && cima.getBoundingClientRect().top < 0) cima.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);
  const vedi = (i: number) => kit || tutto || passo === i;

  const temiMostrati = useMemo(() => {
    if (tuttiITemi) return temi;
    const scelti = TEMI_IN_EVIDENZA.map((id) => temi.find((t) => t.theme === id)).filter((t) => t !== undefined);
    const attuale = temi.find((t) => t.theme === dati.tema);
    return attuale && !scelti.includes(attuale) ? [attuale, ...scelti.slice(0, -1)] : scelti;
  }, [tuttiITemi, dati.tema]);

  const sceltaSfondo = (
    <>
      <div className="grid grid-cols-4 gap-2" data-temi={temiMostrati.length}>
        {temiMostrati.map((t) => (
          <button
            key={t.theme}
            type="button"
            onClick={() => aggiorna("tema", t.theme)}
            aria-pressed={dati.tema === t.theme}
            aria-label={t.label}
            title={t.label}
            className={`overflow-hidden rounded-lg border-4 ${dati.tema === t.theme ? "border-viola" : "border-transparent"}`}
            style={{ minHeight: 0, minWidth: 0 }}
          >
            <Biglietto dati={{ ...VUOTO, tema: t.theme, variante: dati.variante }} larghezza={100} altezza={140} />
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setTuttiITemi((v) => !v)}
        className="min-h-14 rounded-bolla border-2 border-crema-scuro bg-white px-5 font-bold text-notte"
        data-tutti-i-temi
      >
        {tuttiITemi ? "Mostra meno sfondi" : `Vedi tutti i ${temi.length} sfondi`}
      </button>
      <Scelte valore={dati.variante} opzioni={VARIANTI} onCambia={(v) => aggiorna("variante", v as Variante)} />
    </>
  );

  const mandaSuWhatsApp = useCallback(() => {
    const testo = `${dati.nome ? `La festa di ${dati.nome}` : "Sei invitato!"} 🎉 Apri l'invito: ${window.location.origin}${invitoDigitale}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(testo)}`, "_blank", "noopener");
  }, [dati.nome, invitoDigitale]);

  const condividi = useCallback(async () => {
    const url = `${window.location.origin}${invitoDigitale}`;
    if (navigator.share) {
      await navigator
        .share({ title: "Il mio biglietto", text: dati.frase || "Guarda il biglietto che ho fatto", url })
        .catch(() => undefined);
    } else {
      await navigator.clipboard?.writeText(url).catch(() => undefined);
      setCopiato(true);
      window.setTimeout(() => setCopiato(false), 2500);
    }
  }, [dati.frase, invitoDigitale]);

  return (
    <div className={kit ? "mx-auto grid max-w-2xl gap-8" : "grid gap-8 lg:grid-cols-[1fr_minmax(0,22rem)]"}>
      <MessaggioEsito />
      {/* Anteprima (il kit non ne ha: ogni foglio si scarica dal suo riquadro) */}
      {!kit && (
      <div className="order-1 lg:order-2">
        <div className="lg:sticky lg:top-20">
          <div
            ref={contenitore}
            onPointerDown={iniziaTrascinamento}
            onPointerMove={spostaDalPuntatore}
            onPointerUp={fineTrascinamento}
            onPointerCancel={fineTrascinamento}
            className="mx-auto max-w-xs overflow-hidden rounded-morbido shadow-lg"
            style={{ aspectRatio: `${larghezza} / ${altezza}`, touchAction: "none" }}
          >
            <Biglietto dati={dati} larghezza={larghezza} altezza={altezza} />
          </div>
          {stickers.length > 0 && (
            <p className="mt-2 text-center text-sm font-bold text-notte-tenue">
              Trascina gli adesivi col dito per sistemarli
            </p>
          )}

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={scarica}
              className="rounded-bolla bg-rosa-forte px-6 py-4 text-lg font-extrabold text-white"
            >
              Scarica
            </button>
            {formato === "a6" && (
              <button
                type="button"
                onClick={scaricaFoglio}
                className="rounded-bolla bg-viola-forte px-5 py-4 font-extrabold text-white"
              >
                Foglio A4 (4 copie)
              </button>
            )}
            <button
              type="button"
              onClick={mandaSuWhatsApp}
              className="rounded-bolla bg-verde-forte px-5 py-4 font-extrabold text-white"
            >
              Invia su WhatsApp
            </button>
            <button
              type="button"
              onClick={condividi}
              className="rounded-bolla border-2 border-crema-scuro bg-white px-5 py-4 font-bold text-notte"
            >
              Condividi
            </button>
            <button
              type="button"
              onClick={salvaNelLink}
              className="rounded-bolla border-2 border-crema-scuro bg-white px-5 py-4 font-bold text-notte"
            >
              {copiato ? "Link copiato" : "Salva il link"}
            </button>
          </div>
          {dati.tipo === "invito" && (dati.luogo || dati.conferma) && (
            <p className="mt-2 text-center text-sm text-notte-tenue" data-nota-link>
              «Salva il link» e l&apos;invito digitale contengono quello che hai scritto, anche indirizzo e
              telefono: mandali solo agli invitati.
            </p>
          )}
          {formato === "a6" && (
            <p className="mt-2 text-center text-sm text-notte-tenue">
              Il foglio A4 ha quattro copie coi segni di taglio: stampa e ritaglia.
            </p>
          )}
          {dati.tipo === "invito" && numeroWhatsApp(dati.conferma) && (
            <div className="mt-2 flex flex-col gap-2">
              <p className="text-center text-sm text-notte-tenue">
                Chi riceve l&apos;invito troverà il bottone{" "}
                <strong>&quot;Confermo, ci saremo!&quot;</strong> che ti scrive su WhatsApp.
              </p>
              {/* Il ponte tra carta e WhatsApp: la funzione che i tool a
                  pagamento vendono come "QR RSVP". */}
              <label className="mx-auto flex items-start gap-3 rounded-morbido border-2 border-crema-scuro bg-white p-3 font-bold text-notte">
                <input
                  type="checkbox"
                  checked={dati.conQr ?? false}
                  onChange={(e) => aggiorna("conQr", e.target.checked)}
                  className="mt-0.5 h-6 w-6 shrink-0 accent-[#9B6DD6]"
                />
                <span className="text-sm">
                  Metti il QR sul biglietto: chi lo riceve <em>stampato</em> conferma
                  inquadrandolo col telefono
                </span>
              </label>
            </div>
          )}
        </div>
      </div>
      )}

      {/* Comandi */}
      <div className="order-2 flex min-w-0 flex-col gap-6 lg:order-1" data-passo={kit ? "kit" : tutto ? "tutto" : passo}>
        {!kit && (
          <div ref={inizio} className="flex scroll-mt-28 flex-col gap-3">
            <div className="flex items-center gap-3" data-mizi-guida>
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                <FacciaMizi emozione="felice" className="h-12 w-12" />
              </span>
              <p className="fumetto relative flex-1 rounded-morbido border-2 border-crema-scuro bg-white px-4 py-3 text-lg font-extrabold leading-snug text-notte">
                {tutto
                  ? "Ecco tutto il biglietto in una pagina: cambia quello che vuoi."
                  : passo === 2 && sfondoGiaScelto
                    ? "Lo sfondo è già pronto! Ora scrivi il nome: le frasi pronte compaiono già con il nome dentro."
                    : PASSI[passo].mizi}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              {!tutto && (
                <ol className="flex items-center" aria-label={`Passo ${passo + 1} di ${PASSI.length}: ${PASSI[passo].titolo}`}>
                  {PASSI.map((p, i) => (
                    <li key={p.titolo}>
                      <button
                        type="button"
                        onClick={() => vaiA(i)}
                        aria-label={`Vai al passo ${i + 1}: ${p.titolo}`}
                        aria-current={i === passo ? "step" : undefined}
                        className="flex h-10 w-7 items-center justify-center"
                        style={{ minHeight: 0, minWidth: 0 }}
                      >
                        <span className={`block h-3.5 w-3.5 rounded-full ${i <= passo ? "bg-viola-forte" : "bg-crema-scuro"}`} />
                      </button>
                    </li>
                  ))}
                </ol>
              )}
              <button
                type="button"
                onClick={() => setTutto((t) => !t)}
                className="min-h-12 rounded-bolla border-2 border-notte/15 bg-white px-3 text-sm font-bold text-notte"
                data-vedi-tutto
              >
                {tutto ? "Torna ai passi" : "Vedi tutto in una pagina"}
              </button>
            </div>
          </div>
        )}

        {kit && (
          <Gruppo titolo="1. La festa di chi">
            <Campo etichetta="Nome" valore={dati.nome} onCambia={(v) => aggiorna("nome", v)} placeholder="Sofia" />
            <Campo etichetta="Età" valore={dati.eta} onCambia={(v) => aggiorna("eta", v)} placeholder="5" />
            <p className="text-sm text-notte-tenue">Lo sfondo vale per tutti i fogli del kit.</p>
            {sceltaSfondo}
            <Link
              href={`/biglietti/crea?b=${codiceBiglietto}`}
              className="text-center font-extrabold text-viola-forte underline"
              data-torna-al-biglietto
            >
              ← Torna al biglietto
            </Link>
          </Gruppo>
        )}

        {!kit && vedi(0) && (
        <Gruppo titolo="1. Che biglietto è">
          <Scelte
            valore={dati.tipo}
            opzioni={TIPI.map((t) => ({ id: t, etichetta: t === "auguri" ? "Auguri" : t === "invito" ? "Invito" : "Grazie" }))}
            onCambia={(v) => aggiorna("tipo", v as Tipo)}
          />
          <Scelte
            valore={formato}
            opzioni={FORMATI.map((f) => ({ id: f.id, etichetta: f.nome }))}
            onCambia={(v) => setFormato(v as FormatoId)}
          />
        </Gruppo>
        )}

        {!kit && vedi(1) && <Gruppo titolo="2. Lo sfondo">{sceltaSfondo}</Gruppo>}

        {!kit && vedi(2) && (
        <Gruppo titolo="3. Che cosa c'è scritto">
          <Campo etichetta="Nome" valore={dati.nome} onCambia={(v) => aggiorna("nome", v)} placeholder="Sofia" />
          <Campo etichetta="Età" valore={dati.eta} onCambia={(v) => aggiorna("eta", v)} placeholder="5" />

          <div className="flex flex-col gap-2">
            <span className="font-bold text-notte">Frase</span>
            {!dati.nome.trim() && (
              <p className="rounded-morbido bg-crema p-3 text-sm text-notte-tenue" data-frasi-dopo-il-nome>
                Scrivi prima il nome: qui compaiono le frasi pronte, già con il nome dentro.
              </p>
            )}
            {dati.nome.trim() && fraseSuggerite.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => aggiorna("frase", f)}
                className={`rounded-morbido border-2 p-3 text-left text-sm ${
                  dati.frase === f ? "border-viola bg-viola/10" : "border-crema-scuro bg-white"
                }`}
                style={{ minHeight: 0 }}
              >
                {f}
              </button>
            ))}
            <Campo
              etichetta="Oppure scrivila tu"
              valore={dati.frase}
              onCambia={(v) => aggiorna("frase", v)}
              placeholder="Ti aspetto alla mia festa"
            />
          </div>

          {dati.tipo === "invito" && (
            <>
              <Campo etichetta="Data" valore={dati.data} onCambia={(v) => aggiorna("data", v)} placeholder="sabato 12 aprile" />
              <Campo etichetta="Ora" valore={dati.ora} onCambia={(v) => aggiorna("ora", v)} placeholder="dalle 16 alle 19" />
              <Campo etichetta="Dove" valore={dati.luogo} onCambia={(v) => aggiorna("luogo", v)} placeholder="Via dei Tigli 4" />
              <Campo
                etichetta="Conferma a (numero WhatsApp)"
                valore={dati.conferma}
                onCambia={(v) => aggiorna("conferma", v)}
                placeholder="333 1234567"
              />
            </>
          )}

          <Campo etichetta="Firma" valore={dati.firma} onCambia={(v) => aggiorna("firma", v)} placeholder="Sofia e mamma" />
        </Gruppo>
        )}

        {!kit && vedi(3) && (
        <Gruppo titolo="4. Adesivi">
          <div className="grid grid-cols-4 gap-2">
            {catalogoPerTema(dati.tema).map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => aggiungiSticker(v.id)}
                aria-label={`Aggiungi ${v.nome}`}
                title={v.nome}
                disabled={stickers.length >= MASSIMO_STICKER}
                className="rounded-morbido border-2 border-crema-scuro bg-white p-2 disabled:opacity-40"
                style={{ minHeight: 0, minWidth: 0 }}
              >
                <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
                  {v.disegno}
                </svg>
              </button>
            ))}
          </div>
          {stickers.length > 0 && (
            <div className="flex flex-col gap-2">
              {stickers.map((st, i) => {
                const voce = CATALOGO_STICKER.find((v) => v.id === st.id);
                // flex-wrap: sugli schermi stretti i bottoni scendono sotto
                // il nome invece di sfondare il bordo.
                return (
                  <div key={i} className="flex flex-wrap items-center gap-2 rounded-morbido border-2 border-crema-scuro bg-white p-2">
                    <span className="flex min-w-0 flex-1 items-center gap-2">
                      <svg viewBox="0 0 100 100" className="h-9 w-9 shrink-0" aria-hidden>
                        {voce?.disegno}
                      </svg>
                      <span className="min-w-0 truncate text-sm font-bold text-notte">{voce?.nome}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => modificaSticker(i, { s: Math.max(0.6, st.s - 0.2) })}
                      aria-label={`Rimpicciolisci ${voce?.nome}`}
                      className="h-10 w-10 rounded-full border-2 border-crema-scuro font-extrabold text-notte"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      onClick={() => modificaSticker(i, { s: Math.min(2, st.s + 0.2) })}
                      aria-label={`Ingrandisci ${voce?.nome}`}
                      className="h-10 w-10 rounded-full border-2 border-crema-scuro font-extrabold text-notte"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => togliSticker(i)}
                      aria-label={`Togli ${voce?.nome}`}
                      className="h-10 w-10 rounded-full border-2 border-crema-scuro font-extrabold text-rosso"
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>
          )}
          <p className="text-sm text-notte-tenue">
            Disegni nostri, senza personaggi con copyright: si possono stampare e
            regalare in tutta tranquillità.
          </p>
        </Gruppo>
        )}

        {!kit && vedi(4) && (
        <Gruppo titolo="5. La foto del festeggiato">
          {dati.foto ? (
            <div className="flex items-center gap-3">
              {/* L'anteprima tonda replica il ritaglio sul biglietto. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={dati.foto} alt="Foto scelta" className="h-16 w-16 rounded-full object-cover" />
              <button
                type="button"
                onClick={() => setDati((d) => ({ ...d, foto: undefined }))}
                className="rounded-bolla border-2 border-crema-scuro bg-white px-4 py-3 font-bold text-notte"
              >
                Togli la foto
              </button>
            </div>
          ) : (
            <label className="flex cursor-pointer items-center justify-center rounded-morbido border-2 border-dashed border-crema-scuro bg-white p-4 font-bold text-notte-tenue">
              Scegli una foto dal telefono
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => caricaFoto(e.target.files?.[0])}
              />
            </label>
          )}
          <p className="text-sm text-notte-tenue">
            La foto resta sul tuo dispositivo: entra nel biglietto scaricato, mai
            nei link che condividi.
          </p>
        </Gruppo>
        )}

        {!kit && vedi(5) && (
        <Gruppo titolo="6. Ritocchi">
          <Scelte
            valore={dati.carattere}
            opzioni={[
              { id: "tondo", etichetta: "Tondo" },
              { id: "stampatello", etichetta: "STAMPATELLO" },
            ]}
            onCambia={(v) => aggiorna("carattere", v as DatiBiglietto["carattere"])}
          />
          <label className="flex items-center gap-3 font-bold text-notte">
            <input
              type="checkbox"
              checked={dati.conMizi}
              onChange={(e) => aggiorna("conMizi", e.target.checked)}
              className="h-6 w-6 accent-[#9B6DD6]"
            />
            Metti Mizi nell&apos;angolo
          </label>
        </Gruppo>
        )}

        {!kit && (tutto || passo === PASSI.length - 1) && (
          <section className="flex flex-col gap-3 rounded-morbido bg-giallo/30 p-5" data-passo-fatto>
            <h2 className="text-xl font-extrabold text-notte">Prepara il kit della festa</h2>
            <p className="text-notte">
              Etichette per i sacchettini, festone col nome, topper per la torta, segnaposto e caccia al
              tesoro: tutto con lo stesso sfondo del biglietto, da stampare a casa.
            </p>
            <Link
              href={`/biglietti/kit-festa?b=${codiceBiglietto}`}
              className="flex min-h-14 items-center justify-center rounded-bolla bg-viola-forte px-6 text-lg font-extrabold text-white"
              data-link-kit
            >
              Prepara il kit della festa
            </Link>
          </section>
        )}

        {!kit && !tutto && (
          <div className="grid grid-cols-2 gap-3" data-navigazione-passi>
            <button
              type="button"
              onClick={() => vaiA(passo - 1)}
              disabled={passo === 0}
              className="min-h-16 rounded-bolla border-2 border-crema-scuro bg-white px-5 text-lg font-bold text-notte disabled:opacity-40"
              data-indietro
            >
              ← Indietro
            </button>
            {passo < PASSI.length - 1 ? (
              <button type="button" onClick={() => vaiA(passo + 1)} className="min-h-16 rounded-bolla bg-viola-forte px-5 text-lg font-extrabold text-white" data-avanti>
                Avanti →
              </button>
            ) : (
              <button type="button" onClick={() => vaiA(0)} className="min-h-16 rounded-bolla border-2 border-crema-scuro bg-white px-5 text-lg font-bold text-notte" data-ricomincia>
                Dall&apos;inizio
              </button>
            )}
          </div>
        )}

        {kit && (
        <>
        <Gruppo titolo="2. Etichette per i sacchettini">
          <p className="text-sm text-notte-tenue">
            Un foglio A4 con un cartellino &quot;Grazie&quot; per ogni invitato, nello stesso
            tema del biglietto: stampa, ritaglia sul tratteggio e lega al sacchetto.
          </p>
          <label className="flex flex-col gap-1">
            <span className="font-bold text-notte">Nomi degli invitati (uno per riga)</span>
            <textarea
              value={ospiti}
              onChange={(e) => setOspiti(e.target.value)}
              rows={5}
              placeholder={"Martina\nLeo\nAurora"}
              className="rounded-morbido border-2 border-crema-scuro px-4 py-3 text-lg text-notte"
            />
          </label>
          <p className="text-sm text-notte-tenue">
            {nomi.length}/{MAX_ETICHETTE} etichette. I nomi restano sul tuo dispositivo: non
            finiscono nel link del biglietto.
          </p>
          <button
            type="button"
            onClick={scaricaEtichette}
            disabled={nomi.length === 0}
            className="rounded-bolla bg-viola-forte px-5 py-4 font-extrabold text-white disabled:opacity-50"
          >
            Scarica le etichette (A4)
          </button>
          {/* Il foglio vero, fuori dallo schermo: serve solo per generare il PNG. */}
          <div ref={foglioEtichette} aria-hidden className="hidden">
            {nomi.length > 0 && (
              <Etichette nomi={nomi} tema={dati.tema} variante={dati.variante} festeggiato={dati.nome} />
            )}
          </div>
        </Gruppo>

        <Gruppo titolo="3. Festone col nome">
          <p className="text-sm text-notte-tenue">
            Una bandierina per lettera, nello stesso tema del biglietto, 6 per foglio A4.
            Ritaglia sul tratteggio, piega la linguetta sullo spago e incolla: il numerino
            dice l&apos;ordine.
          </p>
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 font-bold text-notte">Cosa c&apos;è scritto</legend>
            {TESTI_FESTONE.map((t) => (
              <label key={t.id} className="flex items-center gap-3 text-notte">
                <input
                  type="radio"
                  name="testo-festone"
                  checked={testoFestone === t.id}
                  onChange={() => setTestoFestone(t.id)}
                  className="h-5 w-5 accent-[#9B6DD6]"
                />
                {t.etichetta}
              </label>
            ))}
          </fieldset>
          {fogliDelFestone.length === 0 ? (
            <p className="text-sm text-notte-tenue">Scrivi il nome del festeggiato al punto 1.</p>
          ) : (
            <>
              <p className="text-sm text-notte-tenue">
                {fogliDelFestone.flat().length} bandierine su {fogliDelFestone.length}{" "}
                {fogliDelFestone.length === 1 ? "foglio" : "fogli"}: scarica e stampa ogni foglio.
              </p>
              <div className="flex flex-wrap gap-2">
                {fogliDelFestone.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => scaricaFestone(i + 1)}
                    className="rounded-bolla bg-viola-forte px-5 py-3 font-extrabold text-white"
                  >
                    Scarica il foglio {i + 1} di {fogliDelFestone.length}
                  </button>
                ))}
              </div>
            </>
          )}
          {/* I fogli veri, fuori dallo schermo: servono solo per generare i PNG. */}
          <div ref={fogliFestone} aria-hidden className="hidden">
            {fogliDelFestone.map((lettere, i) => (
              <FoglioFestone
                key={i}
                lettere={lettere}
                primo={i * PER_FOGLIO + 1}
                tema={dati.tema}
                variante={dati.variante}
                pagina={i + 1}
              />
            ))}
          </div>
        </Gruppo>

        <Gruppo titolo="4. Topper per la torta">
          <p className="text-sm text-notte-tenue">
            Un foglio A4 nello stesso tema del biglietto: un disco grande con gli anni e il nome
            da mettere sulla torta, e 8 dischetti per i cupcake. Ritaglia sul tratteggio e fissa
            uno stecchino dietro con lo scotch.
          </p>
          <p className="text-sm text-notte-tenue" data-topper-riepilogo>
            {anniTopper(dati.eta) !== null
              ? `Il disco grande dice ${anniTopper(dati.eta)}${dati.nome.trim() ? ` e ${dati.nome.trim()}` : ""}.`
              : "Senza l'età (punto 1) al posto del numero c'è una stella."}
          </p>
          <button type="button" onClick={scaricaTopper} className="rounded-bolla bg-viola-forte px-5 py-4 font-extrabold text-white" data-scarica-topper>
            Scarica il topper (A4)
          </button>
          {/* Il foglio vero, fuori dallo schermo: serve solo per generare il PNG. */}
          <div ref={foglioTopper} aria-hidden className="hidden">
            <FoglioTopper nome={dati.nome} eta={dati.eta} tema={dati.tema} variante={dati.variante} />
          </div>
        </Gruppo>

        <Gruppo titolo="5. Segnaposto per la tavola">
          <p className="text-sm text-notte-tenue">
            Un cartoncino per ogni invitato con il suo nome, nello stesso tema del biglietto, {SEGNAPOSTO_PER_FOGLIO} per
            foglio A4. Ritaglia sul tratteggio e piega a tenda sui puntini: il nome si legge da tutti e due i lati.
          </p>
          {nomi.length === 0 ? (
            <p className="text-sm font-bold text-notte" data-segnaposto-vuoto>
              Scrivi i nomi degli invitati al punto 2: i segnaposto usano gli stessi.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {fogliSegnaposto(nomi).map((_, i, tutti) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => void scaricaSegnaposto(i + 1)}
                  className="rounded-bolla bg-viola-forte px-5 py-4 font-extrabold text-white"
                  data-scarica-segnaposto={i + 1}
                >
                  {tutti.length === 1 ? "Scarica i segnaposto (A4)" : `Scarica i segnaposto, foglio ${i + 1} di ${tutti.length}`}
                </button>
              ))}
            </div>
          )}
          {/* I fogli veri, fuori dallo schermo: servono solo per generare i PNG. */}
          <div ref={fogliSegnapostoRef} aria-hidden className="hidden">
            {fogliSegnaposto(nomi).map((gruppo, i) => (
              <FoglioSegnaposto key={i} nomi={gruppo} tema={dati.tema} variante={dati.variante} festeggiato={dati.nome} pagina={i + 1} />
            ))}
          </div>
        </Gruppo>

        <Gruppo titolo="6. Caccia al tesoro">
          <p className="text-sm text-notte-tenue">
            {NUMERO_INDIZI} cartoncini «Indizio» nello stesso tema del biglietto. Ogni indizio dice dove
            trovare il successivo, l&apos;ultimo porta al tesoro. Gli indizi pronti sono per una caccia
            in casa: cambiali come vuoi, quelli lasciati vuoti restano come suggeriti.
          </p>
          <div className="flex flex-col gap-2">
            {indizi.map((testo, i) => (
              <label key={i} className="flex flex-col gap-1">
                <span className="text-sm font-bold text-notte">
                  {i === NUMERO_INDIZI - 1 ? "Ultimo indizio (porta al tesoro)" : `Indizio ${i + 1}`}
                </span>
                <input
                  value={testo}
                  maxLength={MAX_CARATTERI_INDIZIO}
                  onChange={(e) => setIndizi((v) => v.map((x, k) => (k === i ? e.target.value : x)))}
                  placeholder={INDIZI_PRONTI[i]}
                  className="rounded-morbido border-2 border-crema-scuro px-4 py-3 text-base text-notte"
                  data-campo-indizio={i + 1}
                />
              </label>
            ))}
          </div>
          <button type="button" onClick={scaricaCaccia} className="rounded-bolla bg-viola-forte px-5 py-4 font-extrabold text-white" data-scarica-caccia>
            Scarica la caccia al tesoro (A4)
          </button>
          {/* Il foglio vero, fuori dallo schermo: serve solo per generare il PNG. */}
          <div ref={foglioCaccia} aria-hidden className="hidden">
            <FoglioCaccia indizi={indiziDaStampare(indizi)} tema={dati.tema} variante={dati.variante} festeggiato={dati.nome} />
          </div>
        </Gruppo>
        </>
        )}
      </div>
    </div>
  );
}

function Gruppo({ titolo, children }: { titolo: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-morbido border-2 border-crema-scuro bg-white p-4">
      <h2 className="text-lg font-extrabold text-notte">{titolo}</h2>
      {children}
    </section>
  );
}

function Campo({
  etichetta,
  valore,
  onCambia,
  placeholder,
}: {
  etichetta: string;
  valore: string;
  onCambia: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="font-bold text-notte">{etichetta}</span>
      <input
        type="text"
        value={valore}
        placeholder={placeholder ? `es. ${placeholder}` : undefined}
        onChange={(e) => onCambia(e.target.value)}
        className="rounded-morbido border-2 border-crema-scuro bg-white px-4 py-3 text-lg text-notte"
        style={{ minHeight: "3.25rem" }}
      />
    </label>
  );
}

function Scelte({
  valore,
  opzioni,
  onCambia,
}: {
  valore: string;
  opzioni: { id: string; etichetta: string }[];
  onCambia: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {opzioni.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => onCambia(o.id)}
          aria-pressed={valore === o.id}
          className={`rounded-bolla px-4 py-3 font-bold ${
            valore === o.id ? "bg-viola-forte text-white" : "border-2 border-crema-scuro bg-white text-notte"
          }`}
          style={{ minHeight: "3rem", minWidth: 0 }}
        >
          {o.etichetta}
        </button>
      ))}
    </div>
  );
}
