import React from 'react';
import { Alert, StyleSheet } from 'react-native';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import { buildOverallProgress } from '../../test/fixtures';
import { ApiError } from '../../api/errors';
import { fonts } from '../../theme/colors';

const mockAlert = jest.fn();

// Mock de useFocusEffect: no-op para tests estáticos
jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

const mockLogout = jest.fn();
jest.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    user: {
      id: 'u1',
      name: 'Carlos Mendoza',
      email: 'carlos@gt.gt',
      role: 'STUDENT',
      currentLevel: 'BEGINNER',
      totalPoints: 350,
      streak: 4,
    },
    isBootstrapping: false,
    isLoggingIn: false,
    isRegistering: false,
    login: jest.fn(),
    register: jest.fn(),
    logout: mockLogout,
    applyServerTotals: jest.fn(),
  }),
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

const mockGetMyProgress = jest.fn();
jest.mock('../../api/client', () => ({
  apiClient: { getMyProgress: (...args: unknown[]) => mockGetMyProgress(...args) },
}));

const mockGetCachedProgress = jest.fn();
const mockSync = {
  repository: { getCachedProgress: (...args: unknown[]) => mockGetCachedProgress(...args) },
  contentVersion: 0,
};
jest.mock('../../offline/SyncContext', () => ({
  useSync: () => mockSync,
}));

// eslint-disable-next-line import/first
import { ProfileScreen } from '../ProfileScreen';

describe('ProfileScreen', () => {
  beforeEach(() => {
    mockLogout.mockReset();
    mockGetMyProgress.mockReset();
    mockGetCachedProgress.mockReset().mockResolvedValue(null);
    mockAlert.mockReset();
    jest.spyOn(Alert, 'alert').mockImplementation((...args: unknown[]) => mockAlert(...args));
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('muestra el nombre del usuario y sus puntos', async () => {
    mockGetMyProgress.mockResolvedValue(buildOverallProgress());
    const { getByText } = render(<ProfileScreen />);
    // El nombre del user viene del contexto, no de la API
    await waitFor(() => {
      expect(getByText('Carlos Mendoza')).toBeTruthy();
    });
  });

  it('muestra el progreso general cuando la API responde', async () => {
    mockGetMyProgress.mockResolvedValue(buildOverallProgress({ 
      overall: { totalReadings: 12, completedReadings: 6, overallPercentage: 50 } 
    }));
    const { findByText } = render(<ProfileScreen />);
    // Busca las lecturas completadas (6 / 12)
    await findByText('6 / 12');
  });

  it('muestra ErrorState si la API falla', async () => {
    mockGetMyProgress.mockRejectedValue(new Error('Sin conexion'));
    const { findByText } = render(<ProfileScreen />);
    await findByText('Reintentar');
  });

  it('sin conexión muestra el último progreso guardado en vez de un error', async () => {
    mockGetMyProgress.mockRejectedValue(new ApiError('offline', 'No se pudo contactar al servidor'));
    mockGetCachedProgress.mockResolvedValue(buildOverallProgress());
    const { queryByText, findByText } = render(<ProfileScreen />);

    await findByText(/Carlos Mendoza/);
    await waitFor(() => expect(mockGetCachedProgress).toHaveBeenCalledWith('u1'));
    expect(queryByText('Reintentar')).toBeNull();
  });

  it('sin conexión y sin progreso guardado sí muestra el error con reintento', async () => {
    mockGetMyProgress.mockRejectedValue(new ApiError('offline', 'No se pudo contactar al servidor'));
    mockGetCachedProgress.mockResolvedValue(null);
    const { findByText } = render(<ProfileScreen />);

    await findByText('Reintentar');
  });

  it('llama a logout al confirmar en el Alert de salir', async () => {
    mockGetMyProgress.mockResolvedValue(buildOverallProgress());
    mockLogout.mockResolvedValue(undefined);
    mockAlert.mockImplementation((_title, _msg, buttons) => {
      // Simula pulsar el botón "Cerrar sesión" del alert
      const cerrar = buttons?.find((b: { text: string }) => b.text === 'Cerrar sesión');
      cerrar?.onPress?.();
    });

    const { findByText } = render(<ProfileScreen />);
    const logoutBtn = await findByText('Cerrar sesión');
    await act(async () => { fireEvent.press(logoutBtn); });
    expect(mockAlert).toHaveBeenCalled();
    expect(mockLogout).toHaveBeenCalled();
  });

  it('muestra una fila por nivel de comprensión con su glosa y la cobertura en lecturas', async () => {
    mockGetMyProgress.mockResolvedValue(buildOverallProgress());
    const { findByLabelText, getByText } = render(<ProfileScreen />);
    for (const name of ['Literal', 'Inferencial', 'Crítico']) {
      expect(await findByLabelText(`${name}: 2 de 4 lecturas completadas`)).toBeTruthy();
    }
    expect(getByText('Lo que dice el texto')).toBeTruthy();
    expect(getByText('Lo que el texto deja entender')).toBeTruthy();
    expect(getByText('Lo que tú piensas del texto')).toBeTruthy();
  });

  it('presenta cobertura y no dominio: sin porcentajes por nivel', async () => {
    mockGetMyProgress.mockResolvedValue(buildOverallProgress());
    const { findByText, queryByText } = render(<ProfileScreen />);
    await findByText('6 / 12');
    expect(queryByText('50%')).toBeNull();
    expect(queryByText(/domin/i)).toBeNull();
  });

  it('nombra el tramo del estudiante y no a la persona', async () => {
    mockGetMyProgress.mockResolvedValue(buildOverallProgress({ currentLevel: 'INTERMEDIATE' }));
    const { findByLabelText } = render(<ProfileScreen />);
    expect(await findByLabelText('Nivel de estudiante: Tramo 2 de 5, Intermedio')).toBeTruthy();
  });

  it('mantiene puntos y racha como información con etiqueta accesible', async () => {
    mockGetMyProgress.mockResolvedValue(buildOverallProgress({ totalPoints: 450, streak: 4 }));
    const { findByLabelText } = render(<ProfileScreen />);
    expect(await findByLabelText('450 puntos totales')).toBeTruthy();
    expect(await findByLabelText('Racha de lectura: 4 días')).toBeTruthy();
  });

  it('titula las secciones con la tipografía de títulos, sin negrita', async () => {
    mockGetMyProgress.mockResolvedValue(buildOverallProgress());
    const { findByRole } = render(<ProfileScreen />);
    const heading = await findByRole('header', { name: 'Niveles de comprensión' });
    const style = StyleSheet.flatten(heading.props.style);
    expect(style.fontFamily).toBe(fonts.display);
    expect(style.fontWeight).toBeUndefined();
    expect(style.textTransform).toBeUndefined();
  });
});
