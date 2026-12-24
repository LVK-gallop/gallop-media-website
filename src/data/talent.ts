// Talent pool form (collapsed row in the footer). Everything a visitor reads here is PENDING CLIENT APPROVAL. Bracketed
// text renders as a visible "pending" tag.
// Field `name`s, roles, departments and tools match the columns and values of the client's existing talent list, so new
// applications and old records can share one Airtable table. Columns left out on purpose:
//   filled in by the form:  department (from the role), utc_offset (from the browser), applied_on
//   for the team only:      status, screening_score, needs_review, review_reason, past_projects
// Required and optional marks are suggestions until the client confirms the question list: change `required` here.

import { links, meta } from './site';

export const talentCopy = {
  label: 'Talent pool', // PENDING APPROVAL
  prompt: 'Freelancer? Want to work on launches with us? Join our talent pool.', // PENDING APPROVAL
  intro: 'Leave your details and rate, and we will be in touch when a project fits.', // PENDING APPROVAL
  requiredNote: 'Fields marked * are required.',
  choose: 'Choose one',
  chooseMany: 'Choose any that apply',
  submit: 'Join the talent pool', // PENDING APPROVAL
  sending: 'Sending…',
  /** PENDING APPROVAL (legal). */
  consent: 'I agree to Gallop Media storing my details for its talent pool, as set out in the privacy policy.',
  /** Used instead until the privacy policy is complete and linked (see links.privacy). PENDING APPROVAL (legal). */
  consentNoPolicy: `I agree to Gallop Media (${meta.legalName}) storing my details to consider me for freelance work. I can ask for them to be deleted at any time by writing to ${links.email}.`,
  privacyLabel: 'privacy policy',
  notConnected: '[TALENT POOL NOT CONNECTED — AIRTABLE PENDING]',
  errors: {
    summary: 'Please check the highlighted fields.',
    required: 'This field is required.',
    email: 'Enter an email address like name@company.com.',
    url: 'Enter a full web link, like https://yourname.com',
    linkedin: 'Enter a link to your LinkedIn profile, like https://www.linkedin.com/in/yourname',
    rate: 'Enter your day rate in euros, as a whole number from 10 to 3000.',
    pickOne: 'Choose at least one.',
    date: 'Choose today or a later date.',
    consent: 'Please tick this box so we can store your details.',
    network: 'We could not send your details. Check your connection and try again.',
    server: 'Something went wrong on our side. Please try again, or email us.',
    notConnected: 'This form is not connected yet.',
  },
  thanks: {
    title: 'Thanks for applying to our talent pool.', // PENDING APPROVAL
    body: "We've received your application. If a project fits your skills, we'll get in touch by email.", // PENDING APPROVAL
  },
};

/** Lowest and highest day rate (EUR) the form accepts. The old list flagged rates outside this range as mistakes. */
export const dayRate = { min: 10, max: 3000 };

/** Roles by department, as in the existing list. */
export const rolesByDepartment: Record<string, string[]> = {
  'CG Production': ['3D Animator', 'CG Environment Artist', 'CG Producer', 'Compositor', 'Creative Director', 'FX Artist', 'Lookdev Artist', 'Modeling Artist', 'Rig Artist', 'Surfacing Artist'],
  'Mixed-media': ['2D Mograph Artist', 'Graphic Designer', 'Sound Designer', 'Storyboard Artist', 'Video Editor'],
  'Live-action': ['Actor / Model', 'Content Creator / Influencer', 'Live-action Producer', 'Photographer', 'Videographer'],
  Marketing: ['Content Lead', 'Creative Strategist', 'Media Buyer'],
  Sales: ['New Business & Partnerships Lead'],
  Finance: ['Accountant', 'Bookkeeper'],
  Admin: ['General Project Manager', 'Virtual Assistant'],
};
export const departmentOf = (role: string) => Object.keys(rolesByDepartment).find((d) => rolesByDepartment[d].includes(role)) ?? '';
/** People in these departments often have no portfolio, so the link is optional for them. */
export const noPortfolioDepartments = ['Marketing', 'Sales', 'Finance', 'Admin'];

/** The most common tools in the existing list. Anything else goes in "Other tools". */
export const tools = [
  'Adobe Creative Suite', 'After Effects', 'Arnold', 'Asana', 'Blender', 'Canva', 'CapCut', 'ChatGPT', 'Cinema 4D', 'DaVinci Resolve', 'Figma',
  'Final Cut Pro', 'Google Workspace', 'Houdini', 'HubSpot', 'Illustrator', 'InDesign', 'Lightroom', 'Maya', 'Microsoft Office', 'Notion', 'Nuke',
  'Octane', 'Photoshop', 'Premiere Pro', 'Redshift', 'Salesforce', 'Slack', 'Substance Painter', 'Trello', 'Unreal Engine', 'ZBrush',
];

export interface TalentField {
  /** Column in the talent table. */
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'url' | 'number' | 'date' | 'textarea' | 'country' | 'role' | 'roles' | 'tools';
  required?: boolean;
  autocomplete?: string;
  placeholder?: string;
  maxlength?: number;
  wide?: boolean;
}

export const talentFields: TalentField[] = [
  { name: 'name', label: 'Name', type: 'text', required: true, autocomplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, autocomplete: 'tel', placeholder: '+44 …', maxlength: 40 },
  { name: 'country', label: 'Country', type: 'country', required: true, autocomplete: 'country-name' },
  { name: 'primary_role', label: 'Main role', type: 'role', required: true },
  { name: 'current_occupation', label: 'Current occupation', type: 'text', autocomplete: 'organization-title' },
  { name: 'secondary_roles', label: 'Other roles you can do', type: 'roles', wide: true },
  { name: 'tools', label: 'Tools', type: 'tools', required: true, wide: true },
  { name: 'primary_tools', label: 'Other tools', type: 'text', wide: true, maxlength: 500 },
  { name: 'niche_skills', label: 'Specialist skills', type: 'textarea', wide: true, maxlength: 1500 },
  { name: 'day_rate_eur', label: 'Day rate (EUR)', type: 'number', required: true },
  { name: 'available_from', label: 'Available from', type: 'date', required: true },
  // Required for creative roles only: the form switches it off for noPortfolioDepartments.
  { name: 'portfolio_url', label: 'Portfolio link', type: 'url', required: true, placeholder: 'https://', maxlength: 500, wide: true },
  { name: 'linkedin_url', label: 'LinkedIn profile', type: 'url', placeholder: 'https://www.linkedin.com/in/', maxlength: 500, wide: true },
  { name: 'applicant_note', label: 'Anything else you would like to tell us', type: 'textarea', wide: true, maxlength: 2000 },
];
