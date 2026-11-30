import { describe, it, expect, beforeEach, vi } from 'vitest';
import { SyncService } from '../../../src/modules/sync/sync.service';
import { syncContentQuerySchema } from '../../../src/modules/sync/sync.validator';
import { PrismaMockClient } from '../../helpers/prisma-mock';

const READING_ROW = {
  id: 'reading-1',
  title: 'El zorro',
  content: 'Había una vez...',
  comprehensionLevel: 'LITERAL',
  progressionLevel: 'BEGINNER',
  coverImageUrl: null,
  estimatedTimeMin: 5,
  order: 1,
  updatedAt: new Date('2026-11-01T10:00:00Z'),
  questions: [
    {
      id: 'q1',
      statement: '¿Quién?',
      type: 'MULTIPLE_CHOICE',
      options: [{ id: 'a', text: 'El zorro' }],
      order: 1,
      // Campos que NUNCA deben llegar al celular:
      correctAnswer: 'a',
      explanation: 'Porque sí',
    },
  ],
};

describe('SyncService.getContent', () => {
  let service: SyncService;
  let prismaMock: PrismaMockClient;

  beforeEach(() => {
    prismaMock = { reading: { findMany: vi.fn() } };
    service = new SyncService(prismaMock);
  });

  function mockReadings(published: { id: string }[], changed: unknown[]): void {
    prismaMock.reading.findMany.mockImplementation((args: { select?: unknown }) =>
      Promise.resolve(args.select ? published : changed),
    );
  }

  it('should never expose correctAnswer or explanation to the student', async () => {
    mockReadings([{ id: 'reading-1' }], [READING_ROW]);

    const result = await service.getContent({});

    const question = result.readings[0]?.questions[0];
    expect(question).toEqual({
      id: 'q1',
      statement: '¿Quién?',
      type: 'MULTIPLE_CHOICE',
      options: [{ id: 'a', text: 'El zorro' }],
      order: 1,
    });
    expect(JSON.stringify(result)).not.toContain('correctAnswer');
    expect(JSON.stringify(result)).not.toContain('Porque sí');
  });

  it('should list every published id even when nothing changed since the last sync', async () => {
    mockReadings([{ id: 'reading-1' }, { id: 'reading-2' }], []);

    const result = await service.getContent({ since: '2026-11-30T00:00:00.000Z' });

    expect(result.publishedIds).toEqual(['reading-1', 'reading-2']);
    expect(result.readings).toEqual([]);
  });

  it('should only fetch published, non-deleted readings with approved questions', async () => {
    mockReadings([], []);

    await service.getContent({});

    const [publishedCall, changedCall] = prismaMock.reading.findMany.mock.calls.map((c) => c[0]);
    expect(publishedCall.where).toEqual({ status: 'PUBLISHED', deletedAt: null });
    expect(changedCall.where.AND[0]).toEqual({ status: 'PUBLISHED', deletedAt: null });
    expect(changedCall.include.questions.where).toEqual({ status: 'APPROVED' });
  });

  it('should filter by reading or approved question updatedAt when since is given', async () => {
    mockReadings([], []);

    await service.getContent({ since: '2026-11-30T00:00:00.000Z' });

    const changedCall = prismaMock.reading.findMany.mock.calls[1]?.[0];
    const since = new Date('2026-11-30T00:00:00.000Z');
    expect(changedCall.where.AND[1]).toEqual({
      OR: [
        { updatedAt: { gt: since } },
        { questions: { some: { status: 'APPROVED', updatedAt: { gt: since } } } },
      ],
    });
  });

  it('should not filter by date on the first sync (no since)', async () => {
    mockReadings([], []);

    await service.getContent({});

    expect(prismaMock.reading.findMany.mock.calls[1]?.[0].where.AND[1]).toEqual({});
  });

  it('should take serverTimestamp before querying so concurrent edits are not lost', async () => {
    let queriedAt = 0;
    prismaMock.reading.findMany.mockImplementation(() => {
      queriedAt = Date.now();
      return Promise.resolve([]);
    });
    const before = Date.now();

    const result = await service.getContent({});

    expect(new Date(result.serverTimestamp).getTime()).toBeGreaterThanOrEqual(before);
    expect(new Date(result.serverTimestamp).getTime()).toBeLessThanOrEqual(queriedAt);
  });
});

describe('syncContentQuerySchema', () => {
  it('should accept a missing since', () => {
    expect(syncContentQuerySchema.safeParse({}).success).toBe(true);
  });

  it('should accept an ISO datetime', () => {
    expect(syncContentQuerySchema.safeParse({ since: '2026-11-30T20:00:00.000Z' }).success).toBe(true);
  });

  it('should reject a value that is not a datetime', () => {
    expect(syncContentQuerySchema.safeParse({ since: 'ayer' }).success).toBe(false);
  });
});
