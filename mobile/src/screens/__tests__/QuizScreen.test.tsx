import React from 'react';
import { Alert, StyleSheet } from 'react-native';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { buildReadingDetail } from '../../test/fixtures';
import { fonts } from '../../theme/colors';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

const mockGetReadingById = jest.fn();
const mockSubmitAttempt = jest.fn();
const mockSync = {
  repository: { getReadingById: (...args: unknown[]) => mockGetReadingById(...args) },
  submitAttempt: (...args: unknown[]) => mockSubmitAttempt(...args),
};
jest.mock('../../offline/SyncContext', () => ({
  useSync: () => mockSync,
}));

// eslint-disable-next-line import/first
import { QuizScreen } from '../QuizScreen';

const mockGoBack = jest.fn();
const navigation = {
  addListener: jest.fn(() => jest.fn()),
  goBack: mockGoBack,
  dispatch: jest.fn(),
} as never;
const route = {
  key: 'Quiz',
  name: 'Quiz',
  params: { readingId: 'reading-1', title: 'El quetzal y la montaña' },
} as never;

describe('QuizScreen', () => {
  beforeEach(() => {
    mockGetReadingById.mockReset();
    mockSubmitAttempt.mockReset();
    mockGoBack.mockReset();
  });

  it('should show the statement in the question typography and the options in the option typography', async () => {
    mockGetReadingById.mockResolvedValue(buildReadingDetail());
    const { findByRole, getByText } = render(<QuizScreen navigation={navigation} route={route} />);
    const statement = await findByRole('header', {
      name: '¿Qué animal es el símbolo nacional de Guatemala?',
    });
    expect(StyleSheet.flatten(statement.props.style).fontFamily).toBe(fonts.textBold);
    expect(StyleSheet.flatten(getByText('El jaguar').props.style).fontFamily).toBe(fonts.text);
  });

  it('should keep the exit control accessible with a text label and a touch target', async () => {
    mockGetReadingById.mockResolvedValue(buildReadingDetail());
    const { findByRole } = render(<QuizScreen navigation={navigation} route={route} />);
    const exit = await findByRole('button', { name: 'Salir de la evaluación' });
    expect(StyleSheet.flatten(exit.props.style).minHeight).toBeGreaterThanOrEqual(44);
  });

  it('should tell what is kept when leaving with answers marked', async () => {
    mockGetReadingById.mockResolvedValue(buildReadingDetail());
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    const { findByRole } = render(<QuizScreen navigation={navigation} route={route} />);
    fireEvent.press(await findByRole('radio', { name: 'Opción 1: El quetzal' }));
    fireEvent.press(await findByRole('button', { name: 'Salir de la evaluación' }));
    expect(alert).toHaveBeenCalledWith(
      '¿Salir de la evaluación?',
      'Si sales, tus respuestas de este intento no se guardan. Tu progreso anterior sí.',
      expect.any(Array),
    );
    alert.mockRestore();
  });

  it('should reassure without exclamations when answers are saved offline', async () => {
    mockGetReadingById.mockResolvedValue(buildReadingDetail());
    mockSubmitAttempt.mockResolvedValue({ status: 'pending' });
    const { findByRole, getByRole, getByText } = render(
      <QuizScreen navigation={navigation} route={route} />,
    );
    fireEvent.press(await findByRole('radio', { name: 'Opción 1: El quetzal' }));
    fireEvent.press(getByRole('button', { name: 'Enviar Cuestionario' }));
    await waitFor(() => expect(getByRole('header', { name: 'Respuestas guardadas' })).toBeTruthy());
    expect(getByText(/guardadas en el teléfono/)).toBeTruthy();
  });

  it('should explain a missing quiz without blaming a teacher', async () => {
    mockGetReadingById.mockResolvedValue(buildReadingDetail({ questions: [] }));
    const { findByRole, queryByText } = render(<QuizScreen navigation={navigation} route={route} />);
    await findByRole('header', { name: 'Todavía no hay cuestionario' });
    expect(queryByText(/docente/i)).toBeNull();
  });
});
