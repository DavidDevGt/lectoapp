import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { borderRadius, colors, fonts, spacing, typography } from '../../theme/colors';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { createMotionValues, runMotion } from './animations';
import { ANIMATION_EXPRESSION, EXPRESSIONS } from './expressions';
import { BadgeLayer, BodyLayer, FaceLayer, FinLayer } from './layers';
import type { LectoBotAnimation, LectoBotExpression } from './types';
import { useBlink, useIdleLoops } from './useIdleLoops';

export interface LectoBotProps {
  /** Si se omite, la animación elige la suya (celebrating da excited, etc.). */
  expression?: LectoBotExpression;
  animation?: LectoBotAnimation;
  /** Alto y ancho en dp. Hasta 48 se omiten los indicadores flotantes. */
  size?: number;
  /** Mensaje corto en una burbuja al lado del personaje. */
  message?: string;
  /** Adorno sin significado propio: se oculta a lectores de pantalla. */
  decorative?: boolean;
}

/** A este tamaño o menos solo quedan esfera, visor y ojos. */
const MAX_COMPACT_SIZE = 48;
const LOOK_MS = 450;

const deg = (value: Animated.Value, sign = 1): Animated.AnimatedInterpolation<string> =>
  value.interpolate({ inputRange: [-360, 360], outputRange: [`${-360 * sign}deg`, `${360 * sign}deg`] });

interface FinRigProps {
  size: number;
  side: 'left' | 'right';
  pose: Animated.Value;
  sway: Animated.Value;
}

/**
 * Cada aleta es una capa independiente que gira sobre su anclaje en el costado
 * (26, 116 en el lienzo). El balanceo de idle y el gesto de la acción van en
 * dos vistas anidadas para sumarse sin pisarse.
 */
function FinRig({ size, side, pose, sway }: FinRigProps): React.JSX.Element {
  const k = size / 200;
  const sign = side === 'left' ? 1 : -1;
  const ox = -74 * k * sign;
  const oy = 16 * k;
  const pivot = (rotate: Animated.AnimatedInterpolation<string>) => [
    { translateX: ox },
    { translateY: oy },
    { rotate },
    { translateX: -ox },
    { translateY: -oy },
  ];
  const swayDeg = sway.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${-6 * sign}deg`] });

  return (
    <Animated.View style={[styles.layer, { transform: pivot(swayDeg) }]}>
      <Animated.View style={[styles.layer, { transform: pivot(deg(pose, sign)) }]}>
        <FinLayer size={size} side={side} />
      </Animated.View>
    </Animated.View>
  );
}

export function LectoBot({
  expression,
  animation = 'idle',
  size = 160,
  message,
  decorative = false,
}: LectoBotProps): React.JSX.Element {
  const k = size / 200;
  const reducedMotion = useReducedMotion();
  const current = expression ?? ANIMATION_EXPRESSION[animation];
  const face = EXPRESSIONS[current];

  const motion = useRef(createMotionValues()).current;
  const idle = useIdleLoops(reducedMotion);
  const blinking = useBlink(reducedMotion);
  const lookX = useRef(new Animated.Value(face.look.x * k)).current;
  const lookY = useRef(new Animated.Value(face.look.y * k)).current;

  useEffect(() => runMotion(animation, motion, k, reducedMotion), [animation, motion, k, reducedMotion]);

  useEffect(() => {
    const move = (value: Animated.Value, to: number): Animated.CompositeAnimation =>
      Animated.timing(value, {
        toValue: to,
        duration: reducedMotion ? 0 : LOOK_MS,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: true,
      });
    const run = Animated.parallel([move(lookX, face.look.x * k), move(lookY, face.look.y * k)]);
    run.start();
    return () => run.stop();
  }, [face, k, lookX, lookY, reducedMotion]);

  // Escalas y giros se hacen sobre la base de la esfera (100, 186 en el lienzo).
  const baseY = 86 * k;
  const floatStyle = useMemo(
    () => ({
      transform: [
        { translateY: idle.float.interpolate({ inputRange: [0, 1], outputRange: [0, -8 * k] }) },
        { translateY: baseY },
        { scaleX: idle.float.interpolate({ inputRange: [0, 1], outputRange: [1.03, 0.99] }) },
        { scaleY: idle.float.interpolate({ inputRange: [0, 1], outputRange: [0.97, 1.01] }) },
        { translateY: -baseY },
      ],
    }),
    [idle.float, k, baseY],
  );
  const shadowStyle = {
    opacity: idle.float.interpolate({ inputRange: [0, 1], outputRange: [0.22, 0.13] }),
    transform: [{ scaleX: idle.float.interpolate({ inputRange: [0, 1], outputRange: [1, 0.84] }) }],
  };

  const accessibility = decorative
    ? ({ accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' } as const)
    : ({
        accessible: true,
        accessibilityRole: 'image',
        accessibilityLabel: `LectoBot, ${face.label}`,
      } as const);

  const bot = (
    <View style={{ width: size, height: size }} testID="lectobot" {...accessibility}>
      <Animated.View
        style={[
          styles.shadow,
          { left: 46 * k, top: 180 * k, width: 108 * k, height: 16 * k },
          shadowStyle,
        ]}
      />
      <Animated.View style={[styles.layer, floatStyle]}>
        <Animated.View
          style={[
            styles.layer,
            {
              transform: [
                { translateY: motion.lift },
                { translateY: baseY },
                { rotate: deg(motion.tilt) },
                { scaleX: motion.scaleX },
                { scaleY: motion.scaleY },
                { translateY: -baseY },
              ],
            },
          ]}
        >
          <BodyLayer size={size} />
          <FinRig size={size} side="left" pose={motion.finLeft} sway={idle.swayLeft} />
          <FinRig size={size} side="right" pose={motion.finRight} sway={idle.swayRight} />
          <Animated.View style={[styles.layer, { transform: [{ translateX: lookX }, { translateY: lookY }] }]}>
            <FaceLayer size={size} expression={face} blinking={blinking} />
          </Animated.View>
        </Animated.View>
      </Animated.View>
      {size > MAX_COMPACT_SIZE && (
        <Animated.View style={[styles.layer, { opacity: motion.badge }]} testID="lectobot-badge">
          <BadgeLayer size={size} animation={animation} />
        </Animated.View>
      )}
    </View>
  );

  if (!message) return bot;

  return (
    <View style={styles.row}>
      {bot}
      <View style={styles.bubble}>
        <Text style={styles.bubbleText}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  layer: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  shadow: { position: 'absolute', borderRadius: borderRadius.full, backgroundColor: colors.textPrimary },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  bubble: {
    flexShrink: 1,
    backgroundColor: colors.bgSurface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  bubbleText: { ...typography.feedback, fontFamily: fonts.text, color: colors.textPrimary },
});
