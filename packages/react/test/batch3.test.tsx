import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import {
  Toast,
  Menu,
  Modal,
  CoachTip,
  MobileTopAppBar,
  MobileBottomNav,
  Button,
} from '../src/index.js';

const icon = <svg width="16" height="16" viewBox="0 0 24 24" />;

describe('Toast', () => {
  it('renders a status message with an action', () => {
    const onAction = vi.fn();
    render(<Toast message="Transfer scheduled" action="Undo" onAction={onAction} />);
    expect(screen.getByRole('status')).toHaveTextContent('Transfer scheduled');
    screen.getByRole('button', { name: 'Undo' }).click();
    expect(onAction).toHaveBeenCalled();
  });
  it('is axe clean', async () => {
    const { container } = render(<Toast message="Saved" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Menu', () => {
  const items = [
    { label: 'Checking', value: 'c' },
    { label: 'Savings', value: 's', selected: true },
    { label: 'Loan', value: 'l', disabled: true },
  ];
  it('marks the selected item and fires onSelect', () => {
    const onSelect = vi.fn();
    render(<Menu aria-label="Accounts" items={items} onSelect={onSelect} />);
    expect(screen.getByRole('menuitemradio', { name: 'Savings' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    screen.getByRole('menuitemradio', { name: 'Checking' }).click();
    expect(onSelect).toHaveBeenCalledWith('c');
  });
  it('is axe clean', async () => {
    const { container } = render(<Menu aria-label="Accounts" items={items} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Modal', () => {
  it('renders when open with dialog semantics and closes on the close button', () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Confirm transfer" footer={<Button label="OK" />}>
        Are you sure?
      </Modal>,
    );
    expect(screen.getByRole('dialog', { name: 'Confirm transfer' })).toBeInTheDocument();
    screen.getByRole('button', { name: 'Close' }).click();
    expect(onClose).toHaveBeenCalled();
  });
  it('renders nothing when closed', () => {
    render(
      <Modal open={false} title="Hidden">
        x
      </Modal>,
    );
    expect(screen.queryByRole('dialog')).toBeNull();
  });
  it('is axe clean', async () => {
    const { container } = render(
      <Modal open title="T" footer={<Button label="OK" />}>
        Body
      </Modal>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('CoachTip', () => {
  it('renders title and body', () => {
    render(<CoachTip title="Move money faster" body="Tap here to transfer." />);
    expect(screen.getByText('Move money faster')).toBeInTheDocument();
  });
});

describe('MobileTopAppBar', () => {
  it('renders a title and a back control', () => {
    const onBack = vi.fn();
    render(<MobileTopAppBar title="Accounts" onBack={onBack} />);
    expect(screen.getByRole('heading', { name: 'Accounts' })).toBeInTheDocument();
    screen.getByRole('button', { name: 'Back' }).click();
    expect(onBack).toHaveBeenCalled();
  });
});

describe('MobileBottomNav', () => {
  const items = [
    { label: 'Home', value: 'home', icon },
    { label: 'Deposit', value: 'deposit', icon },
  ];
  it('marks the active item and fires onChange', () => {
    const onChange = vi.fn();
    render(<MobileBottomNav items={items} value="home" onChange={onChange} />);
    expect(screen.getByRole('button', { name: /Home/ })).toHaveAttribute('aria-current', 'page');
    screen.getByRole('button', { name: /Deposit/ }).click();
    expect(onChange).toHaveBeenCalledWith('deposit');
  });
  it('is axe clean', async () => {
    const { container } = render(<MobileBottomNav items={items} value="home" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
