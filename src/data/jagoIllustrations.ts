import type { ImageMetadata } from 'astro';
import statueCouple from '../assets/jago/illustrations/statue-couple.webp';

export type JagoIllustration = {
  id: string;
  image: ImageMetadata | null;
  alt: string;
  section: 'reviews' | 'desk' | 'night' | 'archive';
  alignment: 'left' | 'right' | 'center';
  maxWidth: number;
  mobileBehavior: 'inline' | 'hide';
};

export const jagoIllustrations: JagoIllustration[] = [
  {
    id: 'statue-couple',
    image: statueCouple,
    alt: 'Disegno acquerellato di statue e mani',
    section: 'reviews',
    alignment: 'right',
    maxWidth: 310,
    mobileBehavior: 'inline',
  },
];

export function getJagoIllustration(id: string): JagoIllustration | undefined {
  return jagoIllustrations.find((illustration) => illustration.id === id && illustration.image);
}
