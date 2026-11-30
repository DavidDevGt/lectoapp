import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AppState } from 'react-native';
import { apiClient } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { createContentRepository, type ContentRepository } from './contentRepository';
import { networkStatus } from './networkStatus';
import { countUnsynced, enqueueAttempt } from './outbox';
import { openSqliteStore } from './sqliteStore';
import { createSyncEngine, type SyncEngine, type SyncReport } from './syncEngine';
import { META_LAST_SYNC, type LocalStore, type OutboxAttempt } from './types';

export interface SyncContextValue {
  /** false mientras se abre la base local; las pantallas esperan a que sea true. */
  isReady: boolean;
  isOnline: boolean;
  isSyncing: boolean;
  /** Intentos guardados en el celular que aún esperan calificación del servidor. */
  pendingCount: number;
  lastSyncTime: string | null;
  /** Sube un contador cada vez que cambia el contenido local; las listas se recargan con él. */
  contentVersion: number;
  repository: ContentRepository;
  syncNow: () => Promise<SyncReport | null>;
  /**
   * Guarda el intento en el celular SIEMPRE y luego intenta enviarlo. Devuelve el
   * intento ya calificado si hubo red, o pendiente si no.
   */
  submitAttempt: (
    readingId: string,
    answers: Record<string, string>,
    timeSpentSec?: number,
  ) => Promise<OutboxAttempt>;
}

const SyncContext = createContext<SyncContextValue | null>(null);

const RETRY_PENDING_EVERY_MS = 30_000;
const WAIT_FOR_RUNNING_SYNC_MS = 400;
const MAX_WAITS_FOR_RUNNING_SYNC = 10;

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export function SyncProvider({ children }: { children: React.ReactNode }) {
  const { user, applyServerTotals } = useAuth();
  const userId = user?.id ?? null;

  const [store, setStore] = useState<LocalStore | null>(null);
  const [isOnline, setIsOnline] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(null);
  const [contentVersion, setContentVersion] = useState(0);

  const engineRef = useRef<SyncEngine | null>(null);

  // Abre la base local una sola vez para toda la vida de la app.
  useEffect(() => {
    let cancelled = false;
    void openSqliteStore().then((opened) => {
      if (!cancelled) setStore(opened);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const engine = useMemo<SyncEngine | null>(() => {
    if (!store) return null;
    const created = createSyncEngine({
      store,
      network: networkStatus,
      api: {
        submitAttempt: (attempt) =>
          apiClient.submitQuiz(
            attempt.readingId,
            attempt.answers,
            attempt.timeSpentSec ?? undefined,
            undefined,
            attempt.clientAttemptId,
          ),
        getSyncContent: (since) => apiClient.getSyncContent(since),
        getMyProgress: () => apiClient.getMyProgress(),
      },
    });
    engineRef.current = created;
    return created;
  }, [store]);

  const repository = useMemo(() => createContentRepository(store ?? EMPTY_STORE), [store]);

  const refreshLocalState = useCallback(async () => {
    if (!store || !userId) return;
    setPendingCount(await countUnsynced(store, userId));
    setLastSyncTime(await store.getMeta(META_LAST_SYNC));
  }, [store, userId]);

  const syncNow = useCallback(async (): Promise<SyncReport | null> => {
    if (!engine || !store || !userId) return null;

    setIsSyncing(true);
    try {
      const report = await engine.sync(userId);
      if (report.offline) setIsOnline(false);
      else setIsOnline(true);

      // Los totales siempre son los del servidor: la app nunca suma puntos por su cuenta.
      if (report.lastResult) {
        applyServerTotals({
          totalPoints: report.lastResult.rewards.totalPoints,
          currentLevel: report.lastResult.rewards.newLevel ?? undefined,
        });
      }
      const cached = await repository.getCachedProgress(userId);
      if (cached) {
        applyServerTotals({
          totalPoints: cached.totalPoints,
          streak: cached.streak,
          currentLevel: cached.currentLevel,
        });
      }

      if (report.pulled > 0 || report.pushed > 0 || report.rejected > 0) {
        setContentVersion((version) => version + 1);
      }
      await refreshLocalState();
      return report;
    } finally {
      setIsSyncing(false);
    }
  }, [engine, store, userId, repository, applyServerTotals, refreshLocalState]);

  const submitAttempt = useCallback<SyncContextValue['submitAttempt']>(
    async (readingId, answers, timeSpentSec) => {
      if (!store || !userId) throw new Error('El almacenamiento local no está listo');

      // Primero al celular: pase lo que pase con la red, el intento ya no se pierde.
      const attempt = await enqueueAttempt(store, { userId, readingId, answers, timeSpentSec });
      await refreshLocalState();

      // Si hay una sincronización en curso, esperamos a que termine y la repetimos
      // para que recoja este intento (la anterior armó su cola antes de que existiera).
      for (let waits = 0; engineRef.current?.isSyncing && waits < MAX_WAITS_FOR_RUNNING_SYNC; waits += 1) {
        await delay(WAIT_FOR_RUNNING_SYNC_MS);
      }
      await syncNow();

      return (await store.getAttempt(attempt.clientAttemptId)) ?? attempt;
    },
    [store, userId, refreshLocalState, syncNow],
  );

  // Sincroniza al iniciar sesión / arrancar con sesión ya guardada.
  useEffect(() => {
    if (!engine || !userId) return;
    void refreshLocalState();
    void syncNow();
  }, [engine, userId, refreshLocalState, syncNow]);

  // Sincroniza solo cuando vuelve la conexión: justo la ventana corta de datos que importa.
  useEffect(() => {
    return networkStatus.subscribe((online) => {
      setIsOnline(online);
      if (online) void syncNow();
    });
  }, [syncNow]);

  // Con intentos pendientes y conexión, reintenta cada tanto: un envío puede fallar justo
  // al reconectar (la red aún no está lista) y no habría otro evento que lo reintente.
  useEffect(() => {
    if (pendingCount === 0 || !isOnline) return;
    const timer = setInterval(() => void syncNow(), RETRY_PENDING_EVERY_MS);
    return () => clearInterval(timer);
  }, [pendingCount, isOnline, syncNow]);

  // ...y al volver a abrir la app desde segundo plano.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') void syncNow();
    });
    return () => subscription.remove();
  }, [syncNow]);

  const value = useMemo<SyncContextValue>(
    () => ({
      isReady: store !== null,
      isOnline,
      isSyncing,
      pendingCount,
      lastSyncTime,
      contentVersion,
      repository,
      syncNow,
      submitAttempt,
    }),
    [store, isOnline, isSyncing, pendingCount, lastSyncTime, contentVersion, repository, syncNow, submitAttempt],
  );

  return <SyncContext.Provider value={value}>{children}</SyncContext.Provider>;
}

export function useSync(): SyncContextValue {
  const context = useContext(SyncContext);
  if (!context) {
    throw new Error('useSync debe usarse dentro de un SyncProvider');
  }
  return context;
}

/** Almacén vacío para el primer render, antes de que SQLite termine de abrir. */
const EMPTY_STORE: LocalStore = {
  upsertReadings: async () => undefined,
  deleteReadingsNotIn: async () => undefined,
  listReadings: async () => [],
  getReading: async () => null,
  addAttempt: async () => undefined,
  getAttempt: async () => null,
  listAttempts: async () => [],
  updateAttempt: async () => undefined,
  getMeta: async () => null,
  setMeta: async () => undefined,
};
