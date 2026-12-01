import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';
import { colors } from '../theme/colors';

export const PROGRESS_STEPS = 5;

interface ProgressPageProps {
  /** Tramo actual, de 1 a 5. Fuera de rango se ajusta. */
  step: number;
  size?: number;
}

function clampStep(step: number): number {
  if (!Number.isFinite(step)) return 1;
  return Math.min(PROGRESS_STEPS, Math.max(1, Math.round(step)));
}

const ROW_X = 8;
const ROW_WIDTH = 12;
const ROW_HEIGHT = 2.4;
const ROW_FIRST_Y = 5.5;
const ROW_GAP = 4.2;

/**
 * Página con cinco renglones: los tramos recorridos van rellenos, el actual con
 * contorno y una marca, y los siguientes vacíos. Sin color propio por tramo.
 */
export function ProgressPage({ step, size = 28 }: ProgressPageProps): React.JSX.Element {
  const current = clampStep(step);

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Tramo ${current} de ${PROGRESS_STEPS}`}
    >
      <Rect
        x={5}
        y={2}
        width={18}
        height={24}
        rx={2}
        fill="none"
        stroke={colors.progressEmpty}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {Array.from({ length: PROGRESS_STEPS }, (_unused, index) => {
        const n = index + 1;
        const y = ROW_FIRST_Y + index * ROW_GAP;
        const walked = n < current;
        const isCurrent = n === current;
        return (
          <Rect
            key={n}
            x={ROW_X}
            y={y}
            width={ROW_WIDTH}
            height={ROW_HEIGHT}
            rx={1.2}
            fill={walked ? colors.progressFill : 'none'}
            stroke={walked || isCurrent ? colors.progressFill : colors.progressEmpty}
            strokeWidth={1}
          />
        );
      })}
      <Path
        d={`M1.5 ${ROW_FIRST_Y + (current - 1) * ROW_GAP}L3.5 ${ROW_FIRST_Y + (current - 1) * ROW_GAP + 1.2}L1.5 ${ROW_FIRST_Y + (current - 1) * ROW_GAP + 2.4}`}
        fill="none"
        stroke={colors.progressFill}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
