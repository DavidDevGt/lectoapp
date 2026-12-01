import React from 'react';
import { render } from '@testing-library/react-native';
import { LevelIcon } from '../LevelIcon';
import { colors } from '../../../theme/colors';

interface TreeNode {
  type: string;
  props: Record<string, unknown>;
  children: Array<TreeNode | string> | null;
}

/** Aplana el árbol renderizado para inspeccionar las primitivas SVG. */
function flatten(node: TreeNode | TreeNode[] | null): TreeNode[] {
  if (!node) return [];
  if (Array.isArray(node)) return node.flatMap(flatten);
  const kids = (node.children ?? []).filter((c): c is TreeNode => typeof c !== 'string');
  return [node, ...kids.flatMap(flatten)];
}

function renderNodes(level: 'LITERAL' | 'INFERENTIAL' | 'CRITICAL', color: string = colors.literalSolid): TreeNode[] {
  const { toJSON } = render(<LevelIcon level={level} size={28} color={color} />);
  return flatten(toJSON() as unknown as TreeNode);
}

function allValues(nodes: TreeNode[], prop: string): string[] {
  return nodes.map((n) => n.props[prop]).filter((v): v is string => typeof v === 'string');
}

describe('LevelIcon', () => {
  it('should draw a pill with a word line and a wavy underline when level is LITERAL', () => {
    const nodes = renderNodes('LITERAL');
    const d = allValues(nodes, 'd');
    expect(d).toEqual(expect.arrayContaining(['M7 12.5H21', 'M7 17Q11 15.4 15 17T21 16.6']));
    expect(nodes.some((n) => n.props.rx === 6.5 && n.props.width === 24 && n.props.height === 13)).toBe(true);
  });

  it('should draw a folded note with an arrow when level is INFERENTIAL', () => {
    const d = allValues(renderNodes('INFERENTIAL'), 'd');
    expect(d).toEqual(
      expect.arrayContaining(['M4 5H20L24 9V23H4Z', 'M20 5V9H24', 'M8 15H19 M15.5 11.6L19.4 15L15.5 18.4']),
    );
  });

  it('should draw a circular bubble with a question mark when level is CRITICAL', () => {
    const nodes = renderNodes('CRITICAL');
    const d = allValues(nodes, 'd');
    expect(d).toEqual(
      expect.arrayContaining([
        'M10 21L8 25L13 22.4',
        'M11.4 10.6Q11.4 8 14 8Q16.8 8 16.4 10.8Q16.1 12.4 14.2 13.4V14.8',
      ]),
    );
    expect(nodes.some((n) => n.props.r === 10 && n.props.cx === 14 && n.props.cy === 13)).toBe(true);
    expect(nodes.some((n) => n.props.r === 1.2 && n.props.cx === 14.2 && n.props.cy === 17.6)).toBe(true);
  });

  it('should use a different shape for each level so meaning never depends on color', () => {
    const shapes = (['LITERAL', 'INFERENTIAL', 'CRITICAL'] as const).map((l) =>
      JSON.stringify(allValues(renderNodes(l), 'd')),
    );
    expect(new Set(shapes).size).toBe(3);
  });

  it('should stroke with the given color, width 2, round caps and no fill', () => {
    const nodes = renderNodes('LITERAL', colors.inferentialSolid);
    // react-native-svg entrega el color como entero ARGB en payload; fill null = sin relleno.
    const argb = 0xff000000 + parseInt(colors.inferentialSolid.slice(1), 16);
    const shapes = nodes.filter((n) => n.type === 'RNSVGPath' || n.type === 'RNSVGRect');
    expect(shapes.length).toBe(3);
    for (const shape of shapes) {
      expect(shape.props.stroke).toEqual({ type: 0, payload: argb });
      expect(shape.props.strokeWidth).toBe(2);
      expect(shape.props.strokeLinecap).toBe(1);
      expect(shape.props.strokeLinejoin).toBe(1);
      expect(shape.props.fill).toBeNull();
    }
  });

  it('should hide itself from screen readers because the label text already names the level', () => {
    const { toJSON } = render(<LevelIcon level="CRITICAL" size={20} color={colors.criticalSolid} />);
    const root = toJSON() as unknown as TreeNode;
    expect(root.props.accessibilityElementsHidden).toBe(true);
    expect(root.props.importantForAccessibility).toBe('no-hide-descendants');
  });

  it('should render at the requested size', () => {
    const { toJSON } = render(<LevelIcon level="LITERAL" size={40} color={colors.literalSolid} />);
    const json = JSON.stringify(toJSON());
    expect(json).toContain('"width":40');
    expect(json).toContain('"height":40');
  });
});
