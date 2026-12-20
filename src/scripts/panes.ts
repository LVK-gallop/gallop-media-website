// A set of panes where exactly one is open: side by side on desktop, stacked on a phone. Layout lives in effects.css (.panes).
export function mountPanes(root: HTMLElement, onPick?: (index: number) => void) {
  const panes = [...root.querySelectorAll<HTMLElement>('[data-pane]')];
  const buttons = panes.map((p) => p.querySelector<HTMLButtonElement>('[data-pane-btn]')!);
  let current = panes.findIndex((p) => p.dataset.open === 'true');
  const select = (index: number) => {
    if (index === current) return;
    current = index;
    panes.forEach((pane, i) => {
      pane.dataset.open = String(i === index);
      buttons[i].setAttribute('aria-expanded', String(i === index));
    });
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => (onPick ?? select)(i)));
  return { panes, select, current: () => current };
}
