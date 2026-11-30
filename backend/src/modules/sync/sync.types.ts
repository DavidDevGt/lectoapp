import { QuestionOptionDTO } from '../readings/reading.types';

/** Pregunta tal como la ve un estudiante: nunca incluye la respuesta correcta. */
export interface SyncQuestionDTO {
  id: string;
  statement: string;
  type: string;
  options: QuestionOptionDTO[];
  order: number;
}

export interface SyncReadingDTO {
  id: string;
  title: string;
  content: string;
  comprehensionLevel: string;
  progressionLevel: string;
  coverImageUrl: string | null;
  estimatedTimeMin: number | null;
  order: number;
  updatedAt: Date;
  questions: SyncQuestionDTO[];
}

export interface SyncContentDTO {
  /** Marca para el siguiente `since`. Se toma ANTES de consultar, así nada se pierde entre llamadas. */
  serverTimestamp: string;
  /** Ids de todas las lecturas publicadas hoy: lo que no esté aquí debe borrarse del celular. */
  publishedIds: string[];
  /** Solo las lecturas nuevas o modificadas desde `since`, con todas sus preguntas aprobadas. */
  readings: SyncReadingDTO[];
}
