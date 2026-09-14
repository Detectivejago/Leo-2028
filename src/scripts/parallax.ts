/**
 * Parallasse delle due pile in home.
 *
 * L'originale scriveva gli stili a ogni evento `pointermove`: qui il lavoro è
 * raggruppato in un frame di animazione, così il browser fa un solo layout per
 * refresh anche quando il mouse spara centinaia di eventi al secondo.
 */

let teardown: (() => void) | null = null;

export function initParallax(): void {
  // Con le view transition questa funzione gira a ogni navigazione: prima si smonta.
  teardown?.();
  teardown = null;

  const scene = document.getElementById('scene');
  if (!scene) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const layers = Array.from(scene.querySelectorAll<HTMLElement>('[data-depth]'));
  if (layers.length === 0) return;

  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;

  const apply = () => {
    frame = 0;
    const rect = scene.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const x = (pointerX - rect.left) / rect.width - 0.5;
    const y = (pointerY - rect.top) / rect.height - 0.5;

    for (const layer of layers) {
      const depth = Number(layer.dataset.depth) || 0;
      const tx = (-x * depth).toFixed(2);
      const ty = (-y * depth * 0.6).toFixed(2);
      const ry = (-x * 3).toFixed(2);
      layer.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotateY(${ry}deg)`;
    }
  };

  const onMove = (event: PointerEvent) => {
    // Sotto gli 820px la scena è display:none e offsetParent è nullo: niente da fare.
    if (scene.offsetParent === null) return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (frame === 0) frame = requestAnimationFrame(apply);
  };

  window.addEventListener('pointermove', onMove, { passive: true });

  teardown = () => {
    window.removeEventListener('pointermove', onMove);
    if (frame !== 0) cancelAnimationFrame(frame);
    for (const layer of layers) layer.style.transform = '';
  };
}
