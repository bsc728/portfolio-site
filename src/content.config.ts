import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per case study in src/content/work/.
// The file name is the URL: src/content/work/moendisposal.md -> /work/moendisposal/
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    year: z.string(),
    timeframe: z.string().optional(),
    tools: z.string().optional(),
    category: z.string().optional(),
    accent: z.string().default('#e87a35'), // colour used for the title on project cards
    cover: z.string().optional(), // image shown on the projects list
    hero: z
      .object({
        youtube: z.string().optional(), // YouTube video id
        video: z.string().optional(), // path to an .mp4 in public/
        image: z.string().optional(),
      })
      .optional(),
    overview: z.string().optional(),
    approach: z.string().optional(),
    listed: z.boolean().default(true), // show on the /projects page?
    order: z.number().default(99), // position on the /projects page
  }),
});

export const collections = { work };
