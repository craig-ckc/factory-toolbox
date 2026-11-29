import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

export const collections = {
  playbooks: defineCollection({
    loader: glob({ base: './playbooks', pattern: '*.md' }),
    schema: z.object({
      name: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
      title: z.string().min(1),
      description: z.string().min(1),
      category: z.string().min(1),
      version: z.string().min(1),
      order: z.number().int(),
      resources: z.array(z.object({
        title: z.string().min(1),
        path: z.string().regex(/^\.\.\/resources\/[a-z0-9-]+\.md$/),
      })).default([]),
    }),
  }),
}
