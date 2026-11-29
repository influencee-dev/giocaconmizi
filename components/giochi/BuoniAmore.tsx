"use client";

import { alProssimoBuono, BUONI_AMORE, PUNTI_PER_BUONO, tipoBuono } from "@/lib/giochi/giochi-a-punti";
import { segnaBuono, usePunti, type Buono } from "@/lib/giochi/punti";

/**
 * I buoni amore (decisione di Giorgia del 29/11/2026): ogni 1000 punti nei
 * giochi a punti arriva un buono da usare con mamma o papà, «punti pazienza,
 * punti amore». Si vedono alla festa (quando arrivano) e nell'album, dove il
 * genitore li segna come usati. Tutto resta sul telefono (lib/giochi/punti.ts).
 */

const DATA = (iso: string) => {
  const [a, m, g] = iso.split("-").map(Number);
  return `${g}/${m}/${a}`;
};

/** Il biglietto del buono: icona, titolo e cosa vale. */
export function CartaBuono({ buono, nuovo = false }: { buono: Buono; nuovo?: boolean }) {
  const t = tipoBuono(buono.tipo);
  return (
    <div
      className={`relative flex items-center gap-3 rounded-morbido border-2 border-dashed p-4 text-left ${buono.usato ? "border-crema-scuro bg-crema opacity-70" : "border-rosa-forte bg-white"} ${nuovo ? "figurina-nuova" : ""}`}
      data-buono={buono.n}
      data-buono-tipo={buono.tipo}
      data-buono-usato={buono.usato ? "si" : undefined}
    >
      <span className="text-4xl" aria-hidden>
        {t.icona}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-xs font-black uppercase tracking-wide text-rosa-forte">Buono amore n. {buono.n}</span>
        <span className="text-lg font-extrabold leading-tight text-notte">{t.titolo}</span>
        <span className="text-sm font-bold text-notte-tenue">{t.testo}</span>
      </span>
    </div>
  );
}

/** La barra verso il prossimo buono. */
export function VersoIlBuono({ totale }: { totale: number }) {
  const mancano = alProssimoBuono(totale);
  const fatti = PUNTI_PER_BUONO - mancano;
  return (
    <div className="flex w-full flex-col gap-1.5" data-verso-buono={mancano}>
      <span className="block h-2.5 overflow-hidden rounded-full bg-crema-scuro" aria-hidden>
        <span className="block h-full rounded-full bg-rosa-forte" style={{ width: `${Math.max(3, (fatti / PUNTI_PER_BUONO) * 100)}%` }} />
      </span>
      <span className="text-sm font-bold text-notte">
        Ancora {mancano} punti per il prossimo buono amore
      </span>
    </div>
  );
}

/** Nell'album: i buoni vinti, da usare e già usati, e quanto manca al prossimo. */
export function BuoniAmore() {
  const { conto, pronto } = usePunti();
  if (!pronto) return null;
  const daUsare = conto.buoni.filter((b) => !b.usato);
  const usati = conto.buoni.filter((b) => b.usato);

  return (
    <section id="buoni" className="mt-8 rounded-morbido bg-[#FDE8F0] p-5" aria-labelledby="titolo-buoni" data-buoni-amore={conto.buoni.length}>
      <h2 id="titolo-buoni" className="text-2xl font-extrabold text-notte">
        I buoni amore
      </h2>
      <p className="mt-1 font-bold text-notte-tenue">
        Nel salto di Mizi, nella missione sul ghiaccio e in Vesti Mizi si vincono i punti. Ogni {PUNTI_PER_BUONO} punti arriva un buono da usare con
        mamma o papà: coccole, una storia in più, un po&apos; di pazienza in più.
      </p>
      <p className="mt-3 text-lg font-extrabold text-notte" data-punti-album={conto.totale}>
        ★ {conto.totale} punti
      </p>
      <div className="mt-2">
        <VersoIlBuono totale={conto.totale} />
      </div>

      {daUsare.length > 0 && (
        <>
          <h3 className="mt-5 text-lg font-extrabold text-notte">Da usare</h3>
          <ul className="mt-2 grid gap-3 sm:grid-cols-2">
            {daUsare.map((b) => (
              <li key={b.n} className="flex flex-col gap-2">
                <CartaBuono buono={b} />
                <button
                  type="button"
                  onClick={() => segnaBuono(b.n, true)}
                  className="self-start rounded-full bg-white px-4 py-1.5 text-sm font-black text-rosa-forte"
                  style={{ minHeight: "2.75rem" }}
                  data-usa-buono={b.n}
                >
                  ✓ Usato (lo segna mamma o papà)
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {usati.length > 0 && (
        <>
          <h3 className="mt-5 text-lg font-extrabold text-notte">Già usati</h3>
          <ul className="mt-2 grid gap-3 sm:grid-cols-2">
            {usati.map((b) => (
              <li key={b.n} className="flex flex-col gap-1">
                <CartaBuono buono={b} />
                <span className="text-sm font-bold text-notte-tenue">
                  Usato il {DATA(b.usato!)} ·{" "}
                  <button type="button" onClick={() => segnaBuono(b.n, false)} className="underline" style={{ minHeight: 0 }}>
                    rimettilo da usare
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}

      {conto.buoni.length === 0 && (
        <p className="mt-4 text-sm font-bold text-notte-tenue">
          Ancora nessun buono. Si possono vincere: {BUONI_AMORE.map((b) => `${b.icona} ${b.titolo.replace("Buono ", "")}`).join(" · ")}.
        </p>
      )}
    </section>
  );
}
