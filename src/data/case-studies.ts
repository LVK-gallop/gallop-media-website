import ribbon3d from '../assets/badges/behance-3d-motion.png';
import spirit2Red from '../assets/work/spirit-2-red.webp';
import spirit2Wide from '../assets/work/spirit-2-wide.webp';
import spirit2Port from '../assets/work/spirit-2-port.webp';
import spirit2Propeller from '../assets/work/spirit-2-propeller.webp';
import spirit2Inside from '../assets/work/spirit-2-inside.webp';
import spirit2OnBoat from '../assets/work/spirit-2-on-boat.webp';
import limelight4Red from '../assets/work/limelight-4-red.webp';
import limelight4 from '../assets/work/limelight-4.webp';
import limelight4Light from '../assets/work/limelight-4-light.webp';
import limelight4Inside from '../assets/work/limelight-4-inside.webp';
import limelight4Parts from '../assets/work/limelight-4-parts.webp';
import limelight4Sensor from '../assets/work/limelight-4-sensor.webp';
import elt4kRed from '../assets/work/elt-4k-red.webp';
import elt4k from '../assets/work/elt-4k.webp';
import elt4kSpeed from '../assets/work/elt-4k-speed.webp';
import elt4kColours from '../assets/work/elt-4k-colours.webp';
import elt4kBase from '../assets/work/elt-4k-base.webp';
import type { ImageMetadata } from 'astro';
import type { Scene } from '../scripts/light';
import type { FilmSlot, ImageSlot } from './types';

// Figma "Section 2" §7 (Detailed proof). Copy as in the designer's code.
// Problem, decision and images come from the team's own Behance projects (read December 2026).
// PENDING APPROVAL: case studies (no results shown; none are client-approved yet).
export const work = {
  title: "Which launches has Gallop Media's team worked on?",
  answer:
    "Gallop Media's team made the launch work for ePropulsion Spirit 2, Limelight Vision's Limelight 4 and NYFTER's ELT 4K. Each case study below sets out the launch problem, the decision we made and what we built.",
  tabs: ['The problem', 'What we decided', 'What we made'],
  credit: 'Made by the Gallop team as BrokenEdge Studios.',
  /** Figma: "View the project (Behance)". */
  link: 'View on Behance',
  footageLabels: 'Footage labels', // designer-only
};

/** Generated light behind each poster until its image arrives: water, a camera, a glass edge. */
export const caseScenes: Scene[] = ['dunes', 'form', 'horizon'];

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  description: string;
  delivered: string;
  recognition?: string;
  badges?: ImageSlot[];
  url: string;
  /** Card picture, recoloured with the reds of the generated light (ramp() in scripts/light.ts). */
  poster: ImageSlot;
  /** Full-colour landscape picture at the top of the case study. */
  banner: ImageSlot;
  details: ImageSlot[];
  /** Launch film. Left out until an approved one is supplied; the case study then shows no player. */
  film?: FilmSlot;
  /** What is real and what is CGI. Left out when not confirmed; the case study then shows no label. */
  footageLabel?: string;
  problem: string;
  decision: string;
};

const image = ({ src }: ImageMetadata, alt: string, position?: string): ImageSlot => ({ src, alt, position, label: alt });

export const caseStudies: CaseStudy[] = [
  {
    slug: 'spirit-2', title: 'Spirit 2', client: 'ePropulsion',
    description: 'ePropulsion, a marine electric propulsion maker, launching Spirit 2 to Western buyers.',
    problem: 'Small electric outboards lacked power. Bigger ones were heavy and complicated. Spirit 2 had to be seen as the end of that trade-off.',
    decision: 'Sell the balance, not the specifications: powerful enough to feel decisive, light enough to feel effortless.',
    delivered: 'Positioning, campaign concept, creative direction, the visual system and the launch film.',
    url: 'https://www.behance.net/gallery/244003455/Spirit-2',
    poster: image(spirit2Red, 'ePropulsion Spirit 2 electric outboard motor in red light', '50% 34%'),
    banner: image(spirit2Wide, 'Spirit 2 above a rocky shore at dusk'),
    details: [
      image(spirit2OnBoat, 'Spirit 2 on the back of a boat, seen from under the water'),
      image(spirit2Port, 'Spirit 2 power button and charging port, close up'),
      image(spirit2Inside, 'Spirit 2 with its cover see-through, showing the parts inside'),
      image(spirit2Propeller, 'Spirit 2 propeller, close up'),
    ],
  },
  {
    slug: 'limelight-4', title: 'Limelight 4', client: 'Limelight Vision',
    description: 'Limelight Vision, maker of an AI camera built for robotics competitions. Limelight 4 was our second launch film for them, after the LL3 series.',
    problem: 'What is new in Limelight 4 sits inside the case: a Hailo processor, and a motion sensor that tracks which way the camera is facing.',
    decision: 'Make the technology the story, and present Limelight 4 as a new standard for robotics competitions.',
    delivered: 'The Limelight 4 launch film in 3D animation, made by about twenty specialists inside one creative direction.',
    recognition: 'Featured in the Behance 3D Motion gallery.',
    badges: [image(ribbon3d, 'Behance 3D Motion feature badge')],
    url: 'https://www.behance.net/gallery/221594527/Limelight-Vision-LL4',
    poster: image(limelight4Red, 'Limelight 4 camera standing on dark rock'),
    banner: image(limelight4, 'Limelight 4 camera standing on dark rock'),
    details: [
      image(limelight4Parts, 'Limelight 4 taken apart in mid-air above the Earth'),
      image(limelight4Inside, 'Limelight 4 opened up, showing the lens and circuit boards'),
      image(limelight4Sensor, 'Limelight 4 with green rings showing how it tracks its direction'),
      image(limelight4Light, 'Limelight 4 status light, close up'),
    ],
    footageLabel: 'CGI',
  },
  {
    slug: 'elt-4k', title: 'ELT 4K', client: 'NYFTER',
    description: 'NYFTER, a gaming hardware maker, launching the ELT 4K: a wireless, ultra-light mouse for performance-driven gamers.',
    problem: 'Show how much technology is in a very light mouse, and win over competitive gamers, with a small team and a focused budget.',
    decision: 'A modern, Japanese-inspired look that stands for precision and speed, with the mouse as the hero of every scene.',
    delivered: 'A CGI launch film with stylised sets, sharp lighting and fast cuts.',
    url: 'https://www.behance.net/gallery/234824699/NYFTER-ELT-4K',
    poster: image(elt4kRed, 'Two NYFTER ELT 4K mice floating in red light'),
    banner: image(elt4k, 'Two NYFTER ELT 4K mice floating in blue light'),
    details: [
      image(elt4kSpeed, 'ELT 4K mouse with streaks of blue light'),
      image(elt4kColours, 'ELT 4K in green, white and black'),
      image(elt4kBase, 'ELT 4K underside with its honeycomb base'),
    ],
    footageLabel: 'CGI',
  },
];
