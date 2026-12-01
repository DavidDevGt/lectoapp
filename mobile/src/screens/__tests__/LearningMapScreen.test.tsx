import React from 'react';
import { StyleSheet } from 'react-native';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { fonts } from '../../theme/colors';
import { buildReadingListItem } from '../../test/fixtures';

// Mocks de dependencias
jest.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    user: { id: 'u1', name: 'Carlos', totalPoints: 100, streak: 2 },
    isBootstrapping: false,
    isLoggingIn: false,
    isRegistering: false,
    login: jest.fn(),
    register: jest.fn(),
    logout: jest.fn(),
    applyServerTotals: jest.fn(),
  }),
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

// La lista sale del almacenamiento local, no de la red: se simula el repositorio.
const mockGetReadings = jest.fn();
const mockSyncNow = jest.fn().mockResolvedValue(null);
const mockSync = {
  repository: { getReadings: (...args: unknown[]) => mockGetReadings(...args) },
  contentVersion: 0,
  syncNow: () => mockSyncNow(),
  isOnline: true,
  isSyncing: false,
  pendingCount: 0,
};
jest.mock('../../offline/SyncContext', () => ({
  useSync: () => mockSync,
}));

const mockNavigate = jest.fn();
const navigation = { navigate: mockNavigate } as never;
const route = { key: 'Ruta', name: 'Ruta' } as never;

// eslint-disable-next-line import/first
import { LearningMapScreen } from '../LearningMapScreen';

const makePaginated = (items = [buildReadingListItem()]) => ({
  items,
  meta: { page: 1, limit: 20, total: items.length, totalPages: 1 },
});

describe('LearningMapScreen', () => {
  beforeEach(() => {
    mockGetReadings.mockReset();
    mockNavigate.mockReset();
  });

  it('muestra el estado de carga y luego la tarjeta de lectura', async () => {
    mockGetReadings.mockResolvedValue(makePaginated());
    const { getByText, getByLabelText } = render(
      <LearningMapScreen navigation={navigation} route={route} />,
    );

    // El titulo del banner siempre está visible
    expect(getByText('Tu Ruta de Lectura')).toBeTruthy();

    // Esperar a que aparezca la tarjeta de lectura del fixture
    await waitFor(() => {
      expect(getByLabelText(/El quetzal y la montaña/)).toBeTruthy();
    });
  });

  it('muestra estado vacio cuando no hay lecturas', async () => {
    mockGetReadings.mockResolvedValue(makePaginated([]));
    const { findByText } = render(
      <LearningMapScreen navigation={navigation} route={route} />,
    );
    await findByText('Todavía no hay lecturas publicadas');
  });

  it('muestra ErrorState cuando la API falla', async () => {
    mockGetReadings.mockRejectedValue(new Error('Sin conexion'));
    const { findByText } = render(
      <LearningMapScreen navigation={navigation} route={route} />,
    );
    // ErrorState siempre tiene un botón de reintentar
    await findByText('Reintentar');
  });

  it('muestra el aviso de sin conexión y cuestionarios guardados sin ocultar las lecturas', async () => {
    mockGetReadings.mockResolvedValue(makePaginated());
    Object.assign(mockSync, { isOnline: false, pendingCount: 2 });
    try {
      const { findByText, getByLabelText } = render(
        <LearningMapScreen navigation={navigation} route={route} />,
      );
      await findByText(/Sin conexión · 2 cuestionarios guardados/);
      await waitFor(() => getByLabelText(/El quetzal y la montaña/));
    } finally {
      Object.assign(mockSync, { isOnline: true, pendingCount: 0 });
    }
  });

  it('navega a Reader al pulsar una lectura', async () => {
    mockGetReadings.mockResolvedValue(makePaginated());
    const { getByLabelText } = render(
      <LearningMapScreen navigation={navigation} route={route} />,
    );
    await waitFor(() => getByLabelText(/El quetzal y la montaña/));
    fireEvent.press(getByLabelText(/El quetzal y la montaña/));
    expect(mockNavigate).toHaveBeenCalledWith('Reader', { readingId: 'reading-1' });
  });

  it('ofrece los tres tipos de comprensión como pestañas con nombre de texto', async () => {
    mockGetReadings.mockResolvedValue(makePaginated());
    const { getByRole } = render(<LearningMapScreen navigation={navigation} route={route} />);
    for (const name of ['Todas', 'Literal', 'Inferencial', 'Crítico']) {
      expect(getByRole('tab', { name })).toBeTruthy();
    }
    await waitFor(() => expect(mockGetReadings).toHaveBeenCalled());
  });

  it('filtra por nivel al elegir una pestaña', async () => {
    mockGetReadings.mockResolvedValue(makePaginated());
    const { getByRole } = render(<LearningMapScreen navigation={navigation} route={route} />);
    await waitFor(() => expect(mockGetReadings).toHaveBeenCalledTimes(1));
    fireEvent.press(getByRole('tab', { name: 'Inferencial' }));
    await waitFor(() =>
      expect(mockGetReadings).toHaveBeenLastCalledWith(
        expect.objectContaining({ comprehensionLevel: 'INFERENTIAL' }),
      ),
    );
  });

  it('titula la pantalla con la tipografía de títulos, sin negrita', async () => {
    mockGetReadings.mockResolvedValue(makePaginated());
    const { getByRole } = render(<LearningMapScreen navigation={navigation} route={route} />);
    const style = StyleSheet.flatten(getByRole('header', { name: 'Tu Ruta de Lectura' }).props.style);
    expect(style.fontFamily).toBe(fonts.display);
    expect(style.fontWeight).toBeUndefined();
    await waitFor(() => expect(mockGetReadings).toHaveBeenCalled());
  });

  it('no habla de puntos ni de retos en la cabecera ni en el estado vacío', async () => {
    mockGetReadings.mockResolvedValue(makePaginated([]));
    const { findByText, queryByText } = render(
      <LearningMapScreen navigation={navigation} route={route} />,
    );
    await findByText('Todavía no hay lecturas publicadas');
    expect(queryByText(/puntos|reto|docente/i)).toBeNull();
  });
});
