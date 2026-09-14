## Convenzioni di questo progetto

- **Colori e tipografia solo da `src/styles/tokens.css`.** Niente esadecimali sparsi
  nei componenti: se serve una tinta nuova, prima diventa un token.
- **Contrasto.** Il design originale scendeva a opacità che non passavano WCAG AA
  (.38–.45 su carta, .40–.42 su fondo scuro). I minimi ora sono `--on-paper-faint`
  (.60), `--on-night-faint` (.52), `--on-jago-faint` (.55). Non abbassarli.
- **Testi solo nei dizionari** `src/i18n/{it,en}.json`. `en.json` è vincolato dal
  tipo di `it.json`: una chiave mancante è un errore di compilazione, non un buco
  silenzioso in pagina.
- **Script client.** Vanno in `src/scripts/`, esportano una `init*()` idempotente
  che smonta i propri listener, e si agganciano a `astro:page-load` (non a
  `DOMContentLoaded`): con le view transition il primo non ririparte dopo lo swap.
- **Immagini della galleria.** Sempre via `getWorkImage()`; un file mancante deve
  degradare nel segnaposto tratteggiato, mai rompere la build.
- **`mix-blend-mode: multiply`** sulle vignette non è decorativo: è ciò che fa
  sparire il bianco delle scansioni sulla carta color crema. Non rimuoverlo.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
