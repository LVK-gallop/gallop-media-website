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

export interface TalentApplication {
  name: string;
  email: string;
  country: string;
  city: string;
  phone: string;
  daily_rate: string;
  portfolio: string;
  /** The consent wording the person agreed to, stored with the record. */
  consent: string;
  source_page: string;
  submitted_at: string;
}

export type TalentResult = { ok: true } | { ok: false; reason: 'not-configured' | 'network' | 'invalid' | 'server' };

/** False until a backend is wired up. The form shows a visible "not connected" tag while this is false. */
export const talentConnected = false;

/** The form is on the site only when it can save, the privacy policy is linked and the thank-you copy is written. */
export const talentReady = Boolean(talentConnected && links.privacy) && !Object.values(talentCopy.thanks).some((t) => t.startsWith('['));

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
