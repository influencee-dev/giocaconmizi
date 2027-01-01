import Image from "next/image";
import Link from "next/link";
import { TitoloSezione } from "@/components/ui";
import { CARTE_GIOCHI_MAMME } from "@/lib/famiglia/giochi-mamme";

/** «Giochi per le mamme» in /per-le-mamme: le carte vengono da lib/famiglia/giochi-mamme.ts. */
export function GiochiPerMamme({ className = "" }: { className?: string }) {
  return (
    <section id="giochi" data-giochi-mamme className={`scroll-mt-24 ${className}`}>
      <TitoloSezione>Giochi per le mamme</TitoloSezione>
      <p className="mb-4 max-w-2xl text-notte-tenue">
        Cinque minuti per te, in stile sala giochi anni Novanta. Gratis e senza iscrizione.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {CARTE_GIOCHI_MAMME.map((g) => (
          <Link
            key={g.percorso}
            href={g.percorso}
            className="flex flex-col overflow-hidden rounded-[1.4rem] border border-notte/10 bg-white transition-colors hover:border-viola-forte"
          >
            <Image src={g.anteprima} alt={g.alt} width={1200} height={750} className="h-auto w-full" />
            <span className="flex grow flex-col gap-2 p-5">
              <span className="text-2xl font-extrabold text-notte">{g.titolo}</span>
              <span className="text-notte-tenue">{g.testo}</span>
              <span className="mt-auto inline-flex min-h-14 w-fit items-center rounded-2xl bg-viola-forte px-6 py-3 font-extrabold text-white">
                Vai al gioco
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
