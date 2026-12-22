import ribbon3d from '../assets/badges/behance-3d-motion.png';
import ribbonAfterEffects from '../assets/badges/behance-after-effects.png';
import epropulsion from '../assets/clients/epropulsion.svg';
import limelightVision from '../assets/clients/limelight-vision.svg';
import nyfter from '../assets/clients/nyfter.svg';
import oneplus from '../assets/clients/oneplus.svg';
import rexing from '../assets/clients/rexing.svg';
import theodent from '../assets/clients/theodent.svg';
import { asset } from '../lib/styles';
import type { ClientLogo, FilmSlot } from './types';

// Figma "Section 2" §2 (Promise) and §3 (Quick proof). Copy as in the designer's code.
export const hero = {
  titleLead: 'Gallop Media launches consumer technology, robotics and physical-AI companies into new markets,',
  titleMuted: 'with every claim backed by evidence and guaranteed virality.',
  subhead: 'In the era of new media, Distribution is the moat. Gallop Media builds yours.',
  cta: 'Book a call',
  /** PENDING APPROVAL: free Launch Plan. Figma ends this line with "→"; the designer's code does not. */
  ctaNote: 'Get your free Launch Plan in three business days',
  filmName: 'showreel',
};

/** The team's 2024 showreel (made as BrokenEdge Studios), opening and closing on the Gallop horse. PENDING APPROVAL: it shows client brands; confirm permission for each before launch. */
export const heroFilm: FilmSlot = {
  src: asset('showreel.mp4'),
  poster: asset('showreel.jpg'),
  label: 'Showreel',
};

export const proof = {
  lead: "Gallop Media's team has made launch work for ePropulsion, OnePlus, NYFTER and Limelight Vision.",
  awardTitle: 'Motion Design Awards winner',
  awardNote: 'For Theodent.',
  ndaTitle: 'More work under NDA',
  ndaNote: 'Including for a U.S. advanced-energy company developing technology with U.S. space and defense agencies.',
};

/** PENDING APPROVAL: client logos. Confirm written permission for each mark before launch. Heights (rem) balance their visual size. */
export const proofClients: ClientLogo[] = [
  { name: 'ePropulsion', logo: epropulsion, height: 2.25 },
  { name: 'OnePlus', logo: oneplus, height: 2.75 },
  { name: 'NYFTER', logo: nyfter, height: 4.75 },
  { name: 'Limelight Vision', logo: limelightVision, height: 2 },
  { name: 'Theodent', logo: theodent, height: 5.5 },
  { name: 'Rexing', logo: rexing, height: 1.75 },
];
export const proofClientsLabel = 'Clients';

/** Behance's own ribbons, earned by the Theodent project (checked on Behance, December 2026). */
export const behanceFeature = {
  caption: 'Featured on Behance',
  badges: [
    { gallery: '3D Motion', image: ribbon3d },
    { gallery: 'After Effects', image: ribbonAfterEffects },
  ],
  linkLabel: 'Theodent on Behance, featured in the 3D Motion and After Effects galleries',
  url: 'https://www.behance.net/gallery/216628905/Theodent',
};
