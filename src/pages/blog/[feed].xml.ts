import rss from '@astrojs/rss';
import { blogCopy } from '../../data/blog';
import { absoluteUrl, meta } from '../../data/site';
import { getPosts, hasPosts } from '../../lib/blog';

// /blog/rss.xml. Production builds leave drafts out of the feed, as they do the pages, and skip the feed while it is empty.
export async function getStaticPaths() {
  return (await hasPosts()) ? [{ params: { feed: 'rss' } }] : [];
}

export async function GET() {
  const posts = await getPosts();
  return rss({
    title: blogCopy.pageTitle,
    description: blogCopy.pageDescription,
    site: meta.url,
    trailingSlash: false,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: absoluteUrl(`/blog/${post.id}`),
      categories: post.data.tags,
    })),
    customData: '<language>en</language>',
  });
}
