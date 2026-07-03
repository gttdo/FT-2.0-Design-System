import type { Meta, StoryObj } from '@storybook/react';
import { Badge, type BadgeType, type BadgeEmphasis } from '@ft/react';

const meta = {
  title: 'Components/Badge/React',
  id: 'components-badge',
  component: Badge,
  parameters: { a11y: { test: 'error' } },
  args: { label: 'Badge', type: 'neutral', emphasis: 'subtle', showIcon: false },
  argTypes: {
    type: { control: 'inline-radio', options: ['neutral', 'success', 'error', 'warning', 'info'] },
    emphasis: { control: 'inline-radio', options: ['subtle', 'solid'] },
    label: { control: 'text' },
    icon: { table: { disable: true } },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const TYPES: BadgeType[] = ['neutral', 'success', 'error', 'warning', 'info'];
const EMPHASES: BadgeEmphasis[] = ['subtle', 'solid'];
const head = {
  fontSize: 12,
  color: 'var(--ft-text-secondary)',
  textTransform: 'capitalize',
} as const;

/** Every Type × Emphasis. Every badge carries text, so color is never the only signal. */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <table style={{ borderCollapse: 'separate', borderSpacing: 'var(--ft-space-5)' }}>
      <thead>
        <tr>
          <th />
          {EMPHASES.map((e) => (
            <th key={e} style={{ ...head, textAlign: 'left' }}>
              {e}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {TYPES.map((t) => (
          <tr key={t}>
            <td style={head}>{t}</td>
            {EMPHASES.map((e) => (
              <td key={e}>
                <Badge label={t} type={t} emphasis={e} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
