import { site, url } from "@/lib/seo/seo";
import { SOCIETA, TITOLARE } from "@/lib/contenuti/legal";

/**
 * Inietta un blocco JSON-LD. Il contenuto è generato da noi, mai da input utente,
 * quindi dangerouslySetInnerHTML è sicuro qui; le `<` vengono comunque neutralizzate.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Chi c'è dietro il sito: gli stessi @id in tutte le pagine, così motori e AI riconoscono un'entità sola. */
export const ID_ORGANIZZAZIONE = url("/#organizzazione");
export const ID_GIORGIA = url("/chi-siamo#giorgia-palazzo");

/** La fondatrice: la stessa persona che firma le guide. */
export function jsonLdGiorgia() {
  return {
    "@type": "Person",
    "@id": ID_GIORGIA,
    name: site.autore,
    url: url("/chi-siamo"),
    description: "Mamma di Domiziana, ideatrice di Giocamizi, CEO di Partidea SRL.",
    worksFor: { "@id": ID_ORGANIZZAZIONE },
  };
}

/** L'organizzazione con fondatrice, società titolare e profili veri (SOCIETA in lib/contenuti/legal.ts). */
export function jsonLdOrganizzazione() {
  return {
    "@type": "Organization",
    "@id": ID_ORGANIZZAZIONE,
    name: site.nome,
    alternateName: "Gioca con Mizi",
    url: url("/"),
    logo: { "@type": "ImageObject", url: url("/mizi/giocamizi-logo.webp") },
    description: site.descrizioneDefault,
    email: TITOLARE.email,
    founder: jsonLdGiorgia(),
    foundingDate: "2026",
    areaServed: { "@type": "Country", name: "Italia" },
    knowsAbout: [
      "giochi educativi per bambini",
      "feste di compleanno per bambini",
      "ludoteche e parchi per bambini in Italia",
      "storie per bambini",
      "inviti di compleanno",
    ],
    parentOrganization: {
      "@type": "Organization",
      name: SOCIETA.ragioneSociale,
      vatID: `IT${SOCIETA.piva}`,
      address: { "@type": "PostalAddress", streetAddress: "Via Antonio Beltramelli 13", postalCode: "47923", addressLocality: "Rimini", addressRegion: "RN", addressCountry: "IT" },
    },
    sameAs: ["https://www.instagram.com/giocamizi/"],
  };
}

/** Organizzazione + sito: va nel layout pubblico, una volta sola. */
export function jsonLdSito() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": url("/#sito"),
        name: site.nome,
        alternateName: "Gioca con Mizi",
        url: url("/"),
        inLanguage: site.lingua,
        publisher: { "@id": ID_ORGANIZZAZIONE },
      },
      jsonLdOrganizzazione(),
    ],
  };
}

/**
 * Una singola pagina di gioco. Doppio tipo Game + LearningResource: per i
 * motori è un gioco, per le AI è una risorsa didattica con scritto cosa
 * insegna (teaches), a chi (audience) e quanto dura.
 */
export function jsonLdGioco(gioco: {
  slug: string;
  title: string;
  description: string;
  ageMin: number;
  ageMax: number;
  skill: string;
  subskill: string;
  minutes: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": ["Game", "LearningResource"],
    name: gioco.title,
    description: gioco.description,
    url: url(`/giochi/${gioco.slug}`),
    inLanguage: site.lingua,
    isAccessibleForFree: true,
    typicalAgeRange: `${gioco.ageMin}-${gioco.ageMax}`,
    genre: "Gioco educativo",
    teaches: gioco.subskill,
    about: gioco.skill,
    learningResourceType: "gioco interattivo",
    educationalUse: "esercitazione",
    interactivityType: "active",
    timeRequired: `PT${gioco.minutes}M`,
    audience: {
      "@type": "PeopleAudience",
      suggestedMinAge: gioco.ageMin,
      suggestedMaxAge: gioco.ageMax,
    },
    provider: {
      "@type": "Organization",
      "@id": ID_ORGANIZZAZIONE,
      name: site.nome,
      url: url("/"),
    },
  };
}

/** Indice di una sezione (hub età, competenza, guide): l'elenco dei contenuti. */
export function jsonLdElenco(nome: string, voci: { nome: string; percorso: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: nome,
    itemListElement: voci.map((voce, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: voce.nome,
      url: url(voce.percorso),
    })),
  };
}

/** Una guida per i genitori: Article con autrice reale (E-E-A-T per motori e AI). */
export function jsonLdArticolo(
  guida: {
    slug: string;
    titolo: string;
    descrizione: string;
    aggiornata: string;
    /** Data di prima pubblicazione (articoli approfonditi); se manca vale «aggiornata». */
    pubblicata?: string | null;
  },
  /** La foto di testata, se è arrivata; altrimenti la copertina generata. */
  foto?: { src: string; larghezza: number; altezza: number } | null,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guida.titolo,
    description: guida.descrizione,
    url: url(`/guide/${guida.slug}`),
    image: foto
      ? { "@type": "ImageObject", url: url(foto.src), width: foto.larghezza, height: foto.altezza }
      : { "@type": "ImageObject", url: url(`/guide/${guida.slug}/copertina.png`), width: 1200, height: 630 },
    inLanguage: site.lingua,
    isAccessibleForFree: true,
    datePublished: guida.pubblicata ?? guida.aggiornata,
    dateModified: guida.aggiornata,
    author: { "@type": "Person", "@id": ID_GIORGIA, name: site.autore, url: url("/chi-siamo") },
    publisher: {
      "@type": "Organization",
      "@id": ID_ORGANIZZAZIONE,
      name: site.nome,
      url: url("/"),
    },
  };
}

/** Le FAQ in fondo agli hub e alle pagine gioco. */
export function jsonLdFaq(faq: { domanda: string; risposta: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.domanda,
      acceptedAnswer: { "@type": "Answer", text: f.risposta },
    })),
  };
}

/** Breadcrumb: gioco → età → competenza, come da piano §3. */
export function jsonLdBreadcrumb(voci: { nome: string; percorso: string }[]) {
  // Si parte sempre dalla Home: una briciola sola Google la segnala come errore.
  if (voci[0]?.percorso !== "/") voci = [{ nome: "Home", percorso: "/" }, ...voci];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: voci.map((voce, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: voce.nome,
      item: url(voce.percorso),
    })),
  };
}

/** Una storia da leggere. */
export function jsonLdStoria(storia: {
  slug: string;
  title: string;
  summary?: string;
  age: number;
  minutes: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ShortStory",
    name: storia.title,
    abstract: storia.summary,
    url: url(`/storie/${storia.slug}`),
    inLanguage: site.lingua,
    isAccessibleForFree: true,
    typicalAgeRange: `${storia.age}-${storia.age + 1}`,
    timeRequired: `PT${storia.minutes}M`,
    publisher: {
      "@type": "Organization",
      "@id": ID_ORGANIZZAZIONE,
      name: site.nome,
      url: url("/"),
    },
  };
}
