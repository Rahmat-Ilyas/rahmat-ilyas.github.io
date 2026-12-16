import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const optionalString = z
  .string()
  .nullish()
  .transform((v) => (v && v.trim() ? v.trim() : undefined));

const optionalUrl = z
  .union([z.string().url(), z.literal('')])
  .nullish()
  .transform((v) => (v && v.trim() ? v.trim() : undefined));

const optionalDate = z
  .union([z.coerce.date(), z.literal('')])
  .nullish()
  .transform((v) => (v instanceof Date && !Number.isNaN(v.getTime()) ? v : undefined));

const epistemicLevelSchema = z.enum([
  'Established Expertise',
  'Practical Experience',
  'Learning',
  'Exploring',
  'Aspiring',
  'Perspective',
]);

const publicationStateSchema = z.enum([
  'private',
  'draft',
  'published',
  'archived',
]);

const initiatives = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/initiatives' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    lang: z.enum(['en', 'id']).default('en'),
    kind: z.enum(['project', 'experiment', 'case-study', 'research']),
    category: z.enum([
      'Software & Technology',
      'AI & Automation',
      'Infrastructure & Hardware',
      'Agriculture & Agribusiness',
      'Entrepreneurship & Business',
      'Independent Research',
      'Community & Social Impact',
      'Other Experiments',
    ]),
    status: z.enum([
      'Idea',
      'Exploring',
      'Planning',
      'Experimenting',
      'In Development',
      'Active',
      'Completed',
      'On Hold',
      'Archived',
    ]),
    publicationState: publicationStateSchema.default('draft'),
    epistemicLevel: epistemicLevelSchema,
    period: z.string(),
    updatedAt: z.coerce.date(),
    role: optionalString,
    organization: optionalString,
    coverImage: optionalString,
    coverImageAlt: optionalString,
    technologies: z.array(z.string()).default([]),
    relatedTopics: z.array(z.string()).default([]),
    relatedJournal: z.array(z.string()).default([]),
    evidence: z
      .array(
        z.object({
          label: z.string(),
          type: z.enum(['Metric', 'System', 'Repository', 'Documentation', 'Observation']),
          detail: z.string(),
          url: optionalUrl,
        })
      )
      .default([]),
    featured: z.boolean().default(false),
    placeholderNotice: optionalString,
  }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    lang: z.enum(['en', 'id']).default('en'),
    format: z.enum(['article', 'insight', 'learning-note', 'open-question']),
    category: z.enum([
      'Systems Thinking & Practical Execution',
      'Technology & Real-World Applications',
      'Agriculture & Agribusiness',
      'Entrepreneurship & Business',
      'Learning & Knowledge Communication',
      'Artificial Intelligence & Innovation',
      'Rural/Local Context & Technology',
      'Personal Growth & Reflections',
      'Decision Making',
      'Technology and Society',
    ]),
    publicationState: publicationStateSchema.default('draft'),
    epistemicLevel: epistemicLevelSchema.default('Perspective'),
    publishedAt: z.coerce.date(),
    updatedAt: optionalDate,
    coverImage: optionalString,
    coverImageAlt: optionalString,
    relatedTopics: z.array(z.string()).default([]),
    relatedInitiatives: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
  }),
});

export const collections = {
  initiatives,
  journal,
};
