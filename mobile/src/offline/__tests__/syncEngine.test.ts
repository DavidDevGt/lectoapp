import { ApiError } from '../../api/errors';
import type { SubmitProgressResult } from '../../types/api';
import { createMemoryStore } from '../../test/memoryStore';
import { enqueueAttempt } from '../outbox';
import { createSyncEngine, type SyncApi } from '../syncEngine';
import { META_LAST_SYNC, type StoredReading, type SyncContentResponse } from '../types';

const READING: StoredReading = {
  id: 'r1',
  title: 'El zorro',
  content: 'Texto',
  comprehensionLevel: 'LITERAL',
  progressionLevel: 'BEGINNER',
  coverImageUrl: null,
  estimatedTimeMin: 5,
  order: 1,
  updatedAt: '2026-11-01T10:00:00.000Z',
  questions: [{ id: 'q1', statement: '¿Quién?', type: 'MULTIPLE_CHOICE', options: [{ id: 'a', text: 'El zorro' }], order: 1 }],
};

const RESULT = {
  attempt: { id: 'att-1', score: 1, totalQuestions: 1, percentage: 100, passed: true, timeSpentSec: 10, results: [] },
  progress: { bestScore: 100, attempts: 1, completed: true, isNewCompletion: true },
  rewards: { pointsEarned: 100, totalPoints: 100, levelUp: false, newLevel: null },
} as SubmitProgressResult;

const CONTENT: SyncContentResponse = {
  serverTimestamp: '2026-11-30T20:00:00.000Z',
  publishedIds: ['r1'],
  readings: [READING],
};

function buildApi(overrides: Partial<SyncApi> = {}): jest.Mocked<SyncApi> {
  return {
    submitAttempt: jest.fn().mockResolvedValue(RESULT),
    getSyncContent: jest.fn().mockResolvedValue(CONTENT),
    getMyProgress: jest.fn().mockResolvedValue({ totalPoints: 100 }),
    ...overrides,
  } as jest.Mocked<SyncApi>;
}

const online = { isOnline: async () => true };
const offline = { isOnline: async () => false };

