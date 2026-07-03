import type { Meta, StoryObj } from '@storybook/react';
import '@ft/web-components'; // registers <ft-slider>

interface Args {
  value: number;
  state: 'default' | 'disabled';
}

const meta: Meta<Args> = {
  title: 'Components/Slider/Web Component',
  id: 'components-slider-web-component',
  parameters: { a11y: { test: 'error' } },
  args: { value: 60, state: 'default' },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    state: { control: 'inline-radio', options: ['default', 'disabled'] },
  },
  render: (args) => (
    <div style={{ width: 240 }}>
      <ft-slider value={args.value} state={args.state} label="Volume" />
    </div>
  ),
};

export default meta;
type Story = StoryObj<Args>;

/** Identical API and look to the React Slider. */
export const Playground: Story = {};

export const Disabled: Story = { args: { state: 'disabled' } };
