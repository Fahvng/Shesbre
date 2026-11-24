import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faq = z.array(z.object({ q: z.string(), a: z.string() })).default([]);

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    caseNumber: z.number(),
    person: z.string(),               // first name / alias of the person who wrote in
    claimed: z.string(),              // who the profile claimed to be
    summary: z.string(),              // one or two sentences, used for search results
    youtubeId: z.string(),
    date: z.coerce.date(),
    scamType: z.string(),
    redFlags: z.array(z.string()).default([]),
    faq,
    draft: z.boolean().default(false),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    answer: z.string(),               // the short, direct answer shown first (great for Google + AI answers)
    description: z.string(),
    updated: z.coerce.date(),
    faq,
    draft: z.boolean().default(false),
  }),
});

export const collections = { cases, guides };
