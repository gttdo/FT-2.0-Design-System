import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import {
  Card,
  SectionHeader,
  AccountCard,
  TransactionRow,
  TransactionList,
  Button,
} from '../src/index.js';

describe('Card', () => {
  it('renders slotted content and applies the variant', () => {
    const { container } = render(<Card variant="outlined">Body</Card>);
    expect(screen.getByText('Body')).toBeInTheDocument();
    expect(container.firstChild).toHaveClass('border-line');
  });
  it('is axe clean', async () => {
    const { container } = render(<Card>Content</Card>);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('SectionHeader', () => {
  it('renders a heading, subtitle and action', () => {
    render(
      <SectionHeader
        title="Recent activity"
        subtitle="Last 30 days"
        action={<Button variant="ghost" label="View all" />}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Recent activity' })).toBeInTheDocument();
    expect(screen.getByText('Last 30 days')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'View all' })).toBeInTheDocument();
  });
  it('is axe clean', async () => {
    const { container } = render(<SectionHeader title="Accounts" subtitle="All" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('AccountCard', () => {
  it('renders identity and balance', () => {
    render(<AccountCard meta="CHECKING · ••1234" name="Everyday Checking" balance="$12,480.55" />);
    expect(screen.getByText('Everyday Checking')).toBeInTheDocument();
    expect(screen.getByText('$12,480.55')).toBeInTheDocument();
    expect(screen.getByText('Available balance')).toBeInTheDocument();
  });
  it('is axe clean', async () => {
    const { container } = render(<AccountCard name="Checking" balance="$1.00" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('TransactionRow', () => {
  it('applies the success color to positive amounts', () => {
    render(
      <TransactionRow merchant="Payroll" meta="Jun 13" amount="+$2,450" amountType="positive" />,
    );
    expect(screen.getByText('+$2,450')).toHaveClass('text-success');
  });
  it('is axe clean', async () => {
    const { container } = render(
      <TransactionRow merchant="Shell" meta="Jun 12" amount="−$58.30" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('TransactionList', () => {
  const items = [
    { id: '1', merchant: 'Whole Foods', meta: 'Jun 14 · Groceries', amount: '−$42.18' },
    {
      id: '2',
      merchant: 'Payroll',
      meta: 'Jun 13',
      amount: '+$2,450',
      amountType: 'positive' as const,
    },
  ];
  it('renders a header and every row', () => {
    render(<TransactionList title="Recent activity" subtitle="Last 30 days" items={items} />);
    expect(screen.getByRole('heading', { name: 'Recent activity' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });
  it('is axe clean', async () => {
    const { container } = render(<TransactionList title="Activity" items={items} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
