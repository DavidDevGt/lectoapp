import { describe, it, expect } from 'vitest';
import { generateQuestionsSchema } from '../../../src/modules/ai/ai.validator';

describe('generateQuestionsSchema', () => {
  it('should default to 5 questions of type MULTIPLE_CHOICE', () => {
    const result = generateQuestionsSchema.parse({ readingId: 'r1' });

    expect(result).toEqual({ readingId: 'r1', count: 5, type: 'MULTIPLE_CHOICE' });
  });

  it('should accept TRUE_FALSE as the requested type', () => {
    expect(generateQuestionsSchema.parse({ readingId: 'r1', type: 'TRUE_FALSE' }).type).toBe('TRUE_FALSE');
  });

  it('should reject an unknown question type', () => {
    expect(generateQuestionsSchema.safeParse({ readingId: 'r1', type: 'ESSAY' }).success).toBe(false);
  });
});
