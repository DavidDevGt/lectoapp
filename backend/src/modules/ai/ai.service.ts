import { PrismaClient, Question, QuestionType } from '../../generated/prisma';
import { env } from '../../config/env';
import { logger } from '../../config/logger';
import { ExternalServiceError, NotFoundError } from '../../shared/errors';
import { sanitizePlainText } from '../../shared/utils/sanitize-html';

export interface OllamaGeneratedQuestion {
  statement: string;
  type?: QuestionType;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
}

const DEFAULT_OLLAMA_URL = 'http://localhost:11434';
const OLLAMA_DEFAULT_PORT = '11434';
// La generación local en CPU puede tardar; pasado este tiempo se asume el modelo caído.
const OLLAMA_TIMEOUT_MS = 120_000;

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
    return `${DEFAULT_OLLAMA_URL}/api/generate`;
  }

  // `origin` descarta ya cualquier ruta o barra final.
  return `${url.origin}/api/generate`;
}

export class AiService {
  constructor(private readonly prisma: PrismaClient) {}

  async generateQuestionsForReading(readingId: string, count = 5): Promise<Question[]> {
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

    const prompt = `Eres un profesor experto en evaluación educativa y comprensión lectora en español.
Genera EXACTAMENTE ${count} preguntas distintas de evaluación sobre la siguiente lectura de nivel ${reading.comprehensionLevel}.

Título de la lectura: "${reading.title}"
Contenido de la lectura:
"${reading.content}"

REGLAS DE GENERACIÓN OBLIGATORIAS:
1. Genera EXACTAMENTE ${count} preguntas. Ni más ni menos.
2. Combina preguntas de opción múltiple (con 4 opciones a, b, c, d) y de verdadero/falso.
3. Las opciones deben ser plausibles y basadas directamente en la lectura.
4. Debes devolver ÚNICAMENTE un objeto JSON válido con la propiedad "questions" que contenga la lista de las ${count} preguntas.

Estructura JSON exacta requerida:
{
  "questions": [
    {
      "statement": "Pregunta 1 clara sobre el texto",
      "type": "MULTIPLE_CHOICE",
      "options": [
        { "id": "a", "text": "Texto opción A" },
        { "id": "b", "text": "Texto opción B" },
        { "id": "c", "text": "Texto opción C" },
        { "id": "d", "text": "Texto opción D" }
      ],
      "correctAnswer": "a",
      "explanation": "Explicación basada directamente en la lectura"
    }
  ]
}`;

    let generatedRawList: OllamaGeneratedQuestion[] = [];

    try {
      logger.debug('Conectando a Ollama para generar preguntas', { ollamaUrl, model, count });
      const response = await fetch(ollamaUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt,
          stream: false,
          format: 'json',
          options: {
            temperature: 0.7,
            num_predict: 3072,
          },
        }),
        signal: AbortSignal.timeout(OLLAMA_TIMEOUT_MS),
      });

      if (!response.ok) {
        throw new Error(`Ollama API error: ${response.statusText} (${response.status})`);
      }

      const data = (await response.json()) as { response: string };
      const cleanResponse = data.response.replace(/<think>[\s\S]*?<\/think>/g, '').trim();

      const parsedJSON = JSON.parse(cleanResponse);
      if (Array.isArray(parsedJSON)) {
        generatedRawList = parsedJSON;
      } else if (parsedJSON.questions && Array.isArray(parsedJSON.questions)) {
        generatedRawList = parsedJSON.questions;
      } else if (parsedJSON.preguntas && Array.isArray(parsedJSON.preguntas)) {
        generatedRawList = parsedJSON.preguntas;
      } else if (parsedJSON.data && Array.isArray(parsedJSON.data)) {
        generatedRawList = parsedJSON.data;
      } else if (parsedJSON.items && Array.isArray(parsedJSON.items)) {
        generatedRawList = parsedJSON.items;
      } else {
        const arrayProperty = Object.values(parsedJSON).find((val) => Array.isArray(val));
        if (arrayProperty && Array.isArray(arrayProperty)) {
          generatedRawList = arrayProperty as OllamaGeneratedQuestion[];
        } else {
          generatedRawList = [parsedJSON];
        }
      }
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

    const createdQuestions: Question[] = [];

    for (const q of generatedRawList.slice(0, count)) {
      const questionType: QuestionType =
        q.type === 'TRUE_FALSE' || (Array.isArray(q.options) && q.options.length === 2)
          ? 'TRUE_FALSE'
          : 'MULTIPLE_CHOICE';

      const rawOptions = Array.isArray(q.options) ? q.options : [
        { id: 'a', text: 'Opción A' },
        { id: 'b', text: 'Opción B' },
      ];

      const options = rawOptions.map((opt) => ({
        id: sanitizePlainText(String(opt.id)),
        text: sanitizePlainText(String(opt.text)),
      }));

      const rawStatement = q.statement || 'Pregunta de comprensión lectora';
      const rawExplanation = q.explanation || 'Respuesta basada en la lectura';

      const question = await this.prisma.question.create({
        data: {
          readingId,
          statement: sanitizePlainText(rawStatement),
          type: questionType,
          options,
          correctAnswer: sanitizePlainText(String(q.correctAnswer || (options[0]?.id ?? 'a'))),
          explanation: sanitizePlainText(rawExplanation),
          order: currentOrder++,
          status: 'DRAFT',
          isAiGenerated: true,
        },
      });

      createdQuestions.push(question);
    }

    return createdQuestions;
  }
}
