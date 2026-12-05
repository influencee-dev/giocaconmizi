"use client";

import Link from "@/components/ui/Collegamento";
import { useEffect, useId, useRef } from "react";
import { IconaGioco } from "@/components/icone";
import type { Skill } from "@/games/registry";
import { conPunti } from "@/lib/giochi/giochi-a-punti";

/**
 * «Giochi per tutti» (richiesta di Giorgia del 29/11/2026): in home, subito
 * dopo il gioco educativo di oggi (il riquadro viola, che resta il primo), una
 * fila con TUTTI i giochi che scorre da sola. Davanti i giochi a punti, quelli
 * che piacciono di più (lib/giochi/punti.ts).
 *
 * Scorre di una casella ogni 3 secondi e ricomincia dall'inizio. Si ferma per
 * 8 secondi a ogni tocco, rotellina o tastiera (chi sta guardando decide lui),
 * quando la pagina non si vede e del tutto con «meno movimento».
 */

export interface GiocoCarosello {
  slug: string;
  titolo: string;
  etaMin: number;
  etaMax: number;
  skill: Skill;
}

const TONI = ["bg-[#FFF3CF]", "bg-[#E3F5FC]", "bg-[#E6F5EA]", "bg-[#FDE8F0]", "bg-[#EFE6FA]"];
const OGNI = 3000;
const PAUSA_DOPO_TOCCO = 8000;

export function CaroselloGiochi({ giochi, className = "" }: { giochi: GiocoCarosello[]; className?: string }) {
  const fila = useRef<HTMLUListElement>(null);
  // Due caroselli nella stessa pagina (telefono e computer): ognuno il suo id.
  const idTitolo = useId();

  useEffect(() => {
    const el = fila.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let toccato = 0;
    const fermati = () => {
      toccato = Date.now();
    };
    const eventi = ["pointerdown", "wheel", "keydown", "focusin", "touchstart"] as const;
    for (const e of eventi) el.addEventListener(e, fermati, { passive: true });
    const giro = window.setInterval(() => {
      if (document.hidden || Date.now() - toccato < PAUSA_DOPO_TOCCO) return;
      const casella = el.querySelector("li");
      const passo = casella ? casella.getBoundingClientRect().width + 12 : 160;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: passo, behavior: "smooth" });
    }, OGNI);
    return () => {
      window.clearInterval(giro);
      for (const e of eventi) el.removeEventListener(e, fermati);
    };
  }, []);

  return (
    <section className={className} aria-labelledby={idTitolo} data-giochi-per-tutti>
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 id={idTitolo} className="text-lg font-black text-notte md:text-2xl">
            Giochi per tutti
          </h2>
          <p className="text-sm font-bold text-notte-tenue md:text-base">Tutti i {giochi.length} giochi, gratis. Con la ★ si vincono i punti.</p>
        </div>
        <Link href="/giochi" className="shrink-0 text-sm font-black text-viola" style={{ minHeight: 0, minWidth: 0 }}>
          Vedi tutti
        </Link>
      </div>
      <ul ref={fila} className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none]" data-carosello-tutti>
        {giochi.map((g, i) => {
          const aPunti = conPunti(g.slug);
          return (
            <li key={g.slug} className="w-[9.5rem] shrink-0 snap-start md:w-[11rem]">
              <Link
                href={`/giochi/${g.slug}/gioca`}
                className="relative flex h-full flex-col gap-1.5 rounded-[1.4rem] bg-white p-3 shadow-[0_8px_20px_-14px_rgba(31,36,48,0.5)]"
                data-gioco-carosello={g.slug}
                data-a-punti={aPunti ? "si" : undefined}
              >
                {aPunti && (
                  <span className="absolute right-2 top-2 z-10 rounded-full bg-giallo px-2 py-0.5 text-xs font-black text-notte">★ Punti</span>
                )}
                <span className={`flex h-20 items-center justify-center rounded-2xl md:h-24 ${TONI[i % TONI.length]}`}>
                  <IconaGioco slug={g.slug} skill={g.skill} lato="h-11 w-11" />
                </span>
                <span className="text-[15px] font-black leading-tight text-notte [overflow-wrap:anywhere]">{g.titolo}</span>
                <span className="text-xs font-bold text-notte-tenue">
                  {g.etaMin}–{g.etaMax} anni
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
