// Contact page and form. Everything a visitor reads here is PENDING CLIENT APPROVAL: labels, options, consent
// wording and thank-you copy are working placeholders, not approved copy. Bracketed text renders as a visible
// "pending" tag. Field `name`s are HubSpot internal property names; see docs/hubspot-forms.md before renaming.

export const hubspotContactForm = {
  portalId: import.meta.env.PUBLIC_HUBSPOT_PORTAL_ID ?? '',
  formGuid: import.meta.env.PUBLIC_HUBSPOT_CONTACT_FORM_GUID ?? '',
};

/** Hidden value that marks every submission from this form. The talent form will send 'Talent'. */
export const contactType = 'Client';

export const contactCopy = {
  pageTitle: 'Contact · Gallop Media',
  pageDescription: 'Tell Gallop Media about your launch.', // PENDING APPROVAL
  title: 'Contact', // PENDING APPROVAL
  intro: '[CONTACT PAGE INTRO — INSERT APPROVED COPY]',
  requiredNote: 'Fields marked * are required.',
  submit: 'Send enquiry', // PENDING APPROVAL
  sending: 'Sending…',
  /** Stored in HubSpot with the submission as the consent record. PENDING APPROVAL (legal). */
  consent: 'I agree to Gallop Media storing and processing my details to respond to this enquiry, as set out in the privacy policy.',
  privacyLabel: 'privacy policy',
  privacyPending: '[PRIVACY POLICY URL — INSERT]',
  notConnected: '[HUBSPOT FORM NOT CONNECTED — SET PUBLIC_HUBSPOT_PORTAL_ID AND PUBLIC_HUBSPOT_CONTACT_FORM_GUID]',
  noScript: 'This form needs JavaScript. Please email us instead.',
  errors: {
    summary: 'Please check the highlighted fields.',
    required: 'This field is required.',
    email: 'Enter an email address like name@company.com.',
    consent: 'Please agree to the privacy policy so we can reply.',
    network: 'We could not send your enquiry. Check your connection and try again.',
    rateLimited: 'Too many attempts. Please wait a minute and try again.',
    server: 'Something went wrong on our side. Please try again, or email us.',
    notConnected: 'This form is not connected yet.',
  },
  thanks: {
    title: '[THANK-YOU HEADING — INSERT APPROVED COPY]',
    body: '[THANK-YOU MESSAGE — INSERT APPROVED COPY]',
    bookLead: 'Book a call now', // PENDING APPROVAL
  },
};

export type FieldType = 'text' | 'email' | 'tel' | 'url' | 'select' | 'textarea';

export interface ContactField {
  /** HubSpot internal property name ("fullname" is split into firstname + lastname before sending). */
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  autocomplete?: string;
  hint?: string;
  /** For selects. Option text is also the value stored in HubSpot, so keep HubSpot's options identical. */
  options?: string[];
  /** Spans the full width of the two-column grid. */
  wide?: boolean;
}

export const contactFields: ContactField[] = [
  { name: 'fullname', label: 'Full name', type: 'text', required: true, autocomplete: 'name' },
  { name: 'email', label: 'Work email', type: 'email', required: true, autocomplete: 'email' },
  { name: 'company', label: 'Company or brand', type: 'text', required: true, autocomplete: 'organization' },
  {
    name: 'service_interest',
    label: 'What do you need?',
    type: 'select',
    required: true,
    // PENDING APPROVAL: the site's capability labels, used until the client confirms the service list.
    options: ['Strategy', 'Creative suite', 'Trust kit', 'Creators', 'Distribution', 'Events', 'Reporting', 'Something else'],
  },
  { name: 'phone', label: 'Phone or WhatsApp', type: 'tel', autocomplete: 'tel' },
  { name: 'website', label: 'Website or social link', type: 'url', autocomplete: 'url' },
  {
    name: 'budget_range',
    label: 'Budget range',
    type: 'select',
    // PENDING APPROVAL: the client sets the ranges and currency.
    options: ['[BUDGET RANGE 1 — INSERT]', '[BUDGET RANGE 2 — INSERT]', '[BUDGET RANGE 3 — INSERT]'],
  },
  {
    name: 'launch_timeline',
    label: 'When is your launch?',
    type: 'select',
    options: ['As soon as possible', 'In 1 to 3 months', 'In more than 3 months', 'No date yet'], // PENDING APPROVAL
  },
  { name: 'message', label: 'Tell us about the launch', type: 'textarea', wide: true },
  { name: 'how_did_you_hear', label: 'How did you hear about us?', type: 'text', wide: true },
];
