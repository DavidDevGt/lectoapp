import { ApiError } from '../api/errors';
import type { OverallProgress, SubmitProgressResult } from '../types/api';
import type { NetworkStatus } from './networkStatus';
import {
  META_LAST_SYNC,
  META_PROGRESS_PREFIX,
  type LocalStore,
  type OutboxAttempt,
  type SyncContentResponse,
} from './types';

/**
 * Motor de sincronización offline-first.
 *
 *   push: outbox (intentos pendientes) ──► servidor, que los califica
 *   pull: servidor ──► almacenamiento local (contenido delta + progreso)
 *
 * El servidor es la única fuente de verdad. El celular nunca califica ni suma
 * puntos: un intento queda "pendiente de calificar" hasta que el servidor responde.
 */

export interface SyncApi {
  submitAttempt(attempt: OutboxAttempt): Promise<SubmitProgressResult>;
  getSyncContent(since: string | null): Promise<SyncContentResponse>;
  getMyProgress(): Promise<OverallProgress>;
}

export interface SyncReport {
  /** true si no se hizo nada por falta de red. */
  offline: boolean;
  /** true si ya había una sincronización en curso. */
  skipped: boolean;
  pushed: number;
  failed: number;
  rejected: number;
  pulled: number;
  /** Último resultado calificado en esta ronda, para actualizar puntos y nivel en la UI. */
  lastResult: SubmitProgressResult | null;
  /** Error de la bajada de contenido, si falló; el push ya se había hecho. */
  pullError: unknown;
}

export interface SyncEngine {
  sync(userId: string): Promise<SyncReport>;
  readonly isSyncing: boolean;
}

const EMPTY_REPORT: SyncReport = {
  offline: false,
  skipped: false,
  pushed: 0,
  failed: 0,
  rejected: 0,
  pulled: 0,
  lastResult: null,
  pullError: null,
};

/**
 * Un 4xx distinto de sesión/tiempo agotado significa que el servidor entendió el
 * intento y lo rechazó (p. ej. las preguntas cambiaron): reenviarlo igual no sirve.
 * Cualquier otra cosa (red, 5xx, 401 en trámite) se reintenta.
 */
function isPermanentRejection(error: unknown): boolean {
  return error instanceof ApiError && (error.kind === 'validation' || error.kind === 'notFound');
}

export function createSyncEngine(deps: {
  store: LocalStore;
  api: SyncApi;
  network: Pick<NetworkStatus, 'isOnline'>;
}): SyncEngine {
  const { store, api, network } = deps;
  let syncing = false;

  async function pushAttempts(userId: string, report: SyncReport): Promise<void> {
    // Solo intentos de este estudiante: otra cuenta en el mismo celular no los envía.
    const queue = await store.listAttempts(userId, ['pending', 'failed', 'syncing']);

    for (const attempt of queue) {
      await store.updateAttempt(attempt.clientAttemptId, { status: 'syncing' });
      try {
        const result = await api.submitAttempt(attempt);
        await store.updateAttempt(attempt.clientAttemptId, { status: 'synced', result, lastError: null });
        report.pushed += 1;
        report.lastResult = result;
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Error desconocido';
        const rejected = isPermanentRejection(error);
        await store.updateAttempt(attempt.clientAttemptId, {
          status: rejected ? 'rejected' : 'failed',
          retryCount: attempt.retryCount + 1,
          lastError: message,
        });
        if (rejected) report.rejected += 1;
        else report.failed += 1;
        // Una sesión muerta no se arregla reintentando el resto de la cola.
        if (error instanceof ApiError && error.kind === 'unauthorized') return;
        // Un fallo no frena a los demás intentos.
      }
    }
  }

  async function pullChanges(userId: string, report: SyncReport): Promise<void> {
    const since = await store.getMeta(META_LAST_SYNC);
    const content = await api.getSyncContent(since);

    await store.upsertReadings(content.readings);
    await store.deleteReadingsNotIn(content.publishedIds);
    // La marca se guarda al final: si algo falla antes, el próximo pull repite el delta.
    await store.setMeta(META_LAST_SYNC, content.serverTimestamp);
    report.pulled = content.readings.length;

    // El progreso se guarda para mostrarlo sin conexión; si falla, el contenido ya quedó.
    try {
      const progress = await api.getMyProgress();
      await store.setMeta(`${META_PROGRESS_PREFIX}${userId}`, JSON.stringify(progress));
    } catch {
      /* se conserva el último progreso guardado */
    }
  }

  return {
    get isSyncing(): boolean {
      return syncing;
    },

    async sync(userId: string): Promise<SyncReport> {
      // El flag se toma ANTES de cualquier await: si se tomara después de consultar la
      // red, dos llamadas simultáneas (login + evento de red) pasarían el guard.
      if (syncing) return { ...EMPTY_REPORT, skipped: true };
      syncing = true;

      const report: SyncReport = { ...EMPTY_REPORT };
      try {
        if (!(await network.isOnline())) return { ...EMPTY_REPORT, offline: true };

        await pushAttempts(userId, report);
        try {
          await pullChanges(userId, report);
        } catch (error) {
          report.pullError = error;
        }
        return report;
      } finally {
        syncing = false;
      }
    },
  };
}
