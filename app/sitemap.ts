import type { MetadataRoute } from "next";
import { games } from "@/games/registry";
import { tutteLeStorie } from "@/lib/contenuti/content";
import { tutteLePagine } from "@/lib/biglietti/biglietti";
import { esempiPubblicati } from "@/lib/biglietti/esempi";
import { GUIDE } from "@/lib/contenuti/guide";
import { CITTA_FESTE } from "@/lib/directory/feste";
import { CITTA_EVENTI, eventiAttivi } from "@/lib/natale/eventi-natale";
import { percorsoRegione, regioniEventi } from "@/lib/natale/eventi-regioni";
import { CATEGORIE_ATTIVE, LISTING, REGIONI_CATEGORIA, SCHEDE, percorsoScheda } from "@/lib/directory/directory";
import { classi, eta, url } from "@/lib/seo/seo";
import { NUMERI_TABELLINE, percorsoTabellina } from "@/lib/seo/tabelline";
import { chiaveScheda, pubblicate } from "@/lib/directory/directory-db";
import { dataDi, dataGioco } from "@/lib/seo/date-pagine";
import { fotoDellaPagina, fotoGuida } from "@/lib/foto/foto";
import { percorsoRisorsa } from "@/lib/risorse/risorse-educative";
import { PERCORSO_TUTORIAL, TUTORIAL, percorsoTutorial } from "@/lib/contenuti/tutorial";
import { categorieAttive, listingRisorse, percorsoCategoriaRisorse, percorsoListingRisorse } from "@/lib/risorse/risorse-categorie";
import { risorseVisibili } from "@/lib/risorse/risorse-reclamo";
import { RAMI_SITEMAP, type RamoSitemap } from "@/lib/seo/sitemap-rami";
import { GIOCHI_MAMME, percorsoGiocoMamme } from "@/lib/famiglia/giochi-mamme";
import { GIORNATA } from "@/lib/famiglia/giornata-mamma";
import { PERCORSO as TEST_GENITORI, PERCORSO_PUBBLICO as TEST_GENITORI_PUBBLICO } from "@/lib/famiglia/sotto-pressione";

/**
 * Sitemap generata dal registry e dai contenuti: un nuovo gioco o una nuova
 * storia entrano in sitemap con il commit, senza passaggi manuali (§4.4).
 *
 * Dall'8/12/2026 è divisa per ramo (piano «Portale feste ed esperienze»):
 * /sitemap/<ramo>.xml, e /sitemap.xml è l'indice (app/sitemap.xml/route.ts).
 * Così Search Console mostra le pagine indicizzate di ogni ramo.
 */
// Si rigenera ogni 10 minuti: una scheda tolta dal titolare esce anche da qui.
export const revalidate = 600;

export async function generateSitemaps() {
  return RAMI_SITEMAP.map((id) => ({ id }));
}

export default async function sitemap({ id }: { id: string | Promise<string> }): Promise<MetadataRoute.Sitemap> {
  const ramo = String(await id).replace(/\.xml$/, "") as RamoSitemap;
  return (await vociPerRamo())[ramo] ?? [];
}

