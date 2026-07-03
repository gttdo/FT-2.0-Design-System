import type { Meta, StoryObj } from '@storybook/react';
import { IconButton, type IconButtonVariant, type IconButtonState } from '@ft/react';
import { Heart } from 'lucide-react';

const meta = {
  title: 'Components/Icon Button/React',
  id: 'components-icon-button',
  component: IconButton,
  parameters: { a11y: { test: 'error' } },
  args: {
    variant: 'primary',
    state: 'default',
    'aria-label': 'Favorite',
    icon: <Heart size={20} />,
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost'] },
    state: { control: 'inline-radio', options: ['default', 'disabled', 'focus'] },
    icon: { table: { disable: true } },
  },
  render: (args) => <IconButton {...args} />,
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const VARIANTS: IconButtonVariant[] = ['primary', 'secondary', 'ghost'];
const STATES: IconButtonState[] = ['default', 'disabled', 'focus'];
const head = {
  fontSize: 12,
  color: 'var(--ft-text-secondary)',
  textTransform: 'capitalize',
} as const;

/** Every Style × State. Toggle the toolbar theme to check Dark and Light. */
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
        {VARIANTS.map((v) => (
          <tr key={v}>
            <td style={head}>{v}</td>
            {STATES.map((s) => (
              <td key={s}>
                <IconButton
                  aria-label="Favorite"
                  variant={v}
                  state={s}
                  icon={<Heart size={20} />}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
