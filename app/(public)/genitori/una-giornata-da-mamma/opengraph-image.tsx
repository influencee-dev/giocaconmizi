import { dimensioniOg, immagineOg } from "@/lib/seo/og";

export const alt = "Una giornata da mamma, il gioco gratuito per mamme — Giocamizi";
export const size = dimensioniOg;
export const contentType = "image/png";

/** L'anteprima del gioco per le mamme. */
export default function Image() {
  return immagineOg({
    titolo: "Una giornata da mamma",
    etichetta: "Il gioco per mamme · gratis",
    sottotitolo: "Dieci livelli, dalla colazione alla nanna",
    tinta: "viola",
    invito: "Gioca su giocamizi.it",
  });
}
