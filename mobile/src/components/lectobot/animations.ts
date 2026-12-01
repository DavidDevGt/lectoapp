import { Animated, Easing } from 'react-native';
import type { LectoBotAnimation } from './types';

/** Valores animados del cuerpo y las aletas. Todos usan el driver nativo (transform/opacity). */
export interface MotionValues {
  tilt: Animated.Value;
  lift: Animated.Value;
  scaleX: Animated.Value;
  scaleY: Animated.Value;
  finLeft: Animated.Value;
  finRight: Animated.Value;
  badge: Animated.Value;
}

export function createMotionValues(): MotionValues {
  return {
    tilt: new Animated.Value(0),
    lift: new Animated.Value(0),
    scaleX: new Animated.Value(1),
    scaleY: new Animated.Value(1),
    finLeft: new Animated.Value(0),
    finRight: new Animated.Value(0),
    badge: new Animated.Value(0),
  };
}

interface Pose {
  tilt: number;
  scale: number;
  finLeft: number;
  finRight: number;
}

/** Pose sostenida de cada acción (grados). Saludo y celebración son de una pasada y vuelven a idle. */
const HELD: Record<LectoBotAnimation, Pose> = {
  idle: { tilt: 0, scale: 1, finLeft: 0, finRight: 0 },
  greeting: { tilt: 0, scale: 1, finLeft: 0, finRight: 0 },
  celebrating: { tilt: 0, scale: 1, finLeft: 0, finRight: 0 },
  explaining: { tilt: 4, scale: 1, finLeft: 0, finRight: 55 },
  encouraging: { tilt: 5, scale: 1.03, finLeft: 22, finRight: 22 },
  thinking: { tilt: -3, scale: 1, finLeft: 0, finRight: 100 },
};

/** Estas acciones muestran un indicador aun sin movimiento. */
const SHOWS_BADGE: ReadonlySet<LectoBotAnimation> = new Set(['thinking', 'celebrating']);

const ease = Easing.inOut(Easing.cubic);
type Step = readonly [to: number, ms: number];

const to = (value: Animated.Value, toValue: number, duration: number): Animated.CompositeAnimation =>
  Animated.timing(value, { toValue, duration, easing: ease, useNativeDriver: true });

const track = (value: Animated.Value, steps: Step[]): Animated.CompositeAnimation =>
  Animated.sequence(steps.map(([target, ms]) => to(value, target, ms)));

function holdPose(v: MotionValues, pose: Pose, ms: number): Animated.CompositeAnimation {
  return Animated.parallel([
    to(v.tilt, pose.tilt, ms),
    to(v.scaleX, pose.scale, ms),
    to(v.scaleY, pose.scale, ms),
    to(v.finLeft, pose.finLeft, ms),
    to(v.finRight, pose.finRight, ms),
  ]);
}

/** Saludo: leve inclinación y la aleta derecha saluda con vaivén. */
function greeting(v: MotionValues): Animated.CompositeAnimation {
  return Animated.parallel([
    track(v.tilt, [[-5, 480], [-5, 1300], [0, 600]]),
    track(v.finRight, [[75, 480], [50, 360], [75, 360], [50, 360], [75, 360], [0, 480]]),
  ]);
}

/** Celebración: anticipación (squash), impulso (stretch) y aterrizaje elástico. `k` = px por unidad del lienzo. */
function celebrating(v: MotionValues, k: number): Animated.CompositeAnimation {
  return Animated.parallel([
    track(v.scaleX, [[1.06, 320], [0.95, 360], [1.07, 360], [0.98, 290], [1, 470]]),
    track(v.scaleY, [[0.9, 320], [1.08, 360], [0.92, 360], [1.03, 290], [1, 470]]),
    track(v.lift, [[0, 320], [-26 * k, 360], [0, 360], [0, 760]]),
    track(v.finLeft, [[0, 320], [80, 360], [80, 360], [62, 290], [0, 470]]),
    track(v.finRight, [[0, 320], [80, 360], [80, 360], [62, 290], [0, 470]]),
    track(v.badge, [[0, 540], [1, 250], [1, 900], [0, 300]]),
  ]);
}

/**
 * Lleva al personaje a la pose de la acción y reproduce su gesto. Con
 * "reducir movimiento" salta a la pose final, sin gestos. Devuelve cómo detenerlo.
 */
export function runMotion(
  animation: LectoBotAnimation,
  v: MotionValues,
  k: number,
  reducedMotion: boolean,
): () => void {
  const pose = HELD[animation];

  if (reducedMotion) {
    v.tilt.setValue(pose.tilt);
    v.scaleX.setValue(pose.scale);
    v.scaleY.setValue(pose.scale);
    v.lift.setValue(0);
    v.finLeft.setValue(pose.finLeft);
    v.finRight.setValue(pose.finRight);
    v.badge.setValue(SHOWS_BADGE.has(animation) ? 1 : 0);
    return () => undefined;
  }

  const gesture =
    animation === 'greeting' ? greeting(v) : animation === 'celebrating' ? celebrating(v, k) : null;
  const questionMark =
    animation === 'thinking'
      ? Animated.loop(track(v.badge, [[1, 700], [1, 1500], [0, 700], [0, 300]]))
      : null;

  const steps = [holdPose(v, pose, gesture ? 350 : 600)];
  if (gesture) steps.push(gesture);
  if (!gesture && !questionMark) steps.push(to(v.badge, 0, 200));

  const run = Animated.parallel([Animated.sequence(steps), ...(questionMark ? [questionMark] : [])]);
  run.start();
  return () => run.stop();
}
