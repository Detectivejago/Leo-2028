import type { Lang } from '../i18n/utils';

type Localized = Record<Lang, string>;

export const homeReviews: Array<{
  category: 'JAGO' | 'BANANAS' | 'AUTORE';
  quote: Localized;
  source: Localized;
}> = [
  {
    category: 'AUTORE',
    quote: {
      it: 'Una promessa della letteratura, mantenuta il meno possibile.',
      en: 'A literary promise, kept as little as possible.',
    },
    source: { it: 'Comitato per il rinvio', en: 'The Postponement Committee' },
  },
  {
    category: 'JAGO',
    quote: {
      it: 'Detective Jago indaga su tutto, tranne sulle conseguenze.',
      en: 'Detective Jago investigates everything except the consequences.',
    },
    source: { it: 'Una testimone poco attendibile', en: 'A barely reliable witness' },
  },
  {
    category: 'BANANAS',
    quote: {
      it: 'Mi ha fatto ridere contro la mia volontà.',
      en: 'It made me laugh against my will.',
    },
    source: { it: 'Collezionista offeso', en: 'An offended collector' },
  },
];
