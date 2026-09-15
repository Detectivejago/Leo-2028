import type { Lang } from '../i18n/utils';
import { localizePath } from '../i18n/utils';
import { site } from './site';

type Localized = Record<Lang, string>;

export type JagoRouteKey =
  | 'home'
  | 'chapters'
  | 'cartoons'
  | 'horoscope'
  | 'reviews'
  | 'night'
  | 'mail'
  | 'archive'
  | 'aboutYou';

export const jagoRoutes: Record<JagoRouteKey, string> = {
  home: '/jago',
  chapters: '/jago/capitoli',
  cartoons: '/jago/vignette',
  horoscope: '/jago/oroscopo',
  reviews: '/jago/recensioni',
  night: '/jago/detective-night',
  mail: '/jago/posta',
  archive: '/jago/archivio',
  aboutYou: '/jago/about-you',
};

export function jagoPath(route: JagoRouteKey, lang: Lang): string {
  return localizePath(jagoRoutes[route], lang);
}

export const jagoIdentity = {
  label: { it: 'Il lato scrittura', en: 'The writing side' },
  title: { it: 'Detective Jago', en: 'Detective Jago' },
  line: {
    it: 'Un detective che cerca di capire il senso della vita attraverso storie d’amore, terapeuti e storie d’amore con terapeuti.',
    en: 'A detective who tries to understand the meaning of life through love stories, therapists, and love stories with therapists.',
  },
  intro: {
    it: 'Jago vive a Milano, consegna vignette quando dovrebbe seguire una pista e prende appunti su tutto cio che non capisce. Il romanzo e il suo archivio raccolgono casi, disegni, oroscopi e prove di una lucidita intermittente.',
    en: 'Jago lives in Milan, delivers cartoons when he should be following a lead and takes notes on everything he cannot understand. The novel and its archive gather cases, drawings, horoscopes and evidence of intermittent clarity.',
  },
  ctaPrimary: { it: 'Leggi il romanzo', en: 'Read the novel' },
  ctaSecondary: { it: "Apri l'archivio", en: 'Open the archive' },
  folderStamp: { it: 'Caso aperto', en: 'Open case' },
  folderFile: { it: 'Fascicolo JG-01', en: 'File JG-01' },
  noteOne: { it: 'amore?', en: 'love?' },
  noteTwo: { it: 'alibi fragile', en: 'fragile alibi' },
} satisfies Record<string, Localized>;

export const chapters = [
  {
    id: 'donna-terzo-piano',
    n: '01',
    minutes: 9,
    status: { it: 'Estratto', en: 'Excerpt' },
    title: { it: 'La donna del terzo piano', en: 'The Woman on the Third Floor' },
    teaser: {
      it: 'Annaffiava le piante di un appartamento vuoto da due anni.',
      en: 'She watered the plants of a flat empty for two years.',
    },
    excerpt: {
      it: 'Il portiere disse che non aveva visto niente, e lo disse tre volte, che e due volte piu di quanto serva a un uomo onesto.',
      en: 'The doorman said he had seen nothing, and he said it three times, which is twice more than an honest man needs.',
    },
  },
  {
    id: 'sedia-spostata',
    n: '02',
    minutes: 6,
    status: { it: 'Appunto', en: 'Note' },
    title: { it: 'Chi ha spostato la mia sedia', en: 'Who Moved My Chair' },
    teaser: {
      it: 'Un ufficio, undici sospettati, nessun movente decente.',
      en: 'One office, eleven suspects, no decent motive.',
    },
    excerpt: {
      it: 'La sedia era ruotata di sei gradi. Milano ha perdonato crimini peggiori, ma non a me.',
      en: 'The chair had turned by six degrees. Milan has forgiven worse crimes, but not to me.',
    },
  },
  {
    id: 'lunedi-alibi',
    n: '03',
    minutes: 12,
    status: { it: 'In lavorazione', en: 'In progress' },
    title: { it: 'Il lunedi non ha alibi', en: 'Monday Has No Alibi' },
    teaser: {
      it: 'Tutti dicono di essere stati a lavorare. Nessuno lo dimostra.',
      en: 'Everyone says they were at work. No one can prove it.',
    },
    excerpt: {
      it: 'Il lunedi non mente: ti guarda e aspetta che sia tu a farlo per primo.',
      en: 'Monday does not lie: it looks at you and waits for you to do it first.',
    },
  },
];

export const jagoCartoons = [
  {
    id: 'consegna-in-ritardo',
    title: { it: 'Consegna in ritardo', en: 'Late Delivery' },
    note: {
      it: 'Una vignetta promessa martedi, consegnata quando il caso era gia freddo.',
      en: 'A cartoon promised on Tuesday, delivered when the case had already gone cold.',
    },
  },
  {
    id: 'testimone-silenzioso',
    title: { it: 'Il testimone silenzioso', en: 'The Silent Witness' },
    note: {
      it: 'Jago interroga una tazza di caffe. La tazza collabora poco.',
      en: 'Jago questions a cup of coffee. The cup offers little cooperation.',
    },
  },
  {
    id: 'amore-probatorio',
    title: { it: 'Amore probatorio', en: 'Evidentiary Love' },
    note: {
      it: 'Disegno trovato tra due bollette e una dichiarazione mai spedita.',
      en: 'Drawing found between two bills and a declaration never sent.',
    },
  },
];

