import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme/colors';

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
