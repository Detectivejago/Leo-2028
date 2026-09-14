export type Case = {
  /** Numero del caso, come compare nella label: "CASO 01". */
  n: string;
  /** Minuti di lettura. */
  minutes: number;
  title: { it: string; en: string };
  teaser: { it: string; en: string };
  /** Ancora o rotta del racconto. Per ora puntano tutti all'estratto,
   *  come nel design: quando i testi esisteranno diventeranno pagine proprie. */
  href: string;
};

export const cases: Case[] = [
  {
    n: '01',
    minutes: 9,
    title: {
      it: 'La donna del terzo piano',
      en: 'The Woman on the Third Floor',
    },
    teaser: {
      it: 'Annaffiava le piante di un appartamento vuoto da due anni.',
      en: 'She watered the plants of a flat empty for two years.',
    },
    href: '#estratto',
  },
  {
    n: '02',
    minutes: 6,
    title: {
      it: 'Chi ha spostato la mia sedia',
      en: 'Who Moved My Chair',
    },
    teaser: {
      it: 'Un ufficio, undici sospettati, nessun movente decente.',
      en: 'One office, eleven suspects, no decent motive.',
    },
    href: '#estratto',
  },
  {
    n: '03',
    minutes: 12,
    title: {
      it: 'Il lunedì non ha alibi',
      en: 'Monday Has No Alibi',
    },
    teaser: {
      it: 'Tutti dicono di essere stati a lavorare. Nessuno lo dimostra.',
      en: 'Everyone says they were at work. No one can prove it.',
    },
    href: '#estratto',
  },
];
