// Content collections. Blog posts live in src/content/blog/*.md; authors in src/data/authors.json.
import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const authors = defineCollection({
  loader: file('src/data/authors.json'),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    bio: z.string().optional(),
    url: z.url().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        /** Shorter title for the browser tab and search results. The page still shows `title`. */
        seoTitle: z.string().optional(),
        description: z.string(),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        author: reference('authors'),
        tags: z.array(z.string()).default([]),
        heroImage: image().optional(),
        /** Alt text for heroImage, kept from the original post. Empty string = decorative. */
        heroImageAlt: z.string().optional(),
        /** Where search engines should send credit. Set it to the original URL for imported posts. */
        canonicalUrl: z.url().optional(),
        /** Shows an "Originally published on {sourceName}" link. */
        sourceUrl: z.url().optional(),
        sourceName: z.string().optional(),
        /** Drafts show in `astro dev` but are left out of production builds and the RSS feed. */
        draft: z.boolean().default(false),
      })
      .refine((d) => !d.heroImage || d.heroImageAlt !== undefined, {
        message: 'heroImage needs heroImageAlt (use "" only if the image is decorative).',
        path: ['heroImageAlt'],
      })
      .refine((d) => !d.sourceUrl === !d.sourceName, {
        message: 'Set sourceUrl and sourceName together.',
        path: ['sourceName'],
      }),
});

export const collections = { authors, blog };
