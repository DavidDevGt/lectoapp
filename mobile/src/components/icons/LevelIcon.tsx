import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { ComprehensionLevel } from '../../types/api';

interface LevelIconProps {
  level: ComprehensionLevel;
  size: number;
  color: string;
}

/**
 * Icono de nivel de comprensión: una forma distinta por nivel (píldora, nota con
 * pliegue, burbuja), de modo que la distinción nunca dependa del color (WCAG 1.4.1).
 * Decorativo: la etiqueta de texto que lo acompaña ya nombra el nivel.
 */
export function LevelIcon({ level, size, color }: LevelIconProps): React.JSX.Element {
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
      viewBox="0 0 28 28"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {level === 'LITERAL' && (
        <>
          <Rect x={2} y={7.5} width={24} height={13} rx={6.5} {...stroke} />
          <Path d="M7 12.5H21" {...stroke} />
          <Path d="M7 17Q11 15.4 15 17T21 16.6" {...stroke} />
        </>
      )}
      {level === 'INFERENTIAL' && (
        <>
          <Path d="M4 5H20L24 9V23H4Z" {...stroke} />
          <Path d="M20 5V9H24" {...stroke} />
          <Path d="M8 15H19 M15.5 11.6L19.4 15L15.5 18.4" {...stroke} />
        </>
      )}
      {level === 'CRITICAL' && (
        <>
          <Circle cx={14} cy={13} r={10} {...stroke} />
          <Path d="M10 21L8 25L13 22.4" {...stroke} />
          <Path d="M11.4 10.6Q11.4 8 14 8Q16.8 8 16.4 10.8Q16.1 12.4 14.2 13.4V14.8" {...stroke} />
          <Circle cx={14.2} cy={17.6} r={1.2} {...stroke} />
        </>
      )}
    </Svg>
  );
}
