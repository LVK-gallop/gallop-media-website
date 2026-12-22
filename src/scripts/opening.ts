// The opening film: plays full screen with sound, then settles into its card at the top of the page after a few seconds.
// Browsers may refuse sound until the visitor clicks. The film then waits on its first frame for that click, so its first
// play is always heard. The sound goes off by itself after one full play, and fades out as the page scrolls down.
import { clamp, onVisible, prefersReducedMotion } from './motion';

const root = document.documentElement;
const slot = document.querySelector<HTMLElement>('[data-opening]')!;
const stage = slot.querySelector<HTMLElement>('[data-opening-stage]')!;
const video = slot.querySelector<HTMLVideoElement>('[data-opening-video]')!;
const button = slot.querySelector<HTMLButtonElement>('[data-opening-sound]')!;
const text = button.querySelector<HTMLElement>('[data-opening-sound-text]')!;

const HOLD = 4.5; // seconds of film before it settles into its card
const FADE = 0.7; // share of the card's height to scroll before the sound is gone

let sound = false;
let fromStart = false; // the current play has been heard from its beginning
let fadeFrom = 0; // scroll position the fade counts from
let gated = false; // waiting for a click because the browser refused sound
let paused = prefersReducedMotion(); // reduced motion: nothing plays until asked

const play = () => video.play();
const restart = () => {
  video.currentTime = 0;
  if (!paused) play().catch(() => {});
};

function setSound(on: boolean) {
  sound = on;
  video.muted = !on;
  if (on) {
    video.volume = 1;
    fadeFrom = scrollY;
    fromStart = video.currentTime < 1;
  }
  button.dataset.sound = on ? 'on' : 'off';
  button.setAttribute('aria-label', (on ? button.dataset.onLabel : button.dataset.offLabel)!);
  text.textContent = (on ? button.dataset.on : button.dataset.off)!;
}

button.addEventListener('click', (e) => {
  e.stopPropagation(); // the button only changes the sound; it does not open the site
  if (gated) return begin();
  setSound(!sound);
  if (!sound) return;
  paused = false;
  play().catch(() => setSound(false));
});

video.loop = false;
video.addEventListener('ended', () => {
  if (sound && fromStart) setSound(false);
  fromStart = sound;
  restart();
});

addEventListener(
  'scroll',
  () => {
    if (!sound || root.dataset.intro) return;
    const volume = clamp(1 - (scrollY - fadeFrom) / (slot.offsetHeight * FADE));
    if (volume < 0.02) setSound(false);
    else video.volume = volume; // read-only on iPhones, where the sound simply stops at the end of the fade
  },
  { passive: true },
);

// No playing out of sight.
let visible = true;
const sync = () => {
  if (paused || gated) return;
  if (visible && !document.hidden) play().catch(() => {});
  else video.pause();
};
onVisible(slot, (v) => ((visible = v), sync()), 0);
document.addEventListener('visibilitychange', sync);

// The same film, tiny and blurred, fills the space beside the frame.
const fill = slot.querySelector<HTMLCanvasElement>('[data-opening-fill]')!;
const brush = fill.getContext('2d');
const paintFill = () => video.readyState >= 2 && brush?.drawImage(video, 0, 0, fill.width, fill.height);
video.addEventListener('loadeddata', paintFill);
video.addEventListener('seeked', paintFill);
setInterval(() => !video.paused && paintFill(), 80);
paintFill();

/** Settles the film into its card and shows the site. */
function enter() {
  if (root.dataset.intro !== 'play' && root.dataset.intro !== 'gate') return;
  removeEventListener('click', onClick);
  removeEventListener('keydown', onKey);
  removeEventListener('wheel', onScroll);
  removeEventListener('touchmove', onScroll);
  video.removeEventListener('timeupdate', onTime);
  root.dataset.intro = 'leaving';
  const to = slot.getBoundingClientRect();
  const radius = parseFloat(getComputedStyle(root).fontSize) * (innerWidth >= 1024 ? 2 : 1.25);
  const timing = { duration: 1000, easing: 'cubic-bezier(0.65, 0, 0.15, 1)' };
  document.querySelector<HTMLElement>('.island')?.animate([{ opacity: 0, marginTop: '-5rem' }, { opacity: 0, marginTop: '-5rem', offset: 0.45 }, { opacity: 1, marginTop: '0' }], timing);
  const shrink = stage.animate(
    [
      { top: '0px', left: '0px', width: `${innerWidth}px`, height: `${innerHeight}px`, borderRadius: '0px' },
      { top: `${to.top}px`, left: `${to.left}px`, width: `${to.width}px`, height: `${to.height}px`, borderRadius: `${radius}px` },
    ],
    timing,
  );
  const done = () => {
    root.removeAttribute('data-intro');
    history.scrollRestoration = 'auto';
  };
  shrink.finished.then(done, done);
}
/** Plays from the first frame with sound. Resolves to false if the browser refuses. */
async function playAloud() {
  video.currentTime = 0;
  setSound(true);
  try {
    await play();
    return true;
  } catch {
    return false;
  }
}
/** The click the browser was waiting for. */
async function begin() {
  gated = false;
  root.dataset.intro = 'play';
  if (await playAloud()) return;
  setSound(false);
  play().catch(() => {});
}

const onClick = () => (gated ? void begin() : enter());
const onKey = (e: KeyboardEvent) => {
  if (e.metaKey || e.ctrlKey || e.altKey || ['Shift', 'Meta', 'Control', 'Alt', 'CapsLock'].includes(e.key)) return;
  if (e.target === button && (e.key === 'Enter' || e.key === ' ')) return;
  if (e.key === ' ') e.preventDefault();
  if (gated && e.key !== 'Escape') begin();
  else onScroll();
};
// Scrolling is not enough for the browser to allow sound, so from the gate it goes in silently.
const onScroll = () => {
  if (gated) {
    gated = false;
    setSound(false);
    play().catch(() => {});
  }
  enter();
};
const onTime = () => video.currentTime >= HOLD && enter();

setSound(false);
if (paused) {
  // Reduced motion: the first frame stays until the sound button is pressed.
} else if (root.dataset.intro) {
  root.dataset.intro = 'play';
  history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  addEventListener('click', onClick);
  addEventListener('keydown', onKey);
  addEventListener('wheel', onScroll, { passive: true });
  addEventListener('touchmove', onScroll, { passive: true });
  video.addEventListener('timeupdate', onTime);
  playAloud().then((heard) => {
    if (heard || root.dataset.intro !== 'play') return;
    setSound(false);
    gated = true;
    root.dataset.intro = 'gate';
    video.pause();
  });
} else {
  play().catch(() => {});
}
