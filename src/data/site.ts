// Site-wide copy and links. Copy is taken verbatim from the designer's code (code/src); see
// docs in the PR for where it differs from Figma "Section 2". Replace links only with approved URLs.

import { privacyComplete } from './privacy';

/** Production origin. Set PUBLIC_SITE_URL in Vercel to override (no trailing slash). */
export const SITE_URL = (import.meta.env.PUBLIC_SITE_URL || 'https://www.gogalloping.com').replace(/\/$/, '');

/**
 * Search engines may index the site only when PUBLIC_ALLOW_INDEXING === "true" (Vercel Production, after the
 * domain is live and the copy is signed off). Otherwise every page is noindex and robots.txt blocks crawlers.
 */
export const ALLOW_INDEXING = import.meta.env.PUBLIC_ALLOW_INDEXING === 'true';

/** Absolute URL on the production origin, without a trailing slash (the home page keeps its "/"). Use it for every full URL. */
export const absoluteUrl = (path = '/') => {
  const url = new URL(path, SITE_URL + '/');
  url.pathname = url.pathname.replace(/(.)\/+$/, '$1');
  return url.href;
};

export const meta = {
  name: 'Gallop Media',
  title: 'Gallop Media · Launches for consumer technology companies',
  description:
    'Gallop Media runs launches for consumer technology, robotics and physical-AI companies: strategy, launch creative, virality, events and trade shows.',
  url: SITE_URL + '/',
  locale: 'en',
  ogLocale: 'en_US',
  /** Share image, 1200x630, in /public. PENDING: designer to supply; falls back to none until it exists. */
  ogImage: '',
  /** Square logo for Organization schema. */
  logo: '/favicon.png',
  /** X handle for twitter:site, e.g. '@gallopmedia'. PENDING. */
  xHandle: '',
  /** Registered company name (supplied by the client). Shown in the footer and the privacy policy, and used in Organization schema. */
  legalName: 'LVK Media Pvt Ltd',
};

/** Public contact email (supplied by the client). */
const email = 'hiring@gogalloping.com';

/** Empty string = not yet supplied; the footer leaves that item out until it is filled in. */
export const links = {
  /** Calendly event (approved by the client). Used by the Book a call section and the contact thank-you state. */
  booking: 'https://calendly.com/lvk-gogalloping/book-a-call',
  launchPrep: '',
  /** Our own page (src/pages/privacy.astro). PENDING APPROVAL (legal). Linked once its details and the email are filled in. */
  privacy: privacyComplete && email ? '/privacy' : '',
  /** PENDING APPROVAL: LVK Holdings (legal entity not yet confirmed). */
  holdings: '',
  linkedIn: 'https://www.linkedin.com/company/gallop-medialinkedin',
  x: 'https://x.com/_Gallopmedia',
  email,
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
/** Copy for the 404 page. */
export const notFound = { title: 'Page not found', home: 'Home', blog: 'Blog' };

/** Every "Book a call" button leads here: the page with the Calendly scheduler. */
export const bookingPage = '/contact';

export const footer = {
  profile: 'Launches for consumer technology companies entering new markets.',
  launchPrep: 'The Launch Prep, a free 25-section launch working document',
  legal: `Gallop Media is the trading name of ${meta.legalName}.`,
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
