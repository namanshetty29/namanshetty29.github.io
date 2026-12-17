import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    order: z.number(),
    code: z.string(), // mission code shown on cards, e.g. "01"
    title: z.string(),
    short: z.string(),
    card: z.string().optional(), // shorter text for the home page card; falls back to `short`
    cover: z.string().optional(), // card and flight-map picture (path under /public); falls back to the first photo
    resume: z.string().optional(), // crisp one-liner for the CV; falls back to `short`
    period: z.string(),
    context: z.string(), // where / for whom
    status: z.enum(['complete', 'in-progress', 'exploratory']),
    featured: z.boolean().default(false),
    tags: z.array(z.string()),
    metrics: z
      .array(z.object({ label: z.string(), value: z.string(), note: z.string().optional() }))
      .default([]),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    // Figures: give `src` (path under /public) when you have the image; leave it out to show a placeholder slot.
    figures: z
      .array(z.object({ caption: z.string(), src: z.string().optional(), alt: z.string().optional(), wide: z.boolean().optional() }))
      .default([]),
  }),
});

export const collections = { projects };
