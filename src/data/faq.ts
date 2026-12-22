// Figma "Section 2" §8 (Questions). Questions are stored in Figma's sentence case; the page sets them in
// capitals with CSS to match the designer's code. Answers are as in the designer's code.
// This one array feeds the visible FAQ, the FAQPage JSON-LD (src/lib/schema.ts) and /llms.txt.
/** `pending` = not signed off; kept on the page but left out of /llms.txt. */
export type Faq = { question: string; answer: string; pending?: string };

export const faqTitle = 'FAQ';

export const faqs: Faq[] = [
  {
    question: 'How much does a launch with Gallop Media cost?',
    pending: 'Free Launch Plan not signed off by the client.',
    answer:
      'The price depends on scope, and it is never a menu of packages. After your first call, Gallop Media sends a free one-page Launch Plan with a recommended scope and the full budget: our fee, the media budget and event production. All fees and costs are billed in US dollars. Media, creator and event production costs are billed at cost with a disclosed management fee.',
  },
  {
    question: 'Can we start smaller?',
    pending: 'Free Launch Plan not signed off by the client.',
    answer:
      'Yes. Start with a free Launch Plan. Book a call, and within three business days you receive a one-page plan: whether your date works, who the launch must convince, the one idea it should be built on, the claims a reviewer is most likely to challenge, and a recommended scope with a full budget.',
  },
  {
    question: 'Who is a Gallop Media launch for?',
    answer:
      'Funded consumer technology, robotics, physical-AI and commercial space hardware companies, usually at Series A or B, that are entering a new market and have a dated moment 8 to 16 weeks away: an unveiling, a trade show, a funding announcement or a market entry.',
  },
  {
    question: 'Who is it not for?',
    answer:
      'Gallop Media is not the right fit if you need a single video, if you do not yet have funding for a full launch, or if you only want paid ads or crowdfunding management.',
  },
  {
    question: 'How long does a launch take?',
    pending: '"8 to 12 weeks" not signed off by the client.',
    answer:
      '8 to 12 weeks from kickoff to launch day, then reporting to day 60. Book a call 8 to 16 weeks before your milestone so the plan, the creative and the press briefings all have time.',
  },
  {
    question: 'What do you need from us?',
    answer:
      "The evidence behind every claim (test data, deployments, certifications), half a day of your engineering lead's time at kickoff, approvals within two business days, ad account access by week 5, and your founder posting the launch from their own LinkedIn and X accounts on launch day.",
  },
  {
    question: 'What do you guarantee?',
    pending: 'Guarantees not signed off by the client.',
    // PENDING APPROVAL. Figma's answer begins "A base number of views in the markets you are entering, starting
    // at 150,000, ..."; the designer's code omits the views claim. Not resolved here.
    answer:
      'Attendance from your approved guest list, and re-edits at our cost if we mislabel a capability. Conditions apply: the film is approved on time, the media budget is paid before distribution starts, and your founder posts on launch day. Gallop Media never buys views, followers or engagement.',
  },
  {
    question: 'Do you work with companies entering a new market from abroad?',
    answer:
      'Yes. A Gallop Media launch is built for a company entering a market where buyers do not know it yet. The plan, the press list and the paid audience are built for the market you are entering.',
  },
  {
    question: 'Do you handle certification, regulatory filings or patents?',
    answer:
      'No. Certification and regulatory filings stay with your compliance partners, and patents and IP strategy with your counsel. Gallop Media handles how they are communicated in the launch.',
  },
  {
    question: 'Who owns the film and assets?',
    answer: 'You do. Every asset made for your launch belongs to you.',
  },
  {
    question: 'What happens after launch day?',
    answer:
      'Gallop Media reports on views, placements, attendance, inbound interest and meetings at days 7, 30 and 60. After that, Grow continues the work every month: content, paid performance, sales support, press and the next market.',
  },
];
