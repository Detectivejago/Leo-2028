# Messa online con Cloudflare

Aggiornato al 14 settembre 2026.

Questo sito è un Astro statico: si costruisce con `npm run build` e pubblica la
cartella `dist/`.

## Stato del progetto

- Dominio configurato nel codice: `https://leonardostefanelli.com`
- Build command: `npm run build`
- Output directory: `dist`
- Versione Node fissata: `22.16.0`
- Sitemap: `https://leonardostefanelli.com/sitemap-index.xml`
- Email mostrata nel sito: `leonardostefanelli8@gmail.com`

Se il dominio reale è diverso da `leonardostefanelli.com`, aggiorna:

- `astro.config.mjs`, campo `site`
- `public/robots.txt`, riga `Sitemap`
- `src/data/site.ts`, campo `email`

## Prima di pubblicare

1. Controlla `src/data/site.ts`.
2. Inserisci solo link reali per `instagram`, `newsletter` e `shop`.
3. Lascia `null` quello che non esiste ancora: il sito non mostrerà link finti.
4. Aggiungi nuove immagini in `src/assets/works/` e completa `src/data/works.ts`.
5. Esegui `npm run build` e `npx astro check`.

## Percorso consigliato: Cloudflare Pages con GitHub

Usalo se vuoi che ogni modifica pubblicata su GitHub aggiorni automaticamente il
sito.

1. Porta questa cartella in un repository GitHub.
2. Entra nella dashboard Cloudflare.
3. Vai in **Workers & Pages**.
4. Seleziona **Create application**.
5. Apri la scheda **Pages**.
6. Seleziona **Import an existing Git repository**.
7. Scegli il repository del sito.
8. Usa queste impostazioni:

| Campo | Valore |
| --- | --- |
| Framework preset | `Astro` |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | vuoto, se il progetto è nella radice del repository |

9. In **Environment variables**, se Cloudflare non legge `.node-version`, aggiungi:

| Variabile | Valore |
| --- | --- |
| `NODE_VERSION` | `22.16.0` |

10. Seleziona **Save and Deploy**.
11. Apri l'URL `*.pages.dev` generato da Cloudflare e verifica home, `/jago`,
    `/bananas`, `/en/`, `/en/jago`, `/en/bananas`.

## Percorso rapido: caricamento manuale

Usalo solo se vuoi pubblicare subito senza GitHub.

1. Esegui `npm run build`.
2. Entra nella dashboard Cloudflare.
3. Vai in **Workers & Pages**.
4. Seleziona **Create application**.
5. Apri la scheda **Pages**.
6. Scegli il caricamento diretto/drag and drop.
7. Carica la cartella `dist/`.

Nota: un progetto creato con Direct Upload non può essere convertito dopo in
Git integration. Se vuoi deploy automatici, crea direttamente il progetto con
GitHub.

## Collegare il dominio

1. Entra nel progetto Pages appena creato.
2. Vai in **Custom domains**.
3. Seleziona **Set up a domain**.
4. Inserisci `leonardostefanelli.com`.
5. Conferma: se il dominio è già su Cloudflare, il record DNS viene creato dal
   flusso guidato.
6. Ripeti la procedura per `www.leonardostefanelli.com`.
7. Tieni come dominio principale `leonardostefanelli.com`, perché canonical,
   sitemap e robots puntano lì.
8. Se vuoi evitare duplicati, crea una Redirect Rule da `www.leonardostefanelli.com`
   a `https://leonardostefanelli.com`.

## Email del dominio

Il sito usa la casella Gmail `leonardostefanelli8@gmail.com`, quindi non serve
configurare nulla. Solo se un giorno vorrai un indirizzo sul dominio (es. `ciao@`):

1. In Cloudflare apri il dominio.
2. Vai in **Email**.
3. Attiva **Email Routing**.
4. Crea l'indirizzo `ciao` e aggiorna `email` in `src/data/site.ts`.
5. Scegli la tua casella reale come destinazione.
6. Conferma l'email di destinazione quando Cloudflare la invia.

## Controlli finali

Quando il dominio è attivo, apri:

- `https://leonardostefanelli.com`
- `https://leonardostefanelli.com/jago`
- `https://leonardostefanelli.com/bananas`
- `https://leonardostefanelli.com/en/`
- `https://leonardostefanelli.com/sitemap-index.xml`
- `https://leonardostefanelli.com/robots.txt`

Poi prova a condividere il link in una chat: deve apparire un titolo, una
descrizione e l'immagine della vignetta.

## Riferimenti

- Cloudflare Pages per Astro: https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/
- Build configuration Cloudflare Pages: https://developers.cloudflare.com/pages/configuration/build-configuration/
- Custom domains Cloudflare Pages: https://developers.cloudflare.com/pages/configuration/custom-domains/
- Direct Upload Cloudflare Pages: https://developers.cloudflare.com/pages/get-started/direct-upload/
- Astro deploy docs: https://docs.astro.build/en/guides/deploy/
