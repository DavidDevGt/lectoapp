import React from 'react';
import { render } from '@testing-library/react-native';
import { ProgressPage } from '../ProgressPage';
import { colors } from '../../theme/colors';

interface TreeNode {
  type: string;
  props: Record<string, unknown>;
  children: Array<TreeNode | string> | null;
}

function flatten(node: TreeNode): TreeNode[] {
  const kids = (node.children ?? []).filter((c): c is TreeNode => typeof c !== 'string');
  return [node, ...kids.flatMap(flatten)];
}

function argb(hex: string): { type: number; payload: number } {
  return { type: 0, payload: 0xff000000 + parseInt(hex.slice(1), 16) };
}

/** Los cinco renglones: rectángulos con height 2.4 (la página es el rectángulo grande). */
function rows(step: number): TreeNode[] {
  const { toJSON } = render(<ProgressPage step={step} />);
  return flatten(toJSON() as unknown as TreeNode).filter(
    (n) => n.type === 'RNSVGRect' && n.props.height === 2.4,
  );
}

type RowState = 'filled' | 'current' | 'empty';

function stateOf(row: TreeNode): RowState {
  const fill = row.props.fill as { payload: number } | null;
  const stroke = row.props.stroke as { payload: number };
  if (fill && fill.payload === argb(colors.progressFill).payload) return 'filled';
  if (stroke.payload === argb(colors.progressFill).payload) return 'current';
  expect(stroke).toEqual(argb(colors.progressEmpty));
  return 'empty';
}

describe('ProgressPage', () => {
  it('should draw a page with five lines', () => {
    expect(rows(1)).toHaveLength(5);
  });

  it('should fill the lines already walked, outline the current one and leave the rest empty', () => {
    expect(rows(3).map(stateOf)).toEqual(['filled', 'filled', 'current', 'empty', 'empty']);
  });

  it('should show only the current line when step is 1', () => {
    expect(rows(1).map(stateOf)).toEqual(['current', 'empty', 'empty', 'empty', 'empty']);
  });

  it('should have no empty lines when step is 5', () => {
    expect(rows(5).map(stateOf)).toEqual(['filled', 'filled', 'filled', 'filled', 'current']);
  });

  it('should draw a mark beside the current line only', () => {
    const { toJSON } = render(<ProgressPage step={2} />);
    const marks = flatten(toJSON() as unknown as TreeNode).filter(
      (n) => n.type === 'RNSVGPath' && typeof n.props.d === 'string',
    );
    expect(marks).toHaveLength(1);
  });

  it('should expose the accessible label "Tramo N de 5"', () => {
    const { getByLabelText } = render(<ProgressPage step={4} />);
    expect(getByLabelText('Tramo 4 de 5')).toBeTruthy();
  });

  it.each([
    [0, 1],
    [-3, 1],
    [9, 5],
    [2.6, 3],
    [Number.NaN, 1],
  ])('should clamp step %s to %s', (input, expected) => {
    const { getByLabelText } = render(<ProgressPage step={input} />);
    expect(getByLabelText(`Tramo ${expected} de 5`)).toBeTruthy();
  });

  it('should use no color of its own per step, only the progress tokens', () => {
    const { toJSON } = render(<ProgressPage step={3} />);
    const allowed = [argb(colors.progressFill).payload, argb(colors.progressEmpty).payload];
    for (const n of flatten(toJSON() as unknown as TreeNode)) {
      const stroke = n.props.stroke as { payload: number } | undefined;
      if (stroke) expect(allowed).toContain(stroke.payload);
    }
  });
});
