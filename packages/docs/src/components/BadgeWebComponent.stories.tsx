import type { Meta, StoryObj } from '@storybook/react';
import '@ft/web-components'; // registers <ft-badge>

interface Args {
  label: string;
  type: 'neutral' | 'success' | 'error' | 'warning' | 'info';
  emphasis: 'subtle' | 'solid';
}

const meta: Meta<Args> = {
  title: 'Components/Badge/Web Component',
  id: 'components-badge-web-component',
  parameters: { a11y: { test: 'error' } },
  args: { label: 'Badge', type: 'neutral', emphasis: 'subtle' },
  argTypes: {
    type: { control: 'inline-radio', options: ['neutral', 'success', 'error', 'warning', 'info'] },
    emphasis: { control: 'inline-radio', options: ['subtle', 'solid'] },
    label: { control: 'text' },
  },
  render: (args) => <ft-badge label={args.label} type={args.type} emphasis={args.emphasis} />,
};

export default meta;
type Story = StoryObj<Args>;

/** Identical API and look to the React Badge. */
export const Playground: Story = {};

const TYPES: Args['type'][] = ['neutral', 'success', 'error', 'warning', 'info'];
const EMPHASES: Args['emphasis'][] = ['subtle', 'solid'];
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
                <ft-badge label={t} type={t} emphasis={e} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
