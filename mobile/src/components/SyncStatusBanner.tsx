import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { borderRadius, colors, spacing } from '../theme/colors';
import { useSync } from '../offline/SyncContext';

/**
 * Le dice al estudiante, sin tecnicismos, en qué estado están sus datos:
 * lo que ya descargó se puede leer siempre; sus respuestas se guardan y se envían
 * cuando haya datos. No se muestra cuando todo está al día.
 */
export function SyncStatusBanner() {
  const { isOnline, isSyncing, pendingCount } = useSync();

  const pendingText =
    pendingCount === 1
      ? '1 cuestionario guardado, se calificará cuando tengas datos'
      : `${pendingCount} cuestionarios guardados, se calificarán cuando tengas datos`;

  let message: string | null = null;
  if (isSyncing) message = pendingCount > 0 ? 'Enviando tus respuestas…' : 'Descargando lecturas nuevas…';
  else if (!isOnline) message = pendingCount > 0 ? `Sin conexión · ${pendingText}` : 'Sin conexión · puedes leer lo ya descargado';
  else if (pendingCount > 0) message = pendingText;

  if (!message) return null;

  return (
    <View style={[styles.banner, !isOnline && styles.bannerOffline]} accessibilityRole="alert" accessible>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.brandPrimary,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  bannerOffline: {
    backgroundColor: colors.syncBannerBg,
  },
  text: {
    color: colors.textOnBrand,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});
