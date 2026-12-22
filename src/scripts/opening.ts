// The opening film. It plays on a black screen above the quote. When the visitor presses "Enter the website", scrolls, swipes
// or lets the film play to the end, the black closes down into the hero card. The film is then taken out of the page and
// stays away for the rest of the visit.
// It starts with sound where the browser allows that, otherwise silently (the film carries its own captions).
const root = document.documentElement;
const film = document.querySelector<HTMLElement>('[data-intro-film]')!;

if ('intro' in root.dataset) open();
else film.remove();

function open() {
  const video = film.querySelector('video')!;
  const stage = film.querySelector<HTMLElement>('[data-intro-stage]')!;
  const sound = film.querySelector<HTMLButtonElement>('[data-intro-sound]')!;
  const card = document.querySelector<HTMLElement>('[data-opening]')!;
  const site = document.querySelector<HTMLElement>('#top')!;
  const listeners = new AbortController();
  const { signal } = listeners;

  function setSound(on: boolean) {
    video.muted = !on;
    sound.dataset.sound = on ? 'on' : 'off';
    sound.setAttribute('aria-label', (on ? sound.dataset.onLabel : sound.dataset.offLabel)!);
  }
  const play = () => video.play().catch(() => {});
  async function start() {
    setSound(true);
    try {
      await video.play();
    } catch {
      if (signal.aborted) return;
      setSound(false);
      play();
    }
  }

  function enter() {
    if (signal.aborted) return;
    listeners.abort();
    site.inert = false;
    try {
      sessionStorage.setItem('opening-seen', '1');
    } catch {
      // Storage is blocked: it plays again on the next load.
    }
    const arrive = () => {
      video.pause();
      film.remove();
      root.removeAttribute('data-intro');
      history.scrollRestoration = 'auto';
    };
    // One movement: the film and quote fade, the black closes down into the hero card, then lifts off it while the horse
    // gallops into place and the headline rises.
    const { top, left, right, bottom } = card.getBoundingClientRect();
    const closed = `inset(${top}px ${innerWidth - right}px ${innerHeight - bottom}px ${left}px round ${getComputedStyle(card).borderTopLeftRadius})`;
    const settle = { duration: 1100, delay: 500, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' } as const;
    film.style.pointerEvents = 'none';
    for (const part of film.children) part.animate({ opacity: 0, scale: 0.97 }, { duration: 400, easing: 'ease-out', fill: 'forwards' });
    film.animate({ clipPath: ['inset(0 round 0px)', closed] }, { duration: 900, delay: 100, easing: 'cubic-bezier(0.65, 0, 0.15, 1)', fill: 'forwards' });
    film.animate({ opacity: [1, 0] }, { duration: 600, delay: 600, easing: 'ease-in-out', fill: 'forwards' }).finished.then(arrive, arrive);
    card.querySelector('[data-running-horse]')!.animate({ translate: ['-14% 0', '0 0'] }, settle);
    card.querySelector('p')!.animate({ translate: ['0 2rem', '0 0'], opacity: [0, 1] }, { ...settle, delay: 700 });
    const began = performance.now();
    const fade = () => {
      const volume = 1 - (performance.now() - began) / 900;
      if (volume <= 0) return;
      video.volume = volume; // read-only on iPhones, where the sound stops when the film is removed
      requestAnimationFrame(fade);
    };
    fade();
  }

  root.dataset.intro = 'play';
  history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  site.inert = true;
  start();

  film.querySelector('[data-intro-enter]')!.addEventListener('click', () => enter(), { signal });
  // The sound button is inside the stage, so its clicks arrive here too.
  stage.addEventListener('click', () => (setSound(video.muted), play()), { signal });
  video.addEventListener('ended', () => enter(), { signal });
  document.addEventListener('visibilitychange', () => (document.hidden ? video.pause() : play()), { signal });
  let pushed = 0;
  addEventListener('wheel', (e) => ((pushed = Math.max(0, pushed + e.deltaY)), pushed > 40 && enter()), { passive: true, signal });
  let touchY = 0;
  addEventListener('touchstart', (e) => (touchY = e.touches[0].clientY), { passive: true, signal });
  addEventListener('touchmove', (e) => touchY - e.touches[0].clientY > 40 && enter(), { passive: true, signal });
  addEventListener(
    'keydown',
    (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (['Escape', 'ArrowDown', 'PageDown', 'End'].includes(e.key)) enter();
    },
    { signal },
  );
}
