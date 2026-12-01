import React from 'react';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { colors, fonts } from '../../theme/colors';
import type { EyeState, Expression, LectoBotAnimation } from './types';

/** Todas las capas comparten el lienzo 200 × 200 y se apilan una sobre otra. */
const VIEW_BOX = '0 0 200 200';
const BODY = { cx: 100, cy: 98, rx: 90, ry: 88 };
const INK = colors.textPrimary;
const CREAM = colors.bgSurface;

interface LayerProps {
  size: number;
}

/** Esfera achatada: costados azules, franja crema y sombreado plano en la base. */
export function BodyLayer({ size }: LayerProps): React.JSX.Element {
  return (
    <Svg width={size} height={size} viewBox={VIEW_BOX}>
      <Defs>
        <ClipPath id="lectobotBody">
          <Ellipse {...BODY} />
        </ClipPath>
      </Defs>
      <G clipPath="url(#lectobotBody)">
        <Rect x={0} y={0} width={200} height={200} fill={colors.brandPrimary} />
        <Path d="M64 0 C50 70 50 130 64 200 L136 200 C150 130 150 70 136 0 Z" fill={CREAM} />
        <Path d="M0 142 Q100 116 200 142 L200 200 L0 200 Z" fill={INK} fillOpacity={0.09} />
      </G>
      <Ellipse {...BODY} fill="none" stroke={INK} strokeWidth={4} />
    </Svg>
  );
}

/** Mini-aleta dibujada a la izquierda; la derecha se espeja. */
export function FinLayer({ size, side }: LayerProps & { side: 'left' | 'right' }): React.JSX.Element {
  return (
    <Svg width={size} height={size} viewBox={VIEW_BOX}>
      <G transform={side === 'right' ? 'matrix(-1 0 0 1 200 0)' : undefined}>
        <Path
          d="M24 106 C10 108 2 122 4 134 C5 140 12 140 17 136 C27 129 33 118 31 107 Z"
          fill={colors.inferentialSolid}
          stroke={INK}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
      </G>
    </Svg>
  );
}

const STROKE = {
  fill: 'none',
  stroke: CREAM,
  strokeWidth: 5.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

function Eye({ cx, state, blinking }: { cx: number; state: EyeState; blinking: boolean }): React.JSX.Element {
  const open = state.shape === 'capsule' || state.shape === 'circle';
  const scaleY = state.scaleY * (blinking && open ? 0.1 : 1);
  return (
    <G
      transform={`translate(${cx + state.x} ${102 + state.y}) rotate(${state.rotate}) scale(${state.scaleX} ${scaleY})`}
      opacity={state.opacity}
    >
      {state.shape === 'capsule' && <Rect x={-5.5} y={-11} width={11} height={22} rx={5.5} fill={CREAM} />}
      {state.shape === 'circle' && <Circle r={8.5} fill={CREAM} />}
      {state.shape === 'arc' && <Path d="M-9 5 Q0 -10 9 5" {...STROKE} />}
      {state.shape === 'chevron' && <Path d="M-6 -9 L6 0 L-6 9" {...STROKE} />}
      {state.shape === 'lid' && <Path d="M-9 -3 Q0 10 9 -3" {...STROKE} />}
    </G>
  );
}

/** Visor oscuro con los dos ojos. */
export function FaceLayer({
  size,
  expression,
  blinking,
}: LayerProps & { expression: Expression; blinking: boolean }): React.JSX.Element {
  return (
    <Svg width={size} height={size} viewBox={VIEW_BOX}>
      <Rect x={46} y={76} width={108} height={52} rx={26} fill={INK} />
      <Eye cx={78} state={expression.left} blinking={blinking} />
      <Eye cx={122} state={expression.right} blinking={blinking} />
      {expression.mouth && <Circle cx={100} cy={118} r={3.5} fill={CREAM} />}
    </Svg>
  );
}

/** «?» al pensar, marca verde al celebrar; nada en el resto. */
export function BadgeLayer({
  size,
  animation,
}: LayerProps & { animation: LectoBotAnimation }): React.JSX.Element | null {
  if (animation === 'thinking') {
    return (
      <Svg width={size} height={size} viewBox={VIEW_BOX}>
        <SvgText
          x={164}
          y={36}
          fontSize={44}
          fontFamily={fonts.display}
          textAnchor="middle"
          fill={colors.criticalSolid}
        >
          ?
        </SvgText>
      </Svg>
    );
  }
  if (animation === 'celebrating') {
    return (
      <Svg width={size} height={size} viewBox={VIEW_BOX}>
        <G
          transform="translate(166 28)"
          fill="none"
          stroke={colors.successSolid}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Path d="M-9 1 L-3 8 L9 -8" />
          <Path d="M-14 -12 L-18 -16 M2 -20 L2 -26 M14 -10 L19 -14" />
        </G>
      </Svg>
    );
  }
  return null;
}
