import type { GameMeta, Skill } from "@/games/registry";

/**
 * Le competenze dei giochi che hanno una pagina (/giochi/competenza/<slug>) e i giochi
 * vicini di ogni gioco. Un posto solo: la pagina della competenza, la scheda del gioco e
 * /per-insegnanti leggono da qui, così nessuna collega una pagina che non esiste
 * (l'1/1/2027 /per-insegnanti aveva sei link a pagine 404: ortografia, scienze, tempo…).
 */

/**
 * Alcuni slug SEO non coincidono con la Skill tecnica del registry:
 * la gente cerca "lettere", non "alfabeto" (CONTENT-GUIDE, keyword per hub).
 */
export const COMPETENZE: Record<string, { skills: Skill[]; nome: string; descrizione: string }> = {
  lettere: {
    skills: ["alfabeto", "fonetica", "lettura"],
    nome: "Giochi con le lettere",
    descrizione:
      "Giochi per imparare le lettere, i suoni e le prime parole. Gratis, senza pubblicità.",
  },
  numeri: {
    skills: ["numeri"],
    nome: "Giochi con i numeri",
    descrizione:
      "Giochi per contare, riconoscere i numeri e le quantità. Gratis, senza pubblicità.",
  },
  colori: { skills: ["colori"], nome: "Giochi con i colori", descrizione: "Giochi gratis con i colori, dai 3 anni: abbinare ogni oggetto al suo colore e colorare i disegni con Mizi. Senza pubblicità e senza tempo." },
  forme: { skills: ["forme"], nome: "Giochi con le forme", descrizione: "Giochi gratis per riconoscere cerchio, quadrato, triangolo e le altre forme, dai 3 anni. Mizi dice il nome di ogni forma. Senza pubblicità." },
  memoria: { skills: ["memoria"], nome: "Giochi di memoria", descrizione: "Memory e giochi di memoria visiva per bambini dai 3 anni: livelli che crescono piano e un aiuto quando serve. Gratis, senza pubblicità." },
  logica: { skills: ["logica"], nome: "Giochi di logica", descrizione: "Giochi di logica gratis per bambini dai 3 anni: grande e piccolo, sequenze da completare e un labirinto da esplorare. Senza tempo e senza pubblicità." },
  matematica: { skills: ["matematica"], nome: "Giochi di matematica", descrizione: "Giochi di matematica gratis per la scuola primaria: addizioni, tabelline, frazioni e monete in euro, con figure che aiutano a capire. Senza pubblicità." },
  lettura: { skills: ["lettura", "comprensione"], nome: "Giochi per imparare a leggere", descrizione: "Giochi gratis per imparare a leggere: sillabe da unire, prime parole e piccoli testi da capire, dai 5 anni. Senza pubblicità e senza tempo." },
  inglese: { skills: ["inglese"], nome: "Giochi in inglese", descrizione: "Giochi gratis per le prime parole in inglese: colori, animali e numeri detti a voce, dai 5 anni. Senza pubblicità e senza registrazione." },
  emozioni: { skills: ["emozioni"], nome: "Giochi sulle emozioni", descrizione: "Giochi gratis per riconoscere e dare un nome alle emozioni con Mizi: gioia, tristezza, rabbia, paura e sorpresa. Dai 3 anni, senza pubblicità." },
  coding: { skills: ["coding"], nome: "Giochi di coding", descrizione: "Giochi di coding gratis per bambini dai 3 ai 12 anni: dalle frecce ai blocchi, fino al comando «ripeti». Niente da installare, senza pubblicità." },
  attenzione: { skills: ["attenzione"], nome: "Giochi di attenzione", descrizione: "Giochi di attenzione gratis per bambini dai 5 anni: trova le differenze tra due disegni quasi uguali, con un aiuto quando serve. Senza tempo e senza pubblicità." },
  spazio: { skills: ["spazio"], nome: "Giochi di orientamento", descrizione: "Puzzle gratis per orientarsi nello spazio, dai 3 anni: pezzi grandi da mettere al posto giusto, con la figura guida in trasparenza. Senza pubblicità." },
  ascolto: { skills: ["ascolto"], nome: "Giochi di ascolto", descrizione: "Giochi di ascolto gratis per bambini dai 3 anni: si sente un verso e si tocca l'animale giusto. Senza pubblicità e senza registrazione." },
};

/** La pagina della competenza di un gioco, o null se quella competenza non ha una pagina. */
export function paginaCompetenza(skill: Skill): { nome: string; percorso: string } | null {
  const slug = skill in COMPETENZE ? skill : Object.keys(COMPETENZE).find((s) => COMPETENZE[s].skills.includes(skill));
  return slug ? { nome: COMPETENZE[slug].nome, percorso: `/giochi/competenza/${slug}` } : null;
}

/** I giochi del Natale si propongono solo tra loro: a luglio non sono «un altro gioco simile». */
const diNatale = (slug: string) => slug.includes("natale");

/**
 * I giochi da proporre sotto una scheda: prima la stessa competenza, poi quelle della stessa
 * pagina (lettere, lettura), poi i giochi per la stessa età. A parità, chi viene subito dopo
 * nel registro: così i link girano su tutti i giochi e non finiscono sempre sui primi.
 */
export function giochiVicini(gioco: GameMeta, tutti: GameMeta[], quanti = 4): GameMeta[] {
  const qui = tutti.findIndex((g) => g.slug === gioco.slug);
  const pagina = paginaCompetenza(gioco.skill)?.percorso;
  const punti = (g: GameMeta) => {
    const anniInsieme = Math.min(g.ageMax, gioco.ageMax) - Math.max(g.ageMin, gioco.ageMin) + 1;
    return (
      (g.skill === gioco.skill ? 100 : pagina && paginaCompetenza(g.skill)?.percorso === pagina ? 60 : 0) +
      Math.max(-3, Math.min(anniInsieme, 3)) * 10
    );
  };
  const giro = (g: GameMeta) => (tutti.indexOf(g) - qui + tutti.length) % tutti.length;
  return tutti
    .filter((g) => g.slug !== gioco.slug && g.status === "live" && diNatale(g.slug) === diNatale(gioco.slug))
    .sort((a, b) => punti(b) - punti(a) || giro(a) - giro(b))
    .slice(0, quanti);
}
