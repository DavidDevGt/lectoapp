import { PrismaClient, Question } from '../../generated/prisma';
import { env } from '../../config/env';
import { logger } from '../../config/logger';
import { ExternalServiceError, NotFoundError } from '../../shared/errors';
import { sanitizePlainText } from '../../shared/utils/sanitize-html';
import { z } from 'zod';
import { createQuestionSchema } from '../questions/question.validator';
import { GeneratedQuestionType, SYSTEM_PROMPT, buildQuestionsJsonSchema, buildUserPrompt } from './ai.prompt';

const DEFAULT_OLLAMA_URL = 'http://localhost:11434';
const OLLAMA_DEFAULT_PORT = '11434';
// La generación local en CPU puede tardar; pasado este tiempo se asume el modelo caído.
const OLLAMA_TIMEOUT_MS = 120_000;
// Intentos totales cuando la IA devuelve preguntas que no cumplen las reglas del editor.
const MAX_GENERATION_ATTEMPTS = 3;

/**
 * `0.0.0.0` y `::` son direcciones de *escucha*, no de *conexión*: significan
 * "acepta en todas las interfaces". Conectarse a ellas no lleva a ningún sitio.
 *
 * Aparecen aquí por una colisión de nombres real: Ollama usa la variable
 * `OLLAMA_HOST` para configurar su propio servidor, así que cualquier máquina
 * que además ejecute Ollama la tiene puesta a `0.0.0.0` en el entorno. Docker
 * Compose da prioridad al entorno del shell sobre el archivo `.env`, de modo
 * que ese valor pisa la configuración del proyecto sin avisar.
 */
function isBindHostname(hostname: string): boolean {
  return hostname === '0.0.0.0' || hostname === '::' || hostname === '[::]';
}

/**
 * Interpreta el host anteponiendo `http://` si no trae esquema. Devuelve null
 * cuando el valor no describe un destino alcanzable — entrada vacía, `http://`
 * a secas, o una dirección de escucha.
 */
function parseOllamaHost(rawHost: string): URL | null {
  const candidate = rawHost.trim();
  if (!candidate) return null;

  const withScheme =
    candidate.startsWith('http://') || candidate.startsWith('https://')
      ? candidate
      : `http://${candidate}`;

  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    return null;
  }

  if (!url.hostname || isBindHostname(url.hostname)) return null;

  // Solo se asume el puerto de Ollama en HTTP. Sobre HTTPS, la ausencia de
  // puerto casi siempre significa 443 detrás de un proxy TLS.
  if (!url.port && url.protocol === 'http:') {
    url.port = OLLAMA_DEFAULT_PORT;
  }

  return url;
}

export function formatOllamaUrl(rawHost: string): string {
  const url = parseOllamaHost(rawHost ?? '');

  if (!url) {
    // Se avisa en vez de fallar en silencio: apuntar al destino local cuando se
    // esperaba un servidor remoto produce un error de conexión difícil de
    // rastrear hasta la variable de entorno que lo causó.
    logger.warn(
      `OLLAMA_HOST no es una dirección de conexión válida ("${rawHost}"); se usa ${DEFAULT_OLLAMA_URL}`,
    );
    return `${DEFAULT_OLLAMA_URL}/api/chat`;
  }

  // `origin` descarta ya cualquier ruta o barra final.
  return `${url.origin}/api/chat`;
}

export class AiService {
  constructor(private readonly prisma: PrismaClient) {}

  async generateQuestionsForReading(
    readingId: string,
    count = 5,
    type: GeneratedQuestionType = 'MULTIPLE_CHOICE',
  ): Promise<Question[]> {
    const reading = await this.prisma.reading.findFirst({
      where: { id: readingId, deletedAt: null },
    });

    if (!reading) {
      throw new NotFoundError('Lectura no encontrada');
    }

    // Obtener la cantidad máxima actual del campo order para esta lectura
    const lastQuestion = await this.prisma.question.findFirst({
      where: { readingId },
      orderBy: { order: 'desc' },
      select: { order: true },
    });
    let currentOrder = lastQuestion ? lastQuestion.order + 1 : 1;

    // Normalizar la URL del servidor Ollama
    const ollamaUrl = formatOllamaUrl(env.OLLAMA_HOST);
    const model = env.OLLAMA_MODEL || 'llama3.2';

    const validQuestions = await this.collectValidQuestions(ollamaUrl, model, reading, count, type);

    const createdQuestions: Question[] = [];

    for (const q of validQuestions) {
      const question = await this.prisma.question.create({
        data: {
          readingId,
          statement: sanitizePlainText(q.statement),
          type: q.type,
          options: q.options.map((opt) => ({ id: sanitizePlainText(opt.id), text: sanitizePlainText(opt.text) })),
          correctAnswer: sanitizePlainText(q.correctAnswer),
          explanation: sanitizePlainText(q.explanation || 'Respuesta basada en la lectura'),
          order: currentOrder++,
          status: 'DRAFT',
          isAiGenerated: true,
        },
      });

      createdQuestions.push(question);
    }

    return createdQuestions;
  }

