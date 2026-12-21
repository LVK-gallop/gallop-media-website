import { getCollection, type CollectionEntry } from 'astro:content';
import { meta } from '../data/site';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. Drafts are included only in `astro dev`. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** True once at least one post is live (any post in `astro dev`). The blog's pages and links depend on it. */
export const hasPosts = async () => (await getPosts()).length > 0;

/** Whole minutes at roughly 220 words a minute, never less than one. */
export function readingTime(body = ''): number {
  const words = body.replace(/[#*_>`\\[\]()-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const formatDate = (d: Date) => dateFormat.format(d);

/** Absolute URL on this site, from a root-relative path. */
export const siteUrl = (path: string) => new URL(path, meta.url).href;
