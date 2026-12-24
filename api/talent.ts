// Vercel Function: POST /api/talent. Saves one talent pool application as a row in Airtable.
// The browser never sees the Airtable token: the form posts here, and this function writes the row.
//
// Environment variables (Vercel → Project → Settings → Environment Variables; never prefix them with PUBLIC_):
//   AIRTABLE_TOKEN     personal access token, scope data.records:write, access to this base only
//   AIRTABLE_BASE_ID   the base (starts with "app")
//   AIRTABLE_TABLE_ID  optional; the talent table (starts with "tbl"), defaults to TABLE below

declare const process: { env: Record<string, string | undefined> };

const TABLE = 'tblPmOmMQ3oCZOIoX';
/** Written to the Source column, so website sign-ups can be told apart from the imported list. */
const SOURCE = 'Website';

/** Form key → Airtable column. Columns are the client's existing list; `Name` is the only capitalised one. */
const COLUMNS: Record<string, string> = {
  name: 'Name',
  email: 'email',
  phone: 'phone',
  country: 'country',
  utc_offset: 'utc_offset',
  primary_role: 'primary_role',
  department: 'department',
  secondary_roles: 'secondary_roles',
  current_occupation: 'current_occupation',
  tools: 'tools',
  primary_tools: 'primary_tools',
  niche_skills: 'niche_skills',
  day_rate_eur: 'day_rate_eur',
  available_from: 'available_from',
  portfolio_url: 'portfolio_url',
  linkedin_url: 'linkedin_url',
  applicant_note: 'applicant_note',
  applied_on: 'applied_on',
  // Not in the imported list. Saved once columns with these names are added; skipped until then (see save()).
  consent: 'consent',
  source_page: 'source_page',
};

const REQUIRED = ['name', 'email', 'phone', 'country', 'primary_role', 'tools', 'day_rate_eur', 'available_from', 'consent'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

/** Checks and tidies the submission. Returns the Airtable fields, or null when it isn't a valid application. */
function toFields(input: Record<string, unknown>): Record<string, string | number> | null {
  const fields: Record<string, string | number> = {};
  for (const [key, column] of Object.entries(COLUMNS)) {
    const raw = input[key];
    if (raw === undefined || raw === null || raw === '') continue;
    if (key === 'day_rate_eur') {
      const n = Number(raw);
      if (!Number.isInteger(n) || n < 10 || n > 3000) return null;
      fields[column] = n;
      continue;
    }
    if (typeof raw !== 'string') return null;
    fields[column] = raw.trim().slice(0, 2000);
  }
  if (REQUIRED.some((k) => !fields[COLUMNS[k]])) return null;
  if (!EMAIL.test(String(fields.email))) return null;
  fields.Source = SOURCE;
  return fields;
}

/**
 * Creates the row. If Airtable reports a column this table doesn't have (e.g. `consent` before it is added), that
 * value is dropped and the row is saved without it, so a missing optional column never loses an application.
 */
async function save(fields: Record<string, string | number>, base: string, table: string, token: string): Promise<Response> {
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(`https://api.airtable.com/v0/${base}/${table}`, {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      // typecast lets Airtable turn text into the column's own type (select options, dates, numbers).
      body: JSON.stringify({ records: [{ fields }], typecast: true }),
    });
    if (res.status !== 422) return res;
    const error = (await res.clone().json().catch(() => null)) as { error?: { type?: string; message?: string } } | null;
    const unknown = error?.error?.type === 'UNKNOWN_FIELD_NAME' && error.error.message?.match(/"([^"]+)"/)?.[1];
    if (!unknown || !(unknown in fields) || ['Name', 'email'].includes(unknown)) return res;
    console.warn(`[talent] column "${unknown}" is not in the Airtable table; saved without it`);
    delete fields[unknown];
  }
  return json(500, { ok: false });
}

export async function POST(request: Request): Promise<Response> {
  const { AIRTABLE_TOKEN: token, AIRTABLE_BASE_ID: base, AIRTABLE_TABLE_ID: table = TABLE } = process.env;
  if (!token || !base) return json(503, { ok: false, reason: 'not-configured' });

  let input: Record<string, unknown>;
  try {
    input = await request.json();
  } catch {
    return json(400, { ok: false, reason: 'invalid' });
  }
  // Honeypot: bots fill the hidden field. Answer as if it worked and store nothing.
  if (input.hp_company_url) return json(200, { ok: true });

  const fields = toFields(input);
  if (!fields) return json(400, { ok: false, reason: 'invalid' });

  try {
    const res = await save(fields, base, table, token);
    if (res.ok) return json(200, { ok: true });
    // Log Airtable's reason (no applicant details) so a wrong token, base or column shows in Vercel's logs.
    console.error('[talent] Airtable', res.status, (await res.text()).slice(0, 500));
    return json(502, { ok: false, reason: 'server' });
  } catch (err) {
    console.error('[talent] Airtable request failed', err);
    return json(502, { ok: false, reason: 'server' });
  }
}
