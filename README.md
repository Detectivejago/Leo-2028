# Portfolio Leonardo Stefanelli

Sito statico bilingue costruito con [Astro](https://astro.build), a partire dal design
`Leonardo Stefanelli.dc.html` fatto su Claude Design.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview  # serve dist/
```

## Rotte

| Italiano | English |
| --- | --- |
| `/` | `/en/` |
| `/jago` | `/en/jago` |
| `/jago/capitoli`, `/vignette`, `/oroscopo`, `/recensioni`, `/detective-night`, `/posta`, `/archivio` | stesse rotte sotto `/en/jago/` |
| `/bananas` | `/en/bananas` |
| `/about` | — (solo italiano) |
| `/about-you` | — (solo italiano) |

L'italiano è la lingua di default e non ha prefisso. Ogni pagina dichiara `hreflang`
reciproci verso la controparte. Le pagine in una sola lingua passano
`availableLangs={[lang]}` a `BaseLayout`, che così non dichiara alternative inesistenti.

## Aggiungere un'opera alla galleria

1. Metti il file in `src/assets/works/` (PNG o JPG, il lato lungo almeno 1600px).
2. Aggiungi una voce a [`src/data/works.ts`](src/data/works.ts):

```ts
{
  id: 'nome-univoco',
  file: 'Nome Del File.png',
  title: { it: 'Titolo', en: 'Title' },
  alt:   { it: 'Cosa si vede', en: 'What you see' },
  category: 'vignette',   // 'vignette' | 'strip' | 'quadri'
  ratio: '5/4',           // '5/4' | '16/9' | '4/5' | '1/1'
  print: true,            // opzionale: badge "Stampa →" e filtro stampe
  wide: true,             // opzionale: occupa due colonne (per le strip lunghe)
  meta: 'Strip · 2024',   // opzionale: riga secondaria in didascalia
}
```

Astro genera da solo AVIF/WebP nelle misure che servono. Il contatore
"Archivio in crescita · N opere" segue la lunghezza dell'array.

Un'opera **senza** `file` — o il cui file non c'è ancora — mostra il segnaposto
tratteggiato "immagine da caricare", come previsto dal design. Non rompe la build.

## Testi

Tutte le stringhe stanno in [`src/i18n/it.json`](src/i18n/it.json) e
[`src/i18n/en.json`](src/i18n/en.json). I due file devono avere le stesse chiavi:
se ne manca una, TypeScript lo segnala in fase di build.

I contenuti di Detective Jago (capitoli, vignette, oroscopo, recensioni, playlist,
newsletter) sono in [`src/data/jago.ts`](src/data/jago.ts). Il testo di About You è in
[`src/data/about-you.it.txt`](src/data/about-you.it.txt).

## Link e configurazione

[`src/data/site.ts`](src/data/site.ts) raccoglie email, social, shop e due
interruttori ereditati dall'editor di Claude Design:

- `showShopBadges` — mostra o nasconde i badge "Stampa →"
- `landingMode` — `scena` (le due pile con il parallax) o `semplice` (lista).
  Sotto gli 820px e con `prefers-reduced-motion` il sito passa comunque a `semplice`.

### Da completare

- `instagram`, `newsletter`, `shop` partono da `null`: inserisci solo URL reali
  quando esistono, altrimenti il sito non mostra link finti
- `newsletter` è `null`: finché resta così "Posta dal Detective" apre un'email
  invece di un'iscrizione vera
- Il dominio in `astro.config.mjs` (`site:`) alimenta canonical, hreflang e sitemap
- La messa online su Cloudflare è descritta in [`DEPLOYMENT.md`](DEPLOYMENT.md)

## Struttura

```
src/
├─ assets/works/     immagini originali della galleria
├─ components/       *Page.astro sono le pagine, il resto sono pezzi condivisi
├─ data/             works, jago, site, resolver immagini
├─ i18n/             dizionari + helper di rotta
├─ layouts/          BaseLayout: head, hreflang, view transitions
├─ pages/            involucri sottili, uno per lingua
├─ scripts/          parallax e galleria (vanilla TS)
└─ styles/           tokens.css è l'unica fonte di verità per colori e type
```
