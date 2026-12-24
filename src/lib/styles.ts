// Shared class recipes, kept identical to the constants at the top of the designer's App.tsx.
export const shell = 'mx-auto w-full max-w-[1920px] px-[var(--site-margin)]';
export const grid = 'grid grid-cols-4 gap-x-4 md:grid-cols-12 md:gap-x-6';
export const block = 'py-24 lg:py-32 2xl:py-40';
export const display = 'font-display text-display-m md:text-display-l';
export const label = 'font-label text-label font-medium uppercase tracking-[.08em]';
export const button =
  'inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-bright-maroon px-7 py-3.5 text-ui text-paper transition-transform duration-150 ease-gallop hover:scale-[1.03] active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-80 disabled:hover:scale-100';
export const textLink =
  'inline-flex min-h-11 items-center underline decoration-muted underline-offset-4 transition-colors duration-150 ease-gallop hover:decoration-current';
/** Text input, select and textarea on dark glass. Used by the talent pool form. */
export const formControl =
  'block w-full min-h-12 rounded-2xl border border-rule bg-ink/5 px-4 py-3 text-body-m text-ink placeholder:text-muted transition-colors duration-150 ease-gallop hover:border-muted focus:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-bright-maroon [&_:is(option,optgroup)]:bg-black [&_:is(option,optgroup)]:text-paper';
/** Plus/minus icon drawn with pseudo-elements; add `after:scale-y-0` when open. */
export const plusIcon =
  'relative block before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-current after:transition-transform after:ease-gallop';

export const pad = (n: number) => String(n).padStart(2, '0');
export const asset = (file: string) => `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}assets/${file}`;
