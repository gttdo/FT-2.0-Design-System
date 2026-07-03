// Figma Code Connect for Toast (86:198), Menu (75:76), Modal (76:95), Coach Tip (96:264),
// Mobile Top App Bar (89:151), Mobile Bottom Nav (82:123).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { Toast } from './Toast.js';
import { Menu } from './Menu.js';
import { Modal } from './Modal.js';
import { CoachTip } from './CoachTip.js';
import { MobileTopAppBar } from './MobileTopAppBar.js';
import { MobileBottomNav } from './MobileBottomNav.js';
import { Button } from './Button.js';

const BASE = 'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System';
const dot = <span />;

figma.connect(Toast, `${BASE}?node-id=86-198`, {
  props: { message: figma.string('Message') },
  example: ({ message }) => <Toast message={message} action="Undo" />,
});

figma.connect(Menu, `${BASE}?node-id=75-76`, {
  example: () => (
    <Menu
      aria-label="Accounts"
      items={[
        { label: 'Checking', value: 'c' },
        { label: 'Savings', value: 's', selected: true },
        { label: 'Credit card', value: 'cc' },
      ]}
    />
  ),
});

figma.connect(Modal, `${BASE}?node-id=76-95`, {
  props: { title: figma.string('Title'), body: figma.string('Body') },
  example: ({ title, body }) => (
    <Modal open title={title} footer={<Button label="Confirm" />}>
      {body}
    </Modal>
  ),
});

figma.connect(CoachTip, `${BASE}?node-id=96-264`, {
  example: () => (
    <CoachTip title="Move money faster" body="Tap here to transfer between accounts." />
  ),
});

figma.connect(MobileTopAppBar, `${BASE}?node-id=89-151`, {
  props: { title: figma.string('Title') },
  example: ({ title }) => <MobileTopAppBar title={title} onBack={() => {}} />,
});

figma.connect(MobileBottomNav, `${BASE}?node-id=82-123`, {
  example: () => (
    <MobileBottomNav
      value="home"
      items={[
        { label: 'Home', value: 'home', icon: dot },
        { label: 'Move Money', value: 'move', icon: dot },
        { label: 'Deposit', value: 'deposit', icon: dot },
        { label: 'More', value: 'more', icon: dot },
      ]}
    />
  ),
});