async function vociPerRamo(): Promise<Record<RamoSitemap, MetadataRoute.Sitemap>> {
  const risposte = await pubblicate();
  const tolta = (s: (typeof SCHEDE)[number]) => risposte.get(chiaveScheda(s))?.tipo === "rimuovi";
  const risorse = await risorseVisibili();
  // Date vere (lib/seo/date-pagine.json, dalla storia git): Google ignora i
  // lastmod di una sitemap che dice "modificato adesso" su ogni pagina.
  // Dove una data non c'è, niente lastmod: meglio di uno falso.
  const pagina = (percorso: string) =>
    percorso === "/" ? "app/(public)/page.tsx" : `app/(public)${percorso}/page.tsx`;
  const giochiLive = games.filter((g) => g.status === "live");
  const ultimoGioco = dataDi(...giochiLive.map((g) => dataGioco(g.slug)?.toISOString().slice(0, 10)));
  const giorno = (d: Date | undefined) => d?.toISOString().slice(0, 10);
  const ultimaCitta = CITTA_FESTE.map((c) => c.aggiornata).sort().at(-1);
  const ultimaGuida = GUIDE.map((g) => g.aggiornata).sort().at(-1);
  const storie = tutteLeStorie();
  const ultimaStoria = dataDi(...storie.map((s) => `content/stories/${s.slug}.md`));
  /** Le pagine indice cambiano quando cambia ciò che elencano. */
  const DATI_INDICE: Record<string, (string | undefined)[]> = {
    "/": [giorno(ultimoGioco), ultimaGuida, ultimaCitta],
    "/giochi": [giorno(ultimoGioco)],
    "/storie": [giorno(ultimaStoria)],
    "/storie/stampatello": [giorno(ultimaStoria)],
    "/storie/minuscolo": [giorno(ultimaStoria)],
    "/storie/corsivo": [giorno(ultimaStoria)],
    "/coding": [giorno(dataDi(...giochiLive.filter((g) => g.skill === "coding").map((g) => giorno(dataGioco(g.slug)))))],
    "/biglietti": ["lib/biglietti/biglietti.ts", "cards/registry.ts"],
    "/biglietti/crea": ["cards/registry.ts"],
    "/biglietti/kit-festa": ["cards/registry.ts", "components/biglietti/Editor.tsx"],
    "/biglietti/esempi": ["lib/biglietti/esempi.ts"],
    "/natale": ["lib/natale/natale.ts", "lib/natale/eventi-natale.ts"],
    "/natale/letterina-babbo-natale": ["lib/natale/natale.ts", "components/natale/EditorLetterina.tsx"],
    "/natale/biglietti-di-natale": ["cards/registry.ts"],
    "/natale/auguri-di-buon-anno": ["cards/registry.ts", "app/(public)/natale/auguri-di-buon-anno/page.tsx"],
    "/natale/eventi": ["lib/natale/eventi-natale.ts"],
    "/natale/disegni-da-colorare": ["lib/natale/disegni-natale.ts"],
    "/natale/biglietti-di-natale-da-colorare": ["lib/natale/natale.ts", "app/(public)/natale/biglietti-di-natale-da-colorare/page.tsx"],
    "/disegni-da-colorare": ["lib/giochi/disegni-da-colorare.ts", "app/(public)/disegni-da-colorare/page.tsx"],
    "/unisci-i-puntini-da-stampare": ["lib/giochi/puntini-da-stampare.ts", "app/(public)/unisci-i-puntini-da-stampare/page.tsx"],
    "/guide": [ultimaGuida],
    "/feste": [ultimaCitta],
    "/metodo": ["content/hubs/metodo.md"],
    "/genitori/una-giornata-da-mamma": ["lib/famiglia/giornata-mamma.ts"],
    ...Object.fromEntries(GIOCHI_MAMME.map((g) => [percorsoGiocoMamme(g), ["app/(public)/genitori/[gioco]/page.tsx"]])),
    "/perche-lo-facciamo": ["content/hubs/perche-lo-facciamo.md"],
    "/risorse-educative-bambini": ["lib/risorse/risorse-educative-dati.ts", "lib/risorse/risorse-educative.ts", "lib/risorse/risorse-categorie.ts"],
  };
  const ALIAS_COMPETENZA: Record<string, string[]> = {
    lettere: ["alfabeto", "fonetica", "lettura"],
    lettura: ["lettura", "comprensione"],
  };

  const statiche = [
    "/",
    "/giochi",
    "/storie",
    "/storie/stampatello",
    "/storie/minuscolo",
    "/storie/corsivo",
    "/coding",
    "/biglietti",
    "/biglietti/crea",
    "/biglietti/kit-festa",
    "/biglietti/esempi",
    "/guide",
    "/feste",
    "/metodo",
    "/privacy",
    "/cookie",
    "/note-legali",
    "/perche-lo-facciamo",
    "/chi-siamo",
    "/libri",
    "/aggiungi-attivita",
    "/per-insegnanti",
    "/per-le-mamme",
    // il test per i genitori, solo quando non è in bozza
    ...(TEST_GENITORI_PUBBLICO ? [TEST_GENITORI.percorso] : []),
    // i giochi per le mamme
    GIORNATA.percorso,
    ...GIOCHI_MAMME.map(percorsoGiocoMamme),
    "/risorse-educative-bambini",
    "/natale",
    "/natale/letterina-babbo-natale",
    "/natale/biglietti-di-natale",
    "/natale/auguri-di-buon-anno",
    "/natale/eventi",
    "/natale/disegni-da-colorare",
    "/natale/biglietti-di-natale-da-colorare",
    "/disegni-da-colorare",
    "/unisci-i-puntini-da-stampare",
    "/foglie-da-colorare",
  ];

  const competenze = [
    "lettere", "numeri", "colori", "forme", "memoria", "logica",
    "matematica", "lettura", "inglese", "emozioni", "coding",
    "attenzione", "spazio", "ascolto",
  ];

  // Sitemap delle immagini: le foto vere di ogni pagina, così Google
  // Immagini le trova legate alla pagina giusta. Solo foto già consegnate.
  const immagini = (percorsi: string[]) => (percorsi.length ? { images: percorsi.map((p) => url(p)) } : {});

  const pagine: MetadataRoute.Sitemap = [
    ...statiche.map((percorso) => ({
      url: url(percorso),
      lastModified: dataDi(pagina(percorso), ...(DATI_INDICE[percorso] ?? [])),
      changeFrequency: "weekly" as const,
      priority: percorso === "/" ? 1 : 0.8,
      ...immagini(fotoDellaPagina(percorso)),
    })),

    // Hub per età: sono le pagine che intercettano la domanda principale (§1.1)
    ...eta.map((anni) => ({
      url: url(`/giochi/eta/${anni}-anni`),
      lastModified: dataDi(
        `content/hubs/${anni}-anni.md`,
        ...giochiLive.filter((g) => anni >= g.ageMin && anni <= g.ageMax).map((g) => giorno(dataGioco(g.slug))),
      ),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),

    ...competenze.map((skill) => ({
      url: url(`/giochi/competenza/${skill}`),
      lastModified: dataDi(
        ...giochiLive
          .filter((g) => (ALIAS_COMPETENZA[skill] ?? [skill]).includes(g.skill))
          .map((g) => giorno(dataGioco(g.slug))),
      ),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),

    ...classi.map((classe) => ({
      url: url(`/compiti-vacanze/${classe}`),
      lastModified: dataDi("app/(public)/compiti-vacanze/[classe]/page.tsx"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

    // Una pagina per tabellina (docs/piano-seo.md, cantiere 4).
    ...NUMERI_TABELLINE.map((n) => ({
      url: url(percorsoTabellina(n)),
      lastModified: dataDi("app/(public)/tabelline/[tabellina]/page.tsx"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

  ];

  const feste: MetadataRoute.Sitemap = [
    // Gli eventi di Natale per città: solo le città con eventi non ancora finiti.
    ...CITTA_EVENTI.filter((c) => eventiAttivi(c).length > 0).map((c) => ({
      url: url(`/natale/eventi/${c.slug}`),
      lastModified: dataDi("lib/natale/eventi-natale.ts"),
    })),
    // Gli eventi di Natale per regione (10/12/2026): solo le regioni con almeno tre eventi non finiti.
    ...regioniEventi().map((r) => ({
      url: url(percorsoRegione(r)),
      lastModified: dataDi("lib/natale/eventi-regionali-dati.ts", "lib/natale/eventi-natale.ts"),
    })),
    // Le pagine locali delle feste: una per città, keyword locale (GEO)
    ...CITTA_FESTE.map((c) => ({
      url: url(`/feste/${c.slug}`),
      lastModified: dataDi(c.aggiornata),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),

  ];

  const directory: MetadataRoute.Sitemap = [
    // La directory: categoria → città → scheda (docs/piano-directory.md)
    ...CATEGORIE_ATTIVE.map((c) => ({
      url: url(`/${c.slug}`),
      lastModified: dataDi(ultimaCitta),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      // La foto di testata della categoria (lib/foto/foto.ts → fotoCategoria).
      ...immagini(fotoDellaPagina(`/${c.slug}`)),
    })),
    // Categoria + regione (1/1/2027): solo dove la categoria ha posti in almeno tre città.
    ...REGIONI_CATEGORIA.map((r) => ({
      url: url(`/${r.categoria.slug}/regione/${r.regioneSlug}`),
      lastModified: dataDi(r.citta.map((c) => CITTA_FESTE.find((f) => f.slug === c.slug)?.aggiornata ?? "").sort().at(-1)),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...LISTING.map((l) => ({
      url: url(`/${l.categoria.slug}/${l.cittaSlug}`),
      lastModified: dataDi(CITTA_FESTE.find((c) => c.slug === l.cittaSlug)?.aggiornata),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...SCHEDE.filter((s) => !tolta(s)).map((s) => ({
      url: url(percorsoScheda(s)),
      lastModified: dataDi(CITTA_FESTE.find((c) => c.slug === s.cittaSlug)?.aggiornata),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  const risorseEducative: MetadataRoute.Sitemap = [
    // La directory delle risorse educative: categorie, province e la scheda di
    // ogni realtà (lib/risorse/risorse-categorie.ts). Le rimosse sono già fuori.
    ...categorieAttive(risorse).map((c) => ({
      url: url(percorsoCategoriaRisorse(c)),
      lastModified: dataDi("lib/risorse/risorse-categorie.ts", "lib/risorse/risorse-educative-dati.ts"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...listingRisorse(risorse).map((l) => ({
      url: url(percorsoListingRisorse(l.categoria, l.slug)),
      lastModified: dataDi("lib/risorse/risorse-categorie.ts", "lib/risorse/risorse-educative-dati.ts"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // Niente lastmod sulle schede: per le reclamate la data vera è quella della decisione nel database.
    ...risorse.map((r) => ({
      url: url(percorsoRisorsa(r)),
      changeFrequency: "monthly" as const,
      priority: r.reclamata ? 0.6 : 0.5,
    })),

  ];

  pagine.push(
    // I video tutorial di Mizi: l'hub e una pagina per video, con il video in sitemap.
    {
      url: url(PERCORSO_TUTORIAL),
      lastModified: dataDi("lib/contenuti/tutorial.ts"),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...TUTORIAL.map((t) => ({
      url: url(percorsoTutorial(t)),
      lastModified: dataDi(t.video.caricato),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      videos: [
        {
          title: t.titolo,
          description: t.descrizione,
          thumbnail_loc: url(t.video.poster),
          content_loc: url(t.video.src),
          duration: t.video.secondi,
          publication_date: t.video.caricato,
        },
      ],
    })),

    ...[5, 6, 7].map((anni) => ({
      url: url(`/storie/eta/${anni}-anni`),
      lastModified: ultimaStoria,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  );

  const guide: MetadataRoute.Sitemap = [
    // Le guide per i genitori: contenuto evergreen, priorità alta (AEO)
    ...GUIDE.map((g) => ({
      url: url(`/guide/${g.slug}`),
      lastModified: dataDi(g.aggiornata),
      changeFrequency: "monthly" as const,
      priority: 0.9,
      ...immagini([fotoGuida(g.slug, g.foto.alt)?.src].filter((s): s is string => !!s)),
    })),

  ];

  const giochi: MetadataRoute.Sitemap = [
    ...games.map((g) => ({
      url: url(`/giochi/${g.slug}`),
      lastModified: dataGioco(g.slug),
      changeFrequency: "monthly" as const,
      priority: g.status === "live" ? 0.8 : 0.5,
    })),

  ];

  const storiePagine: MetadataRoute.Sitemap = [
    ...storie.map((s) => ({
      url: url(`/storie/${s.slug}`),
      lastModified: dataDi(`content/stories/${s.slug}.md`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

  ];

  const biglietti: MetadataRoute.Sitemap = [
    // Le pagine dei biglietti sono generate da template (piano §14.2)
    ...tutteLePagine().map(({ slug }) => ({
      url: url(`/biglietti/${slug}`),
      lastModified: dataDi("lib/biglietti/biglietti.ts", "cards/registry.ts"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

    // Gli esempi entrano in sitemap solo quando la loro immagine esiste
    ...esempiPubblicati().map((e) => ({
      url: url(`/biglietti/esempi/${e.slug}`),
      lastModified: dataDi("lib/biglietti/esempi.ts"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      ...immagini([`/esempi/${e.slug}.png`]),
    })),
  ];

  return { pagine, giochi, storie: storiePagine, guide, feste, directory, risorse: risorseEducative, biglietti };
}
