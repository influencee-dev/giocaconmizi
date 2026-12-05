"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

/**
 * Il collegamento di tutto il sito, al posto di next/link (5/12/2026, lotto 3
 * dell'architettura).
 *
 * Next precarica ogni pagina collegata appena il link entra nello schermo: la
 * home, scorsa fino in fondo, scaricava 29 pagine (circa 840 kB) che quasi
 * nessuno apre, e su un telefono con pochi giga quei download rubano la rete
 * alle foto. Qui la pagina si prepara quando il dito tocca il link (o il mouse
 * ci passa sopra): il tempo fra il tocco e il rilascio basta a portarla quasi
 * tutta. Con `prefetch` esplicito (true o false) vale la scelta di chi lo usa:
 * la barra delle schede in basso, per esempio, precarica sempre.
 */
export default function Link({ prefetch, onTouchStart, onMouseEnter, ...resto }: ComponentProps<typeof NextLink>) {
  const router = useRouter();
  if (prefetch !== undefined && prefetch !== null) return <NextLink prefetch={prefetch} onTouchStart={onTouchStart} onMouseEnter={onMouseEnter} {...resto} />;

  const prepara = () => {
    const href = resto.href;
    if (typeof href === "string" && href.startsWith("/")) router.prefetch(href);
  };

  return (
    <NextLink
      prefetch={false}
      onTouchStart={(e) => {
        prepara();
        onTouchStart?.(e);
      }}
      onMouseEnter={(e) => {
        prepara();
        onMouseEnter?.(e);
      }}
      {...resto}
    />
  );
}
