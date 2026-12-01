import React from 'react';
import { StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';
import { ApiError } from '../../../api/errors';
import { fonts } from '../../../theme/colors';
import { EmptyState, ErrorState } from '../ScreenState';

describe('EmptyState', () => {
  it('should render the title with the section typography and without bold weight', () => {
    const { getByRole } = render(<EmptyState title="Todavía no hay lecturas" message="Vuelve pronto." />);
    const style = StyleSheet.flatten(getByRole('header', { name: 'Todavía no hay lecturas' }).props.style);
    expect(style.fontFamily).toBe(fonts.display);
    expect(style.fontWeight).toBeUndefined();
  });

  it('should show the message and the action when one is given', () => {
    const onPress = jest.fn();
    const { getByText, getByRole } = render(
      <EmptyState title="Vacío" message="Nada por ahora." action={{ label: 'Actualizar', onPress }} />,
    );
    expect(getByText('Nada por ahora.')).toBeTruthy();
    expect(getByRole('button', { name: 'Actualizar' })).toBeTruthy();
  });
});

describe('ErrorState', () => {
  it('should name the offline case without alarm wording', () => {
    const { getByRole } = render(
      <ErrorState error={new ApiError('offline', 'No se pudo contactar al servidor')} onRetry={jest.fn()} />,
    );
    const title = getByRole('header', { name: 'Sin conexión' });
    expect(StyleSheet.flatten(title.props.style).fontFamily).toBe(fonts.display);
  });

  it('should keep a retry action for a generic error', () => {
    const { getByRole } = render(<ErrorState error={new Error('boom')} onRetry={jest.fn()} />);
    expect(getByRole('button', { name: 'Reintentar' })).toBeTruthy();
  });
});
