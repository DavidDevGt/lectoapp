import React, { useEffect } from 'react';
import { AccessibilityInfo, ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { ApiError, toUserMessage } from '../../api/errors';
import { borderRadius, colors, layout, shadows, spacing, typography } from '../../theme/colors';
import { Button } from './Button';
import { LectoBot } from '../lectobot';
import { UiIcon } from '../icons/UiIcon';

interface LoadingProps {
  /** Qué se está cargando, en palabras del usuario: "tus lecturas", "la lectura". */
  label: string;
}

export function LoadingState({ label }: LoadingProps) {
  return (
    <View style={styles.container} accessibilityRole="progressbar" accessibilityLabel={label}>
      <ActivityIndicator size="large" color={colors.brandPrimary} />
      <Text style={styles.message}>{label}</Text>
    </View>
  );
}

interface ErrorStateProps {
  error: unknown;
  onRetry?: () => void;
  /** Acción alternativa cuando reintentar no aplica (p. ej. volver atrás). */
  secondaryAction?: { label: string; onPress: () => void };
}

/**
 * Estado de error con vía de recuperación. Reemplaza los `catch {}` silenciosos:
 * el estudiante siempre ve qué pasó y qué puede hacer.
 */
export function ErrorState({ error, onRetry, secondaryAction }: ErrorStateProps) {
  const message = toUserMessage(error);
  const isOffline = error instanceof ApiError && error.kind === 'offline';
  const canRetry = !(error instanceof ApiError) || error.isRetryable;

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(message);
  }, [message]);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.illustration}>
          {isOffline ? (
            <LectoBot expression="sleepy" size={44} decorative />
          ) : (
            <UiIcon name="warning" size={40} color={colors.pendingFg} />
          )}
        </View>
        <Text style={styles.title} accessibilityRole="header">
          {isOffline ? 'Sin conexión' : 'Algo salió mal'}
        </Text>
        <Text style={styles.message}>{message}</Text>

        <View style={styles.actions}>
          {canRetry && onRetry && (
            <Button label="Reintentar" onPress={onRetry} accessibilityHint="Vuelve a cargar el contenido" />
          )}
          {secondaryAction && (
            <Button
              label={secondaryAction.label}
              onPress={secondaryAction.onPress}
              variant="secondary"
            />
          )}
        </View>
      </View>
    </View>
  );
}

interface EmptyStateProps {
  title: string;
  message: string;
  action?: { label: string; onPress: () => void };
}

export function EmptyState({ title, message, action }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.illustration}>
          <LectoBot expression="sleepy" size={44} decorative />
        </View>
        <Text style={styles.title} accessibilityRole="header">
          {title}
        </Text>
        <Text style={styles.message}>{message}</Text>
        {action && (
          <View style={styles.actions}>
            <Button label={action.label} onPress={action.onPress} variant="secondary" />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  card: {
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignItems: 'center',
    backgroundColor: colors.bgSurface,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xxl,
    ...shadows.sm,
  },
  illustration: {
    marginBottom: spacing.md,
  },
  title: {
    ...typography.sectionTitle,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xs + 2,
  },
  message: {
    ...typography.feedback,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  actions: {
    width: '100%',
    gap: spacing.md,
    marginTop: spacing.xl,
  },
});
