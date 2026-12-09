import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

export const collections = {
  internship: defineCollection({
    loader: glob({ base: './src/content/internship', pattern: '*.md' }),
    schema: z.object({
      title: z.string(),
      week: z.number().int().positive(),
      attachment: z.discriminatedUnion('kind', [
        z.object({ kind: z.literal('pdf'), file: z.string() }),
        z.object({
          kind: z.literal('image'),
          file: z.string(),
          alt: z.string(),
          width: z.number().int().positive(),
          height: z.number().int().positive(),
        }),
      ]).optional(),
    }),
  }),
};
