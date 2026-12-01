import React from 'react';
import { StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';
import { colors, fonts } from '../../theme/colors';

const mockSync = { isOnline: false, isSyncing: false, pendingCount: 1 };
jest.mock('../../offline/SyncContext', () => ({
  useSync: () => mockSync,
}));

// eslint-disable-next-line import/first
import { SyncStatusBanner } from '../SyncStatusBanner';

describe('SyncStatusBanner', () => {
  it('should tell in plain words that the answers are saved, using the text typography', () => {
    const { getByText } = render(<SyncStatusBanner />);
    const text = getByText(/Sin conexión · 1 cuestionario guardado/);
    const style = StyleSheet.flatten(text.props.style);
    expect(style.fontFamily).toBe(fonts.text);
    expect(style.fontWeight).toBeUndefined();
    expect(style.color).toBe(colors.textOnBrand);
  });
});
