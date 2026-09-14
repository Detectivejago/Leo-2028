import type { ImageMetadata } from 'astro';

/**
 * Risolve le immagini della galleria per nome file.
 *
 * Il glob è volutamente permissivo: un'opera che punta a un file non ancora
 * presente in `src/assets/works/` non rompe la build, restituisce `undefined`
 * e la scheda ripiega sul segnaposto tratteggiato — lo stesso stato "immagine
 * da caricare" già previsto dal design.
 */
const modules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/works/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
);

/** `21 Mexican.png` → `21mexican`. Rende il match indifferente a spazi,
 *  trattini, maiuscole ed estensione: un file rinominato a mano funziona lo stesso. */
function normalize(name: string): string {
  return name
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

const byNormalized = new Map<string, ImageMetadata>();

for (const [path, module] of Object.entries(modules)) {
  const fileName = path.split('/').pop();
  if (fileName) byNormalized.set(normalize(fileName), module.default);
}

/**
 * Cerca il primo nome che trova. `aliases` serve a far funzionare sia i nomi
 * brevi che quelli originali esportati da Claude Design, senza rinominare nulla.
 */
export function getWorkImage(file?: string, aliases: readonly string[] = []): ImageMetadata | undefined {
  for (const candidate of [file, ...aliases]) {
    if (!candidate) continue;
    const hit = byNormalized.get(normalize(candidate));
    if (hit) return hit;
  }
  return undefined;
}
