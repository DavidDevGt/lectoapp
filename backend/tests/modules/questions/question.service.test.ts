import { describe, it, expect, beforeEach, vi } from 'vitest';
import { QuestionService } from '../../../src/modules/questions/question.service';
import { NotFoundError, ValidationError } from '../../../src/shared/errors';
import { PrismaMockClient } from '../../helpers/prisma-mock';

describe('QuestionService', () => {
  let service: QuestionService;
  let prismaMock: PrismaMockClient;

  beforeEach(() => {
    prismaMock = {
      reading: { findFirst: vi.fn(), update: vi.fn() },
      question: {
        findFirst: vi.fn(),
        findMany: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
        updateMany: vi.fn(),
        delete: vi.fn(),
      },
    };
    (prismaMock as unknown as Record<string, unknown>).$transaction = vi.fn((operations: Promise<unknown>[]) =>
      Promise.all(operations),
    );
    service = new QuestionService(prismaMock);
  });

  describe('delete', () => {
    it('should delete the question and touch the reading updatedAt so offline apps see the change', async () => {
      prismaMock.question.findFirst.mockResolvedValue({ id: 'q1' });

      await service.delete('reading-1', 'q1');

      expect(prismaMock.question.delete).toHaveBeenCalledWith({ where: { id: 'q1' } });
      expect(prismaMock.reading.update).toHaveBeenCalledWith({
        where: { id: 'reading-1' },
        data: { updatedAt: expect.any(Date) },
      });
    });

    it('should throw NotFoundError and write nothing when the question does not belong to the reading', async () => {
      prismaMock.question.findFirst.mockResolvedValue(null);

      await expect(service.delete('reading-1', 'missing')).rejects.toThrow(NotFoundError);
      expect(prismaMock.question.delete).not.toHaveBeenCalled();
      expect(prismaMock.reading.update).not.toHaveBeenCalled();
    });
  });

  describe('delete (renumeración)', () => {
    it('should close the gap by shifting down every later question of the same reading', async () => {
      prismaMock.question.findFirst.mockResolvedValue({ id: 'q2', order: 2 });

      await service.delete('reading-1', 'q2');

      expect(prismaMock.question.updateMany).toHaveBeenCalledWith({
        where: { readingId: 'reading-1', order: { gt: 2 } },
        data: { order: { decrement: 1 } },
      });
    });

    it('should not renumber anything when the question is not found', async () => {
      prismaMock.question.findFirst.mockResolvedValue(null);

      await expect(service.delete('reading-1', 'missing')).rejects.toThrow(NotFoundError);
      expect(prismaMock.question.updateMany).not.toHaveBeenCalled();
    });
  });

  describe('approve', () => {
    it('should throw ValidationError when the question is already APPROVED', async () => {
      prismaMock.question.findFirst.mockResolvedValue({ id: 'q1', status: 'APPROVED' });

      await expect(service.approve('reading-1', 'q1')).rejects.toThrow(ValidationError);
      expect(prismaMock.question.update).not.toHaveBeenCalled();
    });

    it('should approve a DRAFT question', async () => {
      prismaMock.question.findFirst.mockResolvedValue({ id: 'q1', status: 'DRAFT' });
      prismaMock.question.update.mockResolvedValue({ id: 'q1', status: 'APPROVED' });

      const result = await service.approve('reading-1', 'q1');

      expect(prismaMock.question.update).toHaveBeenCalledWith({
        where: { id: 'q1' },
        data: { status: 'APPROVED' },
      });
      expect(result.status).toBe('APPROVED');
    });

    it('should throw NotFoundError when the question does not belong to the reading', async () => {
      prismaMock.question.findFirst.mockResolvedValue(null);

      await expect(service.approve('reading-1', 'q999')).rejects.toThrow(NotFoundError);
    });
  });

  describe('create', () => {
    it('should throw NotFoundError when the reading does not exist', async () => {
      prismaMock.reading.findFirst.mockResolvedValue(null);

      await expect(
        service.create('missing-reading', {
          statement: '¿Pregunta?',
          type: 'MULTIPLE_CHOICE',
          options: [
            { id: 'a', text: 'A' },
            { id: 'b', text: 'B' },
            { id: 'c', text: 'C' },
            { id: 'd', text: 'D' },
          ],
          correctAnswer: 'a',
        }),
      ).rejects.toThrow(NotFoundError);
    });

    it('should create a question with status APPROVED and isAiGenerated false', async () => {
      prismaMock.reading.findFirst.mockResolvedValue({ id: 'reading-1' });
      prismaMock.question.create.mockResolvedValue({ id: 'q1' });

      await service.create('reading-1', {
        statement: '¿Pregunta?',
        type: 'MULTIPLE_CHOICE',
        options: [
          { id: 'a', text: 'A' },
          { id: 'b', text: 'B' },
          { id: 'c', text: 'C' },
          { id: 'd', text: 'D' },
        ],
        correctAnswer: 'a',
      });

      expect(prismaMock.question.create).toHaveBeenCalledWith({
        data: expect.objectContaining({ isAiGenerated: false, status: 'APPROVED' }),
      });
    });

    const validInput = {
      statement: '¿Pregunta?',
      type: 'MULTIPLE_CHOICE' as const,
      options: [
        { id: 'a', text: 'A' },
        { id: 'b', text: 'B' },
        { id: 'c', text: 'C' },
        { id: 'd', text: 'D' },
      ],
      correctAnswer: 'a',
    };

    it('should number the first question of a reading as 1', async () => {
      prismaMock.reading.findFirst.mockResolvedValue({ id: 'reading-1' });
      prismaMock.question.findFirst.mockResolvedValue(null);
      prismaMock.question.create.mockResolvedValue({ id: 'q1' });

      await service.create('reading-1', validInput);

      expect(prismaMock.question.create).toHaveBeenCalledWith({
        data: expect.objectContaining({ order: 1 }),
      });
    });

    it('should append after the highest existing order when none is given', async () => {
      prismaMock.reading.findFirst.mockResolvedValue({ id: 'reading-1' });
      prismaMock.question.findFirst.mockResolvedValue({ order: 4 });
      prismaMock.question.create.mockResolvedValue({ id: 'q5' });

      await service.create('reading-1', validInput);

      expect(prismaMock.question.findFirst).toHaveBeenCalledWith({
        where: { readingId: 'reading-1' },
        orderBy: { order: 'desc' },
        select: { order: true },
      });
      expect(prismaMock.question.create).toHaveBeenCalledWith({
        data: expect.objectContaining({ order: 5 }),
      });
    });

    it('should respect an explicit order', async () => {
      prismaMock.reading.findFirst.mockResolvedValue({ id: 'reading-1' });
      prismaMock.question.create.mockResolvedValue({ id: 'q1' });

      await service.create('reading-1', { ...validInput, order: 2 });

      expect(prismaMock.question.create).toHaveBeenCalledWith({
        data: expect.objectContaining({ order: 2 }),
      });
    });

    it('should strip HTML tags from statement, explanation and option text', async () => {
      prismaMock.reading.findFirst.mockResolvedValue({ id: 'reading-1' });
      prismaMock.question.create.mockResolvedValue({ id: 'q1' });

      await service.create('reading-1', {
        statement: '<b>¿Qué</b> pasó?',
        type: 'MULTIPLE_CHOICE',
        options: [
          { id: 'a', text: '<script>alert(1)</script>A' },
          { id: 'b', text: 'B' },
          { id: 'c', text: 'C' },
          { id: 'd', text: 'D' },
        ],
        correctAnswer: 'a',
        explanation: '<i>Porque</i> sí',
      });

      expect(prismaMock.question.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          statement: '¿Qué pasó?',
          explanation: 'Porque sí',
          options: [
            { id: 'a', text: 'A' },
            { id: 'b', text: 'B' },
            { id: 'c', text: 'C' },
            { id: 'd', text: 'D' },
          ],
        }),
      });
    });
  });

  describe('update', () => {
    it('should strip HTML tags from statement/explanation/options when present', async () => {
      prismaMock.question.findFirst.mockResolvedValue({ id: 'q1', readingId: 'reading-1' });
      prismaMock.question.update.mockResolvedValue({ id: 'q1' });

      await service.update('reading-1', 'q1', {
        statement: '<b>Nuevo</b> enunciado',
      });

      expect(prismaMock.question.update).toHaveBeenCalledWith({
        where: { id: 'q1' },
        data: expect.objectContaining({ statement: 'Nuevo enunciado' }),
      });
    });

    it('should not touch statement/explanation/options when absent from the payload', async () => {
      prismaMock.question.findFirst.mockResolvedValue({ id: 'q1', readingId: 'reading-1' });
      prismaMock.question.update.mockResolvedValue({ id: 'q1' });

      await service.update('reading-1', 'q1', { order: 3 });

      expect(prismaMock.question.update).toHaveBeenCalledWith({
        where: { id: 'q1' },
        data: { order: 3 },
      });
    });
  });
});
