import type { Meta, StoryObj } from '@storybook/react';
import '@ft/web-components'; // registers <ft-progress>

interface Args {
  type: 'linear' | 'circular';
  value: number;
}

const meta: Meta<Args> = {
  title: 'Components/Progress/Web Component',
  id: 'components-progress-web-component',
  parameters: { a11y: { test: 'error' } },
  args: { type: 'linear', value: 60 },
  argTypes: {
    type: { control: 'inline-radio', options: ['linear', 'circular'] },
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
  },
  render: (args) => (
    <div style={{ width: args.type === 'linear' ? 240 : undefined }}>
      <ft-progress type={args.type} value={args.value} aria-label="Loading" />
    </div>
  ),
};

export default meta;
type Story = StoryObj<Args>;

/** Identical API and look to the React Progress. */
export const Playground: Story = {};

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ft-space-6)' }}>
      <div
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ft-space-4)', width: 240 }}
      >
        {[25, 60, 100].map((v) => (
          <ft-progress key={v} type="linear" value={v} aria-label={`Loading ${v}%`} />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 'var(--ft-space-6)' }}>
        {[25, 60, 100].map((v) => (
          <ft-progress key={v} type="circular" value={v} aria-label={`Loading ${v}%`} />
        ))}
      </div>
    </div>
  ),
};
