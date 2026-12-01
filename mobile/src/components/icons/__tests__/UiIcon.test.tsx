import React from 'react';
import { render } from '@testing-library/react-native';
import { UiIcon, UI_ICON_NAMES } from '../UiIcon';
import { colors } from '../../../theme/colors';

describe('UiIcon', () => {
  it.each(UI_ICON_NAMES)('should draw the %s icon hidden from screen readers', (name) => {
    const { toJSON } = render(<UiIcon name={name} size={20} color={colors.textSecondary} />);
    const root = toJSON() as unknown as { props: Record<string, unknown> };
    expect(root.props.accessibilityElementsHidden).toBe(true);
    expect(root.props.importantForAccessibility).toBe('no-hide-descendants');
  });

  it('should offer the icons the screens need instead of emoji', () => {
    expect([...UI_ICON_NAMES].sort()).toEqual(
      [
        'check',
        'chevronDown',
        'chevronRight',
        'chevronUp',
        'clock',
        'close',
        'eye',
        'eyeOff',
        'map',
        'person',
        'questions',
        'warning',
      ].sort(),
    );
  });
});
