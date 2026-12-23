# Riccardo Orsini Photography

Questa cartella contiene i sorgenti della versione 7 di Sites, commit `40bef67335d1fba64a3d90407346d3e3bc06a4d1`. Gli 81 file del progetto sono quelli originali. Questa guida è l’unica aggiunta.

## Avvio in locale

Apri nel terminale la cartella che contiene `package.json`. Usa Node.js 22.13 o successivo e npm. Su Windows usa WSL per gli script in sintassi Unix.

```sh
npm ci
npm run dev
```

Apri l’indirizzo indicato dal terminale. Per verificare la compilazione, esegui `npm run build`. Il README e il test in `tests/rendered-html.test.mjs` provengono dal modello iniziale. Il test cerca la vecchia pagina di caricamento e non verifica il portfolio attuale.

## Dove intervenire

- Le sei pagine sono in `app/`. Controlla `/`, `/chi-sono`, `/progetti`, `/brochure`, `/privacy-policy` e `/cookie-policy` sia su desktop sia su mobile.
- `app/globals.css` contiene gli stili. `app/layout.tsx` gestisce i metadati. Menu, footer e modulo sono in `app/components/`.
- `public/images/` contiene le 39 fotografie WebP. Logo, icone e anteprima social si trovano in `public/`. Mantieni nomi e percorsi.
- Il progetto usa React, TypeScript, Vinext e Vite con un Worker Cloudflare. Conserva la cartella nascosta `.openai/` perché `vite.config.ts` importa `.openai/hosting.json`. L’identificativo Sites nel file si riferisce al sito originale.

## Prima di trasferire il modulo contatti

1. Il modulo in `/brochure#contatti` invia i dati a `POST /api/contact`. La logica server è in `app/api/contact/route.ts`. Un hosting solo statico richiede un backend separato per questo percorso.
2. In locale Vite simula il binding D1 `DB`. Per un nuovo ambiente Cloudflare collega un database D1 con lo stesso binding. Su altri servizi adatta `db/inquiries.ts` e gli import da `cloudflare:workers`. Lo schema si trova in `db/schema.ts` e la migrazione SQL in `drizzle/`. Il codice crea tabella e indice se mancano. Lo storico dei contatti e le credenziali di produzione restano fuori dall’archivio.
3. Aggiorna `siteOrigin` in `app/api/contact/route.ts` con il nuovo dominio e verifica il destinatario FormSubmit. Per le prove in locale simula la chiamata a FormSubmit per evitare email reali. Il server può rispondere con 201 dopo il salvataggio anche se la notifica fallisce. Verifica separatamente salvataggio e recapito.

## Primo messaggio suggerito per Claude

> Apri questo progetto e avvialo in locale mantenendo il design, i testi, le fotografie e i percorsi originali. Verifica la compilazione, le sei pagine, il menu mobile e il modulo contatti con dati fittizi e invio email simulato. Indicami cosa resta da configurare per il nuovo hosting prima di pubblicare.
