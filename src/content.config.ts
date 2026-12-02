import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Foundation news: one Markdown file per item in src/content/news/.
 * Shown on the News page, newest first.
 */
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['en', 'de']).default('en'),
    /** Optional image shown above the text, e.g. /images/news/my-photo.jpg */
    image: z.string().optional(),
    /** Set to true to keep a draft out of the build. */
    draft: z.boolean().default(false),
  }),
});

/**
 * Subpages: src/content/pages/<slug>.md, where <slug> matches an entry
 * in `subpages` in src/data/site.ts. Missing files render a placeholder.
 */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string().optional(),
    /** Second heading under the title (with the small figure above it). */
    subtitle: z.string().optional(),
    /**
     * "sections": the body brings its own full-width <div class="container">
     * sections (e.g. a white and a grey band) and the title is part of the body.
     */
    layout: z.enum(['default', 'sections']).default('default'),
    /** Show the "Top" button at the end of the page. */
    topButton: z.boolean().default(false),
    /** Hide the page title (the live Contact page has none). */
    hideTitle: z.boolean().default(false),
  }),
});

/**
 * Governing Body: src/content/board.yaml. One entry per person; the page and
 * each person's profile page (/werner-herzog-stiftung-organe-<id>/) are built from it.
 */
const board = defineCollection({
  loader: file('src/content/board.yaml'),
  schema: z.object({
    name: z.string(),
    role: z.string().optional(),
    group: z.enum(['chair', 'trustees', 'executive']),
    order: z.number(),
    photo: z.string(),
    /** Link the name somewhere else instead of a profile page (e.g. the Founder page). */
    link: z.string().optional(),
  }),
});

/**
 * Werner Herzog Film Award: one file per year in src/content/awards/<year>.md.
 * The frontmatter feeds the list on the Award page; the Markdown body is the
 * year's own page (/werner-herzog-stiftung-filmpreis-<year>/).
 */
const awards = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/awards' }),
  schema: z.object({
    year: z.number().int(),
    /** Short text on the Award page. Simple HTML such as <br> is allowed. */
    summary: z.string(),
    images: z
      .array(z.object({ src: z.string(), caption: z.string().optional() }))
      .default([]),
  }),
});

export const collections = { news, pages, awards, board };
