import type { Meta, StoryObj } from '@storybook/react';
import '@ft/web-components'; // registers <ft-avatar>

interface Args {
  type: 'initials' | 'icon';
  size: 'small' | 'medium' | 'large';
  initials: string;
  label: string;
}

const meta: Meta<Args> = {
  title: 'Components/Avatar/Web Component',
  id: 'components-avatar-web-component',
  parameters: { a11y: { test: 'error' } },
  args: { type: 'initials', size: 'medium', initials: 'AL', label: 'Ada Lovelace' },
  argTypes: {
    type: { control: 'inline-radio', options: ['initials', 'icon'] },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    initials: { control: 'text' },
    label: { control: 'text' },
  },
  render: (args) => (
    <ft-avatar type={args.type} size={args.size} initials={args.initials} label={args.label} />
  ),
};

export default meta;
type Story = StoryObj<Args>;

/** Identical API and look to the React Avatar. */
export const Playground: Story = {};

const TYPES: Args['type'][] = ['initials', 'icon'];
const SIZES: Args['size'][] = ['small', 'medium', 'large'];
const head = {
  fontSize: 12,
  color: 'var(--ft-text-secondary)',
  textTransform: 'capitalize',
} as const;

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
                <ft-avatar type={t} size={s} initials="AL" label="Ada Lovelace" />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
