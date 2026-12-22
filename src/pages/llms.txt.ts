/**
 * /llms.txt (llmstxt.org): a plain-markdown brief for AI assistants and agents. Optional: Google Search ignores
 * it, but it is cheap and some agents read it. Built from the same data as the pages, so it never says more than
 * the site. Copy the client hasn't signed off stays out: FAQs marked `pending`, and the programme and process
 * answers, which state "8 to 12 weeks" (add them back once that is approved).
 */
import type { APIRoute } from 'astro';
import { absoluteUrl, bookCta, bookingPage, meta } from '../data/site';
import { blogCopy } from '../data/blog';
import { bookingCopy } from '../data/booking';
import { faqs } from '../data/faq';
import { getPosts } from '../lib/blog';

export const GET: APIRoute = async () => {
  const approved = faqs.filter((f) => !f.pending);
  const posts = await getPosts();
  const link = (name: string, path: string, about: string) => `- [${name}](${absoluteUrl(path)}): ${about}`;

  const pages = [
    link('Home', '/', `what ${meta.name} does, how a launch works, case studies and questions`),
    link(bookCta, bookingPage, bookingCopy.pageDescription),
    ...(posts.length ? [link(blogCopy.title, '/blog', blogCopy.pageDescription)] : []),
  ];
  const sections = [
    `# ${meta.name}`,
    `> ${meta.description}`,
    `## Key pages\n\n${pages.join('\n')}`,
    ...(posts.length ? [`## Blog posts\n\n${posts.map((p) => link(p.data.title, `/blog/${p.id}`, p.data.description)).join('\n')}`] : []),
    `## Questions\n\n${approved.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n')}`,
  ];
  return new Response(sections.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