  /**
   * Pide las preguntas y descarta las que el editor no podría guardar (mismas reglas que el alta
   * manual). Si faltan, reintenta hasta MAX_GENERATION_ATTEMPTS; los errores de red o de Ollama no
   * se reintentan. Devuelve las válidas que se lograron, o falla si no hubo ninguna.
   */
  private async collectValidQuestions(
    ollamaUrl: string,
    model: string,
    reading: GenerationReading,
    count: number,
    type: GeneratedQuestionType,
  ): Promise<ValidQuestion[]> {
    let best: ValidQuestion[] = [];

    for (let attempt = 1; attempt <= MAX_GENERATION_ATTEMPTS && best.length < count; attempt++) {
      const raw = await this.requestQuestions(ollamaUrl, model, reading, count, type);
      const valid = raw.flatMap((candidate) => {
        const parsed = createQuestionSchema.safeParse(candidate);
        return parsed.success && isAcceptable(parsed.data, type) ? [parsed.data] : [];
      });

      if (valid.length > best.length) best = valid.slice(0, count);
      if (best.length < count) {
        logger.warn('La IA devolvió preguntas no válidas; se reintenta', { attempt, valid: valid.length, count });
      }
    }

    if (best.length === 0) {
      throw new ExternalServiceError(
        `La IA de Ollama (${model}) no devolvió preguntas válidas tras ${MAX_GENERATION_ATTEMPTS} intentos`,
      );
    }

    return best;
  }

  private async requestQuestions(
    ollamaUrl: string,
    model: string,
    reading: GenerationReading,
    count: number,
    type: GeneratedQuestionType,
  ): Promise<unknown[]> {
    try {
      logger.debug('Conectando a Ollama para generar preguntas', { ollamaUrl, model, count });
      const response = await fetch(ollamaUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          stream: false,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: buildUserPrompt(reading, count, type) },
          ],
          format: buildQuestionsJsonSchema(type),
          // num_ctx explícito: el contexto por defecto depende de la VRAM y Ollama recorta en silencio
          // lo que no cabe. 4096 es lo que entra en una GPU de 4 GB (8192 falla por memoria); prompt
          // y respuesta comparten ese espacio, por eso num_predict es menor.
          options: { temperature: 0.3, num_ctx: 4096, num_predict: 2048 },
        }),
        signal: AbortSignal.timeout(OLLAMA_TIMEOUT_MS),
      });

      if (!response.ok) {
        throw new Error(`Ollama API error: ${response.statusText} (${response.status})`);
      }

      const data = (await response.json()) as { message?: { content?: string } };
      const content = (data.message?.content ?? '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
      return extractQuestionList(JSON.parse(content));
    } catch (err) {
      logger.error('Error al generar preguntas con Ollama', { model, error: err });
      const reason =
        err instanceof Error && err.name === 'TimeoutError'
          ? `sin respuesta tras ${OLLAMA_TIMEOUT_MS / 1000} s`
          : err instanceof Error
            ? err.message
            : 'error desconocido';
      throw new ExternalServiceError(`Error al comunicarse con la IA de Ollama (${model}): ${reason}`);
    }
  }
}

type ValidQuestion = z.infer<typeof createQuestionSchema>;
type GenerationReading = Parameters<typeof buildUserPrompt>[0];

/**
 * Reglas que el esquema del editor no cubre: el tipo debe ser el pedido y una afirmación de
 * verdadero/falso no puede ser una pregunta (el modelo pequeño a veces escribe «¿…?» con opciones
 * Verdadero/Falso, que no tienen sentido para el estudiante).
 */
function isAcceptable(question: ValidQuestion, requested: GeneratedQuestionType): boolean {
  if (question.type !== requested) return false;
  if (requested === 'TRUE_FALSE' && question.statement.trim().endsWith('?')) return false;
  return true;
}

/** Con esquema la lista llega en `questions`; se toleran otras formas por si el servidor ignora el esquema. */
function extractQuestionList(parsed: unknown): unknown[] {
  if (Array.isArray(parsed)) return parsed;
  if (parsed && typeof parsed === 'object') {
    const record = parsed as Record<string, unknown>;
    for (const key of ['questions', 'preguntas', 'data', 'items']) {
      if (Array.isArray(record[key])) return record[key] as unknown[];
    }
    const firstArray = Object.values(record).find((value) => Array.isArray(value));
    return Array.isArray(firstArray) ? firstArray : [record];
  }
  return [];
}
