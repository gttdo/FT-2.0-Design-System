import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from '@ft/react';

const meta = {
  title: 'Components/Progress/React',
  id: 'components-progress',
  component: Progress,
  parameters: { a11y: { test: 'error' } },
  args: { type: 'linear', value: 60, 'aria-label': 'Loading' },
  argTypes: {
    type: { control: 'inline-radio', options: ['linear', 'circular'] },
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
  },
  render: (args) => (
    <div style={{ width: args.type === 'linear' ? 240 : undefined }}>
      <Progress {...args} />
    </div>
  ),
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Both types at a few values. Toggle the toolbar theme to check Dark and Light. */
export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ft-space-6)' }}>
      <div
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ft-space-4)', width: 240 }}
      >
        {[25, 60, 100].map((v) => (
          <Progress key={v} type="linear" value={v} aria-label={`Loading ${v}%`} />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 'var(--ft-space-6)' }}>
        {[25, 60, 100].map((v) => (
          <Progress key={v} type="circular" value={v} aria-label={`Loading ${v}%`} />
        ))}
      </div>
    </div>
  ),
};
