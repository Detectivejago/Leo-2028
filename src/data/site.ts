type OptionalUrl = string | null;

/**
 * Configurazione del sito.
 *
 * I link non ancora attivi restano `null`: i componenti li nascondono o
 * ripiegano sull'email, così il sito pubblicato non manda a profili generici.
 */
export const site = {
  name: 'Leonardo Stefanelli',
  email: 'leonardostefanelli8@gmail.com',

  instagram: 'https://www.instagram.com/leonardostefanellli/' as OptionalUrl,
  tiktok: null as OptionalUrl,
  youtube: null as OptionalUrl,
  spotify: null as OptionalUrl,
  newsletter: null as OptionalUrl,
  shop: null as OptionalUrl,

  /** Endpoint POST del form newsletter (Substack, Buttondown, Formspree…).
   *  Finché è `null` il blocco usa `newsletter` o, se manca, l'email. */
  newsletterEndpoint: null as OptionalUrl,

  /** `true`: tutte le pagine di Detective Jago mostrano solo il cartello
   *  "Coming soon". I contenuti restano nel codice: con `false` tornano visibili. */
  jagoComingSoon: true,

  /** Mostra o nasconde i badge "STAMPA →" sulle opere in vendita.
   *  Vengono comunque nascosti se `shop` non punta a uno shop reale. */
  showShopBadges: true,

  /** `scena` mostra le due pile con il parallax, `semplice` la lista essenziale.
   *  Era la prop `landingMode`. Sotto gli 820px e con prefers-reduced-motion
   *  il sito passa comunque a `semplice` da solo. */
  landingMode: 'scena' as 'scena' | 'semplice',
} as const;
