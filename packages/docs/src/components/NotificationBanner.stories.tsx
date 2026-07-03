import type { Meta, StoryObj } from '@storybook/react';
import { NotificationBanner, type NotificationBannerType } from '@ft/react';

const meta = {
  title: 'Components/Notification Banner/React',
  id: 'components-notification-banner',
  component: NotificationBanner,
  parameters: { a11y: { test: 'error' } },
  args: { type: 'info', message: 'Your notification message appears here with details.' },
  argTypes: {
    type: { control: 'inline-radio', options: ['info', 'success', 'warning', 'error'] },
    message: { control: 'text' },
  },
  render: (args) => (
    <div style={{ width: 480 }}>
      <NotificationBanner {...args} />
    </div>
  ),
} satisfies Meta<typeof NotificationBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const TYPES: { type: NotificationBannerType; message: string }[] = [
  { type: 'info', message: 'A new statement is available.' },
  { type: 'success', message: 'Your transfer completed successfully.' },
  { type: 'warning', message: 'Your session expires in 2 minutes.' },
  { type: 'error', message: 'We could not process your payment.' },
];

/** Every type. Icon + text carry the meaning — color is never the only signal. */
export const AllTypes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ft-space-4)', width: 480 }}>
      {TYPES.map(({ type, message }) => (
        <NotificationBanner key={type} type={type} message={message} />
      ))}
    </div>
  ),
};
