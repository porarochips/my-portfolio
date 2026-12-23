import { z } from 'zod'
import { defineCollection, defineConfig, defaultSchema, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Projects',
      schema: defaultSchema.extend({
        category: z.string().min(1),
        liveUrl: fields.url().optional(),
        repoUrl: fields.url().optional(),
        videoUrl: fields.url().optional(),
      }),
    }),
  },
})
