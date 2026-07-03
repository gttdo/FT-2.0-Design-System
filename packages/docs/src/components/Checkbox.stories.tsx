import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox, type CheckboxSelected, type CheckboxState } from '@ft/react';

const meta = {
  title: 'Components/Checkbox/React',
  id: 'components-checkbox',
  component: Checkbox,
  parameters: { a11y: { test: 'error' } },
  args: { label: 'Remember me', selected: false, state: 'default' },
  argTypes: {
    selected: { control: 'select', options: [false, true, 'indeterminate'] },
    state: { control: 'inline-radio', options: ['default', 'disabled', 'focus'] },
    label: { control: 'text' },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const SELECTED: { value: CheckboxSelected; label: string }[] = [
  { value: false, label: 'Unchecked' },
  { value: true, label: 'Checked' },
  { value: 'indeterminate', label: 'Indeterminate' },
];
const STATES: CheckboxState[] = ['default', 'disabled', 'focus'];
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
        {SELECTED.map(({ value, label }) => (
          <tr key={label}>
            <td style={head}>{label}</td>
            {STATES.map((s) => (
              <td key={s}>
                <Checkbox label="Label" selected={value} state={s} onChange={() => {}} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
