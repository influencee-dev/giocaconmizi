"use client";

import { useSearchParams } from "next/navigation";
import { TEMI_STAGIONALI } from "@/cards/registry";

const COMPLEANNO = "Crea il tuo biglietto di compleanno";

/**
 * Il titolo del creatore (24/11/2026): con lo sfondo di Natale (o di Capodanno, dall'1/12) («?tema=natale»,
 * il link dei biglietti di Natale e dei reel) dice «di Natale», non «di
 * compleanno». La pagina resta statica: Google e la prima pittura vedono il
 * titolo di sempre, il cambio avviene nel browser.
 */
function Titolo() {
  const tema = useSearchParams().get("tema");
  return <>{TEMI_STAGIONALI[tema ?? ""]?.titoloCrea ?? COMPLEANNO}</>;
}

export { Titolo as TitoloCreaDinamico, COMPLEANNO as TITOLO_CREA };
