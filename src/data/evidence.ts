import type { FilmSlot } from './types';

// Figma "Section 2": "Every capability carries a label". Copy as in the designer's code.
export const evidence = {
  title: 'Every capability carries a label',
  selectedLabel: 'Selected label', // designer-only
  caption: '[Product, capability shown]',
  originLabel: 'Origin', // designer-only
  origin: ['Rendered', 'Filmed'], // designer-only
  controlLabel: 'Who acted', // designer-only
  control: ['Product on its own', 'Person controlling remotely'], // designer-only
  moreLabel: 'How labels work', // designer-only
  question: 'How does Gallop Media show what a product really does?',
  answer:
    'Every shot that shows a capability carries one of four labels, on or directly under the footage. A buyer can tell at a glance what was filmed, what was rendered, and whether the product acted on its own or a person was driving it.',
};

/** The four footage labels. Names and explanations are real HTML text, never part of the footage. */
export const footage: { name: string; explanation: string; film: FilmSlot }[] = [
  { name: 'CGI', explanation: 'Rendered, not filmed.', film: { label: '[CGI DEMONSTRATION — REPLACE]' } },
  { name: 'Real footage', explanation: 'Filmed, product shown as it is.', film: { label: '[PRODUCT FOOTAGE — REPLACE]' } },
  { name: 'Real footage, autonomous', explanation: 'Filmed, and the product did this on its own.', film: { label: '[AUTONOMOUS FOOTAGE — REPLACE]' } },
  { name: 'Real footage, teleoperated', explanation: 'Filmed, and a person controlled the product remotely.', film: { label: '[TELEOPERATED FOOTAGE — REPLACE]' } },
];

/** Glow position for each thumbnail's stage (x%, y%). */
export const footageGlows: [number, number][] = [[85, 10], [15, 105], [90, 95], [50, 112]];
