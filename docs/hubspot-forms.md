# HubSpot forms: setup

The contact page (`/contact`) is our own Astro form. It posts straight from the browser to HubSpot's
Forms Submission API (`POST https://api.hsforms.com/submissions/v3/integration/submit/{portalId}/{formGuid}`).
No HubSpot embed script, no API key, no server: the site stays static on Vercel.

| File | What it does |
| --- | --- |
| `src/lib/hubspot.ts` | Reusable submit helper (any form, any GUID), UTM capture, name split, error mapping |
| `src/data/contact.ts` | Field list, HubSpot property names, all copy (pending approval) |
| `src/components/forms/ContactForm.astro` | Markup, validation, honeypot, thank-you + booking state |
| `src/pages/contact.astro` | The page |
| `src/data/booking.ts` | Booking provider (Calendly or HubSpot Meetings) shared with the home page; prefill added |

## 1. Create the contact properties in HubSpot

Settings → Data Management → Properties → Contact properties. Default properties already exist:
`firstname`, `lastname`, `email`, `company`, `phone`, `website`, `message`.

Create these custom properties. The **internal name** must match exactly; labels can be anything.

| Internal name | Type | Options |
| --- | --- | --- |
| `contact_type` | Dropdown select | `Client`, `Talent` |
| `service_interest` | Dropdown select | Exactly the option texts in `contactFields` in `src/data/contact.ts` |
| `budget_range` | Dropdown select | Exactly the option texts in `src/data/contact.ts` (once the client sets them) |
| `launch_timeline` | Dropdown select | Exactly the option texts in `src/data/contact.ts` |
| `how_did_you_hear` | Single-line text | |
| `source_page` | Single-line text | |
| `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content` | Single-line text | |

Dropdown values must match the site's option text character for character, or HubSpot rejects the submission.
Simplest: set each option's internal value to the same text as its label.

## 2. Create the form

Marketing → Forms → Create form → Embedded form → name it "Website contact".

- Add every property above as a field. Mark the hidden ones (`contact_type`, `source_page`, `utm_*`) as hidden.
- Make `email`, `firstname`, `company`, `service_interest` required, as on the site.
- Options → **turn reCAPTCHA off**. With it on, API submissions fail with `FORM_HAS_RECAPTCHA_ENABLED`.
  The site uses a honeypot instead.
- Data privacy & consent: choose the option that records consent to process. The site sends the exact consent
  wording with each submission, so HubSpot stores what the visitor agreed to.
- Publish. The form GUID is the ID in the form editor's URL (`.../forms/{portalId}/editor/{formGuid}/...`).

## 3. Set the environment variables

Locally copy `.env.example` to `.env`; on Vercel set them under Project → Settings → Environment Variables
(Production and Preview), then redeploy:

```
PUBLIC_HUBSPOT_PORTAL_ID=12345678
PUBLIC_HUBSPOT_CONTACT_FORM_GUID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

These are not secrets; HubSpot's own embed puts them in the page. Without them the page shows a visible
"not connected" tag and submit shows an error instead of sending.

## 4. Booking after submit

After a successful submit the form is replaced by the thank-you state and the booking calendar from
`src/data/booking.ts`, prefilled with the visitor's name and email. Set `provider` (`'calendly'` or `'hubspot'`)
and `url` there once the client decides. Check the prefill with the real link: Calendly reads `name` and `email`,
HubSpot Meetings `firstName`, `lastName` and `email`.

Calendly bookings reach HubSpot only through Calendly's HubSpot integration (a paid Calendly plan).
HubSpot Meetings logs the meeting on the same contact natively.

## 5. Automation in HubSpot (no code)

Automation → Workflows → contact-based, trigger "Form submission: Website contact". Typical actions:
send the auto-reply email, rotate or assign a contact owner, create a deal or task, notify on Slack/email.
Filter on `contact_type = Client` so the future talent form can have its own workflow.

## Talent pool (future)

The same helper handles a talent intake form: create a second HubSpot form ("Talent intake"), add its GUID as
`PUBLIC_HUBSPOT_TALENT_FORM_GUID`, and build a page that calls `submitHubSpotForm()` with
`contact_type: 'Talent'` and talent fields (create those properties first). Filter a contact view on
`contact_type = Talent` to get the talent pool list that replaces Airtable.

## Testing

1. Set the two env vars, `npm run dev`, open `/contact?utm_source=test`.
2. Submit with your own email. In HubSpot, the contact should show the fields, `contact_type = Client`,
   `source_page = /contact` and `utm_source = test`, and the form's Submissions tab should list it.
3. A 400 in the browser console lists HubSpot's reason (missing property, dropdown value mismatch, reCAPTCHA on).
