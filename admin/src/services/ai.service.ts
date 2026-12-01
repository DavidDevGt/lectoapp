import { apiRequest } from './api-client';
import { AdminQuestion, QuestionType } from '../types/api';

export const aiService = {
  /** Una llamada genera un solo tipo de pregunta; el verdadero/falso se pide aparte. */
  generateQuestions: (readingId: string, count = 5, type: QuestionType = 'MULTIPLE_CHOICE') =>
    apiRequest<AdminQuestion[]>('/ai/generate', {
      method: 'POST',
      body: { readingId, count, type },
    }),
};
