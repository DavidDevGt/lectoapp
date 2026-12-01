import { describe, expect, it } from 'vitest';
import { READINGS } from '../../prisma/seed/lecturas';
import { createQuestionSchema } from '../../src/modules/questions/question.validator';
import { createReadingSchema } from '../../src/modules/readings/reading.validator';
import { sanitizePlainText } from '../../src/shared/utils/sanitize-html';

const MIN_APPROVED_QUESTIONS_TO_PUBLISH = 5;

describe('contenido inicial (seed/lecturas)', () => {
  it('should have unique ids and a unique order within each progression level', () => {
    const ids = READINGS.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);

    const slots = READINGS.map((r) => `${r.progressionLevel}-${r.order}`);
    expect(new Set(slots).size).toBe(slots.length);
  });

  it('should cover the three comprehension levels in every progression level it includes', () => {
    const byProgression = new Map<string, Set<string>>();
    for (const r of READINGS) {
      const set = byProgression.get(r.progressionLevel) ?? new Set<string>();
      set.add(r.comprehensionLevel);
      byProgression.set(r.progressionLevel, set);
    }
    for (const levels of byProgression.values()) {
      expect([...levels].sort()).toEqual(['CRITICAL', 'INFERENTIAL', 'LITERAL']);
    }
  });

  describe.each(READINGS.map((r) => [r.title, r] as const))('%s', (_title, reading) => {
    it('should satisfy the reading validator', () => {
      const result = createReadingSchema.safeParse({
        title: reading.title,
        content: reading.content,
        comprehensionLevel: reading.comprehensionLevel,
        progressionLevel: reading.progressionLevel,
        estimatedTimeMin: reading.estimatedTimeMin,
      });
      expect(result.success).toBe(true);
    });

    it('should have enough questions to be published', () => {
      expect(reading.questions.length).toBeGreaterThanOrEqual(MIN_APPROVED_QUESTIONS_TO_PUBLISH);
    });

    it('should not be altered by the plain-text sanitizer', () => {
      expect(sanitizePlainText(reading.title)).toBe(reading.title);
      expect(sanitizePlainText(reading.content)).toBe(reading.content);
      for (const q of reading.questions) {
        expect(sanitizePlainText(q.statement)).toBe(q.statement);
        expect(sanitizePlainText(q.explanation)).toBe(q.explanation);
        for (const o of q.options) expect(sanitizePlainText(o.text)).toBe(o.text);
      }
    });

    it.each(reading.questions.map((q, i) => [i + 1, q] as const))(
      'question %i should satisfy the question validator',
      (_n, q) => {
        const result = createQuestionSchema.safeParse(q);
        expect(result.success).toBe(true);
        expect(q.explanation.length).toBeGreaterThan(0);
      },
    );

    it('should write true/false statements as assertions, not questions', () => {
      for (const q of reading.questions.filter((x) => x.type === 'TRUE_FALSE')) {
        expect(q.statement).not.toContain('?');
      }
    });

    it('should not repeat the same correct letter in all multiple-choice questions', () => {
      const letters = reading.questions
        .filter((q) => q.type === 'MULTIPLE_CHOICE')
        .map((q) => q.correctAnswer);
      expect(new Set(letters).size).toBeGreaterThan(1);
    });

    it('should mix true and false in the true/false questions when there are two', () => {
      const answers = reading.questions.filter((q) => q.type === 'TRUE_FALSE').map((q) => q.correctAnswer);
      if (answers.length >= 2) expect(new Set(answers).size).toBe(2);
    });
  });
});
