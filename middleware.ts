import { NextResponse, type NextRequest } from "next/server";
import { aggiornaSessione } from "@/lib/supabase/middleware";
import { lettoreAI } from "@/lib/protezione/crawler";
import {
  protetto,
  rispostaBloccato,
  rispostaLimite,
  rispostaTrappola,
  valuta,
} from "@/lib/protezione/limiti";

export async function middleware(request: NextRequest) {
  const percorso = request.nextUrl.pathname;

  // Quali AI leggono il sito e quali pagine (docs/metodo-visibilita-ai.md, «I lettori»):
  // una riga nei log di Vercel, cercabile con «lettoreAI». Niente IP, niente persone:
  // solo il nome del lettore dichiarato e la pagina.
  const lettore = lettoreAI(request.headers.get("user-agent") ?? "");
  if (lettore) console.log(JSON.stringify({ lettoreAI: lettore, percorso }));
  if (FILE_PER_LE_AI.includes(percorso) || percorso.startsWith("/sitemap/")) return NextResponse.next();

  // Dal 15/11/2026 le foto non passano più da /_next/image. Una pagina rimasta
  // aperta da prima (l'app installata la tiene in memoria anche per giorni)
  // le chiede ancora lì: la si manda al file vero invece di lasciarle rotte.
  if (percorso === "/_next/image") {
    const file = request.nextUrl.searchParams.get("url") ?? "";
    if (/^\/(immagini|mizi|esempi|cards|mascot)\/[A-Za-z0-9._/-]+$/.test(file) && !file.includes("..")) {
      return NextResponse.redirect(new URL(file, request.url), 307);
    }
    return new NextResponse(null, { status: 404 });
  }

  // Difesa dalle letture a raffica, solo sulle pagine protette (lib/protezione).
  if (protetto(percorso)) {
    // Su Vercel x-real-ip / x-forwarded-for li scrive la piattaforma.
    const ip =
      request.headers.get("x-real-ip") ??
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "";
    const esito = await valuta({
      percorso,
      ip,
      ua: request.headers.get("user-agent") ?? "",
      prefetch:
        request.headers.get("next-router-prefetch") === "1" ||
        request.headers.get("purpose") === "prefetch" ||
        request.headers.get("sec-purpose")?.includes("prefetch") === true,
    });
    if (esito.tipo === "trappola") return rispostaTrappola();
    if (esito.tipo === "bloccato") return rispostaBloccato();
    if (esito.tipo === "limite") return rispostaLimite(esito.riprova);
  }

  return aggiornaSessione(request);
}

/** File che il matcher prende solo per contare i lettori AI: niente sessione, niente limiti. */
const FILE_PER_LE_AI = ["/llms.txt", "/llms-full.txt", "/robots.txt", "/sitemap.xml"];

export const config = {
  matcher: [
    /*
     * Tutte le pagine tranne asset statici e immagini: le pagine pubbliche sono
     * statiche e non hanno bisogno del refresh, ma il matcher deve coprire
     * /account e /accedi per non perdere la sessione.
     */
    "/((?!_next/static|_next/image|favicon.ico|cards/|mascot/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|txt|xml)$).*)",
    // Solo per rimandare i vecchi indirizzi delle foto al file vero (vedi sopra).
    "/_next/image",
    // Solo per contare i lettori AI (vedi sopra): sono .txt e .xml, esclusi dalla riga prima.
    "/llms.txt",
    "/llms-full.txt",
    "/robots.txt",
    "/sitemap.xml",
    "/sitemap/:percorso*",
  ],
};
