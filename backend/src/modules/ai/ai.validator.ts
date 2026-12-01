import { z } from 'zod';

export const generateQuestionsSchema = z.object({
  readingId: z.string().min(1, 'El ID de la lectura es requerido'),
  count: z.number().int().min(1).max(10).default(5),
  // Una llamada genera un solo tipo; el verdadero/falso se pide aparte.
  type: z.enum(['MULTIPLE_CHOICE', 'TRUE_FALSE']).default('MULTIPLE_CHOICE'),
});

export type GenerateQuestionsInput = z.infer<typeof generateQuestionsSchema>;
