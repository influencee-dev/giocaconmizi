import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Contenitore } from "@/components/ui";
import { Editor } from "@/components/biglietti/Editor";
import { TITOLO_CREA, TitoloCreaDinamico } from "@/components/biglietti/TitoloCrea";
import { JsonLd } from "@/components/seo/JsonLd";
import { temi } from "@/lib/biglietti/biglietti";
import { url } from "@/lib/seo/seo";

export const metadata: Metadata = {
  title: "Crea inviti e biglietti di compleanno online gratis",
  description:
    "Inviti di compleanno digitali da mandare su WhatsApp o da stampare, senza scaricare app: scegli lo sfondo, scrivi il nome, scarica. Gratis e senza filigrana.",
  alternates: { canonical: "/biglietti/crea" },
};

export default function CreaPage() {
  return (
    <Contenitore className="py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Crea biglietti di compleanno",
          url: url("/biglietti/crea"),
          applicationCategory: "DesignApplication",
          operatingSystem: "Web",
          inLanguage: "it-IT",
          offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Come creare un invito di compleanno in due minuti",
          totalTime: "PT2M",
          step: [
            { "@type": "HowToStep", name: "Scegli il tipo e il formato", text: "Invito, auguri o ringraziamento; A6 per stamparlo o verticale per WhatsApp." },
            { "@type": "HowToStep", name: "Scegli lo sfondo", text: `${temi.length} temi, Carnevale, Halloween e Natale compresi, ognuno in versione chiara e colorata.` },
            { "@type": "HowToStep", name: "Scrivi nome, età e frase", text: "Le frasi pronte si toccano e si modificano." },
            { "@type": "HowToStep", name: "Aggiungi adesivi e foto", text: "Unicorni, dinosauri e supereroi da trascinare col dito, più la foto del festeggiato." },
            { "@type": "HowToStep", name: "Scarica o manda su WhatsApp", text: "PNG da stampare, oppure l'invito digitale con il bottone di conferma su WhatsApp." },
          ],
        }}
      />

      <h1 className="text-3xl font-extrabold text-notte sm:text-4xl">
        <Suspense fallback={TITOLO_CREA}>
          <TitoloCreaDinamico />
        </Suspense>
      </h1>
      {/* 27/11/2026 (piano SEO §7): in cima a Google ci sono solo app da
          scaricare, quindi la prima riga dice subito che qui non serve. */}
      <p className="mt-3 max-w-2xl text-lg text-notte-tenue" data-senza-app>
        <strong className="text-notte">Senza scaricare app</strong>: funziona
        dal browser del telefono. Inviti digitali da mandare su WhatsApp, con la
        conferma a un tocco, oppure da stampare. Scegli lo sfondo, scrivi il
        nome, aggiungi adesivi e foto. Gratis, senza registrazione, senza
        filigrana.{" "}
        <Link href="/biglietti/frasi-inviti-compleanno-bambini" className="font-bold text-viola hover:text-notte">
          Non sai cosa scrivere? Le frasi pronte
        </Link>
      </p>

      <div className="mt-8">
        {/* useSearchParams richiede un confine di Suspense in una pagina statica */}
        <Suspense fallback={<p className="text-notte-tenue">Preparo il biglietto…</p>}>
          <Editor />
        </Suspense>
      </div>
    </Contenitore>
  );
}
