/**
 * I rami della sitemap (dall'8/12/2026): /sitemap.xml è l'indice e ogni ramo
 * ha la sua /sitemap/<ramo>.xml (app/sitemap.ts). Un ramo nuovo si aggiunge
 * qui e in app/sitemap.ts; l'indice e le verifiche lo prendono da qui.
 */
export const RAMI_SITEMAP = ["pagine", "giochi", "storie", "guide", "feste", "directory", "risorse", "biglietti"] as const;
export type RamoSitemap = (typeof RAMI_SITEMAP)[number];
