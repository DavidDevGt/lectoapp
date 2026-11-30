import { ApiError } from '../../api/errors';
import { createMemoryStore } from '../../test/memoryStore';
import { createContentRepository } from '../contentRepository';
import { countUnsynced, enqueueAttempt, newClientAttemptId } from '../outbox';
import { META_PROGRESS_PREFIX, type StoredReading } from '../types';

function reading(id: string, order: number, comprehensionLevel: StoredReading['comprehensionLevel'] = 'LITERAL'): StoredReading {
  return {
    id,
    title: `Lectura ${id}`,
    content: 'Texto',
    comprehensionLevel,
    progressionLevel: 'BEGINNER',
    coverImageUrl: null,
    estimatedTimeMin: null,
    order,
    updatedAt: '2026-11-01T10:00:00.000Z',
    questions: [{ id: `${id}-q1`, statement: '¿?', type: 'TRUE_FALSE', options: [], order: 1 }],
  };
}

describe('contentRepository', () => {
  it('should list downloaded readings paginated, as the API would', async () => {
    const store = createMemoryStore();
    await store.upsertReadings([reading('a', 1), reading('b', 2), reading('c', 3)]);
    const repo = createContentRepository(store);

    const page1 = await repo.getReadings({ page: 1, limit: 2 });
    const page2 = await repo.getReadings({ page: 2, limit: 2 });

    expect(page1.items.map((i) => i.id)).toEqual(['a', 'b']);
    expect(page2.items.map((i) => i.id)).toEqual(['c']);
    expect(page1.meta).toEqual({ page: 1, limit: 2, total: 3, totalPages: 2 });
  });

  it('should filter by comprehension level and treat ALL as no filter', async () => {
    const store = createMemoryStore();
    await store.upsertReadings([reading('a', 1, 'LITERAL'), reading('b', 2, 'CRITICAL')]);
    const repo = createContentRepository(store);

    expect((await repo.getReadings({ comprehensionLevel: 'CRITICAL' })).items.map((i) => i.id)).toEqual(['b']);
    expect((await repo.getReadings({ comprehensionLevel: 'ALL' })).items).toHaveLength(2);
  });

  it('should return an empty first page (not an error) when nothing is downloaded yet', async () => {
    const result = await createContentRepository(createMemoryStore()).getReadings({});

    expect(result.items).toEqual([]);
    expect(result.meta.totalPages).toBe(1);
  });

  it('should open a downloaded reading with its questions and without any answer key', async () => {
    const store = createMemoryStore();
    await store.upsertReadings([reading('a', 1)]);

    const detail = await createContentRepository(store).getReadingById('a');

    expect(detail.questions).toHaveLength(1);
    expect(JSON.stringify(detail)).not.toContain('correctAnswer');
  });

  it('should fail with a notFound ApiError when the reading was never downloaded', async () => {
    await expect(createContentRepository(createMemoryStore()).getReadingById('nope')).rejects.toMatchObject({
      kind: 'notFound',
    });
    await expect(createContentRepository(createMemoryStore()).getReadingById('nope')).rejects.toBeInstanceOf(ApiError);
  });

  it('should return the cached progress of that student only', async () => {
    const store = createMemoryStore();
    await store.setMeta(`${META_PROGRESS_PREFIX}u1`, JSON.stringify({ totalPoints: 300 }));
    const repo = createContentRepository(store);

    expect(await repo.getCachedProgress('u1')).toEqual({ totalPoints: 300 });
    expect(await repo.getCachedProgress('u2')).toBeNull();
  });
});

describe('outbox', () => {
  it('should generate ids the backend accepts (8-64 chars) and unique per attempt', () => {
    const ids = new Set(Array.from({ length: 200 }, newClientAttemptId));

    expect(ids.size).toBe(200);
    ids.forEach((id) => {
      expect(id.length).toBeGreaterThanOrEqual(8);
      expect(id.length).toBeLessThanOrEqual(64);
    });
  });

  it('should enqueue attempts as pending and count only unsynced ones', async () => {
    const store = createMemoryStore();
    const a = await enqueueAttempt(store, { userId: 'u1', readingId: 'r1', answers: { q: 'a' }, timeSpentSec: 30 });
    await enqueueAttempt(store, { userId: 'u1', readingId: 'r2', answers: { q: 'b' } });
    await enqueueAttempt(store, { userId: 'u2', readingId: 'r1', answers: { q: 'a' } });
    await store.updateAttempt(a.clientAttemptId, { status: 'synced' });

    expect(a).toMatchObject({ status: 'pending', retryCount: 0, result: null, timeSpentSec: 30 });
    expect(await countUnsynced(store, 'u1')).toBe(1);
  });
});
