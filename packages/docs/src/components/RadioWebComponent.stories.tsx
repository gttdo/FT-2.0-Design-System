import type { Meta, StoryObj } from '@storybook/react';
import '@ft/web-components'; // registers <ft-radio>

interface Args {
  label: string;
  selected: boolean;
  state: 'default' | 'disabled' | 'focus';
}

const meta: Meta<Args> = {
  title: 'Components/Radio/Web Component',
  id: 'components-radio-web-component',
  parameters: { a11y: { test: 'error' } },
  args: { label: 'Email', selected: false, state: 'default' },
  argTypes: {
    selected: { control: 'boolean' },
    state: { control: 'inline-radio', options: ['default', 'disabled', 'focus'] },
    label: { control: 'text' },
  },
  render: (args) => (
    <ft-radio label={args.label} selected={args.selected || undefined} state={args.state} />
  ),
};

export default meta;
type Story = StoryObj<Args>;

/** Identical API and look to the React Radio. */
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
          { selected: false, label: 'Unselected' },
          { selected: true, label: 'Selected' },
        ].map((row) => (
          <tr key={row.label}>
            <td style={head}>{row.label}</td>
            {STATES.map((s) => (
              <td key={s}>
                <ft-radio label="Label" selected={row.selected || undefined} state={s} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
