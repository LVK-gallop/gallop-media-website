import rss from '@astrojs/rss';
import { blogCopy } from '../../data/blog';
import { meta } from '../../data/site';
import { getPosts } from '../../lib/blog';

// Production builds leave drafts out of the feed, as they do the pages.
export async function GET() {
  const posts = await getPosts();
  return rss({
    title: blogCopy.pageTitle,
    description: blogCopy.pageDescription,
    site: meta.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
      categories: post.data.tags,
    })),
    customData: '<language>en</language>',
  });
}
