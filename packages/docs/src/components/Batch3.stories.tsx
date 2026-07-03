import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {
  Toast,
  Menu,
  Modal,
  CoachTip,
  MobileTopAppBar,
  MobileBottomNav,
  Button,
  IconButton,
} from '@ft/react';
import { Check, Home, ArrowLeftRight, PiggyBank, MoreHorizontal, MoreVertical } from 'lucide-react';

const meta: Meta = {
  title: 'Components/Overlays & Mobile/React',
  id: 'components-overlays-mobile',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj;

export const ToastStory: Story = {
  name: 'Toast',
  render: () => <Toast icon={<Check size={20} />} message="Transfer scheduled" action="Undo" />,
};

export const MenuStory: Story = {
  name: 'Menu',
  render: () => {
    const [value, setValue] = useState('savings');
    return (
      <Menu
        aria-label="Accounts"
        onSelect={setValue}
        items={[
          { label: 'Checking', value: 'checking', selected: value === 'checking' },
          { label: 'Savings', value: 'savings', selected: value === 'savings' },
          { label: 'Credit card', value: 'credit', selected: value === 'credit' },
          { label: 'Loan (unavailable)', value: 'loan', disabled: true },
        ]}
      />
    );
  },
};

export const ModalStory: Story = {
  name: 'Modal',
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button label="Open modal" onClick={() => setOpen(true)} />
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Confirm transfer"
          footer={
            <>
              <Button variant="secondary" label="Cancel" onClick={() => setOpen(false)} />
              <Button label="Confirm" onClick={() => setOpen(false)} />
            </>
          }
        >
          You’re about to transfer $500 from Checking to Savings.
        </Modal>
      </>
    );
  },
};

export const CoachTipStory: Story = {
  name: 'Coach Tip',
  render: () => (
    <CoachTip
      title="Move money faster"
      body="Tap here to transfer between your accounts instantly."
    >
      <Button size="small" label="Got it" />
    </CoachTip>
  ),
};

export const MobileTopAppBarStory: Story = {
  name: 'Mobile Top App Bar',
  render: () => (
    <div style={{ width: 390, border: '1px solid var(--ft-border-subtle)' }}>
      <MobileTopAppBar
        title="Accounts"
        onBack={() => {}}
        action={<IconButton aria-label="More" variant="ghost" icon={<MoreVertical size={20} />} />}
      />
    </div>
  ),
};

export const MobileBottomNavStory: Story = {
  name: 'Mobile Bottom Nav',
  render: () => {
    const [value, setValue] = useState('home');
    return (
      <div style={{ width: 390, border: '1px solid var(--ft-border-subtle)' }}>
        <MobileBottomNav
          value={value}
          onChange={setValue}
          items={[
            { label: 'Home', value: 'home', icon: <Home size={24} /> },
            { label: 'Move Money', value: 'move', icon: <ArrowLeftRight size={24} /> },
            { label: 'Deposit', value: 'deposit', icon: <PiggyBank size={24} /> },
            { label: 'More', value: 'more', icon: <MoreHorizontal size={24} /> },
          ]}
        />
      </div>
    );
  },
};
