/**
 * Tokens de diseño del panel, disponibles como literales de TypeScript.
 *
 * La fuente única es `contracts/design-tokens.json`: de ahí se generan este
 * objeto (`tokens.generated.ts`) y el CSS (`tokens.css`) con `pnpm tokens:build`.
 * Existe en TypeScript además de en CSS porque Recharts recibe los colores como
 * props de JavaScript y no puede leer variables CSS. `tokens.test.ts` y
 * `tokens-pipeline.test.ts` fallan si algún archivo generado se desincroniza.
 *
 * ── Reglas de la paleta ──────────────────────────────────────────────────────
 *
 * 1. Cada color semántico es una TERNA, no un valor suelto:
 *      -bg     fondo tintado suave, para badges y chips
 *      -fg     texto o borde sobre ese fondo (y legible también sobre blanco)
 *      -solid  relleno saturado, para barras de gráfica y botones
 *    Verificado: todas las parejas -fg sobre -bg y -fg sobre blanco superan
 *    WCAG AA para texto normal (>= 4.5:1).
 *
 * 2. Un eje semántico = una familia cromática. No se reutilizan tonos entre ejes:
 *      · Nivel de comprensión  → rampa ordenada cielo → índigo → fucsia
 *        (es una progresión cognitiva: literal, inferencial, crítico)
 *      · Nivel de progresión   → rampa de logro, solo en gráficas
 *      · Estado de flujo       → verde (aprobado), ámbar (pendiente/IA), rojo (destructivo)
 *      · Estado de lectura     → neutros; "archivada" NO es roja, porque archivar
 *        no es destructivo y el rojo queda reservado para eliminar
 *
 * 3. Dos `-solid` solo alcanzan AA para texto grande y componentes de UI
 *    (`--color-literal-solid` 4.10:1 y `--color-success-solid` 3.30:1 contra
 *    blanco). Se usan como relleno de gráfica y borde de badge, nunca como
 *    fondo de texto pequeño en blanco.
 */

import { tokens } from './tokens.generated';

export { tokens };

export type TokenName = keyof typeof tokens;

/** Devuelve el valor literal de un token, para pasarlo a librerías que no leen CSS. */
export function token(name: TokenName): string {
  return tokens[name];
}

/**
 * Colores para Recharts, que necesita literales de JavaScript.
 * Se derivan de `tokens`, así que no pueden divergir de lo que ve el CSS.
 */
export const chartColors = {
  comprehension: {
    LITERAL: tokens['--color-literal-solid'],
    INFERENTIAL: tokens['--color-inferential-solid'],
    CRITICAL: tokens['--color-critical-solid'],
  },
  progression: {
    BEGINNER: tokens['--color-level-beginner'],
    INTERMEDIATE: tokens['--color-level-intermediate'],
    ADVANCED: tokens['--color-level-advanced'],
    EXPERT: tokens['--color-level-expert'],
    SUPREME: tokens['--color-level-supreme'],
  },
  readingStatus: {
    DRAFT: tokens['--color-neutral-500'],
    PUBLISHED: tokens['--color-success-solid'],
    ARCHIVED: tokens['--color-level-beginner'],
  },
  questionStatus: {
    DRAFT: tokens['--color-pending-solid'],
    APPROVED: tokens['--color-success-solid'],
  },
  accent: tokens['--color-brand-solid'],
  axis: tokens['--color-neutral-400'],
  grid: tokens['--color-border'],
} as const;
