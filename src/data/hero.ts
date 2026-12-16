import type { FilmSlot, ImageSlot, Stat } from './types';

// Figma "Section 2" §2 (Promise) and §3 (Quick proof). Copy as in the designer's code.
export const hero = {
  titleLead: 'Gallop Media launches consumer technology, robotics and physical-AI companies into new markets,',
  titleMuted: 'with every claim backed by evidence and guaranteed virality.',
  subhead: 'In the era of new media, Distribution is the moat. Gallop Media builds yours.',
  cta: 'Book a call',
  /** PENDING APPROVAL: free Launch Plan. Figma ends this line with "→"; the designer's code does not. */
  ctaNote: 'Get your free Launch Plan in three business days',
  quotesPlaceholder: '[APPROVED FILM QUOTES AND SPEAKERS — INSERT]',
  disclaimer: 'Quotes are from public interviews; no affiliation implied.',
  filmName: 'Launch film',
};

export const heroFilm: FilmSlot = {
  label: '[HERO VIDEO PLACEHOLDER — REPLACE WITH APPROVED GALLLOP FILM]',
  duration: '[VIDEO LENGTH PLACEHOLDER]',
};

export const filmQuotes: { quote: string; speaker: string }[] = [];

/**
 * Designer-only stat captions (not in Figma). PENDING APPROVAL: "8 to 12" weeks (vs 8) and the "550+" network.
 */
export const heroStats: Stat[] = [
  { prefix: '8 to ', to: 12, caption: 'weeks, kickoff to launch day' },
  { to: 550, suffix: '+', caption: 'vetted artists in the network' },
  { prefix: 'Day ', to: 60, caption: 'reporting runs to' },
];

export const proof = {
  lead: "Gallop Media's team has made launch work for ePropulsion, OnePlus, NYFTER and Limelight Vision.",
  award: 'Motion Design Awards winner, for Theodent.',
  nda: 'Plus more work under NDA, including for a U.S. advanced-energy company developing technology with U.S. space and defense agencies.',
};

/** PENDING APPROVAL: client logos. Add the original mark only after written permission is confirmed. */
export const proofClients = ['ePropulsion', 'OnePlus', 'NYFTER', 'Limelight Vision'].map((name) => ({ name, logo: '' }));

export const awardBadge: ImageSlot = { label: '[BEHANCE BADGE — INSERT OFFICIAL ASSET]', alt: 'Official Behance feature badge' };
