/**
 * JSON-LD (schema.org) builders. Every value comes from the data files that also render the page, so structured
 * data only says what visitors can read. Entities link to each other by @id inside one @graph per page.
 *
 * Left out until the client confirms them: legal name, address, phone, social profiles (data/site.ts links),
 * ratings and reviews, and VideoObject for the hero film (add once the approved film and its length exist).
 */
import type { CollectionEntry } from 'astro:content';
import { absoluteUrl, footer, links, meta } from '../data/site';
import { programme, capabilities } from '../data/programme';
import type { Faq } from '../data/faq';

export type Node = Record<string, unknown>;

const ORG_ID = absoluteUrl('/#organization');
const WEBSITE_ID = absoluteUrl('/#website');

export function organizationSchema(): Node {
  const sameAs = [links.linkedIn, links.x].filter(Boolean);
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: meta.name,
    url: absoluteUrl('/'),
    logo: { '@type': 'ImageObject', url: absoluteUrl(meta.logo) },
    description: meta.description,
    slogan: footer.profile,
    legalName: meta.legalName || undefined, // undefined keys are dropped by JSON.stringify
    email: links.email || undefined,
    sameAs: sameAs.length ? sameAs : undefined,
    knowsAbout: ['Product launches', 'Consumer technology', 'Robotics', 'Physical AI', 'Launch films', 'CGI', 'Creator and influencer distribution', 'Launch events and trade shows'],
  };
}

export function websiteSchema(): Node {
  return { '@type': 'WebSite', '@id': WEBSITE_ID, url: absoluteUrl('/'), name: meta.name, description: meta.description, inLanguage: meta.locale, publisher: { '@id': ORG_ID } };
}

export function webPageSchema(opts: { path: string; title: string; description: string; type?: string }): Node {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': absoluteUrl(opts.path) + '#webpage',
    url: absoluteUrl(opts.path),
    name: opts.title,
    description: opts.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: meta.locale,
  };
}

/** The launch programme, from the "What does Gallop Media do for a launch?" block and its capability table. */
export function launchServiceSchema(): Node {
  return {
    '@type': 'Service',
    '@id': absoluteUrl('/#launch-service'),
    name: 'Product launch programme',
    serviceType: 'Product launch',
    provider: { '@id': ORG_ID },
    description: programme.answer,
    audience: { '@type': 'BusinessAudience', audienceType: 'Funded consumer technology, robotics, physical-AI and commercial space hardware companies entering a new market' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'What Gallop Media does',
      itemListElement: capabilities.map(([action]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: action } })),
    },
  };
}

/** Google no longer shows FAQ rich results (May 2026); the markup stays valid and other engines may use it. */
export function faqPageSchema(items: Faq[]): Node {
  return {
    '@type': 'FAQPage',
    '@id': absoluteUrl('/#faq'),
    mainEntity: items.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  };
}

type PostData = CollectionEntry<'blog'>['data'];
type AuthorData = CollectionEntry<'authors'>['data'];

const personId = (id: string) => absoluteUrl(`/blog#author-${id}`);

/** A post's author. `sameAs` holds only the profile confirmed in src/data/authors.json. */
export function personSchema(id: string, author: AuthorData): Node {
  return {
    '@type': 'Person',
    '@id': personId(id),
    name: author.name,
    jobTitle: author.role,
    description: author.bio,
    worksFor: { '@id': ORG_ID },
    url: author.url,
    sameAs: author.url ? [author.url] : undefined,
  };
}

export function blogPostingSchema(path: string, post: PostData): Node {
  const { heroImage } = post;
  return {
    '@type': 'BlogPosting',
    '@id': absoluteUrl(path) + '#post',
    headline: post.title,
    description: post.description,
    datePublished: post.pubDate.toISOString(),
    dateModified: (post.updatedDate ?? post.pubDate).toISOString(),
    author: { '@id': personId(post.author.id) },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@id': absoluteUrl(path) + '#webpage' },
    url: absoluteUrl(path),
    image: heroImage && { '@type': 'ImageObject', url: absoluteUrl(heroImage.src), width: heroImage.width, height: heroImage.height },
    keywords: post.tags.length ? post.tags.join(', ') : undefined,
    isBasedOn: post.sourceUrl,
    inLanguage: meta.locale,
  };
}

/** Must match the breadcrumbs shown on the page. */
export function breadcrumbSchema(path: string, crumbs: { name: string; path: string }[]): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': absoluteUrl(path) + '#breadcrumbs',
    itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, name: crumb.name, item: absoluteUrl(crumb.path) })),
  };
}

export const graph = (...nodes: Node[]): Node => ({ '@context': 'https://schema.org', '@graph': nodes });
