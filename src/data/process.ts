// Figma "Section 2" §6 (How it works). Copy as in the designer's code.
// PENDING APPROVAL: "8 to 12" weeks (vs 8) and the "550+" network.
export const process = {
  title: 'How does a Gallop Media launch work?',
  answer:
    'A Gallop Media launch runs in four phases against one date: Plan, Build, Launch and Grow. The strategy and the evidence are settled in the first two weeks, before anything is made. Launch day lands between weeks 8 and 12, and reporting runs to day 60.',
  timelineEnd: 'Day 60', // designer-only tick label
  timelineNote: 'Launch day lands between weeks 8 and 12, so Grow begins inside that window.', // designer-only
  closing: 'After launch, Grow keeps the momentum going every month: content, paid performance, sales support, press and the next market.',
  moreLabel: 'How the team works', // designer-only
  team: 'Every launch is made by specialists hand-picked from a vetted network of 550+ world-class artists, working inside one system and one creative direction. The Limelight 4 launch film took about twenty of them, from storyboard and lookdev to compositing and FX.',
};

/** Figma list items have no closing full stops; the designer's code adds them. */
export const phases = [
  {
    name: 'Plan', number: '01', time: 'PRE-LAUNCH · WEEKS 1 TO 2',
    description: 'The evidence, the story and the plan, settled before anything is filmed.',
    items: ['Kickoff with your founder, engineering lead and sales lead.', 'Evidence inventory and claims checked with your engineering lead.', 'The one idea the launch is built on.', 'Audiences and markets, down to named accounts.', 'Channel plan, media budget and the views target in writing.', 'Dated launch calendar.'],
  },
  {
    name: 'Build', number: '02', time: 'PRE-LAUNCH · WEEK 3 TO LAUNCH WEEK',
    description: 'The film, the proof and every asset the launch runs on, made together.',
    items: ['Launch film on real demo footage, every capability labelled.', 'Creative for every channel, online and offline, including 30+ cutdowns and stills.', 'Technical explainer, evidence page and pilot FAQ.', 'Creator and influencer list, built back from your buyers, with a seeding plan.', 'Founder launch-day posts and press briefings under embargo.', 'Event or trade show production and guest invitations.'],
  },
  {
    name: 'Launch', number: '03', time: 'LAUNCH WEEK · WEEK 8 TO 12',
    description: 'Founder, creators, press, paid distribution and the event land in one window, run hour by hour from one launch room.',
    items: ['Your founder posts first, then the company and partners.', 'Creators and influencers publish in the same window.', 'Embargo lifts and briefed press publishes.', 'Paid distribution goes live to the agreed audience.', 'Launch event or trade show, produced with our events partner.'],
  },
  {
    name: 'Grow', number: '04', time: 'POST-LAUNCH · DAY 1 TO 60',
    description: 'Turning launch attention into meetings, and proving the numbers.',
    items: ['Paid optimisation to pass the views target by day 30.', 'Retargeting everyone who engaged.', 'Event follow-up within 48 hours.', 'Reports at days 7, 30 and 60.', 'A plan for what comes next.'],
  },
];

/** Timeline geometry in weeks: 12 weeks plus 60 days of Grow. */
export const SPAN = 12 + 60 / 7;
export const lanes = [
  { start: 0, end: 2, mid: 1 },
  { start: 2, end: 8, mid: 5 },
  { start: 8, end: 12, mid: 10 },
  { start: 8, end: SPAN, mid: 15 },
];
export const phaseAt = (v: number) => (v < 2 ? 0 : v < 8 ? 1 : v < 12 ? 2 : 3);
