// Talent pool submissions. The form (src/components/forms/TalentForm.astro) only ever calls
// `submitTalentApplication`, which posts to the Vercel Function in api/talent.ts. That function holds the Airtable
// token and writes the row; the browser never talks to Airtable.
//   - in `astro dev` (no Vercel Functions), submissions are logged to the console and succeed, so the thank-you
//     state can be checked; use `vercel dev` to test the real save;
//   - in production, if AIRTABLE_TOKEN or AIRTABLE_BASE_ID is missing in Vercel, the function answers `not-configured`.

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
  applicant_note: string;
  /** YYYY-MM-DD */
  applied_on: string;
  /** The consent wording the person agreed to, stored with the record. */
  consent: string;
  source_page: string;
}

export type TalentResult = { ok: true } | { ok: false; reason: 'not-configured' | 'network' | 'invalid' | 'server' };

/** True now that api/talent.ts saves to Airtable. Set false to show the "not connected" tag again. */
export const talentConnected = true;

/**
 * The form is on the site only when it can save and the thank-you copy is written. It does not wait for the privacy
 * policy (the client's details are still to come): until that is linked, the form asks for consent in its own words.
 */
export const talentReady = talentConnected && !Object.values(talentCopy.thanks).some((t) => t.startsWith('['));

/** While it is not ready, the form still shows in `astro dev` so it can be reviewed. */
export const talentVisible = talentReady || import.meta.env.DEV;

/** Submits one application. Never throws; inspect `ok` and `reason`. */
export async function submitTalentApplication(application: TalentApplication): Promise<TalentResult> {
  if (import.meta.env.DEV) {
    console.info('[talent pool] dev submit (not stored)', application);
    await new Promise((r) => setTimeout(r, 600));
    return { ok: true };
  }
  try {
    const res = await fetch('/api/talent', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(application),
    });
    if (res.ok) return { ok: true };
    const body = (await res.json().catch(() => null)) as { reason?: string } | null;
    if (body?.reason === 'not-configured' || body?.reason === 'invalid') return { ok: false, reason: body.reason };
    return { ok: false, reason: 'server' };
  } catch {
    return { ok: false, reason: 'network' };
  }
}
