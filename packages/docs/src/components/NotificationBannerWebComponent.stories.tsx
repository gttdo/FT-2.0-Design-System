import type { Meta, StoryObj } from '@storybook/react';
import '@ft/web-components'; // registers <ft-notification-banner>

interface Args {
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
}

const meta: Meta<Args> = {
  title: 'Components/Notification Banner/Web Component',
  id: 'components-notification-banner-web-component',
  parameters: { a11y: { test: 'error' } },
  args: { type: 'info', message: 'Your notification message appears here with details.' },
  argTypes: {
    type: { control: 'inline-radio', options: ['info', 'success', 'warning', 'error'] },
    message: { control: 'text' },
  },
  render: (args) => (
    <div style={{ width: 480 }}>
      <ft-notification-banner type={args.type} message={args.message} />
    </div>
  ),
};

export default meta;
type Story = StoryObj<Args>;

/** Identical API and look to the React Notification Banner. */
export const Playground: Story = {};

const TYPES: { type: Args['type']; message: string }[] = [
  { type: 'info', message: 'A new statement is available.' },
  { type: 'success', message: 'Your transfer completed successfully.' },
  { type: 'warning', message: 'Your session expires in 2 minutes.' },
  { type: 'error', message: 'We could not process your payment.' },
];

export const AllTypes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ft-space-4)', width: 480 }}>
      {TYPES.map(({ type, message }) => (
        <ft-notification-banner key={type} type={type} message={message} />
      ))}
    </div>
  ),
};
