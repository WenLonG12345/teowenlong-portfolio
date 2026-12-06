import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
	loader: glob({ pattern: "**/[^_]*.md", base: "./content/blog" }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			date: z.coerce.date(),
			updated: z.coerce.date().optional(),
			description: z.string(),
			tags: z.array(z.string()).default([]),
			coverImage: image().optional(),
		}),
});

export const collections = { blog };
