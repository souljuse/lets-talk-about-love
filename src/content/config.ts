import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum([
      'Psicologia',
      'Neuroscienze',
      'Filosofia',
      'Sociologia',
      'Ricerca',
      'Nuove Teorie',
      'Sperimentazione',
      'Tecnologia',
      'Biologia',
      'Mindfulness',
    ]),
    readingTime: z.number(),
    image: z.string().optional(),
  }),
});

export const collections = { blog };
