import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Basic format check for donation wallet addresses, so a typo fails the build instead of going live. */
function addressLooksValid(network: string, address: string): boolean {
  const a = address.trim();
  if (network === 'Bitcoin') return /^(bc1[02-9ac-hj-np-z]{11,71}|[13][1-9A-HJ-NP-Za-km-z]{25,34})$/.test(a);
  if (network === 'Solana') return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(a);
  return /^0x[0-9a-fA-F]{40}$/.test(a); // EVM networks
}

/**
 * Foundation news: one Markdown file per item in src/content/news/.
 * Shown on the News page, newest `date` first. The date only sets the order;
 * the visible heading is `label`.
 */
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    /** Bold heading, e.g. "December 2026" or "Award 2026". */
    label: z.string(),
    /** Line directly under the heading. */
    subtitle: z.string().optional(),
    date: z.coerce.date(),
    /** Link for the "more" button (internal path or full URL). */
    more: z.string().optional(),
    moreLabel: z.string().default('more'),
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
    /**
     * Donation page only. Every field is optional: whatever is left empty
     * is not shown on the page.
     */
    donation: z
      .object({
        /**
         * Show options whose details are still missing, with placeholders
         * ("will be added soon"). Set to false to hide them (e.g. at launch).
         */
        showPlaceholders: z.boolean().default(true),
        // Bank transfer
        accountHolder: z.string().optional(),
        iban: z.string().optional(),
        bic: z.string().optional(),
        bank: z.string().optional(),
        reference: z.string().optional(),
        /** Credit card: link to a hosted payment page (Stripe Payment Link, PayPal, betterplace …). */
        cardUrl: z.string().url().or(z.literal('')).optional(),
        cardLabel: z.string().default('Donate by credit card'),
        /** Cash: where and when cash donations are accepted (HTML allowed). */
        cash: z.string().optional(),
        /** Crypto wallets of the Foundation. Only entries with an address are shown. */
        crypto: z
          .array(
            z
              .object({
                currency: z.string(), // e.g. "BTC", "ETH", "USDC"
                network: z.enum(['Bitcoin', 'Ethereum', 'Polygon', 'Base', 'Arbitrum', 'BNB Smart Chain', 'Solana']),
                address: z.string().default(''),
              })
              .refine((w) => !w.address || addressLooksValid(w.network, w.address), {
                message: 'This address does not look like a valid address for the chosen network. Check it character by character.',
              }),
          )
          .default([]),
      })
      .optional(),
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