export const horoscopes = [
  {
    sign: { it: 'Ariete', en: 'Aries' },
    text: {
      it: 'Qualcuno ti dara ragione. Diffida: potrebbe non conoscerti abbastanza.',
      en: 'Someone will say you are right. Be suspicious: they may not know you well enough.',
    },
  },
  {
    sign: { it: 'Bilancia', en: 'Libra' },
    text: {
      it: 'Cercherai equilibrio tra cuore e dignita. La dignita uscira a comprare sigarette.',
      en: 'You will seek balance between heart and dignity. Dignity will step out for cigarettes.',
    },
  },
  {
    sign: { it: 'Pesci', en: 'Pisces' },
    text: {
      it: "Una coincidenza sembrera un segno. Jago consiglia di controllare prima l'indirizzo.",
      en: 'A coincidence will look like a sign. Jago suggests checking the address first.',
    },
  },
];

export const unreliableReviews = [
  {
    source: { it: 'Un vicino del secondo piano', en: 'A neighbour from the second floor' },
    quote: {
      it: 'Mi ha cambiato la vita. Adesso e molto peggio, ma almeno ha una trama.',
      en: 'It changed my life. It is much worse now, but at least it has a plot.',
    },
  },
  {
    source: { it: 'La Commissione Condominiale per i Misteri Minori', en: 'The Committee for Minor Mysteries' },
    quote: {
      it: "L'ho letto tutta la notte. Principalmente perche non riuscivo a dormire.",
      en: 'I read it all night. Mostly because I could not sleep.',
    },
  },
  {
    source: { it: 'Bagnante anonimo, ombrellone 17', en: 'Anonymous beachgoer, umbrella 17' },
    quote: {
      it: 'Al mare, soltanto Jago. Anche perche il telefono non prendeva.',
      en: 'At the seaside, only Jago. Also because my phone had no signal.',
    },
  },
  {
    source: { it: 'Archivista sentimentale', en: 'Sentimental archivist' },
    quote: {
      it: 'Un investigatore cosi inadatto alla felicita non si vedeva da anni.',
      en: 'An investigator this unsuited to happiness had not been seen in years.',
    },
  },
  {
    source: { it: 'Club Lettori con Alibi', en: 'Readers With Alibis Club' },
    quote: {
      it: 'Non sappiamo se sia noir o commedia. Per sicurezza abbiamo riso piano.',
      en: 'We do not know whether it is noir or comedy. To be safe, we laughed quietly.',
    },
  },
];

export const detectiveNight = {
  title: { it: 'Detective Night', en: 'Detective Night' },
  desc: {
    it: 'Le canzoni che Jago ascolta quando dovrebbe lavorare.',
    en: 'The songs Jago listens to when he should be working.',
  },
  spotifyUrl: 'https://open.spotify.com/playlist/25yGKKfFHqPytdGSPuCMNf?si=70eed02148f34170' as string | null,
  tracks: [
    { title: 'Blue in Green', artist: 'Miles Davis' },
    { title: 'I Put a Spell on You', artist: 'Nina Simone' },
    { title: 'In a Sentimental Mood', artist: 'Duke Ellington & John Coltrane' },
  ],
};

export const jagoNewsletter = {
  title: { it: 'Posta dal Detective', en: 'Mail from the Detective' },
  desc: {
    it: 'Ogni tanto Jago manda un caso, una vignetta, un oroscopo e qualcosa che ha capito troppo tardi.',
    en: 'Every now and then Jago sends a case, a cartoon, a horoscope and something he understood too late.',
  },
  cta: { it: 'Ricevi il prossimo fascicolo', en: 'Receive the next file' },
  subject: { it: 'Posta dal Detective', en: 'Mail from the Detective' },
  futureContents: [
    { it: 'lettera breve', en: 'short letter' },
    { it: 'vignetta', en: 'cartoon' },
    { it: 'oroscopo', en: 'horoscope' },
    { it: 'estratto', en: 'excerpt' },
    { it: 'canzone', en: 'song' },
    { it: 'appunto della settimana', en: 'weekly note' },
  ],
};

export function getJagoNewsletterHref(lang: Lang): string {
  return site.newsletter ?? `mailto:${site.email}?subject=${encodeURIComponent(jagoNewsletter.subject[lang])}`;
}

export const archiveSections: Array<{
  route: JagoRouteKey;
  title: Localized;
  desc: Localized;
  code: string;
}> = [
  {
    route: 'chapters',
    code: 'ROMANZO',
    title: { it: 'Romanzo', en: 'Novel' },
    desc: { it: 'Capitoli, estratti e casi in corso.', en: 'Chapters, excerpts and open cases.' },
  },
  {
    route: 'cartoons',
    code: 'VIGNETTE',
    title: { it: 'Vignette', en: 'Cartoons' },
    desc: { it: 'Consegne dalla scrivania di Jago.', en: "Dispatches from Jago's desk." },
  },
  {
    route: 'horoscope',
    code: 'OROSCOPO',
    title: { it: 'Oroscopo', en: 'Horoscope' },
    desc: { it: 'Previsioni emotivamente discutibili.', en: 'Emotionally questionable forecasts.' },
  },
  {
    route: 'reviews',
    code: 'RECENSIONI',
    title: { it: 'Dicono di Jago', en: 'They Say About Jago' },
    desc: { it: 'Recensioni rigorosamente inaffidabili.', en: 'Strictly unreliable reviews.' },
  },
  {
    route: 'night',
    code: 'MUSICA',
    title: { it: 'Detective Night', en: 'Detective Night' },
    desc: { it: 'La colonna sonora dei casi rimandati.', en: 'The soundtrack to postponed cases.' },
  },
  {
    route: 'mail',
    code: 'POSTA',
    title: { it: 'Posta dal Detective', en: 'Mail from the Detective' },
    desc: { it: 'Una lettera quando il fascicolo si muove.', en: 'A letter when the file moves.' },
  },
  {
    route: 'aboutYou',
    code: 'ABOUT YOU',
    title: { it: 'About You', en: 'About You' },
    desc: { it: 'Probabilmente non parla di te.', en: 'It probably is not about you.' },
  },
];
