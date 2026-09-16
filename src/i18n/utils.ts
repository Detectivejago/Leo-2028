import it from './it.json';
import en from './en.json';

export const languages = { it: 'Italiano', en: 'English' } as const;

export type Lang = keyof typeof languages;
export type Dict = typeof it;

export const defaultLang: Lang = 'it';
export const locales = Object.keys(languages) as Lang[];

/** L'annotazione forza `en.json` ad avere esattamente la forma di `it.json`:
 *  una chiave dimenticata in traduzione diventa un errore di compilazione. */
const dictionaries: Record<Lang, Dict> = { it, en };

export function getDict(lang: Lang): Dict {
  return dictionaries[lang];
}

/** Le rotte canoniche, senza prefisso di lingua. */
export const routes = {
  home: '/',
  about: '/about',
  aboutYou: '/about-you',
  jago: '/jago',
  jagoChapters: '/jago/capitoli',
  jagoCartoons: '/jago/vignette',
  jagoHoroscope: '/jago/oroscopo',
  jagoReviews: '/jago/recensioni',
  jagoNight: '/jago/detective-night',
  jagoMail: '/jago/posta',
  jagoArchive: '/jago/archivio',
  jagoAboutYou: '/jago/about-you',
  bananas: '/bananas',
} as const;

export type RouteKey = keyof typeof routes;

/** `/jago` + `en` → `/en/jago`. L'italiano è la lingua di default e non ha prefisso. */
export function localizePath(path: string, lang: Lang): string {
  const clean = '/' + path.replace(/^\/+|\/+$/g, '');
  if (lang === defaultLang) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/** `/en/jago` → `/jago`. Utile per costruire il link alla lingua opposta. */
export function stripLang(pathname: string): string {
  for (const lang of locales) {
    if (lang === defaultLang) continue;
    if (pathname === `/${lang}` || pathname === `/${lang}/`) return '/';
    if (pathname.startsWith(`/${lang}/`)) return pathname.slice(lang.length + 1);
  }
  return pathname || '/';
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return locales.includes(first as Lang) ? (first as Lang) : defaultLang;
}

/** Sostituisce i segnaposto `{chiave}` nelle stringhe dei dizionari. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
