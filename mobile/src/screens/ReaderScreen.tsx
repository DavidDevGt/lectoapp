import React, { useCallback, useLayoutEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  borderRadius,
  colors,
  fonts,
  layout,
  shadows,
  spacing,
  touchTarget,
  typography,
} from '../theme/colors';
import { useSync } from '../offline/SyncContext';
import { useAsyncData } from '../hooks/useAsyncData';
import { Badge } from '../components/Badge';
import { Button } from '../components/ui/Button';
import { LectoBot } from '../components/lectobot';
import { MarginNote } from '../components/MarginNote';
import { UiIcon } from '../components/icons/UiIcon';
import { ErrorState, LoadingState } from '../components/ui/ScreenState';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Reader'>;

/** Escalas del control de lectura. Se multiplican SOBRE el tamaño ya escalado por el sistema. */
const FONT_STEPS = [
  { multiplier: 1, label: 'Normal' },
  { multiplier: 1.25, label: 'Grande' },
  { multiplier: 1.6, label: 'Extra grande' },
] as const;

export function ReaderScreen({ route, navigation }: Props) {
  const { readingId } = route.params;
  const insets = useSafeAreaInsets();
  const { repository, contentVersion } = useSync();
  const [stepIndex, setStepIndex] = useState(0);

  // Siempre desde el celular: una lectura descargada se abre igual sin datos.
  const fetcher = useCallback(() => repository.getReadingById(readingId), [repository, readingId]);
  const { data: reading, error, isLoading, reload } = useAsyncData(fetcher, [readingId, repository, contentVersion]);

  const step = FONT_STEPS[stepIndex];

  const changeStep = useCallback((delta: number) => {
    setStepIndex((prev) => Math.min(FONT_STEPS.length - 1, Math.max(0, prev + delta)));
  }, []);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View
          style={styles.fontToggleGroup}
          accessibilityRole="adjustable"
          accessible
          accessibilityLabel="Tamaño de la letra"
          accessibilityValue={{ text: step.label }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={(event) => {
            if (event.nativeEvent.actionName === 'increment') changeStep(1);
            if (event.nativeEvent.actionName === 'decrement') changeStep(-1);
          }}
        >
          <Pressable
            style={styles.fontBtn}
            disabled={stepIndex === 0}
            onPress={() => changeStep(-1)}
            accessibilityElementsHidden
            importantForAccessibility="no"
          >
            <Text style={[styles.fontBtnText, stepIndex === 0 && styles.fontBtnTextDisabled]}>
              A−
            </Text>
          </Pressable>
          <Pressable
            style={styles.fontBtn}
            disabled={stepIndex === FONT_STEPS.length - 1}
            onPress={() => changeStep(1)}
            accessibilityElementsHidden
            importantForAccessibility="no"
          >
            <Text
              style={[
                styles.fontBtnTextLarge,
                stepIndex === FONT_STEPS.length - 1 && styles.fontBtnTextDisabled,
              ]}
            >
              A+
            </Text>
          </Pressable>
        </View>
      ),
    });
  }, [navigation, stepIndex, step.label, changeStep]);

  const paragraphs = useMemo(
    () => (reading ? reading.content.split(/\n\s*\n/).filter((p) => p.trim().length > 0) : []),
    [reading],
  );

  if (isLoading) {
    return <LoadingState label="Cargando la lectura…" />;
  }

  if (error || !reading) {
    return (
      <ErrorState
        error={error}
        onRetry={reload}
        secondaryAction={{ label: 'Volver a la ruta', onPress: () => navigation.goBack() }}
      />
    );
  }

  const questionsCount = reading.questions.length;
  const hasQuiz = questionsCount > 0;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollArea} contentContainerStyle={styles.scrollContent}>
        <View style={styles.column}>
          <View style={styles.titleRow}>
            <Text style={styles.title} accessibilityRole="header">
              {reading.title}
            </Text>
            <LectoBot expression="thinking" size={40} decorative />
          </View>

          <View style={styles.metaBar}>
            <Badge type="comprehension" level={reading.comprehensionLevel} />
            <View
              style={styles.metaBadge}
              accessible
              accessibilityLabel={`${reading.estimatedTimeMin} minutos de lectura`}
            >
              <UiIcon name="clock" size={14} color={colors.textSecondary} />
              <Text style={styles.metaText}>{reading.estimatedTimeMin} min</Text>
            </View>
            {hasQuiz && (
              <View
                style={styles.metaBadge}
                accessible
                accessibilityLabel={`${questionsCount} preguntas en el cuestionario`}
              >
                <UiIcon name="questions" size={14} color={colors.textSecondary} />
                <Text style={styles.metaText}>{questionsCount} preguntas</Text>
              </View>
            )}
          </View>

          <View style={styles.divider} />

          <View style={styles.textContainer}>
            {paragraphs.map((paragraph, index) => (
              <Text
                key={`${index}-${paragraph.slice(0, 12)}`}
                style={[
                  styles.paragraph,
                  {
                    fontSize: typography.body.fontSize * step.multiplier,
                    lineHeight: typography.body.lineHeight * step.multiplier,
                  },
                ]}
              >
                {paragraph}
              </Text>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
        {hasQuiz ? (
          <Button
            label="Comenzar Cuestionario"
            haptic
            accessibilityLabel={`Comenzar el cuestionario de ${questionsCount} preguntas`}
            accessibilityHint="Se abrirá la evaluación de esta lectura"
            onPress={() =>
              navigation.navigate('Quiz', { readingId: reading.id, title: reading.title })
            }
            style={styles.bottomAction}
          />
        ) : (
          <MarginNote>Esta lectura todavía no tiene cuestionario disponible.</MarginNote>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgSurface,
  },
  fontToggleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgSunken,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  fontBtn: {
    minWidth: touchTarget.min,
    minHeight: touchTarget.min,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fontBtnText: {
    fontFamily: fonts.textBold,
    fontSize: 14,
    color: colors.brandPrimary,
  },
  fontBtnTextLarge: {
    fontFamily: fonts.textBold,
    fontSize: 18,
    color: colors.brandPrimary,
  },
  fontBtnTextDisabled: {
    color: colors.textSubtle,
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
    alignItems: 'center',
  },
  column: {
    width: '100%',
    maxWidth: layout.maxReadingWidth,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.screenTitle,
    flex: 1,
    color: colors.textPrimary,
  },
  metaBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgSunken,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    gap: spacing.xs,
  },
  metaText: {
    ...typography.levelLabel,
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: spacing.xl,
  },
  textContainer: {
    gap: spacing.xl,
    // Línea de margen decorativa: no transmite información.
    borderLeftWidth: 2,
    borderLeftColor: colors.border,
    paddingLeft: spacing.md,
  },
  paragraph: {
    ...typography.body,
    color: colors.textPrimary,
  },
  bottomBar: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.bgSurface,
    ...shadows.lg,
  },
  bottomAction: {
    width: '100%',
    maxWidth: layout.maxReadingWidth,
    alignSelf: 'center',
  },
});
