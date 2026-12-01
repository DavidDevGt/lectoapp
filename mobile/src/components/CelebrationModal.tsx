import React, { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Modal, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  borderRadius,
  colors,
  duration,
  fonts,
  layout,
  shadows,
  spacing,
  typography,
} from '../theme/colors';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ProgressionLevel, SubmitProgressResult } from '../types/api';
import { progressionLabel, progressionStep } from './Badge';
import { LectoBot } from './lectobot';
import { MarginNote } from './MarginNote';
import { Button } from './ui/Button';

interface CelebrationModalProps {
  visible: boolean;
  result: SubmitProgressResult | null;
  onClose: () => void;
  onRetry: () => void;
}

/** Máximo de líneas de subrayador: cada una es una idea entendida, nunca velocidad ni puntaje. */
const MAX_IDEA_LINES = 5;
/** Umbral de la regla del producto (>= 70 %): solo para decir cuántas respuestas faltan, nunca para calificar. */
const PASS_RATIO = 0.7;

/**
 * Una línea de resaltador por idea entendida, escalonadas. Con "reducir movimiento"
 * aparecen de golpe con el mismo mensaje.
 */
function IdeaLines({ count }: { count: number }): React.JSX.Element | null {
  const reducedMotion = useReducedMotion();
  const lines = useRef(Array.from({ length: MAX_IDEA_LINES }, () => new Animated.Value(0))).current;
  const shown = Math.min(MAX_IDEA_LINES, Math.max(0, count));

  useEffect(() => {
    if (reducedMotion) {
      lines.forEach((line) => line.setValue(1));
      return;
    }
    lines.forEach((line) => line.setValue(0));
    const animation = Animated.stagger(
      duration.fast,
      lines.slice(0, shown).map((line) =>
        Animated.timing(line, { toValue: 1, duration: duration.slow, useNativeDriver: false }),
      ),
    );
    animation.start();
    return () => animation.stop();
  }, [lines, shown, reducedMotion]);

  if (shown === 0) return null;

  return (
    <View style={styles.ideaLines} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      {lines.slice(0, shown).map((line, index) => (
        <Animated.View
          key={index}
          testID="idea-line"
          style={[
            styles.ideaLine,
            { width: line.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) },
          ]}
        />
      ))}
    </View>
  );
}

