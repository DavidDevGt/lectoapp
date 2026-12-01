import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { MarginNote } from '../MarginNote';

describe('MarginNote', () => {
  it('muestra el texto sin fontWeight (Patrick Hand no tiene negrita)', () => {
    render(<MarginNote>Fíjate en el título</MarginNote>);
    const style = [screen.getByText('Fíjate en el título').props.style].flat(Infinity);
    expect(style.some((s: { fontWeight?: string }) => s?.fontWeight)).toBe(false);
  });
});
