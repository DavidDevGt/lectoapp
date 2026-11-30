import type {
  ComprehensionLevel,
  OverallProgress,
  ProgressionLevel,
  Question,
  SubmitProgressResult,
} from '../types/api';

/**
 * Lectura tal como se guarda en el celular: contenido + preguntas SIN respuesta
 * correcta (el servidor nunca la envía al estudiante). Refleja SyncReadingDTO.
 */
export interface StoredReading {
  id: string;
  title: string;
  content: string;
  comprehensionLevel: ComprehensionLevel;
  progressionLevel: ProgressionLevel;
  coverImageUrl: string | null;
  estimatedTimeMin: number | null;
  order: number;
  updatedAt: string;
  questions: Question[];
}

/** Respuesta de GET /sync/content. */
export interface SyncContentResponse {
  serverTimestamp: string;
  publishedIds: string[];
  readings: StoredReading[];
}

/**
 * Ciclo de vida de un intento en la cola de pendientes:
 *
 *   pending ─► syncing ─► synced      (el servidor lo calificó; `result` guardado)
 *                    ├──► failed      (fallo de red/servidor: se reintenta)
 *                    └──► rejected    (el servidor lo rechazó: reintentar no sirve)
 */
export type OutboxStatus = 'pending' | 'syncing' | 'synced' | 'failed' | 'rejected';

export interface OutboxAttempt {
  /** Id generado en el celular y reenviado en cada reintento: el servidor lo usa para no duplicar. */
  clientAttemptId: string;
  /** Dueño del intento: una sesión nunca envía intentos de otro estudiante. */
  userId: string;
  readingId: string;
  answers: Record<string, string>;
  timeSpentSec: number | null;
  status: OutboxStatus;
  retryCount: number;
  lastError: string | null;
  createdAt: string;
  /** Calificación del servidor; solo existe cuando status === 'synced'. */
  result: SubmitProgressResult | null;
}

export interface ReadingsFilter {
  comprehensionLevel?: string;
  progressionLevel?: string;
}

/**
 * Contrato del almacenamiento local. La implementación real usa SQLite
 * (sqliteStore.ts); los tests usan una en memoria.
 */
export interface LocalStore {
  /** Inserta o reemplaza lecturas por id. */
  upsertReadings(readings: StoredReading[]): Promise<void>;
  /** Borra lo que el servidor ya no publica. */
  deleteReadingsNotIn(publishedIds: string[]): Promise<void>;
  listReadings(filter: ReadingsFilter): Promise<StoredReading[]>;
  getReading(id: string): Promise<StoredReading | null>;

  addAttempt(attempt: OutboxAttempt): Promise<void>;
  getAttempt(clientAttemptId: string): Promise<OutboxAttempt | null>;
  /** Intentos del estudiante, del más antiguo al más nuevo. */
  listAttempts(userId: string, statuses?: OutboxStatus[]): Promise<OutboxAttempt[]>;
  updateAttempt(
    clientAttemptId: string,
    patch: Partial<Pick<OutboxAttempt, 'status' | 'retryCount' | 'lastError' | 'result'>>,
  ): Promise<void>;

  getMeta(key: string): Promise<string | null>;
  setMeta(key: string, value: string): Promise<void>;
}

export const META_LAST_SYNC = 'lastSyncServerTimestamp';
export const META_PROGRESS_PREFIX = 'progress:';

export type CachedProgress = OverallProgress;
