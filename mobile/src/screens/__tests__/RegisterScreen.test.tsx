import React from 'react';
import { StyleSheet } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import { fonts } from '../../theme/colors';

const mockRegister = jest.fn();
const mockGoBack = jest.fn();

jest.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    register: mockRegister,
    isRegistering: false,
    user: null,
    isBootstrapping: false,
    login: jest.fn(),
    logout: jest.fn(),
    applyServerTotals: jest.fn(),
  }),
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

// eslint-disable-next-line import/first
import { RegisterScreen } from '../RegisterScreen';

const navigation = { goBack: mockGoBack } as never;
const route = { key: 'Register', name: 'Register' } as never;

const MARGO_NOTE = 'Yo te dejo notas en el margen.';

describe('RegisterScreen', () => {
  beforeEach(() => {
    mockRegister.mockReset();
    mockGoBack.mockReset();
  });

  it('should greet without game language when the screen opens', () => {
    const { getByRole, queryByText } = render(
      <RegisterScreen navigation={navigation} route={route} />,
    );
    expect(getByRole('header', { name: 'Crear cuenta' })).toBeTruthy();
    expect(queryByText(/aventura|puntos|gamific/i)).toBeNull();
  });

  it('should use the screen title typography without bold weight', () => {
    const { getByRole } = render(<RegisterScreen navigation={navigation} route={route} />);
    const style = StyleSheet.flatten(getByRole('header', { name: 'Crear cuenta' }).props.style);
    expect(style.fontFamily).toBe(fonts.display);
    expect(style.fontWeight).toBeUndefined();
  });

  it('should show the Margo note while the grade is unknown or in primaria', () => {
    const { getByText, getByRole } = render(
      <RegisterScreen navigation={navigation} route={route} />,
    );
    expect(getByText(MARGO_NOTE)).toBeTruthy();

    fireEvent.press(getByRole('combobox', { name: 'Grado escolar' }));
    fireEvent.press(getByRole('menuitem', { name: 'Primaria (4to–6to)' }));
    expect(getByText(MARGO_NOTE)).toBeTruthy();
  });

  it('should hide Margo when the chosen grade is Básicos or Diversificado', () => {
    const { queryByText, getByRole } = render(
      <RegisterScreen navigation={navigation} route={route} />,
    );
    fireEvent.press(getByRole('combobox', { name: 'Grado escolar' }));
    fireEvent.press(getByRole('menuitem', { name: 'Diversificado' }));
    expect(queryByText(MARGO_NOTE)).toBeNull();
  });

  it('should still validate the name before calling register', () => {
    const { getByRole, getByText } = render(
      <RegisterScreen navigation={navigation} route={route} />,
    );
    fireEvent.press(getByRole('button', { name: 'Crear cuenta en LectoApp' }));
    expect(getByText('Ingresa tu nombre completo.')).toBeTruthy();
    expect(mockRegister).not.toHaveBeenCalled();
  });

  it('should toggle password visibility with an accessible button', () => {
    const { getByRole, queryByRole } = render(
      <RegisterScreen navigation={navigation} route={route} />,
    );
    fireEvent.press(getByRole('button', { name: 'Mostrar contraseña' }));
    expect(queryByRole('button', { name: 'Mostrar contraseña' })).toBeNull();
    expect(getByRole('button', { name: 'Ocultar contraseña' })).toBeTruthy();
  });
});
