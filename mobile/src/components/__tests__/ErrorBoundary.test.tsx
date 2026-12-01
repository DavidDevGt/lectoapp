import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import { fonts } from '../../theme/colors';
import { ErrorBoundary } from '../ErrorBoundary';

let shouldThrow = true;
function Bomb(): React.JSX.Element {
  if (shouldThrow) throw new Error('boom');
  return <Text>Contenido sano</Text>;
}

describe('ErrorBoundary', () => {
  beforeEach(() => {
    shouldThrow = true;
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });
  afterEach(() => jest.restoreAllMocks());

  it('should show a calm message with the screen typography and no bold weight', () => {
    const { getByRole } = render(
      <ErrorBoundary>
        <Bomb />
      </ErrorBoundary>,
    );
    const style = StyleSheet.flatten(getByRole('header', { name: 'La app tuvo un problema' }).props.style);
    expect(style.fontFamily).toBe(fonts.display);
    expect(style.fontWeight).toBeUndefined();
  });

  it('should recover the children when the student retries', () => {
    const { getByRole, getByText } = render(
      <ErrorBoundary>
        <Bomb />
      </ErrorBoundary>,
    );
    shouldThrow = false;
    fireEvent.press(getByRole('button', { name: 'Volver a intentar' }));
    expect(getByText('Contenido sano')).toBeTruthy();
  });
});
