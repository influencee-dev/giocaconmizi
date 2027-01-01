/**
 * Il centro delle città della directory (gradi decimali, WGS84), per la
 * mappa nazionale e come punto di partenza della ricerca delle posizioni.
 * Una città nuova in lib/directory/feste.ts = una riga qui (la batteria admin controlla).
 */
export const CENTRO_CITTA: Record<string, [number, number]> = {
  milano: [45.4642, 9.19], roma: [41.9028, 12.4964], napoli: [40.8518, 14.2681], torino: [45.0703, 7.6869],
  palermo: [38.1157, 13.3615], genova: [44.4056, 8.9463], bologna: [44.4949, 11.3426], firenze: [43.7696, 11.2558],
  bari: [41.1171, 16.8719], catania: [37.5079, 15.083], verona: [45.4384, 10.9916], venezia: [45.4408, 12.3155],
  messina: [38.1938, 15.554], padova: [45.4064, 11.8768], trieste: [45.6495, 13.7768], brescia: [45.5416, 10.2118],
  taranto: [40.4644, 17.247], prato: [43.8777, 11.1022], "reggio-calabria": [38.1113, 15.6475], modena: [44.6471, 10.9252],
  parma: [44.8015, 10.3279], "reggio-emilia": [44.6989, 10.6297], perugia: [43.1107, 12.3908], livorno: [43.5485, 10.3106],
  ravenna: [44.4184, 12.2035], cagliari: [39.2238, 9.1217], foggia: [41.4622, 15.5446], rimini: [44.0678, 12.5695],
  salerno: [40.6824, 14.7681], ferrara: [44.8381, 11.6198], latina: [41.4676, 12.9037], monza: [45.5845, 9.2744],
  bergamo: [45.6983, 9.6773], trento: [46.0748, 11.1217], vicenza: [45.5455, 11.5354], bolzano: [46.4983, 11.3548],
  piacenza: [45.0526, 9.693], novara: [45.4469, 8.622], arezzo: [43.4633, 11.8796], udine: [46.0711, 13.2346],
  cesena: [44.1391, 12.2431], lecce: [40.3515, 18.175], treviso: [45.6669, 12.243], como: [45.8081, 9.0852], varese: [45.8206, 8.8251], lucca: [43.8429, 10.5027], grosseto: [42.7635, 11.1124], siracusa: [37.0755, 15.2866], cremona: [45.1332, 10.0227], cosenza: [39.2983, 16.2537], caserta: [41.0745, 14.3323], pozzuoli: [40.8227, 14.1219], viterbo: [42.4174, 12.1047], trapani: [38.0176, 12.5365], savona: [44.3091, 8.4772], "busto-arsizio": [45.612, 8.8518], carpi: [44.7836, 10.885], imola: [44.3533, 11.7141], pordenone: [45.9564, 12.6615], "sesto-san-giovanni": [45.5343, 9.2398], altamura: [40.8263, 16.5535], aprilia: [41.5947, 12.6545], vigevano: [45.3167, 8.8597], benevento: [41.1298, 14.7826], fiumicino: [41.7713, 12.2378], forli: [44.2227, 12.0407], ancona: [43.6158, 13.5189], "la-spezia": [44.1025, 9.8241], catanzaro: [38.9098, 16.5877], pisa: [43.7228, 10.4017], asti: [44.9008, 8.2064], pavia: [45.1847, 9.1582], ragusa: [36.9269, 14.7255], casoria: [40.9066, 14.2906], pomezia: [41.6693, 12.5012], rovigo: [45.0703, 11.79], collegno: [45.0777, 7.5726], biella: [45.5629, 8.0583], gorizia: [45.9411, 13.6217], "villafranca-di-verona": [45.3536, 10.8447], lissone: [45.6131, 9.2435], "campi-bisenzio": [43.8239, 11.1342], ercolano: [40.8066, 14.3528], "san-dona-di-piave": [45.6296, 12.5686], montebelluna: [45.7766, 12.047], treviglio: [45.5214, 9.5928], rovereto: [45.8904, 11.0396], "cernusco-sul-naviglio": [45.5252, 9.3324], rozzano: [45.3829, 9.1559], bollate: [45.5466, 9.1176], "castel-san-pietro-terme": [44.3983, 11.5891], mirandola: [44.8869, 11.0661], abbiategrasso: [45.3988, 8.9188], "civitanova-marche": [43.306, 13.7286], "pomigliano-d-arco": [40.9093, 14.3829], faenza: [44.2857, 11.8833], siena: [43.3188, 11.3308], valsamoggia: [44.5013, 11.0852], segrate: [45.4903, 9.2953], monfalcone: [45.8049, 13.5332], "bassano-del-grappa": [45.7657, 11.7342], thiene: [45.7078, 11.4775], fano: [43.8436, 13.0194], pesaro: [43.9098, 12.9131],
  pescara: [42.4643, 14.2142], sassari: [40.7267, 8.5592], cuneo: [44.389, 7.548],
  terni: [42.5641, 12.6405], mantova: [45.1567, 10.7917], lecco: [45.8554, 9.3896],
};

/** Distanza in linea d'aria tra due città, in km (formula dell'emisenoverso). */
export function distanzaKm(a: string, b: string): number | null {
  const p = CENTRO_CITTA[a];
  const q = CENTRO_CITTA[b];
  if (!p || !q) return null;
  const rad = (g: number) => (g * Math.PI) / 180;
  const dLat = rad(q[0] - p[0]);
  const dLon = rad(q[1] - p[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(p[0])) * Math.cos(rad(q[0])) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

/**
 * Le città più vicine a una città (escluse le uguali): per i link interni
 * «Feste nelle città vicine», più utili a una famiglia e a Google di un
 * elenco di tutte le città in ordine sparso.
 */
export function cittaVicine(slug: string, quante = 6): { slug: string; km: number }[] {
  return Object.keys(CENTRO_CITTA)
    .filter((s) => s !== slug)
    .map((s) => ({ slug: s, km: distanzaKm(slug, s) }))
    .filter((v): v is { slug: string; km: number } => v.km !== null)
    .sort((x, y) => x.km - y.km)
    .slice(0, quante);
}
