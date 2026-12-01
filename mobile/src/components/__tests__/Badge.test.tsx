import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { Badge, comprehensionLabel, progressionLabel } from '../Badge';
import { colors } from '../../theme/colors';

describe('Badge de comprensión', () => {
  it.each([
    ['LITERAL', 'Literal'],
    ['INFERENTIAL', 'Inferencial'],
    ['CRITICAL', 'Crítico'],
  ] as const)('nombra el nivel %s con texto, no solo con color', (level, label) => {
    render(<Badge type="comprehension" level={level} />);
    expect(screen.getByText(label)).toBeTruthy();
    expect(screen.getByLabelText(`Nivel de comprensión: ${label}`)).toBeTruthy();
    expect(comprehensionLabel(level)).toBe(label);
  });

  it('usa los colores de su propio nivel', () => {
    render(<Badge type="comprehension" level="CRITICAL" />);
    expect(screen.getByText('Crítico')).toHaveStyle({ color: colors.criticalFg });
  });
});

describe('Badge de progresión', () => {
  it.each([
    ['BEGINNER', 'Tramo 1 de 5 · Principiante'],
    ['INTERMEDIATE', 'Tramo 2 de 5 · Intermedio'],
    ['ADVANCED', 'Tramo 3 de 5 · Avanzado'],
    ['EXPERT', 'Tramo 4 de 5 · Experto'],
    ['SUPREME', 'Tramo 5 de 5 · Supremo'],
  ] as const)('muestra %s como tramo', (level, text) => {
    render(<Badge type="progression" level={level} />);
    expect(screen.getByText(text)).toBeTruthy();
  });

  it('no reutiliza colores de comprensión (sin colisión)', () => {
    render(<Badge type="progression" level="EXPERT" />);
    const style = screen.getByText('Tramo 4 de 5 · Experto').props.style;
    const color = [style].flat(Infinity).find((s: { color?: string }) => s?.color)?.color;
    expect(color).toBe(colors.textSecondary);
  });

  it('conserva los nombres de nivel', () => {
    expect(progressionLabel('SUPREME')).toBe('Supremo');
  });
});
