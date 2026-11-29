import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

const playbooks = defineCollection({
  loader: glob({ pattern: '*.md', base: './playbooks' }),
  schema: z.object({
    name: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string(),
    description: z.string(),
    category: z.string(),
    version: z.string(),
    order: z.number().int(),
    resources: z.array(z.object({
      title: z.string(),
      path: z.string().regex(/^\.\.\/resources\/[a-z0-9-]+\.md$/),
    })).default([]),
  }),
})

export const collections = { playbooks }
