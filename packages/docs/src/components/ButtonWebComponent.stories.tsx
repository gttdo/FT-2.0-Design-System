import type { Meta, StoryObj } from '@storybook/react';
import { ArrowRight } from 'lucide-react';
import '@ft/web-components'; // registers <ft-button>

interface Args {
  label: string;
  variant: 'primary' | 'secondary' | 'ghost';
  size: 'medium' | 'small';
  state: 'default' | 'hover' | 'disabled' | 'focus';
  showIcon: boolean;
}

const VARIANTS: Args['variant'][] = ['primary', 'secondary', 'ghost'];
const STATES: Args['state'][] = ['default', 'hover', 'disabled', 'focus'];
const cellLabel = {
  fontSize: 12,
  color: 'var(--ft-text-secondary)',
  textTransform: 'capitalize',
} as const;

const meta: Meta<Args> = {
  title: 'Components/Button/Web Component',
  id: 'components-button-web-component',
  parameters: { a11y: { test: 'error' } },
  args: { label: 'Button', variant: 'primary', size: 'medium', state: 'default', showIcon: false },
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS },
    size: { control: 'inline-radio', options: ['medium', 'small'] },
    state: { control: 'inline-radio', options: STATES },
    showIcon: { control: 'boolean' },
    label: { control: 'text' },
  },
  render: (args) => (
    <ft-button
      size={args.size}
      variant={args.variant}
      state={args.state}
      label={args.label}
      show-icon={args.showIcon ? '' : undefined}
    >
      {args.showIcon ? (
        <span slot="icon" style={{ display: 'inline-flex' }}>
          <ArrowRight size={18} />
        </span>
      ) : null}
    </ft-button>
  ),
};

export default meta;
type Story = StoryObj<Args>;

/**
 * Same token contract as the React Button — identical public API, identical look. The whole point:
 * a Button looks the same in React and as a framework-agnostic Web Component.
 */
export const Playground: Story = {};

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
                <ft-button variant={v} state={s} label="Button" />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

export const WithIcon: Story = { args: { showIcon: true, label: 'Continue' } };
