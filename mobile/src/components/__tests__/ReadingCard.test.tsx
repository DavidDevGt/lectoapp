import React from 'react';
import { StyleSheet } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import { buildReadingListItem } from '../../test/fixtures';
import { fonts } from '../../theme/colors';
import { ReadingCard } from '../ReadingCard';

// El contenido interno se oculta a propósito: el lector de pantalla oye una sola etiqueta.
const HIDDEN = { includeHiddenElements: true };

describe('ReadingCard', () => {
  it('should describe the reading in one label that names level, tramo, time and questions', () => {
    const { getByRole } = render(
      <ReadingCard
        reading={buildReadingListItem({ progressionLevel: 'INTERMEDIATE', questionsCount: 1 })}
        onPress={jest.fn()}
      />,
    );
    const card = getByRole('button');
    expect(card.props.accessibilityLabel).toBe(
      'El quetzal y la montaña. Comprensión Literal. Tramo 2, Intermedio. 5 minutos de lectura. 1 pregunta.',
    );
  });

  it('should show the tramo as plain text, not as a second colored badge', () => {
    const { getByText } = render(
      <ReadingCard
        reading={buildReadingListItem({ progressionLevel: 'INTERMEDIATE' })}
        onPress={jest.fn()}
      />,
    );
    expect(getByText('Tramo 2 · Intermedio', HIDDEN)).toBeTruthy();
  });

  it('should invite to read without an arrow glyph', () => {
    const { getByText } = render(<ReadingCard reading={buildReadingListItem()} onPress={jest.fn()} />);
    expect(getByText('Leer', HIDDEN)).toBeTruthy();
  });

  it('should use the Atkinson text family for the title', () => {
    const { getByText } = render(<ReadingCard reading={buildReadingListItem()} onPress={jest.fn()} />);
    const style = StyleSheet.flatten(getByText('El quetzal y la montaña', HIDDEN).props.style);
    expect(style.fontFamily).toBe(fonts.textBold);
    expect(style.fontWeight).toBeUndefined();
  });

  it('should call onPress when tapped', () => {
    const onPress = jest.fn();
    const { getByRole } = render(<ReadingCard reading={buildReadingListItem()} onPress={onPress} />);
    fireEvent.press(getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
