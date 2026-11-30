import type { LocalStore, OutboxAttempt } from './types';

/**
 * Cola de intentos pendientes (outbox). Guardar un quiz nunca espera al servidor:
 * el intento entra aquí primero y el motor de sincronización lo envía cuando hay red.
 */

/** Id único por intento. El backend exige entre 8 y 64 caracteres. */
export function newClientAttemptId(): string {
  const random = Array.from({ length: 4 }, () => Math.floor(Math.random() * 0x100000000).toString(16)).join('');
  return `${Date.now().toString(36)}-${random}`;
}

export interface NewAttemptInput {
  userId: string;
  readingId: string;
  answers: Record<string, string>;
  timeSpentSec?: number;
}

export async function enqueueAttempt(store: LocalStore, input: NewAttemptInput): Promise<OutboxAttempt> {
  const attempt: OutboxAttempt = {
    clientAttemptId: newClientAttemptId(),
    userId: input.userId,
    readingId: input.readingId,
    answers: input.answers,
    timeSpentSec: input.timeSpentSec ?? null,
    status: 'pending',
    retryCount: 0,
    lastError: null,
    createdAt: new Date().toISOString(),
    result: null,
  };
  await store.addAttempt(attempt);
  return attempt;
}

/** Intentos que todavía esperan al servidor (incluye los que fallaron por red y se reintentarán). */
export async function countUnsynced(store: LocalStore, userId: string): Promise<number> {
  const waiting = await store.listAttempts(userId, ['pending', 'syncing', 'failed']);
  return waiting.length;
}
