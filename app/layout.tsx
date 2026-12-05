import type { Metadata, Viewport } from "next";
import { Nunito, Lexend } from "next/font/google";
import { site, url } from "@/lib/seo/seo";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

// Font ad alta leggibilità per le letture (piano §4.1)
const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
  // Serve solo ai testi delle storie (.testo-lettura): niente precarico su ogni pagina.
  preload: false,
});

/**
 * Prima che la pagina si disegni: se la scelta sui cookie è già fatta, il banner
 * (disegnato dal server) resta nascosto. Così chi arriva la prima volta lo vede
 * subito, senza aspettare il JavaScript, e chi ha già scelto non lo vede mai
 * lampeggiare. Stessa chiave di components/legal/analytics.ts. Allo stesso modo segna se
 * c'è il profilo della famiglia (lib/famiglia/profilo.ts): il saluto della home aspetta il
 * nome solo in quel caso (components/app/HomeApp.tsx).
 */
const SCELTA_COOKIE = `try{var v=localStorage.getItem("mizi.consenso-statistiche");if(v==="si"||v==="no")document.documentElement.dataset.consenso=v;if(localStorage.getItem("giocamizi-profilo"))document.documentElement.dataset.profilo="1"}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(url("/")),
  // Verifica della proprieta su Google Search Console (tag HTML).
  verification: { google: "n759tXs0ypLjV_uHMPFzt7MCbk6v6-3vA-5Sam42l_0" },
  title: {
    default: site.titoloDefault,
    template: `%s — ${site.nome}`,
  },
  description: site.descrizioneDefault,
  applicationName: site.nome,
  // Su iPhone, aggiunta alla schermata Home, si apre come un'app.
  appleWebApp: { capable: true, title: "Giocamizi", statusBarStyle: "default" },
  authors: [{ name: site.autore }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: site.nome,
    title: site.titoloDefault,
    description: site.descrizioneDefault,
    url: url("/"),
  },
  twitter: {
    card: "summary_large_image",
    title: site.titoloDefault,
    description: site.descrizioneDefault,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FFF3E6",
  width: "device-width",
  initialScale: 1,
  // I bambini toccano ovunque: lo zoom resta possibile, non lo blocchiamo.
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it" className={`${nunito.variable} ${lexend.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCELTA_COOKIE }} />
      </head>
      <body className="antialiased">
        {children}
        {/* Conteggio visite senza cookie e senza dati personali: non serve consenso. */}
        <Analytics />
      </body>
    </html>
  );
}
