import type { Meta, StoryObj } from '@storybook/react';
import { Chip, type ChipState } from '@ft/react';
import { Check } from 'lucide-react';

const meta = {
  title: 'Components/Chip/React',
  id: 'components-chip',
  component: Chip,
  parameters: { a11y: { test: 'error' } },
  args: { label: 'Savings', selected: false, state: 'default', showIcon: false },
  argTypes: {
    selected: { control: 'boolean' },
    state: { control: 'inline-radio', options: ['default', 'disabled', 'focus'] },
    showIcon: { control: 'boolean' },
    label: { control: 'text' },
    icon: { table: { disable: true } },
  },
  render: (args) => <Chip {...args} icon={<Check size={16} />} />,
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const STATES: ChipState[] = ['default', 'disabled', 'focus'];
const head = {
  fontSize: 12,
  color: 'var(--ft-text-secondary)',
  textTransform: 'capitalize',
} as const;

/** Every Selected × State. Toggle the toolbar theme to check Dark and Light. */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <table style={{ borderCollapse: 'separate', borderSpacing: 'var(--ft-space-5)' }}>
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
                <Chip label="Savings" selected={row.selected} state={s} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
