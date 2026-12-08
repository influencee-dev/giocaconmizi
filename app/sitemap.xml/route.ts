import { url } from "@/lib/seo/seo";
import { RAMI_SITEMAP } from "@/lib/seo/sitemap-rami";

/**
 * /sitemap.xml è l'indice delle sitemap per ramo (app/sitemap.ts). L'indirizzo
 * resta quello già dato a Search Console e a robots.txt: Google segue l'indice
 * e mostra le pagine indicizzate ramo per ramo.
 */
export const revalidate = 600;

export function GET() {
  const voci = RAMI_SITEMAP.map((r) => `  <sitemap>\n    <loc>${url(`/sitemap/${r}.xml`)}</loc>\n  </sitemap>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${voci}\n</sitemapindex>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
