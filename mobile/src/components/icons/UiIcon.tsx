import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

export const UI_ICON_NAMES = [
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
] as const;
export type UiIconName = (typeof UI_ICON_NAMES)[number];

interface UiIconProps {
  name: UiIconName;
  size: number;
  color: string;
}

/**
 * Iconos lineales de la interfaz (trazo 2, terminales redondeadas). Sustituyen a los
 * emoji: no cambian de un dispositivo a otro. Siempre decorativos; la etiqueta de
 * texto o accesibilidad de su contenedor es la que nombra la acción.
 */
export function UiIcon({ name, size, color }: UiIconProps): React.JSX.Element {
  const stroke = {
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {name === 'check' && <Path d="M5 12.5L10 17.5L19 7" {...stroke} />}
      {name === 'chevronDown' && <Path d="M6 9.5L12 15.5L18 9.5" {...stroke} />}
      {name === 'chevronUp' && <Path d="M6 14.5L12 8.5L18 14.5" {...stroke} />}
      {name === 'chevronRight' && <Path d="M9.5 6L15.5 12L9.5 18" {...stroke} />}
      {name === 'close' && <Path d="M6 6L18 18M18 6L6 18" {...stroke} />}
      {name === 'clock' && (
        <>
          <Circle cx={12} cy={12} r={9} {...stroke} />
          <Path d="M12 7V12L15.5 14" {...stroke} />
        </>
      )}
      {name === 'questions' && (
        <>
          <Rect x={5} y={3.5} width={14} height={17} rx={2} {...stroke} />
          <Path d="M8.5 9H15.5M8.5 13H15.5M8.5 17H12.5" {...stroke} />
        </>
      )}
      {name === 'eye' && (
        <>
          <Path d="M2.5 12Q7 5.5 12 5.5T21.5 12Q17 18.5 12 18.5T2.5 12Z" {...stroke} />
          <Circle cx={12} cy={12} r={3} {...stroke} />
        </>
      )}
      {name === 'eyeOff' && (
        <>
          <Path d="M2.5 12Q7 5.5 12 5.5T21.5 12Q17 18.5 12 18.5T2.5 12Z" {...stroke} />
          <Circle cx={12} cy={12} r={3} {...stroke} />
          <Path d="M4 4L20 20" {...stroke} />
        </>
      )}
      {name === 'map' && (
        <>
          <Path d="M3.5 6L9 4L15 6L20.5 4V18L15 20L9 18L3.5 20Z" {...stroke} />
          <Path d="M9 4V18M15 6V20" {...stroke} />
        </>
      )}
      {name === 'person' && (
        <>
          <Circle cx={12} cy={8} r={4} {...stroke} />
          <Path d="M4.5 20Q5 14 12 14T19.5 20" {...stroke} />
        </>
      )}
      {name === 'warning' && (
        <>
          <Path d="M12 3.5L21.5 20H2.5Z" {...stroke} />
          <Path d="M12 10V14.5" {...stroke} />
          <Circle cx={12} cy={17.3} r={0.8} {...stroke} />
        </>
      )}
    </Svg>
  );
}
