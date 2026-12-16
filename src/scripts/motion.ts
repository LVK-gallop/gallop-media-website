// Small helpers shared by the client scripts (ports of the hooks in the designer's ui.tsx).

export const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

const reducedQuery = () => window.matchMedia('(prefers-reduced-motion: reduce)');
export const prefersReducedMotion = () => reducedQuery().matches;

/** Calls back with live visibility. With once, stops after the first sighting. Returns a disconnect function. */
export function onVisible(el: Element, cb: (visible: boolean) => void, threshold = 0.15, once = false) {
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        cb(true);
        if (once) io.disconnect();
      } else if (!once) cb(false);
    },
    { threshold },
  );
  io.observe(el);
  return () => io.disconnect();
}

/** Writes 0..1 scroll progress for the element's passage through the viewport to a CSS variable. */
export function scrollVar(el: HTMLElement, name = '--p') {
  if (prefersReducedMotion()) {
    el.style.setProperty(name, '1');
    return;
  }
  let frame = 0;
  const update = () => {
    frame = 0;
    const r = el.getBoundingClientRect();
    el.style.setProperty(name, String(clamp((innerHeight - r.top) / (innerHeight + r.height))));
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  update();
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
}
