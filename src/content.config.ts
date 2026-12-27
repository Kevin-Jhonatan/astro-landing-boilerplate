import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
	schema: z.object({
		slug: z.string(),
		locale: z.enum(['en', 'es']).default('es'),
		title: z.string(),
		description: z.string(),
		publishedAt: z.coerce.date(),
		category: z.string(),
		author: z.string().default('Equipo My App'),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

export const collections = { blog };
