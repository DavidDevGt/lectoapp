export type LectoBotExpression =
  | 'neutral'
  | 'happy'
  | 'curious'
  | 'thinking'
  | 'surprised'
  | 'confused'
  | 'excited'
  | 'sad'
  | 'sleepy'
  | 'winking'
  | 'explaining'
  | 'encouraging';

export type LectoBotAnimation =
  | 'idle'
  | 'greeting'
  | 'thinking'
  | 'explaining'
  | 'celebrating'
  | 'encouraging';

/** Formas de ojo. Cada ojo dibuja todas y deja visible solo la activa. */
export type EyeShape = 'capsule' | 'arc' | 'circle' | 'chevron' | 'lid';

/** Estado de un ojo: forma + transformación 2D (todo animable con transform/opacity). */
export interface EyeState {
  shape: EyeShape;
  x: number;
  y: number;
  /** Grados. */
  rotate: number;
  scaleX: number;
  scaleY: number;
  opacity: number;
}

export interface Expression {
  label: string;
  left: EyeState;
  right: EyeState;
  /** Desplazamiento del visor completo (giro de cabeza). */
  look: { x: number; y: number };
  /** Abertura circular mínima, solo para asombro. */
  mouth: boolean;
}
