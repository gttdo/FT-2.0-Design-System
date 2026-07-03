import type { Meta, StoryObj } from '@storybook/react';
import '@ft/web-components'; // registers <ft-switch>

interface Args {
  label: string;
  value: boolean;
  state: 'default' | 'disabled' | 'focus';
}

const meta: Meta<Args> = {
  title: 'Components/Switch/Web Component',
  id: 'components-switch-web-component',
  parameters: { a11y: { test: 'error' } },
  args: { label: 'Notifications', value: false, state: 'default' },
  argTypes: {
    value: { control: 'boolean' },
    state: { control: 'inline-radio', options: ['default', 'disabled', 'focus'] },
    label: { control: 'text' },
  },
  render: (args) => (
    <ft-switch label={args.label} value={args.value || undefined} state={args.state} />
  ),
};

export default meta;
type Story = StoryObj<Args>;

/** Identical API and look to the React Switch. */
export const Playground: Story = {};

const STATES: Args['state'][] = ['default', 'disabled', 'focus'];
const head = {
  fontSize: 12,
  color: 'var(--ft-text-secondary)',
  textTransform: 'capitalize',
} as const;

export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <table style={{ borderCollapse: 'separate', borderSpacing: 'var(--ft-space-6)' }}>
      <thead>
        <tr>
          <th />
          {STATES.map((s) => (
            <th key={s} style={{ ...head, textAlign: 'left' }}>
              {s}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {[
          { value: false, label: 'Off' },
          { value: true, label: 'On' },
        ].map((row) => (
          <tr key={row.label}>
            <td style={head}>{row.label}</td>
            {STATES.map((s) => (
              <td key={s}>
                <ft-switch label="Label" value={row.value || undefined} state={s} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
