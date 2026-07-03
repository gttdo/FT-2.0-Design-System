import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from '@ft/react';

const meta = {
  title: 'Components/Slider/React',
  id: 'components-slider',
  component: Slider,
  parameters: { a11y: { test: 'error' } },
  args: { value: 60, state: 'default', 'aria-label': 'Volume' },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    state: { control: 'inline-radio', options: ['default', 'disabled'] },
  },
  render: (args) => (
    <div style={{ width: 240 }}>
      <Slider {...args} />
    </div>
  ),
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Interactive — drag or use the arrow keys. Toggle the toolbar theme to check Dark and Light. */
export const Interactive: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [val, setVal] = useState(40);
    return (
      <div style={{ width: 240 }}>
        <Slider
          value={val}
          aria-label="Volume"
          onChange={(e) => setVal(Number(e.currentTarget.value))}
        />
      </div>
    );
  },
};

export const Disabled: Story = { args: { state: 'disabled' } };
