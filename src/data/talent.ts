// Talent pool form (home page, under "Book a call"). Everything a visitor reads here is PENDING CLIENT APPROVAL:
// heading, intro, consent and thank-you copy are working placeholders. Bracketed text renders as a visible
// "pending" tag. Field `name`s are the keys sent to src/lib/talent.ts; keep them in step with the Airtable
// column mapping there.

export const talentCopy = {
  label: 'Talent pool', // PENDING APPROVAL
  title: 'Join the Gallop talent pool', // PENDING APPROVAL
  intro: 'Freelancers who work on launches: leave your details and rate, and we will be in touch when a project fits.', // PENDING APPROVAL
  requiredNote: 'Fields marked * are required.',
  submit: 'Join the talent pool', // PENDING APPROVAL
  sending: 'Sending…',
  /** PENDING APPROVAL (legal). */
  consent: 'I agree to Gallop Media storing my details for its talent pool, as set out in the privacy policy.',
  privacyLabel: 'privacy policy',
  privacyPending: '[PRIVACY POLICY URL — INSERT]',
  notConnected: '[TALENT POOL NOT CONNECTED — AIRTABLE PENDING]',
  noScript: 'This form needs JavaScript. Please email us instead.',
  errors: {
    summary: 'Please check the highlighted fields.',
    required: 'This field is required.',
    email: 'Enter an email address like name@company.com.',
    url: 'Enter a link that starts with https://',
    consent: 'Please agree to the privacy policy so we can store your details.',
    network: 'We could not send your details. Check your connection and try again.',
    server: 'Something went wrong on our side. Please try again, or email us.',
    notConnected: 'This form is not connected yet.',
  },
  thanks: {
    title: '[TALENT THANK-YOU HEADING — INSERT APPROVED COPY]',
    body: '[TALENT THANK-YOU MESSAGE — INSERT APPROVED COPY]',
  },
};

export interface TalentField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'url';
  required?: boolean;
  autocomplete?: string;
  inputmode?: 'text' | 'decimal' | 'url' | 'tel' | 'email';
  wide?: boolean;
}

export const talentFields: TalentField[] = [
  { name: 'name', label: 'Name', type: 'text', required: true, autocomplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' },
  { name: 'country', label: 'Country', type: 'text', required: true, autocomplete: 'country-name' },
  { name: 'city', label: 'City', type: 'text', required: true, autocomplete: 'address-level2' },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, autocomplete: 'tel' },
  // Free text so people can give their own currency (the client has not set one).
  { name: 'daily_rate', label: 'Daily rate', type: 'text', required: true },
  { name: 'portfolio', label: 'Portfolio', type: 'url', required: true, autocomplete: 'url', wide: true },
];
