export type Category = 'vignette' | 'strip' | 'quadri';

export type Work = {
  id: string;
  /**
   * Nome del file dentro `src/assets/works/`.
   * Se manca (o il file non c'è ancora) la scheda mostra il segnaposto
   * tratteggiato, esattamente come nel design.
   */
  file?: string;
  /** Altri nomi accettati per lo stesso file: i nomi originali esportati da
   *  Claude Design, così funziona sia rinominando sia non rinominando. */
  aliases?: readonly string[];
  title: { it: string; en: string };
  /** Descrizione per chi non vede l'immagine. Obbligatoria quando c'è un file. */
  alt?: { it: string; en: string };
  category: Category;
  /** Proporzione della cornice: tiene la griglia stabile prima che l'immagine carichi. */
  ratio: '5/4' | '4/3' | '16/9' | '4/5' | '1/1';
  /** Occupa due colonne: le strip lunghe hanno bisogno di respiro. */
  wide?: boolean;
  /** In vendita come stampa: mostra il badge e alimenta il filtro "stampe". */
  print?: boolean;
  /** Riga secondaria in didascalia, es. "Strip · 2024". */
  meta?: string;
};

/**
 * L'ordine è quello della griglia.
 *
 * Per aggiungere un'opera: metti il file in `src/assets/works/`, aggiungi una
 * voce qui sotto. Il contatore in fondo alla pagina si aggiorna da solo.
 */
export const works: Work[] = [
  {
    id: 'mexican-broker',
    file: 'mexican-broker.png',
    aliases: ['21 Mexican.png'],
    title: { it: 'Broker messicano — estinto', en: 'Mexican broker — extinct' },
    alt: {
      it: 'Broker messicano con sombrero e piedi sulla scrivania',
      en: 'Mexican broker with a sombrero and his feet on the desk',
    },
    category: 'vignette',
    ratio: '5/4',
    print: true,
  },
  {
    id: 'high-standards',
    file: 'high-standards.png',
    aliases: ['Vuoto 3 Riquadri con Banner Striscia di Fumetti (47).png'],
    title: { it: 'Standard alti', en: 'High standards' },
    alt: {
      it: 'Due donne su sdraio parlano di uomini',
      en: 'Two women on deckchairs talking about men',
    },
    category: 'vignette',
    ratio: '5/4',
  },
  {
    id: 'onto-something',
    file: 'onto-something.png',
    aliases: ['Vuoto 3 Riquadri con Banner Striscia di Fumetti (57).png'],
    title: {
      it: '«Credo di essere sulla strada giusta»',
      en: '“I think I’m onto something, here”',
    },
    alt: {
      it: 'Uomo delle caverne che dipinge una notte stellata',
      en: 'A caveman painting a starry night',
    },
    category: 'vignette',
    ratio: '5/4',
    print: true,
  },
  {
    id: 'deliver-baloo',
    file: 'deliver-baloo.png',
    aliases: ['Vuoto 3 Riquadri con Banner Striscia di Fumetti (82).png'],
    title: {
      it: 'Deliver Baloo — strip in due tempi',
      en: 'Deliver Baloo — a strip in two beats',
    },
    alt: {
      it: 'Strip: lupi nella giungla e un orso in scooter che consegna cibo',
      en: 'Strip: wolves in the jungle and a bear on a scooter delivering food',
    },
    category: 'strip',
    ratio: '4/3',
    wide: true,
    meta: 'Strip · 2024',
  },

  /* --- In attesa dei file ------------------------------------------------ */

  {
    id: 'oil-untitled-1',
    title: { it: 'Olio su tela, senza titolo', en: 'Oil on canvas, untitled' },
    category: 'quadri',
    ratio: '4/5',
  },
  {
    id: 'cartoon-untitled-1',
    title: { it: 'Senza titolo', en: 'Untitled' },
    category: 'vignette',
    ratio: '5/4',
  },
  {
    id: 'strip-untitled-1',
    title: { it: 'Senza titolo', en: 'Untitled' },
    category: 'strip',
    ratio: '5/4',
  },
  {
    id: 'watercolour-untitled-1',
    title: { it: 'Acquerello, senza titolo', en: 'Watercolour, untitled' },
    category: 'quadri',
    ratio: '1/1',
  },
  {
    id: 'cartoon-untitled-2',
    title: { it: 'Senza titolo', en: 'Untitled' },
    category: 'vignette',
    ratio: '5/4',
  },
  {
    id: 'strip-untitled-2',
    title: { it: 'Senza titolo', en: 'Untitled' },
    category: 'strip',
    ratio: '16/9',
    wide: true,
  },
  {
    id: 'cartoon-untitled-3',
    title: { it: 'Senza titolo', en: 'Untitled' },
    category: 'vignette',
    ratio: '5/4',
    print: true,
  },
  {
    id: 'mixed-untitled-1',
    title: { it: 'Tecnica mista, senza titolo', en: 'Mixed media, untitled' },
    category: 'quadri',
    ratio: '4/5',
  },
  {
    id: 'cartoon-untitled-4',
    title: { it: 'Senza titolo', en: 'Untitled' },
    category: 'vignette',
    ratio: '5/4',
  },
  {
    id: 'strip-untitled-3',
    title: { it: 'Senza titolo', en: 'Untitled' },
    category: 'strip',
    ratio: '5/4',
  },
];
