import type {
  LocalStore,
  OutboxAttempt,
  OutboxStatus,
  ReadingsFilter,
  StoredReading,
} from '../offline/types';

/** LocalStore en memoria para pruebas: mismo contrato que la versión SQLite. */
export function createMemoryStore(): LocalStore {
  const readings = new Map<string, StoredReading>();
  const attempts = new Map<string, OutboxAttempt>();
  const meta = new Map<string, string>();

  return {
    async upsertReadings(items) {
      items.forEach((reading) => readings.set(reading.id, reading));
    },
    async deleteReadingsNotIn(publishedIds) {
      const keep = new Set(publishedIds);
      [...readings.keys()].filter((id) => !keep.has(id)).forEach((id) => readings.delete(id));
    },
    async listReadings(filter: ReadingsFilter) {
      return [...readings.values()]
        .filter((r) => !filter.comprehensionLevel || r.comprehensionLevel === filter.comprehensionLevel)
        .filter((r) => !filter.progressionLevel || r.progressionLevel === filter.progressionLevel)
        .sort((a, b) => a.order - b.order);
    },
    async getReading(id) {
      return readings.get(id) ?? null;
    },
    async addAttempt(attempt) {
      if (attempts.has(attempt.clientAttemptId)) throw new Error('UNIQUE constraint failed');
      attempts.set(attempt.clientAttemptId, { ...attempt });
    },
    async getAttempt(id) {
      return attempts.get(id) ?? null;
    },
    async listAttempts(userId, statuses?: OutboxStatus[]) {
      return [...attempts.values()]
        .filter((a) => a.userId === userId && (!statuses || statuses.includes(a.status)))
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    },
    async updateAttempt(id, patch) {
      const current = attempts.get(id);
      if (current) attempts.set(id, { ...current, ...patch });
    },
    async getMeta(key) {
      return meta.get(key) ?? null;
    },
    async setMeta(key, value) {
      meta.set(key, value);
    },
  };
}
