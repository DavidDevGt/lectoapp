import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { LectoBot } from '../LectoBot';
import { EXPRESSIONS } from '../expressions';
import type { LectoBotAnimation, LectoBotExpression } from '../types';

const ANIMATIONS: LectoBotAnimation[] = ['idle', 'greeting', 'thinking', 'explaining', 'celebrating', 'encouraging'];

describe('LectoBot', () => {
  it('se expone como imagen con una etiqueta que dice su estado', () => {
    render(<LectoBot expression="happy" />);
    expect(screen.getByRole('image', { name: 'LectoBot, contento' })).toBeTruthy();
  });

  it('se oculta a lectores de pantalla cuando es decorativo', () => {
    render(<LectoBot decorative />);
    const root = screen.getByTestId('lectobot', { includeHiddenElements: true });
    expect(root.props.accessibilityElementsHidden).toBe(true);
    expect(root.props.importantForAccessibility).toBe('no-hide-descendants');
  });

  it('deduce la expresión de la animación si no se fija una', () => {
    render(<LectoBot animation="celebrating" />);
    expect(screen.getByLabelText('LectoBot, celebrando')).toBeTruthy();
  });

  it('la expresión explícita gana sobre la de la animación', () => {
    render(<LectoBot animation="celebrating" expression="sad" />);
    expect(screen.getByLabelText('LectoBot, comprensivo')).toBeTruthy();
  });

  it.each(Object.keys(EXPRESSIONS) as LectoBotExpression[])('dibuja la expresión %s', (expression) => {
    expect(() => render(<LectoBot expression={expression} />)).not.toThrow();
  });

  it.each(ANIMATIONS)('arranca y se desmonta sin errores con la animación %s', (animation) => {
    const { unmount } = render(<LectoBot animation={animation} />);
    expect(() => unmount()).not.toThrow();
  });

  it('omite los indicadores flotantes a 48 dp o menos', () => {
    const small = render(<LectoBot animation="thinking" size={48} />);
    expect(small.queryByTestId('lectobot-badge')).toBeNull();
    small.unmount();
    render(<LectoBot animation="thinking" size={96} />);
    expect(screen.getByTestId('lectobot-badge')).toBeTruthy();
  });

  it('muestra el mensaje en una burbuja junto al personaje', () => {
    render(<LectoBot message="Relee el segundo párrafo y prueba otra vez." />);
    expect(screen.getByText('Relee el segundo párrafo y prueba otra vez.')).toBeTruthy();
  });
});
