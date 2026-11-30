import { ApiError } from '../api/errors';
import type { OverallProgress, Paginated, ReadingDetail, ReadingListItem } from '../types/api';
import {
  META_PROGRESS_PREFIX,
  type LocalStore,
  type ReadingsFilter,
  type StoredReading,
} from './types';

/**
 * Lo que las pantallas leen. Siempre sale del almacenamiento local: nunca espera a
 * la red, así que una lectura descargada se abre igual con o sin datos.
 */

export interface ContentRepository {
  getReadings(query: {
    comprehensionLevel?: string;
    page?: number;
    limit?: number;
  }): Promise<Paginated<ReadingListItem>>;
  getReadingById(id: string): Promise<ReadingDetail>;
  /** Último progreso guardado del estudiante, o null si aún no se ha sincronizado. */
  getCachedProgress(userId: string): Promise<OverallProgress | null>;
}

function toListItem(reading: StoredReading): ReadingListItem {
  return {
    id: reading.id,
    title: reading.title,
    comprehensionLevel: reading.comprehensionLevel,
    progressionLevel: reading.progressionLevel,
    status: 'PUBLISHED',
    coverImageUrl: reading.coverImageUrl,
    estimatedTimeMin: reading.estimatedTimeMin ?? 0,
    questionsCount: reading.questions.length,
    createdAt: reading.updatedAt,
  };
}

function toDetail(reading: StoredReading): ReadingDetail {
  return {
    id: reading.id,
    title: reading.title,
    content: reading.content,
    comprehensionLevel: reading.comprehensionLevel,
    progressionLevel: reading.progressionLevel,
    status: 'PUBLISHED',
    coverImageUrl: reading.coverImageUrl,
    estimatedTimeMin: reading.estimatedTimeMin ?? 0,
    order: reading.order,
    questions: reading.questions,
    author: { id: '', name: '' },
    createdAt: reading.updatedAt,
    updatedAt: reading.updatedAt,
  };
}

export function createContentRepository(store: LocalStore): ContentRepository {
  return {
    async getReadings(query) {
      const filter: ReadingsFilter = {};
      if (query.comprehensionLevel && query.comprehensionLevel !== 'ALL') {
        filter.comprehensionLevel = query.comprehensionLevel;
      }
      const all = await store.listReadings(filter);

      const limit = query.limit ?? 20;
      const page = query.page ?? 1;
      const items = all.slice((page - 1) * limit, page * limit).map(toListItem);

      return {
        items,
        meta: { page, limit, total: all.length, totalPages: Math.max(1, Math.ceil(all.length / limit)) },
      };
    },

    async getReadingById(id) {
      const reading = await store.getReading(id);
      if (!reading) {
        throw new ApiError('notFound', 'Esta lectura no está descargada. Conéctate para bajarla.');
      }
      return toDetail(reading);
    },

    async getCachedProgress(userId) {
      const raw = await store.getMeta(`${META_PROGRESS_PREFIX}${userId}`);
      return raw ? (JSON.parse(raw) as OverallProgress) : null;
    },
  };
}
