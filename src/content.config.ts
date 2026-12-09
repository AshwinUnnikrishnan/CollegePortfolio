import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

export const collections = {
  internship: defineCollection({
    loader: glob({ base: './src/content/internship', pattern: '*.md' }),
    schema: z.object({
      title: z.string(),
      week: z.number().int().positive(),
    }),
  }),
};
