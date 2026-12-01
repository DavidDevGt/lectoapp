import { useEffect, useRef, useState } from 'react';
import { Animated, Easing } from 'react-native';

const BLINK_MS = 140;
const MIN_GAP_MS = 2200;
const GAP_RANGE_MS = 3800;
const FOLLOW_LEFT_MS = 350;
const FOLLOW_RIGHT_MS = 600;
const HALF_CYCLE_MS = 2000;

const wave = (value: Animated.Value): Animated.CompositeAnimation => {
  const half = (toValue: number): Animated.CompositeAnimation =>
    Animated.timing(value, {
      toValue,
      duration: HALF_CYCLE_MS,
      easing: Easing.inOut(Easing.sin),
      useNativeDriver: true,
    });
  return Animated.loop(Animated.sequence([half(1), half(0)]));
};

export interface IdleValues {
  /** 0 (punto más bajo, comprimido) a 1 (punto más alto). Ciclo de 4 s. */
  float: Animated.Value;
  /** Oscilación de las aletas, con desfase (follow through). */
  swayLeft: Animated.Value;
  swayRight: Animated.Value;
}

/** Flotación y oscilación permanentes. Quietas con "reducir movimiento". */
export function useIdleLoops(reducedMotion: boolean): IdleValues {
  const values = useRef<IdleValues>({
    float: new Animated.Value(0),
    swayLeft: new Animated.Value(0),
    swayRight: new Animated.Value(0),
  }).current;

  useEffect(() => {
    if (reducedMotion) return;
    const loops = [
      wave(values.float),
      Animated.sequence([Animated.delay(FOLLOW_LEFT_MS), wave(values.swayLeft)]),
      Animated.sequence([Animated.delay(FOLLOW_RIGHT_MS), wave(values.swayRight)]),
    ];
    loops.forEach((loop) => loop.start());
    return () => {
      loops.forEach((loop) => loop.stop());
      values.float.setValue(0);
      values.swayLeft.setValue(0);
      values.swayRight.setValue(0);
    };
  }, [reducedMotion, values]);

  return values;
}

/** Parpadeo a intervalos irregulares. */
export function useBlink(reducedMotion: boolean): boolean {
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    let timer: ReturnType<typeof setTimeout>;
    const scheduleBlink = (): void => {
      timer = setTimeout(() => {
        setBlinking(true);
        timer = setTimeout(() => {
          setBlinking(false);
          scheduleBlink();
        }, BLINK_MS);
      }, MIN_GAP_MS + Math.random() * GAP_RANGE_MS);
    };
    scheduleBlink();
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  return blinking && !reducedMotion;
}
