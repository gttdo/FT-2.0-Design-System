import type { Meta, StoryObj } from '@storybook/react';
import '@ft/web-components'; // registers <ft-checkbox>

interface Args {
  label: string;
  selected: 'unchecked' | 'checked' | 'indeterminate';
  state: 'default' | 'disabled' | 'focus';
}

const meta: Meta<Args> = {
  title: 'Components/Checkbox/Web Component',
  id: 'components-checkbox-web-component',
  parameters: { a11y: { test: 'error' } },
  args: { label: 'Remember me', selected: 'unchecked', state: 'default' },
  argTypes: {
    selected: { control: 'inline-radio', options: ['unchecked', 'checked', 'indeterminate'] },
    state: { control: 'inline-radio', options: ['default', 'disabled', 'focus'] },
    label: { control: 'text' },
  },
  render: (args) => <ft-checkbox label={args.label} selected={args.selected} state={args.state} />,
};

export default meta;
type Story = StoryObj<Args>;

/** Identical API and look to the React Checkbox. */
export const Playground: Story = {};

const SELECTED: Args['selected'][] = ['unchecked', 'checked', 'indeterminate'];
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
        {SELECTED.map((sel) => (
          <tr key={sel}>
            <td style={head}>{sel}</td>
            {STATES.map((s) => (
              <td key={s}>
                <ft-checkbox label="Label" selected={sel} state={s} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
