import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { SegmentedControl } from '@ft/react';

const OPTIONS = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
];

const meta = {
  title: 'Components/Segmented Control/React',
  id: 'components-segmented-control',
  component: SegmentedControl,
  parameters: { a11y: { test: 'error' } },
  args: { options: OPTIONS, value: 'week', 'aria-label': 'Range' },
  render: (args) => (
    <div style={{ width: 320 }}>
      <SegmentedControl {...args} />
    </div>
  ),
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Interactive single-select. Toggle the toolbar theme to check Dark and Light. */
export const Interactive: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [val, setVal] = useState('week');
    return (
      <div style={{ width: 320 }}>
        <SegmentedControl options={OPTIONS} value={val} onChange={setVal} aria-label="Range" />
      </div>
    );
  },
};
