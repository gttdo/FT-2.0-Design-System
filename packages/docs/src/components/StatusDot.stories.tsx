import type { Meta, StoryObj } from '@storybook/react';
import { StatusDot, type StatusDotType } from '@ft/react';

const meta = {
  title: 'Components/Status Dot/React',
  id: 'components-status-dot',
  component: StatusDot,
  parameters: { a11y: { test: 'error' } },
  args: { type: 'success', label: 'Active' },
  argTypes: {
    type: { control: 'inline-radio', options: ['neutral', 'success', 'error', 'warning', 'info'] },
    label: { control: 'text' },
  },
} satisfies Meta<typeof StatusDot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const ROWS: { type: StatusDotType; label: string }[] = [
  { type: 'neutral', label: 'Draft' },
  { type: 'success', label: 'Active' },
  { type: 'error', label: 'Failed' },
  { type: 'warning', label: 'Pending' },
  { type: 'info', label: 'Processing' },
];

/** Every type. Each dot is paired with text — color is never the only signal. */
export const AllTypes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ft-space-4)' }}>
      {ROWS.map(({ type, label }) => (
        <StatusDot key={type} type={type} label={label} />
      ))}
    </div>
  ),
};
