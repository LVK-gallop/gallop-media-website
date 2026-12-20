// Page-wide behaviour: generated light, pointer-tracked glass and stage glow,
// one-time reveals and count-ups. Loaded once from Layout.astro.
import { mountLights } from './light';
import { mountSheets } from './sheet';
import { clamp, onVisible, prefersReducedMotion } from './motion';

/** Glass specular and stage glow follow the pointer; skipped under reduced motion. */
function pointerGlow() {
  if (prefersReducedMotion()) return;
  document.addEventListener(
    'pointermove',
    (e) => {
      const t = e.target as Element;
      const glass = t.closest?.<HTMLElement>('.glass');
      if (glass) {
        const r = glass.getBoundingClientRect();
        glass.style.setProperty('--mx', `${e.clientX - r.left}px`);
        glass.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
      const stage = t.closest?.<HTMLElement>('.stage');
      if (stage) {
        const r = stage.getBoundingClientRect();
        stage.style.setProperty('--sx', `${clamp((e.clientX - r.left) / r.width) * 100}%`);
        stage.style.setProperty('--sy', `${clamp((e.clientY - r.top) / r.height) * 100}%`);
      }
    },
    { passive: true },
  );
}

/** Reveal: one-time 300 ms fade and rise. Content is visible immediately under reduced motion. */
function reveal() {
  const reduced = prefersReducedMotion();
  document.querySelectorAll<HTMLElement>('.rv').forEach((el) => {
    const delay = el.dataset.delay;
    if (delay) el.style.animationDelay = `${delay}ms`;
    if (reduced) el.dataset.seen = 'true';
    else onVisible(el, () => (el.dataset.seen = 'true'), 0.12, true);
  });
}

/** CountUp: the final number is server-rendered; with motion allowed it counts up from 0 when first seen. */
function countUp() {
  if (prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>('[data-count-to]').forEach((el) => {
    const to = Number(el.dataset.countTo);
    const duration = Number(el.dataset.countDuration ?? 1100);
    const out = el.querySelector<HTMLElement>('[data-count-value]');
    if (!out) return;
    out.textContent = '0';
    onVisible(
      el,
      () => {
        const start = performance.now();
        const tick = (now: number) => {
          const t = clamp((now - start) / duration);
          out.textContent = String(Math.round(to * (1 - Math.pow(1 - t, 3))));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      0.5,
      true,
    );
  });
}

pointerGlow();
reveal();
countUp();
mountLights();
mountSheets();
