// Talent pool submissions. The form (src/components/forms/TalentForm.astro) only ever calls
// `submitTalentApplication`, so connecting a backend means changing this file and nothing else.
//
// TODO(airtable): send the application to Airtable. Don't call the Airtable API from the browser (it needs a
// secret token): post to a small serverless function or form endpoint that writes the row, then map the result
// to `TalentResult` below. Until then:
//   - in `astro dev`, submissions are logged to the console and succeed, so the thank-you state can be checked;
//   - in a production build, submissions fail with `not-configured` and nothing is stored or sent anywhere.

import { links } from '../data/site';
import { talentCopy } from '../data/talent';

/** Keys are the column names of the client's talent table. `consent` and `source_page` are two new columns. */
export interface TalentApplication {
  name: string;
  email: string;
  phone: string;
  country: string;
  /** Filled in by the form, like department and applied_on. */
  utc_offset: string;
  primary_role: string;
  department: string;
  /** Comma-separated, like the existing records. So is `tools`. */
  secondary_roles: string;
  current_occupation: string;
  tools: string;
  /** Tools typed in by hand. */
  primary_tools: string;
  niche_skills: string;
  day_rate_eur: number;
  /** YYYY-MM-DD */
  available_from: string;
  portfolio_url: string;
  linkedin_url: string;
  /** YYYY-MM-DD */
  applied_on: string;
  /** The consent wording the person agreed to, stored with the record. */
  consent: string;
  source_page: string;
}

export type TalentResult = { ok: true } | { ok: false; reason: 'not-configured' | 'network' | 'invalid' | 'server' };

/** False until a backend is wired up. The form shows a visible "not connected" tag while this is false. */
export const talentConnected = false;

/** The form is on the site only when it can save, the privacy policy is linked and the thank-you copy is written. */
export const talentReady = Boolean(talentConnected && links.privacy) && !Object.values(talentCopy.thanks).some((t) => t.startsWith('['));

/** While it is not ready, the form still shows in `astro dev` so it can be reviewed. */
export const talentVisible = talentReady || import.meta.env.DEV;

/** Submits one application. Never throws; inspect `ok` and `reason`. */
export async function submitTalentApplication(application: TalentApplication): Promise<TalentResult> {
  if (import.meta.env.DEV) {
    console.info('[talent pool] dev submit (not stored)', application);
    await new Promise((r) => setTimeout(r, 600));
    return { ok: true };
  }
  // TODO(airtable): replace with the real request.
  return { ok: false, reason: 'not-configured' };
}
