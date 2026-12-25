# SEO, AEO and GEO

**SEO** gets the site ranked in Google and Bing. **AEO** gets our text quoted as the direct answer (snippets, AI Overviews). **GEO** gets Gallop Media described correctly and cited by ChatGPT, Claude, Perplexity, Gemini and Copilot. All three run on the same basics: crawlable static HTML, accurate metadata, structured data that matches the page, and clear question-and-answer text.

## Pages

One host (`https://www.gogalloping.com`) and no trailing slash. `vercel.json` permanently redirects `/contact/` to `/contact`; the bare domain redirects to www in Vercel's domain settings.

| Page | In sitemap | Canonical | Structured data (besides Organization and WebSite) |
|---|---|---|---|
| `/` | yes | itself | WebPage, Service, FAQPage |
| `/contact` | yes | itself | ContactPage |
| `/blog` | yes | itself | CollectionPage |
| `/blog/[slug]`, original or first home here | yes, with `lastmod` | itself | WebPage, BlogPosting, Person, BreadcrumbList |
| `/blog/[slug]` with `canonicalUrl` | no | the original URL | same |
| `/privacy` | once complete | itself (noindex and unlinked until `src/data/privacy.ts` and the email are filled in) | WebPage |
| `/404` | no | none (always noindex) | none |

`/blog`, its feed (`/blog/rss.xml`) and the Blog links are built only while at least one post is published. The talent pool form is a collapsed row in the footer (`/#talent-pool` opens it), not a page.

### Page-to-topic map

**Draft, client to confirm keywords.** Topics come from existing copy; no search volumes have been checked.

| Page | Main topic |
|---|---|
| `/` | Launching consumer technology, robotics and physical-AI companies into new markets |
| `/contact` | Booking a 30-minute launch working session with Gallop Media |
| `/blog` | Writing by Laukik Kole, founder of Gallop Media |
| `/blog/attention-nets` | Attention Nets, as an alternative to the marketing funnel |
| `/blog/unpolished-notes-philosophy-is-necessary` | Philosophy in building technology (search credit goes to Substack) |

## Where things live

| File | Purpose |
|---|---|
| `src/data/site.ts` | Company name, description, `SITE_URL`, `ALLOW_INDEXING`, share image, logo, profile links, and `absoluteUrl()`, the only way to build a full URL. |
| `src/components/seo/SEO.astro` | `<head>` tags: title, description, canonical, robots, Open Graph, X card. |
| `src/components/seo/JsonLd.astro`, `src/lib/schema.ts` | The one JSON-LD `@graph` per page and its builders, read from the data files. |
| `src/layouts/Layout.astro` | Puts both on every page. Adds Organization, WebSite and WebPage; pages pass anything else as `schema`. |
| `astro.config.mjs` | Sitemap rules. |
| `src/pages/robots.txt.ts`, `src/pages/llms.txt.ts` | robots.txt and the brief for AI tools. |

## Add a page

1. Create `src/pages/name.astro` with `<Layout title="…" description="…">`. Aim for a unique title of about 60 characters, a description of about 155, one `h1`, then `h2` and `h3` in order.
2. Link to it from the menu or footer, without a trailing slash (`/name`). It joins the sitemap by itself.
3. For a page that should stay out of search (a thank-you page), pass `noindex` and add its path to the sitemap `filter`.
4. Add it to `llms.txt.ts` and the topic map above. If you rename a live page, add a permanent redirect in `vercel.json`.

## Add a post

