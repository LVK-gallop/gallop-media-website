// Booking. The scheduling page is Calendly; its URL lives in one place, `links.booking` in src/data/site.ts.
// It is embedded on its own page (/contact, see `bookingPage`), so the home page never loads Calendly.
// Calendly's script loads only when the calendar nears the viewport.

// Figma "Section 2" §9 (Book a call). Copy as in the designer's code.
export const bookingCopy = {
  /** Booking page (/contact). PENDING APPROVAL. */
  pageTitle: 'Book a call · Gallop Media',
  pageDescription:
    'Book a 30-minute working session on your launch date, audiences and claims with Gallop Media, the launch partner for consumer technology, robotics and physical AI.',
  pageLabel: 'Book a call',
  title: 'Start with a 30-minute working session on your launch',
  /** PENDING APPROVAL: free Launch Plan. */
  body: 'A 30-minute working session on your launch date, audiences and claims. Within three business days you receive a free one-page Launch Plan with a recommended scope and the full budget.',
  pathsLegend: 'Booking paths', // Figma note: "Booking paths (same calendar)"
  paths: ['B2B robotics and physical AI.', 'Consumer robots and hardware.'],
  cta: 'Book a call',
  /** PENDING APPROVAL: capacity line. */
  capacity: 'Gallop Media takes 3 launches a month.',
  /** Shown when JavaScript is off or Calendly's script can't load. */
  calendlyFallback: 'Book on Calendly',
  calendlyLoading: 'Loading calendar…',
};
