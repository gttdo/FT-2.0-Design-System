import type { Meta, StoryObj } from '@storybook/react';
import { TextField, type TextFieldState } from '@ft/react';
import { Mail } from 'lucide-react';

const meta = {
  title: 'Components/Text Field/React',
  id: 'components-text-field',
  component: TextField,
  parameters: { a11y: { test: 'error' } },
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    helper: 'We never share it.',
    showHelper: true,
    showLeadingIcon: false,
    required: false,
    state: 'default',
  },
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'focus', 'filled', 'error', 'success', 'disabled'],
    },
    showLeadingIcon: { control: 'boolean' },
    showHelper: { control: 'boolean' },
    required: { control: 'boolean' },
    label: { control: 'text' },
    helper: { control: 'text' },
    leadingIcon: { table: { disable: true } },
  },
  render: (args) => (
    <div style={{ width: 320 }}>
      <TextField {...args} leadingIcon={<Mail size={20} />} />
    </div>
  ),
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const STATES: { state: TextFieldState; helper: string; value?: string }[] = [
  { state: 'default', helper: 'Helper text' },
  { state: 'focus', helper: 'Helper text', value: 'ada@firsttech.com' },
  { state: 'filled', helper: 'Helper text', value: 'ada@firsttech.com' },
  { state: 'error', helper: 'Enter a valid email address', value: 'not-an-email' },
  { state: 'success', helper: 'Looks good', value: 'ada@firsttech.com' },
  { state: 'disabled', helper: 'Helper text' },
];

/** All six states. Use the toolbar theme toggle to check Dark and Light. */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 320px)',
        gap: 'var(--ft-space-6)',
      }}
    >
      {STATES.map(({ state, helper, value }) => (
        <TextField
          key={state}
          label={`Email — ${state}`}
          placeholder="you@example.com"
          helper={helper}
          defaultValue={value}
          state={state}
          required
        />
      ))}
    </div>
  ),
};

export const WithLeadingIcon: Story = {
  args: { showLeadingIcon: true },
};
