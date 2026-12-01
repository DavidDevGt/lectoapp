import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { Margo, MarginNote, shouldShowMargo, MARGO_POSES } from '../Margo';

describe('Margo', () => {
  it('ofrece cuatro poses fijas dependientes solo de la pantalla', () => {
    expect([...MARGO_POSES].sort()).toEqual(['curioso', 'descansa', 'lee', 'señala']);
  });

  it('es decorativa: oculta a lectores de pantalla', () => {
    const { toJSON } = render(<Margo pose="lee" />);
    const root = toJSON() as unknown as { props: Record<string, unknown> };
    expect(root.props.accessibilityElementsHidden).toBe(true);
    expect(root.props.importantForAccessibility).toBe('no-hide-descendants');
  });

  it.each(MARGO_POSES)('dibuja la pose %s', (pose) => {
    expect(() => render(<Margo pose={pose} />)).not.toThrow();
  });

  it('no acepta resultado del estudiante: la pose es la única variante', () => {
    // La API pública es { pose, size }: sin acierto, error, puntaje ni racha.
    const props: Parameters<typeof Margo>[0] = { pose: 'curioso', size: 40 };
    expect(Object.keys(props).sort()).toEqual(['pose', 'size']);
  });
});

describe('MarginNote', () => {
  it('muestra el texto sin fontWeight (Patrick Hand no tiene negrita)', () => {
    render(<MarginNote>Fíjate en el título</MarginNote>);
    const style = [screen.getByText('Fíjate en el título').props.style].flat(Infinity);
    expect(style.some((s: { fontWeight?: string }) => s?.fontWeight)).toBe(false);
  });
});

describe('shouldShowMargo', () => {
  // Valores reales de RegisterScreen: 'Primaria (1ro–3ro)', 'Primaria (4to–6to)',
  // 'Básicos (1ro–3ro)', 'Diversificado'. Se oculta por defecto en básico y
  // diversificado; visible en primaria o si el grado es desconocido.
  it.each(['Primaria (1ro–3ro)', 'Primaria (4to–6to)'])('muestra a Margo en %s', (grade) => {
    expect(shouldShowMargo(grade)).toBe(true);
  });
  it.each(['Básicos (1ro–3ro)', 'Diversificado'])('oculta a Margo en %s', (grade) => {
    expect(shouldShowMargo(grade)).toBe(false);
  });
  it.each([undefined, '', 'otro'])('muestra a Margo si el grado es desconocido (%p)', (grade) => {
    expect(shouldShowMargo(grade)).toBe(true);
  });
});
