import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const common = {
  title: z.string(),
  /** Search-result title, 50–60 chars. Falls back to `title`. */
  seoTitle: z.string().optional(),
  /** Meta description, 150–160 chars, Greek. */
  description: z.string(),
  published: z.coerce.date(),
  updated: z.coerce.date(),
  /** Date the doctor last reviewed the medical content. */
  reviewed: z.coerce.date().optional(),
  legacyUrl: z.string(),
};

const articles = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/articles" }),
  schema: ({ image }) =>
    z.object({
      ...common,
      category: z.enum(["Βελονισμός", "Κάπνισμα", "Παχυσαρκία", "Ιστορία", "Κινεζική Ιατρική"]),
      order: z.number(),
      /** Lead image used for cards and Open Graph. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

const hubs = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/hubs" }),
  schema: ({ image }) =>
    z.object({
      ...common,
      /** Short line under the H1. */
      lead: z.string().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

export const collections = { articles, hubs };
