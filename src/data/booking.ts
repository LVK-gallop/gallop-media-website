// Booking. The provider is undecided (Calendly vs HubSpot Meetings): set `provider` and `url` here and nothing else
// changes. With no provider/url, the designer's disabled button and placeholder show.
// The third-party iframe loads only after the visitor clicks "Book a call" (no third-party requests on page load).
export type BookingProvider = 'calendly' | 'hubspot';

export const booking: { provider: BookingProvider | null; url: string } = {
  provider: null,
  url: '',
};

// Figma "Section 2" §9 (Book a call). Copy as in the designer's code.
export const bookingCopy = {
  title: 'Start with a 30-minute working session on your launch',
  /** PENDING APPROVAL: free Launch Plan. */
  body: 'A 30-minute working session on your launch date, audiences and claims. Within three business days you receive a free one-page Launch Plan with a recommended scope and the full budget.',
  pathsLegend: 'Booking paths', // Figma note: "Booking paths (same calendar)"
  paths: ['B2B robotics and physical AI.', 'Consumer robots and hardware.'],
  cta: 'Book a call',
  urlPlaceholder: '[INSERT APPROVED BOOKING CALENDAR URL]',
  /** PENDING APPROVAL: capacity line. */
  capacity: 'Gallop Media takes 3 launches a month.',
  embedTitle: 'Book a call with Gallop Media',
};

/** Builds the iframe URL for the chosen provider's inline embed. */
export function embedUrl(provider: BookingProvider, url: string): string {
  const u = new URL(url);
  if (provider === 'calendly') u.searchParams.set('hide_gdpr_banner', '1');
  if (provider === 'hubspot') u.searchParams.set('embed', 'true');
  return u.toString();
}
