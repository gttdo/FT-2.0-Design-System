import type { Meta, StoryObj } from '@storybook/react';
import '@ft/web-components'; // registers <ft-status-dot>

interface Args {
  type: 'neutral' | 'success' | 'error' | 'warning' | 'info';
  label: string;
}

const meta: Meta<Args> = {
  title: 'Components/Status Dot/Web Component',
  id: 'components-status-dot-web-component',
  parameters: { a11y: { test: 'error' } },
  args: { type: 'success', label: 'Active' },
  argTypes: {
    type: { control: 'inline-radio', options: ['neutral', 'success', 'error', 'warning', 'info'] },
    label: { control: 'text' },
  },
  render: (args) => <ft-status-dot type={args.type} label={args.label} />,
};

export default meta;
type Story = StoryObj<Args>;

/** Identical API and look to the React Status Dot. */
export const Playground: Story = {};

const ROWS: { type: Args['type']; label: string }[] = [
  { type: 'neutral', label: 'Draft' },
  { type: 'success', label: 'Active' },
  { type: 'error', label: 'Failed' },
  { type: 'warning', label: 'Pending' },
  { type: 'info', label: 'Processing' },
];

export const AllTypes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ft-space-4)' }}>
      {ROWS.map(({ type, label }) => (
        <ft-status-dot key={type} type={type} label={label} />
      ))}
    </div>
  ),
};
