import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { services } from './data/site';

const service = z.enum(services);
const lang = z.enum(['sk', 'en']);

const studies = defineCollection({
  loader: glob({ base: './src/content/studies', pattern: '**/[^_]*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    h1: z.string().optional(),
    description: z.string().max(170),
    lang,
    translationKey: z.string(),
    client: z.string().optional(),
    industry: z.string(),
    service,
    problem: z.string(),
    whatWeDid: z.string(),
    result: z.object({ value: z.string(), label: z.string(), points: z.array(z.string()).optional() }),
    timeline: z.array(z.object({ label: z.string(), duration: z.string() })),
    technologies: z.array(z.string()),
    quote: z.object({ text: z.string(), author: z.string(), role: z.string().optional() }).optional(),
    consent: z.boolean(),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/[^_]*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    lang,
    translationKey: z.string(),
    service,
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

const servicePages = defineCollection({
  loader: glob({ base: './src/content/services', pattern: '**/[^_]*.{md,mdx}' }),
  schema: z.object({
    service,
    lang,
    translationKey: z.string(),
    title: z.string().max(60),
    description: z.string().max(160),
    h1: z.string(),
    intro: z.string(),
    faq: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .min(4)
      .max(6),
    draft: z.boolean().default(false),
  }),
});

export const collections = { studies, blog, services: servicePages };