1. Add `src/content/blog/your-slug.md`. `title`, `description`, `pubDate` and `author` are required. Keep `draft: true` until the client approves it.
2. Long title? Add `seoTitle` for the browser tab and search results; the page still shows `title`.
3. First published elsewhere? Set `sourceUrl` and `sourceName` for the visible credit. Add `canonicalUrl` **only** if the other site should get the search credit (Substack posts do; Attention Nets doesn't).
4. Changed a published post? Set `updatedDate`. The sitemap and structured data use it.

The sitemap reads `canonicalUrl`, `pubDate` and `updatedDate` straight from the file, so keep each on one line.

## Rules for content

- **Everything a buyer or an AI should read is HTML text**, not in images, canvas or video. That includes the footage labels in the case studies.
- **A question heading has its answer directly under it.** The programme, process and case-study answers are always visible. The FAQ is the one exception: its answers fold in native dropdowns (a design choice), with the full text in the HTML and in FAQPage.
- **Panels that fold** hold supporting detail only, with their text in the HTML at load. Never hide text with no way to open it.
- **Structured data only describes visible content.** Never invent facts; empty values in `site.ts` are left out.
- **Unapproved claims stay out of llms.txt.** Mark an FAQ `pending` in `src/data/faq.ts` to leave it out.

### FAQ answers outside 40–60 words

Suggestions only, built from existing site copy. **Not applied**; the client decides.

| Question | Words | Suggested edit |
|---|---|---|
| How much does a launch cost? | 65 | Cut "All fees and costs are billed in US dollars." (56) |
| Who is it not for? | 34 | Add: "It is built for funded companies with a dated moment 8 to 16 weeks away." (48) |
| How long does a launch take? | 36 | Add: "The strategy and the evidence are settled in the first two weeks, before anything is made." (52) |
| Entering a new market from abroad? | 37 | Add: "We also meet those buyers in person at launch events and trade shows." (50) |
| Certification, filings or patents? | 28 | Add: "Every claim is checked against your test data, deployments and certifications." (39) |
| Who owns the film and assets? | 11 | Add: "That covers the launch film and the creative for every channel, online and offline, including 30+ cutdowns and stills." (30). Short is fine for a yes/no question. |
| What happens after launch day? | 35 | Add: "Event follow-up happens within 48 hours." (41) |

## Indexing switch

Indexing is on for the live site (**Vercel Production**) and off for previews and local builds (`astro.config.mjs`). Off means every page is `noindex` and robots.txt blocks all crawlers. To block the live site again, set `PUBLIC_ALLOW_INDEXING=false` in Vercel Production and redeploy. Canonicals always use `PUBLIC_SITE_URL` (default `https://www.gogalloping.com`), so `*.vercel.app` never competes with the real domain.

Once on, all search and AI crawlers are allowed. To block only AI training bots, set `BLOCK_AI_TRAINING` to `true` in `robots.txt.ts` (client decision; currently allow).

## Notes on current guidance (Dec 2026)

- Google stopped showing FAQ rich results on 7 May 2026. FAQPage markup is kept: valid, harmless, possibly used by other engines.
- Google says no special schema or AI file is needed for AI Overviews and that Search ignores llms.txt. llms.txt stays because it is cheap and some agents read it.

## Pre-launch checklist

- [ ] Client approves the pending claims: 8 to 12 weeks, 550+ artists, free Launch Plan, "guaranteed virality", the guarantee, 3 launches a month, client logos, talent pool copy.
- [ ] Rights confirmed for the opening film (Steve Jobs Archive footage).
- [ ] No `[… INSERT]` placeholders left on the site: case studies, footer links, talent pool thank-you.
- [ ] Legal entity (`meta.legalName`), email, LinkedIn and X (`links`, `meta.xHandle`), privacy policy URL.
- [ ] Share image 1200×630 (`meta.ogImage`) and square logo of at least 512px (`meta.logo`, currently the favicon).
- [ ] Fuller descriptions for `/blog` and the Philosophy post; keywords in the topic map confirmed.
- [ ] Approved FAQs: remove their `pending` line so llms.txt includes them.
- [ ] Indexing is on in Vercel Production: check `/robots.txt` and one page's robots tag.
- [ ] `/contact/` redirects to `/contact`, and an unknown address shows the 404 page with a 404 status.
- [ ] JSON-LD passes validator.schema.org.

## Monitoring checklist

- [ ] **Google Search Console** (verify by DNS TXT) and **Bing Webmaster Tools**: submit `/sitemap-index.xml`. Check indexing errors and queries monthly.
- [ ] **Monthly Lighthouse**, mobile, on every page. Targets: LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms (INP needs real visitors, from Search Console).
- [ ] **Monthly crawl** for broken links, duplicate titles and missing descriptions.
- [ ] **Monthly AI log.** Ask ChatGPT, Claude, Perplexity and Gemini the same questions each month. Record the date, the tool, whether Gallop Media is named, whether the site is cited, and anything wrong.
  1. What does Gallop Media do?
  2. Who is a Gallop Media launch for?
  3. How long does a Gallop Media launch take?
  4. Which launches has Gallop Media's team worked on?
  5. Who can launch a consumer robotics product in a new market?
  6. What is an Attention Net in marketing?
