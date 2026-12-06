-- 0004 · Via le tabelle doppie games e stories (lotto 2 del piano sull'architettura).
--
-- SÌ DI GIORGIA: «ok» in chat del 30/11/2026, alla domanda «Cancello le due tabelle
-- vuote games e stories? Non contengono dati e non le usa più nessuno».
--
-- Erano il catalogo dei giochi e delle storie copiato nel database dallo script
-- scripts/sync-content-to-db.ts, mai usato e tolto il 29/11/2026: giochi e storie
-- stanno nel repo (games/registry.ts, content/stories/). Al momento della
-- cancellazione: 0 righe ciascuna, nessuna chiave esterna verso di loro.
-- Si può rilanciare senza danni.

drop table if exists public.games;
drop table if exists public.stories;
