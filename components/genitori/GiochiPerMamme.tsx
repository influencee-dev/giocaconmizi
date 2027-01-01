import Image from "next/image";
import Link from "next/link";
import { TitoloSezione } from "@/components/ui";
import { GIORNATA } from "@/lib/famiglia/giornata-mamma";

/** «Giochi per le mamme» in /per-le-mamme: un gioco nuovo per adulti = una voce qui. */
const GIOCHI = [
  {
    ...GIORNATA,
    testo: "Dieci livelli dalla colazione alla nanna, tutti aperti: scegli da dove cominciare, oppure fatti dare un livello a caso.",
    alt: "Il gioco Una giornata da mamma: la mamma salta al supermercato con la sua piccola assistente",
  },
];

export function GiochiPerMamme({ className = "" }: { className?: string }) {
  return (
    <section id="giochi" data-giochi-mamme className={`scroll-mt-24 ${className}`}>
      <TitoloSezione>Giochi per le mamme</TitoloSezione>
      <p className="mb-4 max-w-2xl text-notte-tenue">
        Cinque minuti per te: gratis, senza iscrizione e senza pubblicità.
      </p>
      <div className="grid gap-4">
        {GIOCHI.map((g) => (
          <Link
            key={g.percorso}
            href={g.percorso}
            className="grid overflow-hidden rounded-[1.4rem] border border-notte/10 bg-white transition-colors hover:border-viola-forte sm:grid-cols-2"
          >
            <Image src={g.anteprima} alt={g.alt} width={1200} height={750} className="h-full w-full object-cover" />
            <span className="flex flex-col justify-center gap-2 p-5">
              <span className="text-2xl font-extrabold text-notte">{g.titolo}</span>
              <span className="text-notte-tenue">{g.testo}</span>
              <span className="mt-2 inline-flex min-h-14 w-fit items-center rounded-2xl bg-viola-forte px-6 py-3 font-extrabold text-white">
                Vai al gioco
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
