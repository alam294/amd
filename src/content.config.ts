import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    slug: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum([
      'السباحة',
      'الكاراتيه',
      'كرة القدم',
      'الجمباز واللياقة',
      'نصائح للأهالي',
      'أخبار الأكاديمية',
    ]),
    tags: z.array(z.string()),
    cover: z.string(),
    coverAlt: z.string(),
    author: z.string().default('فريق أكاديمية عالم المواهب'),
    readingTime: z.string(),
    featured: z.boolean().default(false),
    relatedPrograms: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
