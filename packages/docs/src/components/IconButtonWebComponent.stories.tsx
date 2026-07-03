import type { Meta, StoryObj } from '@storybook/react';
import { Heart } from 'lucide-react';
import '@ft/web-components'; // registers <ft-icon-button>

interface Args {
  label: string;
  variant: 'primary' | 'secondary' | 'ghost';
  state: 'default' | 'disabled' | 'focus';
}

const meta: Meta<Args> = {
  title: 'Components/Icon Button/Web Component',
  id: 'components-icon-button-web-component',
  parameters: { a11y: { test: 'error' } },
  args: { label: 'Favorite', variant: 'primary', state: 'default' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost'] },
    state: { control: 'inline-radio', options: ['default', 'disabled', 'focus'] },
    label: { control: 'text' },
  },
  render: (args) => (
    <ft-icon-button label={args.label} variant={args.variant} state={args.state}>
      <Heart size={20} />
    </ft-icon-button>
  ),
};

export default meta;
type Story = StoryObj<Args>;

/** Identical API and look to the React Icon Button. */
export const Playground: Story = {};

const VARIANTS: Args['variant'][] = ['primary', 'secondary', 'ghost'];
const STATES: Args['state'][] = ['default', 'disabled', 'focus'];
const head = {
  fontSize: 12,
  color: 'var(--ft-text-secondary)',
  textTransform: 'capitalize',
} as const;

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
                <ft-icon-button label="Favorite" variant={v} state={s}>
                  <Heart size={20} />
                </ft-icon-button>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
