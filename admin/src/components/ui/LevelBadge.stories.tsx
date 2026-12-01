import type { Meta, StoryObj } from '@storybook/react-vite';
import { LevelBadge } from './LevelBadge';

const meta = {
  title: 'UI/LevelBadge',
  component: LevelBadge,
  args: { level: 'LITERAL' },
} satisfies Meta<typeof LevelBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Literal: Story = { args: { level: 'LITERAL' } };
export const Inferencial: Story = { args: { level: 'INFERENTIAL' } };
export const Critico: Story = { args: { level: 'CRITICAL' } };

export const TresNiveles: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
      <LevelBadge level="LITERAL" />
      <LevelBadge level="INFERENTIAL" />
      <LevelBadge level="CRITICAL" />
    </div>
  ),
};
