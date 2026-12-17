// Client-side helper for HubSpot's Forms Submission API (v3, unauthenticated).
// POST https://api.hsforms.com/submissions/v3/integration/submit/{portalId}/{formGuid}
// The endpoint allows cross-origin browser requests and needs no API key, so the site stays fully static.
// Portal ID and form GUID are not secrets (HubSpot's own embed exposes them in the page).
//
// Reusable for any HubSpot form: the contact form today, a talent intake form later. Each form passes its own
// formGuid and field list; see docs/hubspot-forms.md.

const ENDPOINT = 'https://api.hsforms.com/submissions/v3/integration/submit';
/** HubSpot object type for Contacts. */
const CONTACT = '0-1';

export interface HubSpotFormConfig {
  portalId: string;
  formGuid: string;
}

export interface HubSpotConsent {
  /** Exact consent wording shown next to the checkbox (HubSpot stores it with the submission). */
  text: string;
}

export interface SubmitOptions extends HubSpotFormConfig {
  /** Internal HubSpot property names mapped to values. Empty values are left out. */
  fields: Record<string, string | undefined>;
  consent?: HubSpotConsent;
  /** Defaults to the current page. */
  pageUri?: string;
  pageName?: string;
  signal?: AbortSignal;
}

export type SubmitResult =
  | { ok: true; inlineMessage?: string; redirectUri?: string }
  | { ok: false; reason: 'not-configured' | 'network' | 'invalid' | 'rate-limited' | 'server'; errors: HubSpotError[] };

export interface HubSpotError {
  message: string;
  errorType?: string;
}

/** True when both IDs are set. Use it to show a "not connected" state instead of failing on submit. */
export function isConfigured(config: Partial<HubSpotFormConfig>): config is HubSpotFormConfig {
  return Boolean(config.portalId && config.formGuid);
}

/** HubSpot's tracking cookie. Only present if the HubSpot tracking script is installed (not done yet). */
export function hubspotUtk(): string | undefined {
  return document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]+)/)?.[1];
}

export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;
const UTM_STORE = 'gallop:utm';

/**
 * UTM tags for this visit. Tags on the current URL win; otherwise the ones seen earlier in this browser tab
 * (so a visitor who lands on the home page from a campaign and then opens /contact keeps the attribution).
 * Call `rememberUtms()` on every page to capture them on landing.
 */
export function readUtms(): Partial<Record<(typeof UTM_KEYS)[number], string>> {
  const fromUrl = pickUtms(new URLSearchParams(location.search));
  if (Object.keys(fromUrl).length) return fromUrl;
  try {
    return JSON.parse(sessionStorage.getItem(UTM_STORE) ?? '{}');
  } catch {
    return {};
  }
}

export function rememberUtms(): void {
  const utms = pickUtms(new URLSearchParams(location.search));
  if (!Object.keys(utms).length) return;
  try {
    sessionStorage.setItem(UTM_STORE, JSON.stringify(utms));
  } catch {
    /* storage blocked: fall back to URL-only attribution */
  }
}

function pickUtms(params: URLSearchParams) {
  const out: Partial<Record<(typeof UTM_KEYS)[number], string>> = {};
  for (const key of UTM_KEYS) {
    const v = params.get(key)?.trim();
    if (v) out[key] = v.slice(0, 200);
  }
  return out;
}

/** Splits "Ada Lovelace King" into HubSpot's firstname ("Ada") and lastname ("Lovelace King"). */
export function splitName(full: string): { firstname: string; lastname: string } {
  const [firstname = '', ...rest] = full.trim().split(/\s+/);
  return { firstname, lastname: rest.join(' ') };
}

/** Submits one form to HubSpot. Never throws; inspect `ok` and `reason`. */
export async function submitHubSpotForm(opts: SubmitOptions): Promise<SubmitResult> {
  if (!isConfigured(opts)) return { ok: false, reason: 'not-configured', errors: [] };

  const fields = Object.entries(opts.fields)
    .filter(([, value]) => value !== undefined && value !== '')
    .map(([name, value]) => ({ objectTypeId: CONTACT, name, value: value as string }));

  const hutk = hubspotUtk();
  const body = {
    submittedAt: Date.now(),
    fields,
    context: {
      pageUri: opts.pageUri ?? location.href,
      pageName: opts.pageName ?? document.title,
      ...(hutk ? { hutk } : {}),
    },
    ...(opts.consent ? { legalConsentOptions: { consent: { consentToProcess: true, text: opts.consent.text } } } : {}),
  };

  let res: Response;
  try {
    res = await fetch(`${ENDPOINT}/${encodeURIComponent(opts.portalId)}/${encodeURIComponent(opts.formGuid)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: opts.signal,
    });
  } catch {
    return { ok: false, reason: 'network', errors: [] };
  }

  const data = await res.json().catch(() => ({}));
  if (res.ok) return { ok: true, inlineMessage: data.inlineMessage, redirectUri: data.redirectUri };

  const errors: HubSpotError[] = Array.isArray(data.errors) ? data.errors : data.message ? [{ message: data.message }] : [];
  if (res.status === 400) return { ok: false, reason: 'invalid', errors };
  if (res.status === 429) return { ok: false, reason: 'rate-limited', errors };
  return { ok: false, reason: 'server', errors };
}
