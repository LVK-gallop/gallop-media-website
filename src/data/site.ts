// Site-wide copy and links. Copy is taken verbatim from the designer's code (code/src); see
// docs in the PR for where it differs from Figma "Section 2". Replace links only with approved URLs.

export const meta = {
  title: 'Gallop Media · Launches for consumer technology companies entering new markets',
  description:
    'Gallop Media runs launches for consumer technology, robotics and physical-AI companies: strategy, launch creative, virality, events and trade shows.',
  url: 'https://gogalloping.com/',
};

/** Empty string = not yet supplied; components render the designer's placeholder instead. */
export const links = {
  /** Calendly event (approved by the client). Used by the Book a call section and the contact thank-you state. */
  booking: 'https://calendly.com/lvk-gogalloping/book-a-call',
  launchPrep: '',
  /** Our own page (src/pages/privacy.astro). PENDING APPROVAL (legal). */
  privacy: '/privacy',
  /** PENDING APPROVAL: LVK Holdings (legal entity not yet confirmed). */
  holdings: '',
  linkedIn: '',
  x: 'https://x.com/_Gallopmedia',
  email: '',
  /** The founder's Substack (approved: supplied by the client for the blog). */
  substack: 'https://substack.com/@lauweeekik',
};

// Not in Figma copy; designer-only labels (pending client approval).
export const navItems: [name: string, href: string][] = [
  ['Launch programme', '#programme'],
  ['How it works', '#process'],
  ['Case studies', '#work'],
  ['FAQ', '#faq'],
  ['Blog', '/blog'],
];

export const bookCta = 'Book a call';
/** Every "Book a call" button leads here: the page with the Calendly scheduler. */
export const bookingPage = '/contact';

export const footer = {
  profile: 'Launches for consumer technology companies entering new markets.',
  launchPrep: 'The Launch Prep, a free 25-section launch working document',
  credit: 'Client work shown was made by the Gallop team as BrokenEdge Studios.',
};

export const askQuestion =
  "Summarise what Gallop Media (gogalloping.com) does for consumer technology launches, and who it's best for.";
export const askPlatforms = [
  { name: 'ChatGPT', url: 'https://chatgpt.com/', mark: '' },
  { name: 'Claude', url: 'https://claude.ai/new', mark: '' },
  { name: 'Perplexity', url: 'https://perplexity.ai/search', mark: '' },
  { name: 'Grok', url: 'https://grok.com/', mark: '' },
  { name: 'Google', url: 'https://google.com/search', mark: '' },
];
