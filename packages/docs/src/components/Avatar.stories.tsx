import type { Meta, StoryObj } from '@storybook/react';
import { Avatar, type AvatarType, type AvatarSize } from '@ft/react';

const meta = {
  title: 'Components/Avatar/React',
  id: 'components-avatar',
  component: Avatar,
  parameters: { a11y: { test: 'error' } },
  args: { type: 'initials', size: 'medium', initials: 'AL', label: 'Ada Lovelace' },
  argTypes: {
    type: { control: 'inline-radio', options: ['initials', 'icon'] },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    initials: { control: 'text' },
    label: { control: 'text' },
    icon: { table: { disable: true } },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const TYPES: AvatarType[] = ['initials', 'icon'];
const SIZES: AvatarSize[] = ['small', 'medium', 'large'];
const head = {
  fontSize: 12,
  color: 'var(--ft-text-secondary)',
  textTransform: 'capitalize',
} as const;

/** Every Type × Size. Toggle the toolbar theme to check Dark and Light. */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <table style={{ borderCollapse: 'separate', borderSpacing: 'var(--ft-space-5)' }}>
      <thead>
        <tr>
          <th />
          {SIZES.map((s) => (
            <th key={s} style={{ ...head, textAlign: 'left' }}>
              {s}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {TYPES.map((t) => (
          <tr key={t}>
            <td style={head}>{t}</td>
            {SIZES.map((s) => (
              <td key={s}>
                <Avatar type={t} size={s} initials="AL" label="Ada Lovelace" />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