export function CelebrationModal({ visible, result, onClose, onRetry }: CelebrationModalProps) {
  const passed = result?.attempt.passed ?? false;
  const percentage = result ? Math.round(result.attempt.percentage) : 0;

  useEffect(() => {
    if (!visible || !result) return;
    AccessibilityInfo.announceForAccessibility(
      passed
        ? `Completaste la lectura con ${percentage} por ciento.`
        : `Obtuviste ${percentage} por ciento. Para completar esta lectura necesitas 70 por ciento.`,
    );
  }, [visible, result, passed, percentage]);

  if (!result) return null;

  const { attempt, progress, rewards } = result;
  // El backend solo premia la primera aprobación; decirlo evita que el estudiante
  // crea que el reintento le sumó puntos.
  const earnedPoints = rewards.pointsEarned > 0;
  const needed = Math.ceil(attempt.totalQuestions * PASS_RATIO);
  const ideas = Math.min(MAX_IDEA_LINES, attempt.score);
  const newLevel = rewards.newLevel as ProgressionLevel | null;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modalCard} accessibilityViewIsModal accessible={false}>
          <ScrollView contentContainerStyle={styles.scrollContent}>
            <Text style={styles.title} accessibilityRole="header">
              {passed ? 'Completaste la lectura' : 'Revisemos la lectura'}
            </Text>
            <Text style={styles.subtitle}>
              {passed
                ? `Lograste ${attempt.score} de ${attempt.totalQuestions}. Esta lectura ya cuenta como completada.`
                : `Lograste ${attempt.score} de ${attempt.totalQuestions}. Para completar esta lectura necesitas ${needed}.`}
            </Text>

            {ideas > 0 && (
              <View style={styles.ideasBlock}>
                <IdeaLines count={ideas} />
                <Text style={styles.ideasText}>
                  {ideas === 1 ? 'Subrayaste 1 idea' : `Subrayaste ${ideas} ideas`}
                </Text>
              </View>
            )}

            <View style={styles.noteRow}>
              <LectoBot animation={passed ? 'celebrating' : 'encouraging'} size={44} decorative />
              <View style={styles.noteText}>
                <MarginNote>
                  {passed ? 'Entendiste la idea central.' : 'Relee el texto y vuelve cuando quieras.'}
                </MarginNote>
              </View>
            </View>

            <View style={styles.scoreContainer}>
              <Text
                style={[
                  styles.scoreValue,
                  { color: passed ? colors.successFg : colors.pendingFg },
                ]}
              >
                {percentage}%
              </Text>
              <Text style={styles.scoreDetail}>
                {attempt.score} de {attempt.totalQuestions} respuestas correctas
              </Text>
            </View>

            <View style={styles.rewardsColumn}>
              {earnedPoints ? (
                <View style={styles.rewardChip}>
                  <Text style={styles.rewardText}>
                    +{rewards.pointsEarned} puntos · {rewards.totalPoints} en total
                  </Text>
                </View>
              ) : progress.completed ? (
                <Text style={styles.noRewardText}>
                  Ya habías completado esta lectura, así que no suma puntos nuevos.
                </Text>
              ) : null}

              {rewards.levelUp && newLevel && (
                <View style={[styles.rewardChip, styles.levelUpChip]}>
                  <Text style={styles.levelUpText}>
                    {`Pasaste al tramo ${progressionStep(newLevel)} de 5 · ${progressionLabel(newLevel)}`}
                  </Text>
                </View>
              )}

              <Text style={styles.attemptsText}>
                Mejor resultado: {Math.round(progress.bestScore)}% · Intento {progress.attempts}
              </Text>
            </View>

            <View style={styles.actionButtons}>
              {passed ? (
                <Button label="Continuar mi ruta" onPress={onClose} haptic />
              ) : (
                <>
                  <Button label="Reintentar cuestionario" onPress={onRetry} haptic />
                  <Button label="Volver a la ruta" variant="secondary" onPress={onClose} />
                </>
              )}
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlayBg,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  modalCard: {
    backgroundColor: colors.bgSurface,
    borderRadius: borderRadius.xl,
    width: '100%',
    maxWidth: layout.maxContentWidth,
    maxHeight: '85%',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.lg,
  },
  scrollContent: {
    padding: spacing.xxl,
    alignItems: 'center',
  },
  title: {
    ...typography.screenTitle,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xs + 2,
  },
  subtitle: {
    ...typography.feedback,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  ideasBlock: {
    width: '100%',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  ideaLines: {
    gap: spacing.xs + 2,
  },
  ideaLine: {
    height: 8,
    borderRadius: borderRadius.full,
    backgroundColor: colors.literalBg,
  },
  ideasText: {
    ...typography.feedback,
    color: colors.textPrimary,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    width: '100%',
    marginBottom: spacing.xl,
  },
  noteText: {
    flex: 1,
  },
  scoreContainer: {
    backgroundColor: colors.bgSunken,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    width: '100%',
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  scoreValue: {
    fontFamily: fonts.textBold,
    fontSize: 40,
    lineHeight: 48,
  },
  scoreDetail: {
    ...typography.small,
    color: colors.textMuted,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  rewardsColumn: {
    width: '100%',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  rewardChip: {
    backgroundColor: colors.goldBg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.goldSolid,
  },
  rewardText: {
    ...typography.small,
    fontFamily: fonts.textBold,
    color: colors.goldFg,
    textAlign: 'center',
  },
  noRewardText: {
    ...typography.small,
    color: colors.textMuted,
    textAlign: 'center',
  },
  levelUpChip: {
    backgroundColor: colors.successBg,
    borderColor: colors.successSolid,
  },
  levelUpText: {
    ...typography.small,
    fontFamily: fonts.textBold,
    color: colors.successFg,
    textAlign: 'center',
  },
  attemptsText: {
    ...typography.small,
    color: colors.textMuted,
    textAlign: 'center',
  },
  actionButtons: {
    width: '100%',
    gap: spacing.md,
  },
});
