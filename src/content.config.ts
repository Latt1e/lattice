import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { essayFrontmatterSchema, noteFrontmatterSchema, talkFrontmatterSchema } from './lib/content-schema';

const essays = defineCollection({
  loader: glob({ base: './src/content/essays', pattern: '**/*.{md,mdx}' }),
  schema: essayFrontmatterSchema,
});

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
  schema: noteFrontmatterSchema,
});

const talks = defineCollection({
  loader: glob({ base: './src/content/talks', pattern: '**/*.{md,mdx}' }),
  schema: talkFrontmatterSchema,
});

export const collections = { essays, notes, talks };
