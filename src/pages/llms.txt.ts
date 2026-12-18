/**
 * /llms.txt (llmstxt.org): a plain-markdown brief for AI assistants and agents. Optional: Google Search ignores
 * it, but it is cheap and some agents read it. Built from the same data as the page, so it never says more than
 * the site; FAQs marked `pending` are left out until the client signs them off.
 */
import type { APIRoute } from 'astro';
import { absoluteUrl, meta } from '../data/site';
import { programme } from '../data/programme';
import { process as launchProcess } from '../data/process';
import { faqs } from '../data/faq';

export const GET: APIRoute = () => {
  const approved = faqs.filter((f) => !f.pending);
  const body = `# ${meta.name}

> ${meta.description}

${programme.answer}

${launchProcess.answer}

## Key pages

- [Home](${absoluteUrl('/')}): what ${meta.name} does, how a launch works, and how to book a call
- [Launch programme](${absoluteUrl('/#programme')}): what one team does for a launch
- [How a launch works](${absoluteUrl('/#process')}): the four phases, Plan, Build, Launch and Grow
- [Questions](${absoluteUrl('/#faq')}): cost, timing, fit and ownership
- [Contact](${absoluteUrl('/contact/')}): tell ${meta.name} about your launch

## Questions

${approved.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
