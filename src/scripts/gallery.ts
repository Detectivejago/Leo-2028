/**
 * Filtri e lightbox della galleria Bananas Comics.
 *
 * Il filtro non tocca le singole schede: scrive `data-filter` sulla griglia e
 * lascia decidere al CSS (vedi WorkCard.astro). Il lightbox usa `<dialog>`,
 * che porta con sé focus trap, chiusura con Escape e ritorno del focus.
 */

let teardown: (() => void) | null = null;

export function initGallery(): void {
  teardown?.();
  teardown = null;

  const grid = document.getElementById('grid');
  const dialog = document.getElementById('lightbox') as HTMLDialogElement | null;
  if (!grid) return;

  const cleanups: Array<() => void> = [];

  /* --- Filtri --------------------------------------------------------- */

  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-f]'));

  const onFilter = (event: Event) => {
    const button = event.currentTarget as HTMLButtonElement;
    const value = button.dataset.f;
    if (!value) return;

    grid.setAttribute('data-filter', value);
    for (const other of buttons) {
      other.setAttribute('aria-pressed', String(other === button));
    }
  };

  for (const button of buttons) {
    button.addEventListener('click', onFilter);
    cleanups.push(() => button.removeEventListener('click', onFilter));
  }

  /* --- Lightbox -------------------------------------------------------- */

  if (dialog) {
    const image = dialog.querySelector<HTMLImageElement>('#lb-img');
    const caption = dialog.querySelector<HTMLElement>('#lb-cap');
    const closeButton = dialog.querySelector<HTMLButtonElement>('[data-lb-close]');
    const triggers = Array.from(grid.querySelectorAll<HTMLButtonElement>('[data-lb-src]'));

    const close = () => {
      if (!dialog.open) return;
      dialog.close();
      // Liberare la src qui, e non nell'evento `close`, che alcuni motori
      // non emettono: così l'immagine grande non resta appesa in memoria.
      image?.removeAttribute('src');
    };

    const onOpen = (event: Event) => {
      const trigger = event.currentTarget as HTMLButtonElement;
      const src = trigger.dataset.lbSrc;
      if (!src || !image) return;

      image.src = src;
      image.alt = trigger.dataset.lbAlt ?? '';
      if (caption) caption.textContent = trigger.dataset.lbCap ?? '';
      dialog.showModal();
    };

    for (const trigger of triggers) {
      trigger.addEventListener('click', onOpen);
      cleanups.push(() => trigger.removeEventListener('click', onOpen));
    }

    // Un clic fuori dalla figura chiude, come il `cursor:zoom-out` del design.
    const onBackdrop = (event: MouseEvent) => {
      const figure = dialog.querySelector('.lb__figure');
      if (figure && !figure.contains(event.target as Node)) close();
    };

    dialog.addEventListener('click', onBackdrop);
    cleanups.push(() => dialog.removeEventListener('click', onBackdrop));

    if (closeButton) {
      closeButton.addEventListener('click', close);
      cleanups.push(() => closeButton.removeEventListener('click', close));
    }

    // `<dialog>` chiuderebbe già da sé con Escape, ma non in ogni contesto
    // (viste incorporate, webview): meglio non lasciare l'utente chiuso dentro.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && dialog.open) {
        event.preventDefault();
        close();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    cleanups.push(() => document.removeEventListener('keydown', onKeyDown));

    cleanups.push(close);
  }

  teardown = () => {
    for (const cleanup of cleanups) cleanup();
  };
}
