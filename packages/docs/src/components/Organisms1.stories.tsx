import type { Meta, StoryObj } from '@storybook/react';
import {
  Card,
  SectionHeader,
  AccountCard,
  TransactionRow,
  TransactionList,
  Button,
} from '@ft/react';
import { ShoppingCart, Banknote, Fuel, Tv, CreditCard } from 'lucide-react';

const meta: Meta = {
  title: 'Organisms/Cards & Transactions/React',
  id: 'organisms-cards-transactions',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj;

export const CardStory: Story = {
  name: 'Card',
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--ft-space-5)', flexWrap: 'wrap' }}>
      <Card variant="elevated" style={{ width: 300 }}>
        <SectionHeader title="Elevated" subtitle="With a shadow" />
        <p className="text-body-medium text-fg-secondary">Any content goes in the slot.</p>
      </Card>
      <Card variant="outlined" style={{ width: 300 }}>
        <SectionHeader title="Outlined" subtitle="Border only" />
        <p className="text-body-medium text-fg-secondary">Any content goes in the slot.</p>
      </Card>
    </div>
  ),
};

export const SectionHeaderStory: Story = {
  name: 'Section Header',
  render: () => (
    <div style={{ width: 520 }}>
      <SectionHeader
        title="Recent activity"
        subtitle="Last 30 days"
        action={<Button variant="ghost" label="View all" />}
      />
    </div>
  ),
};

export const AccountCardStory: Story = {
  name: 'Account Card',
  render: () => (
    <div style={{ width: 360 }}>
      <AccountCard
        meta="CHECKING · ••1234"
        name="Everyday Checking"
        balance="$12,480.55"
        brand={<CreditCard size={28} className="text-fg-secondary" />}
        actions={
          <>
            <Button variant="secondary" size="small" label="Transfer" />
            <Button variant="secondary" size="small" label="Deposit" />
          </>
        }
      />
    </div>
  ),
};

export const TransactionRowStory: Story = {
  name: 'Transaction Row',
  render: () => (
    <div style={{ width: 460 }}>
      <TransactionRow
        icon={<ShoppingCart size={20} />}
        merchant="Whole Foods Market"
        meta="Jun 14 · Groceries"
        amount="−$42.18"
      />
    </div>
  ),
};

export const TransactionListStory: Story = {
  name: 'Transaction List',
  render: () => (
    <div style={{ width: 520 }}>
      <TransactionList
        title="Recent activity"
        subtitle="Last 30 days"
        action={<Button variant="ghost" label="View all" />}
        items={[
          {
            id: '1',
            merchant: 'Whole Foods Market',
            meta: 'Jun 14 · Groceries',
            amount: '−$42.18',
            icon: <ShoppingCart size={20} />,
          },
          {
            id: '2',
            merchant: 'Direct deposit — Payroll',
            meta: 'Jun 13 · Deposit',
            amount: '+$2,450.00',
            amountType: 'positive',
            icon: <Banknote size={20} />,
          },
          {
            id: '3',
            merchant: 'Shell',
            meta: 'Jun 12 · Gas',
            amount: '−$58.30',
            icon: <Fuel size={20} />,
          },
          {
            id: '4',
            merchant: 'Netflix',
            meta: 'Jun 11 · Subscription',
            amount: '−$15.49',
            icon: <Tv size={20} />,
          },
        ]}
      />
    </div>
  ),
};
