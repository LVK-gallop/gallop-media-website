/**
 * robots.txt, generated so it follows PUBLIC_ALLOW_INDEXING. Off: block everything (previews, pre-launch).
 * On: allow all crawlers, including AI search crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot), so the
 * site can be cited in AI answers.
 */
import type { APIRoute } from 'astro';
import { ALLOW_INDEXING, absoluteUrl } from '../data/site';

// PENDING client decision: opt out of AI *training* while staying visible in AI search? Default: allow (best for GEO).
const BLOCK_AI_TRAINING = false;
const TRAINING_BOTS = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'meta-externalagent'];

export const GET: APIRoute = () => {
  const lines = ALLOW_INDEXING
    ? [
        'User-agent: *',
        'Allow: /',
        '',
        ...(BLOCK_AI_TRAINING ? TRAINING_BOTS.flatMap((bot) => [`User-agent: ${bot}`, 'Disallow: /', '']) : []),
        `Sitemap: ${absoluteUrl('/sitemap-index.xml')}`,
      ]
    : ['User-agent: *', 'Disallow: /'];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
