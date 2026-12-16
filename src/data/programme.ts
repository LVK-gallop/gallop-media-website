import type { Stat } from './types';

// Figma "Section 2" §4 (Where Gallop Media works). Copy as in the designer's code.
export const programme = {
  titleLead: 'Between a finished product',
  titleMuted: 'and the market waiting for it',
  moreLabel: 'The full brief', // designer-only
  body: [
    'Gallop Media works in the 8 to 12 weeks before your product meets new buyers. We partner with founders in consumer technology, robotics and physical AI whose product is ready and whose next market does not know them yet: an unveiling, a trade show, a funding announcement or a market entry with a date on it.',
    'One team carries the whole launch. Gallop Media sets the strategy and the plan, then makes the creative for every channel the launch touches, online and offline, with a vetted network of 550+ world-class artists. We take it to your buyers through creators and influencers chosen by working back from who you need to reach, and we meet those buyers in person at launch events and trade shows.',
  ],
  // Figma marks this as an H2; the designer's code sets it as an h3 inside the collapsible brief.
  question: 'What does Gallop Media do for a launch?',
  answer:
    'Gallop Media runs one launch against your date, in 8 to 12 weeks. One team sets the strategy, makes the creative for every channel, seeds it with creators and influencers, publishes it through your founder, the press and paid distribution, and puts your product in front of buyers at events and trade shows.',
  costs: 'Media, creator and event production costs are budgeted separately and billed at cost with a disclosed management fee.',
};

/** Designer-only stat captions (not in Figma). PENDING APPROVAL: "8 to 12" weeks and the "550+" network. */
export const programmeStats: Stat[] = [
  { prefix: '8 to ', to: 12, caption: 'weeks before your product meets new buyers' },
  { to: 550, suffix: '+', caption: 'world-class artists in the vetted network' },
  { to: 1, caption: 'team carries the whole launch' },
];

export const capabilityHeadings = { action: 'What Gallop Media does', outcome: 'What it means for you' };
// Designer-only centre text of the wheel.
export const orbitCentre = { title: 'One launch', caption: 'against your date' };

/** [What Gallop Media does, What it means for you]. Figma rows have no closing full stops. */
export const capabilities: [action: string, outcome: string][] = [
  ['Sets the launch strategy: every claim checked against your test data, deployments and certifications, then one idea and a dated plan.', 'Nothing in the launch can be disproved by a reviewer, buyer or investor.'],
  ['Makes the full creative suite for every channel, online and offline, led by a launch film on real demonstration footage, with 3D only where a camera cannot show the mechanism.', 'Buyers see exactly what the product does, wherever they meet it.'],
  ['Builds the trust kit: a technical explainer, an evidence page and a pilot and purchase FAQ.', 'Engineers and investors find the proof they look for before they reply.'],
  ['Seeds the launch with creators and influencers, chosen by working back from the buyers you need.', 'The launch spreads through voices your buyers already follow.'],
  ['Publishes founder-first on LinkedIn and X, then the company, press and partners, with paid distribution to the agreed audience.', 'The launch reaches decision-makers in the new market through people they trust.'],
  ['Produces your launch event and trade show presence with our events partner.', 'Buyers meet the product in person, and attention turns into meetings.'],
  ['Follows through to day 60, reporting views, placements, attendance, inbound interest and meetings.', 'You see what the launch produced, in numbers.'],
];

/** Short wheel labels (designer-only, not in Figma). */
export const capabilityNames = ['Strategy', 'Creative suite', 'Trust kit', 'Creators', 'Distribution', 'Events', 'Reporting'];
