import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    repo: z.string().url().optional(),
    live: z.string().url().optional(),
    image: z.string().optional(),
    screenshots: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    status: z.enum(['shipped', 'in-progress', 'planned']).default('shipped'),
  }),
});

export const collections = { projects };
