import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const text = z.string().default('');
const pic = z.object({ src: text, alt: text, caption: text });

const section = z.discriminatedUnion('type', [
  z.object({ type: z.literal('text'), heading: text, body: text }),
  z.object({ type: z.literal('contribution'), heading: text, body: text }),
  z.object({ type: z.literal('image'), image: text, alt: text, caption: text }),
  z.object({ type: z.literal('gallery'), images: z.array(pic).default([]) }),
  z.object({ type: z.literal('video'), url: text, caption: text }),
]);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.yml', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    published: z.boolean().default(false),
    order: z.number().optional(),
    summary: text,
    cover: text,
    coverAlt: text,
    category: text,
    status: text,
    role: text,
    studio: text,
    teamSize: text,
    genre: text,
    startDate: text,
    endDate: text,
    engine: text,
    tools: z.array(z.string()).default([]),
    platforms: z.array(z.string()).default([]),
    links: z.array(z.object({ label: text, url: text })).default([]),
    playable: z.object({ heading: text, description: text, embed: text }).default({ heading: '', description: '', embed: '' }),
    sections: z.array(section).default([]),
  }),
});

const devlogs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/devlogs' }),
  schema: z.object({
    title: z.string(),
    published: z.boolean().default(false),
    date: z.coerce.date(),
    project: text,
    excerpt: text,
    tags: z.array(z.string()).default([]),
    images: z.array(pic).default([]),
  }),
});

const categories = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/categories' }),
  schema: z.object({ name: z.string(), order: z.number().default(99) }),
});

export const collections = { projects, devlogs, categories };
