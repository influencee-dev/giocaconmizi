import { GIOCHI_MAMME } from "@/lib/famiglia/giochi-mamme";
import { dimensioniOg, immagineOg } from "@/lib/seo/og";

export const alt = "Un gioco gratuito per le mamme — Giocamizi";
export const size = dimensioniOg;
export const contentType = "image/png";

/** L'anteprima di condivisione di un gioco per le mamme. */
export default async function Image({ params }: { params: Promise<{ gioco: string }> }) {
  const { gioco } = await params;
  const g = GIOCHI_MAMME.find((x) => x.slug === gioco);
  return immagineOg({
    titolo: g ? g.titolo : "Giochi per le mamme",
    etichetta: "Giochi per le mamme · gratis",
    sottotitolo: "In stile sala giochi anni Novanta",
    tinta: "viola",
    invito: "Gioca su giocamizi.it",
  });
}
