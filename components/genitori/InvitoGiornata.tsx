import Link from "next/link";
import { GIORNATA } from "@/lib/famiglia/giornata-mamma";

/** Il riquadro che porta al gioco per le mamme da «Per le mamme». */
export function InvitoGiornata({ className = "" }: { className?: string }) {
  return (
    <Link
      href={GIORNATA.percorso}
      data-invito-giornata
      className={`flex flex-col gap-1 rounded-[1.4rem] border-2 border-viola/40 bg-viola/10 p-5 transition-colors hover:border-viola-forte ${className}`}
    >
      <span className="text-xl font-extrabold text-notte">Cinque minuti per te: gioca a «{GIORNATA.titolo}»</span>
      <span className="text-notte-tenue">Un gioco gratis per mamme: dieci livelli, dalla colazione alla nanna.</span>
      <span className="mt-1 inline-flex w-fit items-center rounded-2xl bg-viola-forte px-5 py-2.5 font-extrabold text-white">
        Vai al gioco
      </span>
    </Link>
  );
}
