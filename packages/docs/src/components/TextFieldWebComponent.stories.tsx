import type { Meta, StoryObj } from '@storybook/react';
import { Mail } from 'lucide-react';
import '@ft/web-components'; // registers <ft-text-field>

interface Args {
  label: string;
  helper: string;
  placeholder: string;
  state: 'default' | 'focus' | 'filled' | 'error' | 'success' | 'disabled';
  required: boolean;
  showLeadingIcon: boolean;
  showHelper: boolean;
}

const meta: Meta<Args> = {
  title: 'Components/Text Field/Web Component',
  id: 'components-text-field-web-component',
  parameters: { a11y: { test: 'error' } },
  args: {
    label: 'Email',
    helper: 'We never share it.',
    placeholder: 'you@example.com',
    state: 'default',
    required: false,
    showLeadingIcon: false,
    showHelper: true,
  },
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'focus', 'filled', 'error', 'success', 'disabled'],
    },
    required: { control: 'boolean' },
    showLeadingIcon: { control: 'boolean' },
    showHelper: { control: 'boolean' },
    label: { control: 'text' },
    helper: { control: 'text' },
  },
  render: (args) => (
    <div style={{ width: 320 }}>
      <ft-text-field
        label={args.label}
        helper={args.helper}
        placeholder={args.placeholder}
        state={args.state}
        required={args.required || undefined}
        show-helper={args.showHelper}
        show-leading-icon={args.showLeadingIcon ? '' : undefined}
      >
        {args.showLeadingIcon ? (
          <span slot="icon" style={{ display: 'inline-flex' }}>
            <Mail size={20} />
          </span>
        ) : null}
      </ft-text-field>
    </div>
  ),
};

export default meta;
type Story = StoryObj<Args>;

/** Identical API and look to the React Text Field — the same token contract across frameworks. */
export const Playground: Story = {};

const STATES: Args['state'][] = ['default', 'focus', 'filled', 'error', 'success', 'disabled'];

export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div
      style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 320px)', gap: 'var(--ft-space-6)' }}
    >
      {STATES.map((state) => (
        <ft-text-field
          key={state}
          label={`Email — ${state}`}
          placeholder="you@example.com"
          helper={state === 'error' ? 'Enter a valid email address' : 'Helper text'}
          value={state === 'default' || state === 'disabled' ? undefined : 'ada@firsttech.com'}
          state={state}
          required
        />
      ))}
    </div>
  ),
};
