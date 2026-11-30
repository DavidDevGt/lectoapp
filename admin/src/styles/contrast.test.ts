import { describe, it, expect } from 'vitest';
import { tokens, type TokenName } from './tokens';

/**
 * Contraste WCAG 2.2 AA de las parejas de color que el panel usa de verdad.
 *
 * Sin este test, la paleta puede volver a aclararse un token a la vez sin que
 * nada lo note. Texto normal 4,5:1; texto grande y componentes de interfaz 3:1
 * (criterios 1.4.3 y 1.4.11).
 */

function luminance(hex: string): number {
  const channels = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * channels[0]! + 0.7152 * channels[1]! + 0.0722 * channels[2]!;
}

function ratio(foreground: TokenName, background: TokenName): number {
  const a = luminance(tokens[foreground]);
  const b = luminance(tokens[background]);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

const TEXT = 4.5;
const UI = 3;

type Pair = [label: string, foreground: TokenName, background: TokenName, minimum: number];

const SURFACES = ['--color-bg-app', '--color-bg-surface', '--color-bg-sunken'] as const;

const pairs: Pair[] = [
  ...SURFACES.flatMap((bg): Pair[] => [
    [`texto principal sobre ${bg}`, '--color-text-primary', bg, TEXT],
    [`texto secundario sobre ${bg}`, '--color-text-secondary', bg, TEXT],
    [`texto de ayuda sobre ${bg}`, '--color-text-muted', bg, TEXT],
    [`enlace y marca sobre ${bg}`, '--color-brand-fg', bg, TEXT],
    [`borde de control sobre ${bg}`, '--color-border-strong', bg, UI],
    [`anillo de foco sobre ${bg}`, '--color-focus-ring', bg, UI],
  ]),
  ['texto sobre botón de marca', '--color-text-on-brand', '--color-brand-solid', TEXT],
  ['texto sobre botón de marca (hover)', '--color-text-on-brand', '--color-brand-solid-hover', TEXT],
  ['texto de menú lateral', '--color-text-on-dark', '--color-sidebar-bg', TEXT],
  ['texto del ítem activo del menú', '--color-text-on-dark', '--color-sidebar-active', TEXT],
  ['texto sobre chip de marca', '--color-text-primary', '--color-brand-bg', TEXT],

  ['etiqueta Literal', '--color-literal-fg', '--color-literal-bg', TEXT],
  ['etiqueta Inferencial', '--color-inferential-fg', '--color-inferential-bg', TEXT],
  ['etiqueta Crítico', '--color-critical-fg', '--color-critical-bg', TEXT],
  ['ícono Literal sobre la hoja', '--color-literal-solid', '--color-bg-surface', UI],
  ['ícono Inferencial sobre la hoja', '--color-inferential-solid', '--color-bg-surface', UI],
  ['ícono Crítico sobre la hoja', '--color-critical-solid', '--color-bg-surface', UI],

  ['acierto (texto)', '--color-success-fg', '--color-success-bg', TEXT],
  ['acierto (ícono)', '--color-success-solid', '--color-bg-surface', UI],
  ['revisar (texto)', '--color-pending-fg', '--color-pending-bg', TEXT],
  ['revisar (texto, hover)', '--color-pending-fg', '--color-pending-bg-hover', TEXT],
  ['revisar (ícono)', '--color-pending-solid', '--color-bg-surface', UI],
  ['peligro (texto)', '--color-danger-fg', '--color-danger-bg', TEXT],
  ['peligro (ícono)', '--color-danger-solid', '--color-bg-surface', UI],
  ['texto sobre botón de peligro', '--color-text-on-brand', '--color-danger-solid', TEXT],
  ['texto sobre botón de peligro (hover)', '--color-text-on-brand', '--color-danger-solid-hover', TEXT],

  ['estado Borrador', '--color-status-draft-fg', '--color-status-draft-bg', TEXT],
  ['estado Archivada', '--color-status-archived-fg', '--color-status-archived-bg', TEXT],

  ...(
    [
      '--color-level-beginner',
      '--color-level-intermediate',
      '--color-level-advanced',
      '--color-level-expert',
      '--color-level-supreme',
    ] as const
  ).map((level): Pair => [`barra de progresión ${level}`, level, '--color-bg-surface', UI]),
];

describe('contraste de la paleta del panel', () => {
  it.each(pairs)('%s cumple el mínimo', (_label, foreground, background, minimum) => {
    expect(ratio(foreground, background)).toBeGreaterThanOrEqual(minimum);
  });

  it('los tres niveles de comprensión no comparten ningún color', () => {
    const solids = new Set([
      tokens['--color-literal-solid'],
      tokens['--color-inferential-solid'],
      tokens['--color-critical-solid'],
    ]);
    expect(solids.size).toBe(3);
  });

  it('la progresión no reutiliza ningún color de la comprensión (eje propio)', () => {
    const comprehension = new Set<string>([
      tokens['--color-literal-bg'],
      tokens['--color-literal-solid'],
      tokens['--color-inferential-bg'],
      tokens['--color-inferential-solid'],
      tokens['--color-critical-bg'],
      tokens['--color-critical-solid'],
    ]);
    for (const level of [
      tokens['--color-level-beginner'],
      tokens['--color-level-intermediate'],
      tokens['--color-level-advanced'],
      tokens['--color-level-expert'],
      tokens['--color-level-supreme'],
    ]) {
      expect(comprehension.has(level)).toBe(false);
    }
  });
});
