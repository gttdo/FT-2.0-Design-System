import { useEffect, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import type { FtSelect, FtSelectOption } from '@ft/web-components';
import '@ft/web-components'; // registers <ft-select>

const OPTIONS: FtSelectOption[] = [
  { value: 'checking', label: 'Everyday Checking' },
  { value: 'savings', label: 'Savings' },
  { value: 'credit', label: 'Credit Card' },
];

interface Args {
  label: string;
  helper: string;
  state: 'default' | 'focus' | 'filled' | 'error' | 'success' | 'disabled';
  required: boolean;
}

// The `options` list is a property (not a string attribute), so set it via a ref.
function WcSelect(args: Args & { key?: string }) {
  const ref = useRef<FtSelect | null>(null);
  useEffect(() => {
    if (ref.current) ref.current.options = OPTIONS;
  }, []);
  return (
    <ft-select
      ref={ref as unknown as import('react').Ref<HTMLElement>}
      label={args.label}
      helper={args.helper}
      state={args.state}
      required={args.required || undefined}
    />
  );
}

const meta: Meta<Args> = {
  title: 'Components/Select/Web Component',
  id: 'components-select-web-component',
  parameters: { a11y: { test: 'error' } },
  args: { label: 'Account', helper: 'Choose an account', state: 'default', required: false },
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'focus', 'filled', 'error', 'success', 'disabled'],
    },
    required: { control: 'boolean' },
    label: { control: 'text' },
    helper: { control: 'text' },
  },
  render: (args) => (
    <div style={{ width: 320 }}>
      <WcSelect {...args} />
    </div>
  ),
};

export default meta;
type Story = StoryObj<Args>;

/** Identical API and look to the React Select (options are set via the `options` property). */
export const Playground: Story = {};

const STATES: Args['state'][] = ['default', 'focus', 'filled', 'error', 'success', 'disabled'];

export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div
      style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 320px)', gap: 'var(--ft-space-6)' }}
    >
      {STATES.map((state) => (
        <WcSelect
          key={state}
          label={`Account — ${state}`}
          helper={state === 'error' ? 'Selection required' : 'Choose an account'}
          state={state}
          required
        />
      ))}
    </div>
  ),
};
