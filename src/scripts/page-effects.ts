// Page-wide behaviour from the designer's App.tsx: tone switching, pointer-tracked glass and stage glow,
// one-time reveals and count-ups. Loaded once from Layout.astro.
import { clamp, onVisible, prefersReducedMotion } from './motion';
import { mountLights } from './light';
import { mountSheets } from './sheet';

/**
 * The page turns from white to black with the scroll, over most of a screen, as the first dark section after a light one
 * comes up. The value eases towards the scroll position, so wheel steps and menu jumps glide too.
 */
function tone() {
  const root = document.documentElement;
  const sections = [...document.querySelectorAll<HTMLElement>('[data-tone]')].filter((el) => el !== root);
  const next = sections.find((el, i) => el.dataset.tone === 'dark' && sections[i - 1]?.dataset.tone === 'light');
  if (!next) {
    if (sections[0]) root.dataset.tone = sections[0].dataset.tone;
    return;
  }

  const START = 1.1; // begins with the dark section just below the screen (1 = bottom edge, 0 = top edge)
  const END = 0.35; // fully black with it a third of the way down
  const FLIP = 0.55; // the grey where black and white text have equal contrast
  const GLIDE = 200; // ms the colour takes to catch up with the scroll
  const SWAP = 250; // ms for text to change between black and white
  const reduced = prefersReducedMotion();

  const target = () => {
    const t = clamp((START - next.getBoundingClientRect().top / innerHeight) / (START - END));
    return reduced ? Math.round(t) : t * t * (3 - 2 * t);
  };
  const textGoal = (v: number) => (v < FLIP ? 0 : 1);
  let value = target();
  let text = textGoal(value);
  let last = 0;
  let frame = 0;
  const paint = () => {
    root.style.setProperty('--dark', value.toFixed(4));
    root.style.setProperty('--light-text', text.toFixed(4));
    root.dataset.tone = textGoal(value) ? 'dark' : 'light';
  };
  const step = (now: number) => {
    const dt = clamp(now - last, 0, 50);
    const goal = target();
    value += (goal - value) * (reduced ? 1 : 1 - Math.exp(-dt / GLIDE));
    if (Math.abs(goal - value) < 0.002) value = goal;
    const wanted = textGoal(value);
    const move = reduced ? 1 : dt / SWAP;
    text = wanted ? Math.min(1, text + move) : Math.max(0, text - move);
    last = now;
    paint();
    frame = value === goal && text === wanted ? 0 : requestAnimationFrame(step);
  };
  const wake = () => {
    if (frame || target() === value) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  };
  paint();
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
}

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
      if (stage && !stage.closest('[data-static-stage]')) {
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
    if (delay) el.style.transitionDelay = `${delay}ms`;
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

tone();
pointerGlow();
reveal();
countUp();
mountLights();
mountSheets();
