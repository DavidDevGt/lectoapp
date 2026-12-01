import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { borderRadius, colors, spacing, typography } from '../theme/colors';
import { ComprehensionLevel, ProgressionLevel } from '../types/api';
import { LevelIcon } from './icons/LevelIcon';
import { ProgressPage } from './ProgressPage';

interface ComprehensionTheme {
  label: string;
  bg: string;
  fg: string;
  solid: string;
}

const COMPREHENSION: Record<ComprehensionLevel, ComprehensionTheme> = {
  LITERAL: { label: 'Literal', bg: colors.literalBg, fg: colors.literalFg, solid: colors.literalSolid },
  INFERENTIAL: {
    label: 'Inferencial',
    bg: colors.inferentialBg,
    fg: colors.inferentialFg,
    solid: colors.inferentialSolid,
  },
  CRITICAL: { label: 'Crítico', bg: colors.criticalBg, fg: colors.criticalFg, solid: colors.criticalSolid },
};

/** El nivel nombra el tramo del camino, no a la persona. */
const PROGRESSION: Record<ProgressionLevel, { label: string; step: number }> = {
  BEGINNER: { label: 'Principiante', step: 1 },
  INTERMEDIATE: { label: 'Intermedio', step: 2 },
  ADVANCED: { label: 'Avanzado', step: 3 },
  EXPERT: { label: 'Experto', step: 4 },
  SUPREME: { label: 'Supremo', step: 5 },
};

export function comprehensionLabel(level: ComprehensionLevel): string {
  return COMPREHENSION[level]?.label ?? level;
}

export function progressionLabel(level: ProgressionLevel): string {
  return PROGRESSION[level]?.label ?? level;
}

/** Posición del tramo, de 1 a 5 (1 si el nivel no se reconoce). */
export function progressionStep(level: ProgressionLevel): number {
  return PROGRESSION[level]?.step ?? 1;
}

type BadgeProps =
  | { type: 'comprehension'; level: ComprehensionLevel; size?: 'sm' | 'md' }
  | { type: 'progression'; level: ProgressionLevel; size?: 'sm' | 'md' };

export function Badge(props: BadgeProps): React.JSX.Element {
  const isSmall = props.size === 'sm';

  if (props.type === 'comprehension') {
    const theme = COMPREHENSION[props.level] ?? {
      label: String(props.level),
      bg: colors.bgSunken,
      fg: colors.textSecondary,
      solid: colors.textSecondary,
    };
    return (
      <View
        accessible
        accessibilityLabel={`Nivel de comprensión: ${theme.label}`}
        style={[styles.badge, { backgroundColor: theme.bg }, isSmall && styles.badgeSmall]}
      >
        <LevelIcon level={props.level} size={isSmall ? 16 : 20} color={theme.solid} />
        <Text style={[styles.text, { color: theme.fg }, isSmall && styles.textSmall]}>
          {theme.label}
        </Text>
      </View>
    );
  }

  const progression = PROGRESSION[props.level] ?? { label: String(props.level), step: 1 };
  return (
    <View
      accessible
      accessibilityLabel={`Nivel de estudiante: Tramo ${progression.step} de 5, ${progression.label}`}
      style={[styles.badge, { backgroundColor: colors.bgSunken }, isSmall && styles.badgeSmall]}
    >
      <ProgressPage step={progression.step} size={isSmall ? 16 : 20} />
      <Text style={[styles.text, { color: colors.textSecondary }, isSmall && styles.textSmall]}>
        {`Tramo ${progression.step} de 5 · ${progression.label}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  badgeSmall: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  text: {
    ...typography.levelLabel,
  },
  textSmall: {
    fontSize: 11,
    lineHeight: 15,
  },
});
