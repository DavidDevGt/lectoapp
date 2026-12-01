import React from 'react';
import { StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';
import { buildReadingDetail } from '../../test/fixtures';
import { fonts, typography } from '../../theme/colors';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

const mockGetReadingById = jest.fn();
const mockSync = {
  repository: { getReadingById: (...args: unknown[]) => mockGetReadingById(...args) },
  contentVersion: 0,
};
jest.mock('../../offline/SyncContext', () => ({
  useSync: () => mockSync,
}));

// eslint-disable-next-line import/first
import { ReaderScreen } from '../ReaderScreen';

const navigation = { setOptions: jest.fn(), navigate: jest.fn(), goBack: jest.fn() } as never;
const route = { key: 'Reader', name: 'Reader', params: { readingId: 'reading-1' } } as never;

describe('ReaderScreen', () => {
  beforeEach(() => {
    mockGetReadingById.mockReset();
  });

  it('should title the reading with the screen typography and no bold weight', async () => {
    mockGetReadingById.mockResolvedValue(buildReadingDetail());
    const { findByRole } = render(<ReaderScreen navigation={navigation} route={route} />);
    const title = await findByRole('header', { name: 'El quetzal y la montaña' });
    const style = StyleSheet.flatten(title.props.style);
    expect(style.fontFamily).toBe(fonts.display);
    expect(style.fontWeight).toBeUndefined();
  });

  it('should set the reading body in the body typography token', async () => {
    mockGetReadingById.mockResolvedValue(buildReadingDetail());
    const { findByText } = render(<ReaderScreen navigation={navigation} route={route} />);
    const body = await findByText('Contenido de la lectura de prueba en la app móvil.');
    const style = StyleSheet.flatten(body.props.style);
    expect(style.fontFamily).toBe(fonts.text);
    expect(style.fontSize).toBe(typography.body.fontSize);
    expect(style.lineHeight).toBe(typography.body.lineHeight);
  });

  it('should keep time and question count accessible without emoji', async () => {
    mockGetReadingById.mockResolvedValue(buildReadingDetail());
    const { findByLabelText } = render(<ReaderScreen navigation={navigation} route={route} />);
    expect(await findByLabelText('5 minutos de lectura')).toBeTruthy();
    expect(await findByLabelText('1 preguntas en el cuestionario')).toBeTruthy();
  });

  it('should offer the quiz when the reading has questions', async () => {
    mockGetReadingById.mockResolvedValue(buildReadingDetail());
    const { findByRole } = render(<ReaderScreen navigation={navigation} route={route} />);
    expect(
      await findByRole('button', { name: 'Comenzar el cuestionario de 1 preguntas' }),
    ).toBeTruthy();
  });

  it('should explain a missing quiz as a margin note in the handwritten font', async () => {
    mockGetReadingById.mockResolvedValue(buildReadingDetail({ questions: [] }));
    const { findByText } = render(<ReaderScreen navigation={navigation} route={route} />);
    const note = await findByText('Esta lectura todavía no tiene cuestionario disponible.');
    expect(StyleSheet.flatten(note.props.style).fontFamily).toBe(fonts.display);
  });
});
