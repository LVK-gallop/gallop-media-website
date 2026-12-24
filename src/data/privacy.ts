// Company details used by the privacy policy (src/pages/privacy.astro). PENDING APPROVAL (legal): have the policy
// checked by a lawyer before launch. Empty string = not yet supplied; the page shows a visible placeholder instead.
// The contact email comes from `links.email` in src/data/site.ts. While anything is missing, the site does not link to
// the page and it stays out of search.
export const privacy = {
  updated: '',
  company: 'LVK Media Pvt Ltd',
  address: '',
  contact: '',
  emailProvider: '',
  law: '',
  /** Suggested: 12 months. */
  keepEnquiries: '',
  /** Suggested: 24 months. */
  keepTalent: '',
  /** Suggested: 30 days. */
  replyWithin: '',
};

export const privacyComplete = Object.values(privacy).every(Boolean);
