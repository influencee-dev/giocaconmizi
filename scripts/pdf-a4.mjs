// Un PDF A4 con un'immagine JPEG in scala di grigi per pagina, scritto a mano
// (come quello della letterina, lib/natale/natale-esporta.ts): per un disegno a
// pagina piena bastano pochi oggetti, niente libreria. Lo usa
// scripts/disegni-da-colorare.ts (4/12/2026); scripts/disegni-natale.mjs ne ha
// una copia identica dal 26/11/2026.
export function pdfA4(pagine, W, H) {
  const A4 = { w: 595.28, h: 841.89 };
  const parti = [];
  const offset = [];
  let lunghezza = 0;
  const aggiungi = (p) => { const b = typeof p === "string" ? Buffer.from(p, "latin1") : p; parti.push(b); lunghezza += b.length; };
  const n = pagine.length;
  // 1 catalogo, 2 pagine, poi per ogni pagina: pagina, contenuto, immagine.
  const idPagina = (i) => 3 + i * 3;
  aggiungi("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n");
  offset[1] = lunghezza; aggiungi("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  offset[2] = lunghezza; aggiungi(`2 0 obj\n<< /Type /Pages /Kids [${pagine.map((_, i) => `${idPagina(i)} 0 R`).join(" ")}] /Count ${n} >>\nendobj\n`);
  pagine.forEach((jpeg, i) => {
    const p = idPagina(i), c = p + 1, im = p + 2;
    offset[p] = lunghezza;
    aggiungi(`${p} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4.w} ${A4.h}] /Resources << /XObject << /Im0 ${im} 0 R >> >> /Contents ${c} 0 R >>\nendobj\n`);
    const disegno = `q ${A4.w} 0 0 ${A4.h} 0 0 cm /Im0 Do Q`;
    offset[c] = lunghezza;
    aggiungi(`${c} 0 obj\n<< /Length ${disegno.length} >>\nstream\n${disegno}\nendstream\nendobj\n`);
    offset[im] = lunghezza;
    aggiungi(`${im} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceGray /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`);
    aggiungi(jpeg);
    aggiungi("\nendstream\nendobj\n");
  });
  const totale = 3 + n * 3;
  const xref = lunghezza;
  let righe = "";
  for (let k = 1; k < totale; k++) righe += `${String(offset[k]).padStart(10, "0")} 00000 n \n`;
  aggiungi(`xref\n0 ${totale}\n0000000000 65535 f \n${righe}trailer\n<< /Size ${totale} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return Buffer.concat(parti);
}
