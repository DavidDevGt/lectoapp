import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LevelBadge } from './LevelBadge';
import { LevelIcon } from './LevelIcon';
import { ComprehensionLevel } from '../../types/api';
import { COMPREHENSION_LEVEL_LABEL } from '../../utils/labels';

const LEVELS: ComprehensionLevel[] = ['LITERAL', 'INFERENTIAL', 'CRITICAL'];

describe('LevelIcon', () => {
  it('should render a decorative svg hidden from assistive tech', () => {
    const { container } = render(<LevelIcon level="LITERAL" />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
  });

  it('should draw a different shape for each comprehension level', () => {
    const shapes = LEVELS.map((level) => {
      const { container } = render(<LevelIcon level={level} />);
      return container.querySelector('svg')?.innerHTML;
    });
    expect(new Set(shapes).size).toBe(3);
  });

  it('should use stroke width 2 with round caps', () => {
    const { container } = render(<LevelIcon level="CRITICAL" />);
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('stroke-width')).toBe('2');
    expect(svg?.getAttribute('stroke-linecap')).toBe('round');
    expect(svg?.getAttribute('stroke-linejoin')).toBe('round');
  });
});

describe('LevelBadge', () => {
  it.each(LEVELS)('should show the text label and an icon when level is %s', (level) => {
    const { container } = render(<LevelBadge level={level} />);
    expect(screen.getByText(COMPREHENSION_LEVEL_LABEL[level])).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeNull();
  });

  it('should expose the level in a data attribute for styling', () => {
    render(<LevelBadge level="INFERENTIAL" />);
    expect(screen.getByText('Inferencial').closest('[data-level]')?.getAttribute('data-level')).toBe(
      'INFERENTIAL',
    );
  });
});
