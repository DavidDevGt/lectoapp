import { ComprehensionLevel, ProgressionLevel } from '../../generated/prisma';

/** Qué significa cada nivel de comprensión; un modelo pequeño no lo deduce del nombre. */
const COMPREHENSION_GUIDE: Record<ComprehensionLevel, string> = {
  LITERAL:
    'LITERAL: la respuesta está escrita en el texto, con las mismas palabras o con una paráfrasis mínima (quién, qué, dónde, cuándo).',
  INFERENTIAL:
    'INFERENCIAL: la respuesta no está escrita, pero se deduce de datos del texto (causas, intenciones, consecuencias o el sentido de una expresión según su contexto).',
  CRITICAL:
    'CRÍTICO: la pregunta pide valorar un argumento, la intención del autor o la validez de una afirmación; la respuesta debe apoyarse en el texto.',
};

/** Para quién se escribe: ajusta el vocabulario y la longitud de las frases. */
const AUDIENCE: Record<ProgressionLevel, string> = {
  BEGINNER: 'estudiantes que están empezando: frases cortas y vocabulario muy sencillo',
  INTERMEDIATE: 'estudiantes con práctica lectora: frases claras y vocabulario cotidiano',
  ADVANCED: 'estudiantes con buen dominio lector: se admiten frases más largas',
  EXPERT: 'estudiantes con dominio lector alto: se admite vocabulario variado',
  SUPREME: 'estudiantes con dominio lector muy alto: se admite vocabulario y estructuras complejas',
};

export const SYSTEM_PROMPT = `Eres un especialista en evaluación de comprensión lectora para estudiantes de Guatemala.
Redactas preguntas de opción múltiple y de verdadero/falso basadas exclusivamente en el texto que se te entrega.
No uses información externa al texto, aunque la conozcas. No hagas preguntas de gramática ni preguntas que se puedan contestar sin leer el texto.
Escribe siempre en español. Responde únicamente con el objeto JSON que describe el esquema.`;

/** Esquema que Ollama impone token a token: la forma deja de depender de que el modelo obedezca el prompt. */
export const QUESTIONS_JSON_SCHEMA = {
  type: 'object',
  properties: {
    questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          statement: { type: 'string' },
          type: { type: 'string', enum: ['MULTIPLE_CHOICE', 'TRUE_FALSE'] },
          options: {
            type: 'array',
            items: {
              type: 'object',
              properties: { id: { type: 'string' }, text: { type: 'string' } },
              required: ['id', 'text'],
            },
          },
          correctAnswer: { type: 'string' },
          explanation: { type: 'string' },
        },
        required: ['statement', 'type', 'options', 'correctAnswer', 'explanation'],
      },
    },
  },
  required: ['questions'],
} as const;

interface PromptReading {
  title: string;
  content: string;
  comprehensionLevel: ComprehensionLevel;
  progressionLevel: ProgressionLevel;
}

export function buildUserPrompt(reading: PromptReading, count: number): string {
  return `Genera exactamente ${count} preguntas sobre la lectura incluida entre las etiquetas <lectura>.
Público: ${AUDIENCE[reading.progressionLevel]}.

Nivel de comprensión que debe evaluar esta lectura. Todas las preguntas deben ser de este nivel:
- ${COMPREHENSION_GUIDE[reading.comprehensionLevel]}

Tipos de pregunta (alterna ambos):
- MULTIPLE_CHOICE: enunciado en forma de pregunta y cuatro opciones con id "a", "b", "c" y "d". Solo una es correcta.
- TRUE_FALSE: enunciado en forma de afirmación y dos opciones con id "true" (texto "Verdadero") e id "false" (texto "Falso"). Mezcla afirmaciones verdaderas y falsas. correctAnswer es "true" o "false".

Reglas para las opciones:
- Las incorrectas deben ser plausibles: ideas que aparecen en el texto pero no responden la pregunta, exageraciones, o confusiones de personajes, causas o fechas.
- Las opciones deben tener longitud parecida.
- No uses "todas las anteriores", "ninguna de las anteriores" ni "ambas".
- Varía la posición de la respuesta correcta entre las preguntas.

Explicación: una o dos frases que indiquen en qué idea del texto se apoya la respuesta correcta.

Título: ${reading.title}
<lectura>
${reading.content}
</lectura>`;
}
