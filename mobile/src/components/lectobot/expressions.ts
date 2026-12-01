import type { EyeState, Expression, LectoBotAnimation, LectoBotExpression } from './types';

const eye = (shape: EyeState['shape'], patch: Partial<EyeState> = {}): EyeState => ({
  shape,
  x: 0,
  y: 0,
  rotate: 0,
  scaleX: 1,
  scaleY: 1,
  opacity: 1,
  ...patch,
});

const still = { x: 0, y: 0 };

/** Un ojo '>' o '<': el derecho se espeja con scaleX -1. */
const chevrons = (patch: Partial<EyeState> = {}): Pick<Expression, 'left' | 'right'> => ({
  left: eye('chevron', patch),
  right: eye('chevron', { ...patch, scaleX: -1 }),
});

export const EXPRESSIONS: Record<LectoBotExpression, Expression> = {
  neutral: {
    label: 'tranquilo',
    left: eye('capsule'),
    right: eye('capsule'),
    look: still,
    mouth: false,
  },
  happy: {
    label: 'contento',
    left: eye('arc'),
    right: eye('arc'),
    look: still,
    mouth: false,
  },
  curious: {
    label: 'curioso',
    left: eye('capsule', { scaleY: 1.12, y: -1 }),
    right: eye('capsule', { scaleY: 0.88, rotate: 10 }),
    look: { x: 2, y: -1 },
    mouth: false,
  },
  thinking: {
    label: 'pensando',
    left: eye('capsule', { x: 3, y: -5, scaleY: 0.9 }),
    right: eye('capsule', { x: 3, y: -5, scaleY: 0.9 }),
    look: { x: 3, y: -2 },
    mouth: false,
  },
  surprised: {
    label: 'sorprendido',
    left: eye('circle'),
    right: eye('circle'),
    look: still,
    mouth: true,
  },
  confused: {
    label: 'confundido',
    left: eye('capsule', { rotate: -10 }),
    right: eye('chevron', { scaleX: -1, scaleY: 0.85 }),
    look: { x: -2, y: 0 },
    mouth: false,
  },
  excited: {
    label: 'celebrando',
    ...chevrons({ scaleX: 1.1, scaleY: 1.1 }),
    look: { x: 0, y: -1 },
    mouth: false,
  },
  sad: {
    label: 'comprensivo',
    left: eye('capsule', { rotate: 14, y: 3, scaleY: 0.9 }),
    right: eye('capsule', { rotate: -14, y: 3, scaleY: 0.9 }),
    look: { x: 0, y: 2 },
    mouth: false,
  },
  sleepy: {
    label: 'con sueño',
    left: eye('lid'),
    right: eye('lid'),
    look: { x: 0, y: 1 },
    mouth: false,
  },
  winking: {
    label: 'guiñando',
    left: eye('arc'),
    right: eye('capsule'),
    look: { x: 1, y: 0 },
    mouth: false,
  },
  explaining: {
    label: 'explicando',
    left: eye('capsule', { scaleY: 1.08 }),
    right: eye('capsule', { scaleY: 1.08 }),
    look: { x: 2, y: 0 },
    mouth: false,
  },
  encouraging: {
    label: 'animándote',
    left: eye('capsule', { scaleX: 1.2, scaleY: 0.85 }),
    right: eye('capsule', { scaleX: 1.2, scaleY: 0.85 }),
    look: { x: 0, y: 1 },
    mouth: false,
  },
};

/** Expresión por defecto de cada animación, cuando el llamador no fija una. */
export const ANIMATION_EXPRESSION: Record<LectoBotAnimation, LectoBotExpression> = {
  idle: 'neutral',
  greeting: 'happy',
  thinking: 'thinking',
  explaining: 'explaining',
  celebrating: 'excited',
  encouraging: 'encouraging',
};
