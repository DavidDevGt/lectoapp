import * as SQLite from 'expo-sqlite';
import type {
  LocalStore,
  OutboxAttempt,
  OutboxStatus,
  ReadingsFilter,
  StoredReading,
} from './types';

/**
 * Almacenamiento local en SQLite. El contenido de cada lectura vive como JSON en
 * una columna; solo se indexa lo que las pantallas filtran u ordenan.
 */

const DB_NAME = 'lectoapp.db';

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS readings (
    id TEXT PRIMARY KEY NOT NULL,
    progression_level TEXT NOT NULL,
    comprehension_level TEXT NOT NULL,
    order_idx INTEGER NOT NULL,
    data TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_readings_levels ON readings (progression_level, comprehension_level, order_idx);

  CREATE TABLE IF NOT EXISTS outbox (
    client_attempt_id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL,
    reading_id TEXT NOT NULL,
    status TEXT NOT NULL,
    created_at TEXT NOT NULL,
    data TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_outbox_user ON outbox (user_id, status, created_at);

  CREATE TABLE IF NOT EXISTS meta (
    key TEXT PRIMARY KEY NOT NULL,
    value TEXT NOT NULL
  );
`;

const PROGRESSION_ORDER = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT', 'SUPREME'];

export async function openSqliteStore(): Promise<LocalStore> {
  const db = await SQLite.openDatabaseAsync(DB_NAME);
  await db.execAsync('PRAGMA journal_mode = WAL;');
  await db.execAsync(SCHEMA);

  return {
    async upsertReadings(readings: StoredReading[]): Promise<void> {
      if (readings.length === 0) return;
      await db.withTransactionAsync(async () => {
        for (const reading of readings) {
          await db.runAsync(
            `INSERT OR REPLACE INTO readings (id, progression_level, comprehension_level, order_idx, data)
             VALUES (?, ?, ?, ?, ?)`,
            reading.id,
            reading.progressionLevel,
            reading.comprehensionLevel,
            reading.order,
            JSON.stringify(reading),
          );
        }
      });
    },

    async deleteReadingsNotIn(publishedIds: string[]): Promise<void> {
      if (publishedIds.length === 0) {
        await db.runAsync('DELETE FROM readings');
        return;
      }
      const placeholders = publishedIds.map(() => '?').join(',');
      await db.runAsync(`DELETE FROM readings WHERE id NOT IN (${placeholders})`, ...publishedIds);
    },

    async listReadings(filter: ReadingsFilter): Promise<StoredReading[]> {
      const conditions: string[] = [];
      const params: string[] = [];
      if (filter.comprehensionLevel) {
        conditions.push('comprehension_level = ?');
        params.push(filter.comprehensionLevel);
      }
      if (filter.progressionLevel) {
        conditions.push('progression_level = ?');
        params.push(filter.progressionLevel);
      }
      const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
      const rows = await db.getAllAsync<{ data: string; progression_level: string; order_idx: number }>(
        `SELECT data, progression_level, order_idx FROM readings ${where}`,
        ...params,
      );
      // El nivel de progresión no se ordena alfabéticamente: se usa su orden pedagógico.
      return rows
        .sort(
          (a, b) =>
            PROGRESSION_ORDER.indexOf(a.progression_level) - PROGRESSION_ORDER.indexOf(b.progression_level) ||
            a.order_idx - b.order_idx,
        )
        .map((row) => JSON.parse(row.data) as StoredReading);
    },

    async getReading(id: string): Promise<StoredReading | null> {
      const row = await db.getFirstAsync<{ data: string }>('SELECT data FROM readings WHERE id = ?', id);
      return row ? (JSON.parse(row.data) as StoredReading) : null;
    },

    async addAttempt(attempt: OutboxAttempt): Promise<void> {
      await db.runAsync(
        `INSERT INTO outbox (client_attempt_id, user_id, reading_id, status, created_at, data)
         VALUES (?, ?, ?, ?, ?, ?)`,
        attempt.clientAttemptId,
        attempt.userId,
        attempt.readingId,
        attempt.status,
        attempt.createdAt,
        JSON.stringify(attempt),
      );
    },

    async getAttempt(clientAttemptId: string): Promise<OutboxAttempt | null> {
      const row = await db.getFirstAsync<{ data: string }>(
        'SELECT data FROM outbox WHERE client_attempt_id = ?',
        clientAttemptId,
      );
      return row ? (JSON.parse(row.data) as OutboxAttempt) : null;
    },

    async listAttempts(userId: string, statuses?: OutboxStatus[]): Promise<OutboxAttempt[]> {
      const statusFilter =
        statuses && statuses.length > 0 ? `AND status IN (${statuses.map(() => '?').join(',')})` : '';
      const rows = await db.getAllAsync<{ data: string }>(
        `SELECT data FROM outbox WHERE user_id = ? ${statusFilter} ORDER BY created_at ASC`,
        userId,
        ...(statuses ?? []),
      );
      return rows.map((row) => JSON.parse(row.data) as OutboxAttempt);
    },

    async updateAttempt(clientAttemptId, patch): Promise<void> {
      await db.withTransactionAsync(async () => {
        const row = await db.getFirstAsync<{ data: string }>(
          'SELECT data FROM outbox WHERE client_attempt_id = ?',
          clientAttemptId,
        );
        if (!row) return;
        const next: OutboxAttempt = { ...(JSON.parse(row.data) as OutboxAttempt), ...patch };
        await db.runAsync(
          'UPDATE outbox SET status = ?, data = ? WHERE client_attempt_id = ?',
          next.status,
          JSON.stringify(next),
          clientAttemptId,
        );
      });
    },

    async getMeta(key: string): Promise<string | null> {
      const row = await db.getFirstAsync<{ value: string }>('SELECT value FROM meta WHERE key = ?', key);
      return row?.value ?? null;
    },

    async setMeta(key: string, value: string): Promise<void> {
      await db.runAsync('INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)', key, value);
    },
  };
}
