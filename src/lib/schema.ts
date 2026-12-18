/**
 * JSON-LD (schema.org) builders. Every value comes from the data files that also render the page, so structured
 * data only says what visitors can read. Entities link to each other by @id inside one @graph per page.
 *
 * Left out until the client confirms them: legal name, address, phone, social profiles (data/site.ts links),
 * ratings and reviews, and VideoObject for the hero film (add once the approved film and its length exist).
 */
import { absoluteUrl, footer, links, meta } from '../data/site';
import { programme, capabilities } from '../data/programme';
import type { Faq } from '../data/faq';

type Node = Record<string, unknown>;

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

export const graph = (...nodes: Node[]): Node => ({ '@context': 'https://schema.org', '@graph': nodes });
