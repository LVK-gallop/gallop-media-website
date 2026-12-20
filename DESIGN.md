# Gallop Media design system

Source of truth for anyone (or any agent) changing the interface. Values live in `src/styles/global.css` and `src/styles/effects.css`, layouts that move in `src/styles/movement.css`; this file says what each one is for.

## Idea

One hot light in a black room. The page is near-black throughout; maroon light burns behind the work, calm type sits in front of it. The page opens on the opposite: a white cloth, pulled away to show the horse on black. The page is short: a section earns a second screen only if scrolling does something in it.

## Colour

| Token | Value | Role |
| --- | --- | --- |
| `black` | #0A0A0A | The page |
| `graphite` | see `global.css` | Quiet cards |
| `paper` | #F5F5F2 | Text, the main button on light, and paper cards (`.on-paper`) |
| `steel` / `slate` | #9A9A96 / #5C5C5A | Secondary text on dark / on paper |
| `bright-maroon` | #C42A48 | Action and selection on black; the body of the light |
| `deep-maroon` | #9B1632 | Action on paper |
| `dark-maroon` | #6E0E23 | The falloff of the light |
| `ember` | #FF5533 | The hottest part of the light only. Never text, buttons or borders |

- Use the role utilities (`bg-ground`, `text-ink`, `text-muted`, `border-rule`, `bg-action`, `text-on-action`), not raw colours.
- `action` means: press this, this is selected, or this is how far you are.
- Bright maroon on black is 3.5:1: fine for fills, icons and large type, not for small text. On a `.stage`, `action` becomes paper.

## Light

`<LightField scene="…" />` draws light in the browser (`src/scripts/light.ts`). It stands in for film and photography that has not been supplied; real media replaces it.

| Scene | Looks like | Used for |
| --- | --- | --- |
| `curtain` | Light through fluted glass | The seven flutes |
| `horizon` | The lit edge of something huge | ELT 4K, booking |
| `dunes` | Ridges lit along their crests | Spirit 2 |
| `form` | A dark product under strip lights | Limelight 4 |

- The parent must be positioned and clipped. Use `still` for small or repeated fields.
- Type over light needs a shade (`.shade-b`) or must sit in the dark part of the scene.
- Missing media is one line of bracketed text, never a decorated box. Film and image slots appear when their `src` is set.

## Type

| Family | Role |
| --- | --- |
| Geist | Headlines (`.head`: tight capitals), figures (`.figure`: light, giant), body, buttons |
| Instrument Serif italic | One phrase per headline, through `<Accent>`. Never a whole headline |
| Instrument Serif | Short statements inside cards |
| Geist Mono | Labels, timecodes, data |
| Abhaya Libre | Manifesto only |

Headlines stop at 64px (the opening is larger: it is the print on the cloth) and body text starts at 15px. If a heading needs more than three lines on a laptop, shorten the measure or the size, not the line height.

## The horse

Only in the opening. It gallops under a white cloth with the headline printed on it; scrolling pulls the cloth away, words and all, and leaves the number horse beside the promise (`Opening.astro`, `scripts/cloth.ts`). It is the brand's entrance, so it appears once. Do not add it to the menu, a diagram or a background.

The headline is ordinary HTML, printed onto the fabric exactly where the browser sets it, so change the copy or the CSS and the print follows. Without JavaScript, WebGL or motion the cloth lies still and the rest stacks below it.

## Patterns

- **Navigation capsule** (`Header.astro`): floats at the top. Open with every link at the top of the page, then tightens round the current section's name; hover, focus or tap opens it. It slides away while you scroll down and returns when you scroll up. The light on its lower edge marks how far down the page you are. On phones the links drop out of it.
- **Panes** (`scripts/panes.ts`, `.panes`): one open at a time, side by side on desktop and stacked on phones. Used for the seven flutes.
- **Posters and sheets** (`Work.astro`, `ui/Sheet.astro`, `scripts/sheet.ts`): projects sit side by side; detail opens full screen. `data-sheet-open="id"` opens one, and `#id` in the address does too.
- **Label demonstration** (`Evidence.astro`, `scripts/arm.ts`): one robot arm acts out the chosen label. It is drawn as wireframe for CGI, stands still as filmed, works alone for autonomous, and follows the pointer for teleoperated. Setting a film's `src` replaces it.
- **What you hold** (`Process.astro`, `.holds`): each phase lays one real deliverable on a pile: the plan, the film, the running order, the report. The phase's items are written on its sheet, never repeated beside it. Stacking is CSS sticky; the script tilts the sheets and fills in ticks and the curve. On phones each sheet follows its phase.
- **Held scene**: only the opening holds the page still.
- A section has one idea, one thing to press and no box inside a box. If it feels busy, remove something.

## Motion

- One curve: `--ease-gallop`. Never `ease-in`.
- Press 150 ms, colour and selection 200 ms, swaps and accordions 300 ms, panes and posters 700 ms.
- Headlines rise from a clipped line once. The light drifts slowly and only while on screen.
- With `prefers-reduced-motion` nothing is held, the horse and the robot arm stand still, and every light field is one still frame.
- Without JavaScript every pane, answer and case study is open on the page.