describe('syncEngine', () => {
  it('should do nothing and report offline when there is no connection', async () => {
    const store = createMemoryStore();
    const api = buildApi();
    await enqueueAttempt(store, { userId: 'u1', readingId: 'r1', answers: { q1: 'a' } });

    const report = await createSyncEngine({ store, api, network: offline }).sync('u1');

    expect(report.offline).toBe(true);
    expect(api.submitAttempt).not.toHaveBeenCalled();
    expect(api.getSyncContent).not.toHaveBeenCalled();
    expect((await store.listAttempts('u1', ['pending'])).length).toBe(1);
  });

  it('should push pending attempts, keep the server grade and mark them synced', async () => {
    const store = createMemoryStore();
    const api = buildApi();
    const attempt = await enqueueAttempt(store, { userId: 'u1', readingId: 'r1', answers: { q1: 'a' } });

    const report = await createSyncEngine({ store, api, network: online }).sync('u1');

    expect(api.submitAttempt).toHaveBeenCalledWith(expect.objectContaining({ clientAttemptId: attempt.clientAttemptId }));
    expect(report.pushed).toBe(1);
    expect(report.lastResult).toBe(RESULT);
    const stored = await store.getAttempt(attempt.clientAttemptId);
    expect(stored?.status).toBe('synced');
    expect(stored?.result).toEqual(RESULT);
  });

  it('should resend the SAME clientAttemptId after a network failure (idempotent retry)', async () => {
    const store = createMemoryStore();
    const submitAttempt = jest
      .fn()
      .mockRejectedValueOnce(new ApiError('offline', 'sin red'))
      .mockResolvedValueOnce(RESULT);
    const api = buildApi({ submitAttempt });
    const engine = createSyncEngine({ store, api, network: online });
    const attempt = await enqueueAttempt(store, { userId: 'u1', readingId: 'r1', answers: { q1: 'a' } });

    const first = await engine.sync('u1');
    expect(first.failed).toBe(1);
    expect((await store.getAttempt(attempt.clientAttemptId))?.status).toBe('failed');
    expect((await store.getAttempt(attempt.clientAttemptId))?.retryCount).toBe(1);

    const second = await engine.sync('u1');
    expect(second.pushed).toBe(1);
    expect(submitAttempt.mock.calls[0][0].clientAttemptId).toBe(attempt.clientAttemptId);
    expect(submitAttempt.mock.calls[1][0].clientAttemptId).toBe(attempt.clientAttemptId);
  });

  it('should mark an attempt rejected (and stop retrying) when the server refuses it with a 4xx', async () => {
    const store = createMemoryStore();
    const api = buildApi({ submitAttempt: jest.fn().mockRejectedValue(new ApiError('validation', 'Las respuestas no coinciden', 400)) });
    const engine = createSyncEngine({ store, api, network: online });
    const attempt = await enqueueAttempt(store, { userId: 'u1', readingId: 'r1', answers: { q1: 'a' } });

    const report = await engine.sync('u1');
    await engine.sync('u1');

    expect(report.rejected).toBe(1);
    expect((await store.getAttempt(attempt.clientAttemptId))?.status).toBe('rejected');
    expect((await store.getAttempt(attempt.clientAttemptId))?.lastError).toBe('Las respuestas no coinciden');
    expect(api.submitAttempt).toHaveBeenCalledTimes(1);
  });

  it('should not let one failing attempt block the others', async () => {
    const store = createMemoryStore();
    const submitAttempt = jest
      .fn()
      .mockRejectedValueOnce(new ApiError('server', 'boom', 500))
      .mockResolvedValueOnce(RESULT);
    const api = buildApi({ submitAttempt });
    await enqueueAttempt(store, { userId: 'u1', readingId: 'r1', answers: { q1: 'a' } });
    await enqueueAttempt(store, { userId: 'u1', readingId: 'r2', answers: { q9: 'b' } });

    const report = await createSyncEngine({ store, api, network: online }).sync('u1');

    expect(report).toMatchObject({ failed: 1, pushed: 1 });
  });

  it("should never push another student's attempts", async () => {
    const store = createMemoryStore();
    const api = buildApi();
    await enqueueAttempt(store, { userId: 'other-student', readingId: 'r1', answers: { q1: 'a' } });

    await createSyncEngine({ store, api, network: online }).sync('u1');

    expect(api.submitAttempt).not.toHaveBeenCalled();
  });

  it('should stop pushing when the session is unauthorized', async () => {
    const store = createMemoryStore();
    const api = buildApi({ submitAttempt: jest.fn().mockRejectedValue(new ApiError('unauthorized', 'expiró', 401)) });
    await enqueueAttempt(store, { userId: 'u1', readingId: 'r1', answers: { q1: 'a' } });
    await enqueueAttempt(store, { userId: 'u1', readingId: 'r2', answers: { q9: 'b' } });

    await createSyncEngine({ store, api, network: online }).sync('u1');

    expect(api.submitAttempt).toHaveBeenCalledTimes(1);
  });

  it('should pull content, store the server timestamp and use it as the next since', async () => {
    const store = createMemoryStore();
    const api = buildApi();
    const engine = createSyncEngine({ store, api, network: online });

    await engine.sync('u1');
    await engine.sync('u1');

    expect(api.getSyncContent).toHaveBeenNthCalledWith(1, null);
    expect(api.getSyncContent).toHaveBeenNthCalledWith(2, CONTENT.serverTimestamp);
    expect(await store.getMeta(META_LAST_SYNC)).toBe(CONTENT.serverTimestamp);
    expect(await store.getReading('r1')).toEqual(READING);
  });

  it('should delete readings the server no longer publishes', async () => {
    const store = createMemoryStore();
    await store.upsertReadings([{ ...READING, id: 'despublicada' }]);
    const api = buildApi();

    await createSyncEngine({ store, api, network: online }).sync('u1');

    expect(await store.getReading('despublicada')).toBeNull();
    expect(await store.getReading('r1')).not.toBeNull();
  });

  it('should keep the old timestamp when the pull fails so the next sync repeats the delta', async () => {
    const store = createMemoryStore();
    await store.setMeta(META_LAST_SYNC, '2026-11-01T00:00:00.000Z');
    const api = buildApi({ getSyncContent: jest.fn().mockRejectedValue(new ApiError('offline', 'sin red')) });

    const report = await createSyncEngine({ store, api, network: online }).sync('u1');

    expect(report.pullError).toBeInstanceOf(ApiError);
    expect(await store.getMeta(META_LAST_SYNC)).toBe('2026-11-01T00:00:00.000Z');
  });

  it('should still push attempts when the content pull fails', async () => {
    const store = createMemoryStore();
    const api = buildApi({ getSyncContent: jest.fn().mockRejectedValue(new ApiError('server', 'boom', 500)) });
    await enqueueAttempt(store, { userId: 'u1', readingId: 'r1', answers: { q1: 'a' } });

    const report = await createSyncEngine({ store, api, network: online }).sync('u1');

    expect(report.pushed).toBe(1);
  });

  it('should run only ONE sync when two start in the same tick (login + network event)', async () => {
    const store = createMemoryStore();
    const api = buildApi();
    const engine = createSyncEngine({ store, api, network: online });

    // Sin awaits entre medias: así se disparan al iniciar sesión y al suscribirse a la red.
    const [a, b] = await Promise.all([engine.sync('u1'), engine.sync('u1')]);

    expect([a.skipped, b.skipped].filter(Boolean)).toHaveLength(1);
    expect(api.getSyncContent).toHaveBeenCalledTimes(1);
    expect(engine.isSyncing).toBe(false);
  });

  it('should release the lock when the network check says offline', async () => {
    const engine = createSyncEngine({ store: createMemoryStore(), api: buildApi(), network: offline });

    await engine.sync('u1');

    expect(engine.isSyncing).toBe(false);
  });

  it('should skip a second sync that starts while one is running', async () => {
    const store = createMemoryStore();
    let release: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const api = buildApi({
      getSyncContent: jest.fn().mockImplementation(async () => {
        await gate;
        return CONTENT;
      }),
    });
    const engine = createSyncEngine({ store, api, network: online });

    const first = engine.sync('u1');
    await Promise.resolve();
    await Promise.resolve();
    const second = await engine.sync('u1');
    release();
    await first;

    expect(second.skipped).toBe(true);
    expect(api.getSyncContent).toHaveBeenCalledTimes(1);
    expect(engine.isSyncing).toBe(false);
  });
});
