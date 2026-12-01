import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  borderRadius,
  colors,
  fonts,
  shadows,
  spacing,
  touchTarget,
  typography,
} from '../theme/colors';
import { ReadingListItem } from '../types/api';
import { Badge, comprehensionLabel, progressionLabel, progressionStep } from './Badge';
import { UiIcon } from './icons/UiIcon';

interface ReadingCardProps {
  reading: ReadingListItem;
  onPress: () => void;
}

function ReadingCardComponent({ reading, onPress }: ReadingCardProps) {
  const tramo = `Tramo ${progressionStep(reading.progressionLevel)} · ${progressionLabel(reading.progressionLevel)}`;
  const questionsLabel =
    reading.questionsCount === 1 ? '1 pregunta' : `${reading.questionsCount} preguntas`;

  return (
    <Pressable
      accessibilityRole="button"
      // Una sola etiqueta compuesta: el lector de pantalla no recorre badge por badge.
      accessibilityLabel={`${reading.title}. Comprensión ${comprehensionLabel(
        reading.comprehensionLevel,
      )}. Tramo ${progressionStep(reading.progressionLevel)}, ${progressionLabel(
        reading.progressionLevel,
      )}. ${reading.estimatedTimeMin} minutos de lectura. ${questionsLabel}.`}
      accessibilityHint="Abre la lectura"
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
    >
      <View style={styles.cardHeader} importantForAccessibility="no-hide-descendants">
        <Badge type="comprehension" level={reading.comprehensionLevel} />
        <View style={styles.timeBadge}>
          <UiIcon name="clock" size={14} color={colors.textSecondary} />
          <Text style={styles.timeText}>{reading.estimatedTimeMin} min</Text>
        </View>
      </View>

      <Text style={styles.title} importantForAccessibility="no-hide-descendants">
        {reading.title}
      </Text>
      <Text style={styles.tramo} importantForAccessibility="no-hide-descendants">
        {tramo}
      </Text>

      <View style={styles.footer} importantForAccessibility="no-hide-descendants">
        <View style={styles.questionsContainer}>
          <UiIcon name="questions" size={16} color={colors.textSecondary} />
          <Text style={styles.questionsText}>{questionsLabel}</Text>
        </View>

        <View style={styles.actionBtn}>
          <Text style={styles.actionBtnText}>Leer</Text>
          <UiIcon name="chevronRight" size={16} color={colors.brandFg} />
        </View>
      </View>
    </Pressable>
  );
}

/** Memoizado porque la lista se re-renderiza al paginar y las tarjetas no cambian. */
export const ReadingCard = React.memo(ReadingCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgSurface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  cardPressed: {
    opacity: 0.92,
    backgroundColor: colors.bgSunken,
    transform: [{ scale: 0.99 }],
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgSunken,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    gap: spacing.xs,
  },
  timeText: {
    ...typography.levelLabel,
    color: colors.textSecondary,
  },
  title: {
    ...typography.question,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  tramo: {
    ...typography.small,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.bgSunken,
  },
  questionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  questionsText: {
    ...typography.small,
    color: colors.textSecondary,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: touchTarget.min,
    backgroundColor: colors.brandBg,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.brandLightText,
  },
  actionBtnText: {
    ...typography.small,
    fontFamily: fonts.textBold,
    color: colors.brandFg,
  },
});
