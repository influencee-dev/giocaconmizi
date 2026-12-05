import type { NextConfig } from "next";
import spostamenti from "./content/directory-spostamenti.json";

/**
 * Content Security Policy: il browser carica solo da noi e dai pochi servizi
 * dichiarati nella privacy policy (Supabase, Google Analytics dopo il
 * consenso, il player di Instagram dopo il tocco). Next.js usa script inline
 * per l'idratazione: per questo 'unsafe-inline' resta negli script.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://vercel.live",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com https://tile.openstreetmap.org",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://vercel.live",
  "frame-src https://www.instagram.com https://www.youtube-nocookie.com https://www.tiktok.com https://vercel.live",
  "media-src 'self' blob: data:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Le foto esistono già in più larghezze (public/immagini): <Image> prende
  // direttamente il file giusto, senza /_next/image (lib/foto/caricatore-immagini.ts).
  images: {
    loader: "custom",
    loaderFile: "./lib/foto/caricatore-immagini.ts",
    // Le larghezze dei nostri file (public/immagini/<nome>-<L>.webp): con quelle di serie
    // (640, 750, 828, 1080…) un telefono che chiedeva 1080 riceveva il file da 1440 (5/12/2026).
    deviceSizes: [480, 640, 800, 960, 1440, 1920],
    imageSizes: [96, 160, 256, 384],
  },
  // Le pagine pubbliche sono statiche/ISR: velocità = SEO + bambini impazienti (piano §4.1).
  experimental: {
    optimizePackageImports: ["@supabase/supabase-js"],
  },
  // Le slide Instagram si disegnano a richiesta (lib/social/disegna.tsx) e
  // leggono dal disco Mizi, le foto delle guide e il carattere Nunito: su
  // Vercel quei file vanno inclusi a mano nella funzione.
  outputFileTracingIncludes: {
    // le anteprime di condivisione (lib/seo/og.tsx) leggono Nunito, Mizi e il logo;
    // i loro percorsi interni hanno un suffisso (opengraph-image-xxxx): basta il prefisso
    "/**/opengraph-image*": ["./lib/social/caratteri/*.ttf", "./public/mizi/mizi-intera.webp", "./public/mizi/giocamizi-logo-orizzontale.webp"],
    "/opengraph-image*": ["./lib/social/caratteri/*.ttf", "./public/mizi/mizi-intera.webp", "./public/mizi/giocamizi-logo-orizzontale.webp"],
    "/genitori/sotto-pressione/storia": ["./lib/social/caratteri/*.ttf", "./public/mizi/mizi-intera.webp", "./public/mizi/giocamizi-logo-orizzontale.webp"],
    "/social/[id]/[file]": ["./lib/social/caratteri/*.ttf", "./public/mizi/mizi-intera.webp", "./public/immagini/guida-*.webp"],
    "/admin/[codice]/social/anteprima/[id]/[file]": [
      "./lib/social/caratteri/*.ttf",
      "./public/mizi/mizi-intera.webp",
      "./public/immagini/guida-*.webp",
    ],
    "/admin/[codice]/social": ["./public/immagini/guida-*.webp"],
  },
  async redirects() {
    // L'indirizzo canonico è uno solo: gli alias vecchi del progetto Vercel
    // reindirizzano lì in modo permanente (SEO + niente doppioni).
    // Quando il dominio giocaconmizi.com sarà attivo, aggiungere qui anche
    // "giocaconmizi.vercel.app" e cambiare destinazione.
    const vecchiHost = ["giocaconmizi-influencees-projects.vercel.app"];
    // Schede e listing della directory passati a un'altra categoria
    // (content/directory-spostamenti.json): l'indirizzo vecchio resta valido.
    const directory = spostamenti.spostamenti.flatMap((g) =>
      g.indirizzi.map((i) => ({ source: i.da, destination: i.a, permanent: true })),
    );
    return [
      ...vecchiHost.map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        destination: "https://giocaconmizi.vercel.app/:path*",
        permanent: true,
      })),
      ...directory,
      // /tabelline da solo non è una pagina: ci sono solo le tabelline una per una
      // (/tabelline/tabellina-del-7). Tutte insieme stanno nella pagina del gioco.
      { source: "/tabelline", destination: "/giochi/tabelline", permanent: true },
      // L'indirizzo corto scritto nell'immagine delle storie del test (26/11/2026):
      // si ricorda e si scrive a mano; porta al test con la campagna della storia.
      {
        source: "/test",
        destination: "/genitori/sotto-pressione?utm_source=storia&utm_medium=social&utm_campaign=test-sotto-pressione",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      // La voce registrata di Mizi: il nome del file è la frase e la cartella è
      // la versione della voce, quindi un file non cambia mai.
      // Le foto: un giorno in memoria, poi il telefono ricontrolla mentre mostra
      // quella che ha (una foto rifatta con lo stesso nome arriva entro un giorno).
      {
        source: "/immagini/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      // Icone, disegni dei giochi e immagini di Mizi: stessa regola delle foto (5/12/2026,
      // lotto 3 dell'architettura: prima il telefono le richiedeva a ogni pagina).
      ...["/icone/:path*", "/figure/:path*", "/mizi/:path*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      })),
      {
        source: "/voce/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
          },
          { key: "Content-Security-Policy", value: CSP },
        ],
      },
    ];
  },
};

export default nextConfig;
