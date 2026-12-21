// Full-screen sheets (<dialog data-sheet>), opened by any link or button with data-sheet-open="id".
// The opener's [data-morph] grows into the sheet's [data-morph] where the browser supports view transitions.
import { prefersReducedMotion } from './motion';

const morph = (el: Element | null | undefined, on: boolean) => el instanceof HTMLElement && (el.style.viewTransitionName = on ? 'sheet-morph' : '');

function swap(from: Element | null | undefined, to: Element | null | undefined, change: () => void) {
  if (!document.startViewTransition || prefersReducedMotion()) return change();
  morph(from, true);
  const transition = document.startViewTransition(() => {
    morph(from, false);
    change();
    morph(to, true);
  });
  transition.finished.finally(() => morph(to, false));
}

const part = (root: Element | null | undefined) => (root?.matches('[data-morph]') ? root : root?.querySelector('[data-morph]'));
const opener = (id: string) => document.querySelector<HTMLElement>(`[data-sheet-open="${id}"]`);

export function mountSheets() {
  const sheets = [...document.querySelectorAll<HTMLDialogElement>('dialog[data-sheet]')];
  const lock = () => document.documentElement.classList.toggle('sheet-open', sheets.some((s) => s.open));
  const open = (id: string) => {
    const sheet = sheets.find((s) => s.id === id);
    if (!sheet || sheet.open) return;
    const previous = sheets.find((s) => s.open);
    swap(previous ? null : part(opener(id)), previous ? null : part(sheet), () => {
      previous?.close();
      sheet.showModal();
      sheet.scrollTop = 0;
      lock();
    });
  };
  const close = (sheet: HTMLDialogElement) => {
    const back = opener(sheet.id);
    swap(part(sheet), part(back), () => {
      sheet.close();
      lock();
      back?.focus({ preventScroll: true });
      if (location.hash === `#${sheet.id}`) history.replaceState(null, '', location.pathname + location.search);
    });
  };
  document.addEventListener('click', (e) => {
    const t = e.target as Element;
    const trigger = t.closest<HTMLElement>('[data-sheet-open]');
    if (trigger && !(e as MouseEvent).metaKey && !(e as MouseEvent).ctrlKey) {
      e.preventDefault();
      open(trigger.dataset.sheetOpen!);
    } else if (t.closest('[data-sheet-close]')) close(t.closest('dialog')!);
  });
  sheets.forEach((s) => s.addEventListener('cancel', (e) => (e.preventDefault(), close(s))));
  // Links that point straight at a case study still work.
  const fromHash = () => location.hash.length > 1 && open(location.hash.slice(1));
  addEventListener('hashchange', fromHash);
  fromHash();
}
