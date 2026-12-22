# SEO, AEO and GEO

**SEO** gets the site ranked in Google and Bing. **AEO** gets our text quoted as the direct answer (snippets, AI Overviews). **GEO** gets Gallop Media described correctly and cited by ChatGPT, Claude, Perplexity, Gemini and Copilot. All three run on the same basics: crawlable static HTML, accurate metadata, structured data that matches the page, and clear question-and-answer text.

Background research: https://claude.ai/artifact/JmmEFJFx7beeVyziNBJ4L6

## Where things live

| File | Purpose |
|---|---|
| `src/data/site.ts` | `SITE_URL`, `ALLOW_INDEXING`, `meta` (title, description, logo, OG image, X handle, legal name) and `links`. One source for every page. |
| `src/components/seo/SEO.astro` | `<head>` tags: title, description, canonical, robots, Open Graph, X card. |
| `src/components/seo/JsonLd.astro` | Prints one JSON-LD block safely. |
| `src/lib/schema.ts` | Organization, WebSite, WebPage, Service, FAQPage builders, read from the data files. |
| `src/layouts/Layout.astro` | Renders SEO + one JSON-LD `@graph` (Organization, WebSite + the page's `schema` prop). |
| `src/pages/robots.txt.ts` | robots.txt following the indexing switch. |
| `src/pages/llms.txt.ts` | `/llms.txt` brief for AI tools; skips FAQs marked `pending`. |
| `astro.config.mjs` | `site` + `@astrojs/sitemap` → `/sitemap-index.xml`. |

## Rules for content

- **Everything a buyer or an AI should read is HTML text**: not in images, canvas, video or animation. Demo labels, logo names and film quotes included.
- **Question headings keep the answer directly under them, always visible.** The Programme and Evidence answer blocks sit outside the "Read more" panels for this reason. Folding is fine for supporting detail only.
- **Expandable panels** (`More.astro`, Process phases) must keep their text in the HTML at load (never fetched on click), open with one click or key press, and show the same text to visitors and bots. Never hide text with no way to open it.
- **Structured data only describes visible content.** Add a node to a page's `schema` prop only when that section is on the page.
- **Never invent facts** in schema or llms.txt. Empty values in `site.ts` are dropped from the output.
- **Blog posts get their own URLs** (`/blog/...`, on `feature/blog`), never hidden or folded into the home page. When the blog merges, add Article schema per post and check `/blog` pages appear in the sitemap.

## Indexing switch

Indexing is off unless `PUBLIC_ALLOW_INDEXING=true`. Off means every page is `noindex` and robots.txt blocks all crawlers. Set it in **Vercel Production only**, once gogalloping.com is live and the client has signed off the copy. Canonicals always point at `PUBLIC_SITE_URL` (default `https://www.gogalloping.com`), so `*.vercel.app` never competes with the real domain.

## Notes on current guidance (Dec 2026)

- Google stopped showing FAQ rich results on 7 May 2026. FAQPage markup is kept: valid, harmless, possibly used by other engines.
- Google says no special schema or AI file is needed for AI Overviews and that Search ignores llms.txt. llms.txt stays because it is cheap and some agents read it.
- AI crawlers are allowed once indexing is on. Blocking only training crawlers is a one-line switch in `robots.txt.ts` (client decision).

## Needed before launch

- [ ] Client sign-off on pending claims (guarantees, 550+, logos, 8 vs 8–12 weeks, free Launch Plan).
- [ ] Legal entity for `meta.legalName` (is it LVK Holdings?), LinkedIn / X / email in `links`, `meta.xHandle`.
- [ ] Allow AI training crawlers, or only AI search? (default: allow)
- [ ] Designer: OG image 1200×630 (`meta.ogImage`), square logo ≥512px (`meta.logo`, currently the favicon), apple-touch-icon.
- [ ] Approved hero film + length → add VideoObject schema.

## After the domain is live

- [ ] Vercel Production: `PUBLIC_SITE_URL=https://www.gogalloping.com`, `PUBLIC_ALLOW_INDEXING=true`, redeploy.
- [ ] Google Search Console (DNS TXT) and Bing Webmaster Tools: verify, submit `/sitemap-index.xml`.
- [ ] Validate JSON-LD at validator.schema.org; run Lighthouse (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1).
- [ ] Same name and one-line description on LinkedIn, X, Behance; link back to the site.
- [ ] A few weeks later, ask ChatGPT, Claude, Perplexity and Google "What does Gallop Media do?" and fix what they get wrong.
