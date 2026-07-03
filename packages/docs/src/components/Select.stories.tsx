import type { Meta, StoryObj } from '@storybook/react';
import { Select, type SelectState } from '@ft/react';

const OPTIONS = (
  <>
    <option value="checking">Everyday Checking</option>
    <option value="savings">Savings</option>
    <option value="credit">Credit Card</option>
  </>
);

const meta = {
  title: 'Components/Select/React',
  id: 'components-select',
  component: Select,
  parameters: { a11y: { test: 'error' } },
  args: {
    label: 'Account',
    helper: 'Choose an account',
    showHelper: true,
    required: false,
    state: 'default',
  },
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'focus', 'filled', 'error', 'success', 'disabled'],
    },
    showHelper: { control: 'boolean' },
    required: { control: 'boolean' },
    label: { control: 'text' },
    helper: { control: 'text' },
  },
  render: (args) => (
    <div style={{ width: 320 }}>
      <Select {...args}>{OPTIONS}</Select>
    </div>
  ),
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const STATES: SelectState[] = ['default', 'focus', 'filled', 'error', 'success', 'disabled'];

/** All six states. Use the toolbar theme toggle to check Dark and Light. */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div
      style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 320px)', gap: 'var(--ft-space-6)' }}
    >
      {STATES.map((state) => (
        <Select
          key={state}
          label={`Account — ${state}`}
          helper={state === 'error' ? 'Selection required' : 'Choose an account'}
          state={state}
          required
        >
          {OPTIONS}
        </Select>
      ))}
    </div>
  ),
};
