import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { Tags } from "./types/tags";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    published: z.boolean().optional().default(true),
    tags: z.array(z.enum(Tags)).optional(),
    author: z.string().default("Jorge Baumann"),
    authorImage: z.string().optional(),
    type: z.enum(["blog", "css-art"]).default("blog"),
    ogImage: z.string().optional(),
    relatedPosts: z.array(z.string()).optional(),
    // Styles the first paragraph of the post as a highlighted intro.
    intro: z.boolean().default(false),
  }),
});

const talks = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/talks" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    description: z.string().optional(),
    type: z
      .enum(["conferencia", "podcast", "artículo", "meetup", "curso", "social"])
      .default("conferencia"),
    event: z.string(),
    links: z
      .array(
        z.object({
          title: z.string(),
          url: z.url(),
          // YouTube videos only: without it there is no VideoObject. Quote it.
          uploadDate: z.iso.datetime({ offset: true }).optional(),
        }),
      )
      .optional(),
  }),
});

export const collections = {
  blog,
  talks,
};
