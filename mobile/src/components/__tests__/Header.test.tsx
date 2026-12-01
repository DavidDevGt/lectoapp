import React from 'react';
import { StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';
import { buildAuthUser } from '../../test/fixtures';
import { fonts } from '../../theme/colors';
import type { User } from '../../types/api';

let mockUser: User | null = null;
jest.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ user: mockUser }),
}));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

// eslint-disable-next-line import/first
import { Header } from '../Header';

describe('Header', () => {
  beforeEach(() => {
    mockUser = buildAuthUser({ currentLevel: 'INTERMEDIATE', totalPoints: 350, streak: 4 });
  });

  it('should name the tramo with its position instead of the raw enum', () => {
    const { getByText, queryByText } = render(<Header />);
    expect(getByText('Tramo 2 de 5 · Intermedio')).toBeTruthy();
    expect(queryByText(/INTERMEDIATE|Nivel /)).toBeNull();
  });

  it('should keep points and streak readable as plain information with accessible labels', () => {
    const { getByLabelText, getByText } = render(<Header />);
    expect(getByLabelText('350 puntos acumulados')).toBeTruthy();
    expect(getByLabelText('Racha de 4 días de lectura')).toBeTruthy();
    expect(getByText('350')).toBeTruthy();
    expect(getByText('4')).toBeTruthy();
  });

  it('should fall back to the first tramo when there is no session', () => {
    mockUser = null;
    const { getByText } = render(<Header />);
    expect(getByText('Estudiante')).toBeTruthy();
    expect(getByText('Tramo 1 de 5 · Principiante')).toBeTruthy();
  });

  it('should use the Atkinson text family for the name', () => {
    const { getByText } = render(<Header />);
    const style = StyleSheet.flatten(getByText('Carlos Mendoza').props.style);
    expect(style.fontFamily).toBe(fonts.textBold);
    expect(style.fontWeight).toBeUndefined();
  });
});
