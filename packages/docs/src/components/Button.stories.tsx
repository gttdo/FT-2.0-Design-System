import type { Meta, StoryObj } from '@storybook/react';
import { Button, type ButtonVariant, type ButtonState } from '@ft/react';
import { ArrowRight } from 'lucide-react';

const meta = {
  title: 'Components/Button/React',
  id: 'components-button',
  component: Button,
  parameters: { a11y: { test: 'error' } },
  args: { label: 'Button', variant: 'primary', size: 'medium', state: 'default', showIcon: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost'] },
    size: { control: 'inline-radio', options: ['medium', 'small'] },
    state: { control: 'inline-radio', options: ['default', 'hover', 'disabled', 'focus'] },
    showIcon: { control: 'boolean' },
    label: { control: 'text' },
    icon: { table: { disable: true } },
  },
  render: (args) => <Button {...args} icon={<ArrowRight size={18} />} />,
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const VARIANTS: ButtonVariant[] = ['primary', 'secondary', 'ghost'];
const STATES: ButtonState[] = ['default', 'hover', 'disabled', 'focus'];
const cellLabel = {
  fontSize: 12,
  color: 'var(--ft-text-secondary)',
  textTransform: 'capitalize',
} as const;

/** Every Style × State. Use the toolbar theme toggle to check both Dark and Light. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <table style={{ borderCollapse: 'separate', borderSpacing: 'var(--ft-space-5)' }}>
      <thead>
        <tr>
          <th />
          {STATES.map((s) => (
            <th key={s} style={{ ...cellLabel, textAlign: 'left' }}>
              {s}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {VARIANTS.map((v) => (
          <tr key={v}>
            <td style={cellLabel}>{v}</td>
            {STATES.map((s) => (
              <td key={s}>
                <Button variant={v} state={s} label="Button" />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--ft-space-4)', alignItems: 'center' }}>
      <Button size="medium" label="Medium" />
      <Button size="small" label="Small" />
    </div>
  ),
};

export const WithIcon: Story = {
  args: { showIcon: true, label: 'Continue' },
};
