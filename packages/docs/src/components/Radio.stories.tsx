import type { Meta, StoryObj } from '@storybook/react';
import { Radio, type RadioState } from '@ft/react';

const meta = {
  title: 'Components/Radio/React',
  id: 'components-radio',
  component: Radio,
  parameters: { a11y: { test: 'error' } },
  args: { label: 'Email', selected: false, state: 'default' },
  argTypes: {
    selected: { control: 'boolean' },
    state: { control: 'inline-radio', options: ['default', 'disabled', 'focus'] },
    label: { control: 'text' },
  },
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const STATES: RadioState[] = ['default', 'disabled', 'focus'];
const head = {
  fontSize: 12,
  color: 'var(--ft-text-secondary)',
  textTransform: 'capitalize',
} as const;

/** Every Selected × State. Toggle the toolbar theme to check Dark and Light. */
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
                <Radio label="Label" selected={row.selected} state={s} onChange={() => {}} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
