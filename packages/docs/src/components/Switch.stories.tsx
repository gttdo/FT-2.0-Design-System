import type { Meta, StoryObj } from '@storybook/react';
import { Switch, type SwitchState } from '@ft/react';

const meta = {
  title: 'Components/Switch/React',
  id: 'components-switch',
  component: Switch,
  parameters: { a11y: { test: 'error' } },
  args: { label: 'Notifications', value: false, state: 'default' },
  argTypes: {
    value: { control: 'boolean' },
    state: { control: 'inline-radio', options: ['default', 'disabled', 'focus'] },
    label: { control: 'text' },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const STATES: SwitchState[] = ['default', 'disabled', 'focus'];
const head = {
  fontSize: 12,
  color: 'var(--ft-text-secondary)',
  textTransform: 'capitalize',
} as const;

/** Every Value × State. Toggle the toolbar theme to check Dark and Light. */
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
                <Switch label="Label" value={row.value} state={s} onChange={() => {}} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
