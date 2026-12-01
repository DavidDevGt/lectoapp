import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors, spacing, typography } from '../theme/colors';

export const MARGO_POSES = ['lee', 'señala', 'curioso', 'descansa'] as const;
export type MargoPose = (typeof MARGO_POSES)[number];

interface MargoProps {
  /** Depende solo de la pantalla. Margo nunca reacciona a aciertos, errores, puntaje, racha ni ausencia. */
  pose: MargoPose;
  size?: number;
}

const FACE = {
  stroke: colors.textOnBrand,
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  fill: 'none',
};

/** Marcapáginas con muesca en V; cara de tres trazos (dos puntos y una línea). */
export function Margo({ pose, size = 54 }: MargoProps): React.JSX.Element {
  // 'lee': mirada hacia abajo-derecha.
  const eyeDx = pose === 'lee' ? 1.5 : 0;
  const eyeDy = pose === 'lee' ? 2 : 0;
  const mouth = pose === 'descansa' ? 'M23 45H31' : 'M23 44Q27 47 31 44';

  return (
    <Svg
      width={size}
      height={(size * 80) / 54}
      viewBox="0 0 54 80"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Path
        d="M13 8H41V71L27 59 13 71Z"
        fill={colors.brandPrimary}
        transform={pose === 'curioso' ? 'rotate(8 27 40)' : undefined}
      />
      <Circle cx={22 + eyeDx} cy={34 + eyeDy} r={2} fill={colors.textOnBrand} />
      <Circle cx={32 + eyeDx} cy={34 + eyeDy} r={2} fill={colors.textOnBrand} />
      <Path d={mouth} {...FACE} />
      {pose === 'curioso' && <Path d="M30 27L35 25" {...FACE} />}
      {pose === 'señala' && (
        <>
          <Path d="M41 8L50 8L41 17Z" fill={colors.brandPrimary} />
          <Path d="M50 20H44" stroke={colors.brandPrimary} strokeWidth={2} strokeLinecap="round" />
        </>
      )}
    </Svg>
  );
}

interface MarginNoteProps {
  children: React.ReactNode;
}

/** Anotación a mano al margen: línea de 2 px y tipografía manuscrita (sin negrita: la fuente no la tiene). */
export function MarginNote({ children }: MarginNoteProps): React.JSX.Element {
  return (
    <View style={styles.note}>
      <Text style={styles.text}>{children}</Text>
    </View>
  );
}

/**
 * Criterio: Margo se oculta por defecto en Básicos y Diversificado (público que
 * puede sentirla infantil). Visible en Primaria o si el grado no se conoce.
 */
export function shouldShowMargo(gradeLevel?: string): boolean {
  if (!gradeLevel) return true;
  return !/^(básicos?|basicos?|diversificado)/i.test(gradeLevel.trim());
}

const styles = StyleSheet.create({
  note: {
    borderLeftWidth: 2,
    borderLeftColor: colors.border,
    paddingLeft: spacing.sm,
  },
  text: {
    ...typography.marginNote,
    color: colors.textSecondary,
  },
});
