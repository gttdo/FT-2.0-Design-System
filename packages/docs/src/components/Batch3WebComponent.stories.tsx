import { useEffect, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import type { FtMenu, FtModal, FtMobileBottomNav } from '@ft/web-components';
import '@ft/web-components';

const meta: Meta = {
  title: 'Components/Overlays & Mobile/Web Component',
  id: 'components-overlays-mobile-web-component',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj;

const homeIcon =
  '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const moveIcon =
  '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const moreIcon =
  '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="5" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="19" cy="12" r="1.5" fill="currentColor"/></svg>';

export const ToastStory: Story = {
  name: 'Toast',
  render: () => <ft-toast message="Transfer scheduled" action="Undo" />,
};

export const MenuStory: Story = {
  name: 'Menu',
  render: () => {
    const ref = useRef<FtMenu | null>(null);
    useEffect(() => {
      if (ref.current)
        ref.current.items = [
          { label: 'Checking', value: 'c', selected: true },
          { label: 'Savings', value: 's' },
          { label: 'Loan', value: 'l', disabled: true },
        ];
    }, []);
    return <ft-menu ref={ref as unknown as import('react').Ref<HTMLElement>} label="Accounts" />;
  },
};

export const ModalStory: Story = {
  name: 'Modal',
  render: () => {
    const ref = useRef<FtModal | null>(null);
    const [, force] = useState(0);
    return (
      <>
        <ft-button
          label="Open modal"
          onClick={() => {
            if (ref.current) ref.current.open = true;
            force((n) => n + 1);
          }}
        />
        <ft-modal
          ref={ref as unknown as import('react').Ref<HTMLElement>}
          heading="Confirm transfer"
        >
          Send $250 to Savings?
          <ft-button slot="footer" label="Confirm" />
        </ft-modal>
      </>
    );
  },
};

export const CoachTipStory: Story = {
  name: 'Coach Tip',
  render: () => (
    <ft-coach-tip heading="Move money faster" body="Tap here to transfer between your accounts.">
      <ft-button size="small" label="Got it" />
    </ft-coach-tip>
  ),
};

export const MobileTopAppBarStory: Story = {
  name: 'Mobile Top App Bar',
  render: () => (
    <div style={{ width: 390 }}>
      <ft-mobile-top-app-bar heading="Accounts" back />
    </div>
  ),
};

export const MobileBottomNavStory: Story = {
  name: 'Mobile Bottom Nav',
  render: () => {
    const ref = useRef<FtMobileBottomNav | null>(null);
    useEffect(() => {
      if (ref.current)
        ref.current.items = [
          { label: 'Home', value: 'home', icon: homeIcon },
          { label: 'Move', value: 'move', icon: moveIcon },
          { label: 'More', value: 'more', icon: moreIcon },
        ];
    }, []);
    return (
      <div style={{ width: 390 }}>
        <ft-mobile-bottom-nav
          ref={ref as unknown as import('react').Ref<HTMLElement>}
          value="home"
        />
      </div>
    );
  },
};
