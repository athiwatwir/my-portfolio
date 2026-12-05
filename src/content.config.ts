import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const localizedText = z.object({
  title: z.string(),
  category: z.string(),
  summary: z.string(),
  overview: z.string(),
  features: z.array(z.string()),
});

const projects = defineCollection({
  loader: file('./src/content/projects-data.json'),
  schema: z.object({
    slug: z.string(),
    featured: z.boolean().default(true),
    order: z.number(),
    technologies: z.array(z.string()).default([]),
    thumbnail: z.string(),
    gallery: z.array(z.string()).default([]),
    liveUrl: z.string().url().optional(),
    githubUrl: z.string().url().optional(),
    en: localizedText,
    th: localizedText,
  }),
});

export const collections = { projects };
