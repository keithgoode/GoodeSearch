import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const optionalStr = z
  .string()
  .transform((v) => (v.trim() === '' ? undefined : v.trim()))
  .optional();

const socialFields = {
  ogTitle: optionalStr,
  ogDescription: optionalStr,
  ogImage: optionalStr,
  ogImageAlt: optionalStr,
};

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/insights' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    category: z.string(),
    author: z.string().default('Keith Goode'),
    publishedDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    readingTime: z.string(),
    excerpt: z.string(),
    description: z.string(),
    ...socialFields,
    draft: z.boolean().default(false),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/legal' }),
  schema: z.object({
    title: z.string(),
    seoTitle: optionalStr,
    description: z.string(),
    effectiveDate: z.string(),
    lastUpdated: optionalStr,
    containerWidth: z.enum(['narrow', 'wide']).default('wide'),
    ...socialFields,
  }),
});

export const collections = { insights, legal };
