import type { Scene } from '../scripts/light';
import type { FilmSlot, ImageSlot } from './types';

// Figma "Section 2" §7 (Detailed proof). Copy as in the designer's code.
// PENDING APPROVAL: case studies (no results shown; none are client-approved yet).
export const work = {
  title: "Which launches has Gallop Media's team worked on?",
  answer:
    "Gallop Media's team made the launch work for ePropulsion Spirit 2, Limelight Vision's Limelight 4 and NYFTER's ELT 4K. Each case study below sets out the launch problem, the decision we made and what we built, with every capability shot labelled.",
  tabs: ['The problem', 'What we decided', 'What we made'],
  problemPlaceholder: '[ADD LAUNCH PROBLEM FROM APPROVED BEHANCE PROJECT MATERIAL]',
  decisionPlaceholder: '[ADD POSITIONING OR CORE CLAIM FROM APPROVED BEHANCE PROJECT MATERIAL]',
  credit: 'Made by the Gallop team as BrokenEdge Studios.',
  /** Figma: "View the project (Behance)". */
  link: 'View on Behance',
  footageLabels: 'Footage labels', // designer-only
};

/** Generated light behind each poster until its image arrives: water, a camera, a glass edge. */
export const caseScenes: Scene[] = ['dunes', 'form', 'horizon'];

const macroSlots = (project: string): ImageSlot[] =>
  [1, 2, 3].map((n) => ({ label: `[INSERT APPROVED MACRO IMAGE ${n}]`, alt: `${project}, macro detail ${n}` }));
const contextSlot = (project: string): ImageSlot => ({ label: '[PRODUCT CONTEXT IMAGE — REPLACE]', alt: `${project} in use` });

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  description: string;
  product?: string;
  delivered: string;
  recognition?: string;
  badges?: ImageSlot[];
  url: string;
  hero: ImageSlot;
  details: ImageSlot[];
  film: FilmSlot;
  footageLabel: string;
  problem?: string;
  decision?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'spirit-2', title: 'Spirit 2', client: 'ePropulsion',
    description: 'ePropulsion, a marine electric propulsion maker, launching Spirit 2 to Western buyers.',
    delivered: 'Brand strategy, creative direction and the launch film. Each capability shot labelled: [label per shot].',
    url: 'https://www.behance.net/gallery/244003455/Spirit-2',
    hero: { label: '[INSERT APPROVED SPIRIT 2 HERO IMAGE]', alt: 'ePropulsion Spirit 2' },
    details: [...macroSlots('Spirit 2'), contextSlot('Spirit 2')],
    film: { label: '[INSERT APPROVED FILM]' }, footageLabel: '[FOOTAGE LABELS BY SHOT — INSERT]',
  },
  {
    slug: 'limelight-4', title: 'Limelight 4', client: 'Limelight Vision',
    description: 'Limelight Vision, maker of an AI camera built for robotics competitions. Limelight 4 was our second launch film for them, after the LL3 series.',
    delivered: 'The Limelight 4 launch film, made by about twenty specialists inside one creative direction. Each capability shot labelled: [label per shot].',
    recognition: 'Behance feature badges, 3D Motion and After Effects galleries.',
    badges: ['3D Motion', 'After Effects'].map((gallery) => ({ label: `[${gallery} — INSERT OFFICIAL BADGE]`, alt: `Behance ${gallery} feature badge` })),
    url: 'https://www.behance.net/gallery/221594527/Limelight-Vision-LL4',
    hero: { label: '[INSERT APPROVED LIMELIGHT 4 HERO IMAGE]', alt: 'Limelight Vision Limelight 4' },
    details: [...macroSlots('Limelight 4'), contextSlot('Limelight 4')],
    film: { label: '[INSERT APPROVED FILM]' }, footageLabel: '[FOOTAGE LABELS BY SHOT — INSERT]',
  },
  {
    slug: 'elt-4k', title: 'ELT 4K', client: 'NYFTER',
    description: 'NYFTER, launching the ELT 4K.',
    product: '[ADD ONE-LINE PRODUCT AND BUYER DESCRIPTION FROM APPROVED PROJECT MATERIAL]',
    delivered: 'A CGI launch film. Label on every capability shot: CGI.',
    url: 'https://www.behance.net/gallery/234824699/NYFTER-ELT-4K',
    hero: { label: '[INSERT APPROVED NYFTER HERO IMAGE]', alt: 'NYFTER ELT 4K' },
    details: [], film: { label: '[INSERT APPROVED FILM]' }, footageLabel: 'CGI',
  },
];
