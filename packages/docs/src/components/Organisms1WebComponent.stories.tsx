import { useEffect, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import type { FtTransactionList } from '@ft/web-components';
import '@ft/web-components';

const meta: Meta = {
  title: 'Organisms/Cards & Transactions/Web Component',
  id: 'organisms-cards-transactions-web-component',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj;

const cartIcon =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="20" r="1.5" fill="currentColor"/><circle cx="18" cy="20" r="1.5" fill="currentColor"/><path d="M2 3h3l2.5 12h11l2-8H6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const cashIcon =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.5" stroke="currentColor" stroke-width="2"/></svg>';

export const CardStory: Story = {
  name: 'Card',
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--ft-space-5)' }}>
      <ft-card variant="elevated" style={{ width: 280 }}>
        <ft-section-header heading="Elevated" subtitle="With a shadow" />
      </ft-card>
      <ft-card variant="outlined" style={{ width: 280 }}>
        <ft-section-header heading="Outlined" subtitle="Border only" />
      </ft-card>
    </div>
  ),
};

export const SectionHeaderStory: Story = {
  name: 'Section Header',
  render: () => (
    <div style={{ width: 520 }}>
      <ft-section-header heading="Recent activity" subtitle="Last 30 days">
        <ft-button slot="action" variant="ghost" label="View all" />
      </ft-section-header>
    </div>
  ),
};

export const AccountCardStory: Story = {
  name: 'Account Card',
  render: () => (
    <div style={{ width: 360 }}>
      <ft-account-card meta="CHECKING · ••1234" name="Everyday Checking" balance="$12,480.55">
        <ft-button slot="actions" variant="secondary" size="small" label="Transfer" />
        <ft-button slot="actions" variant="secondary" size="small" label="Deposit" />
      </ft-account-card>
    </div>
  ),
};

export const TransactionRowStory: Story = {
  name: 'Transaction Row',
  render: () => (
    <div style={{ width: 460 }}>
      <ft-transaction-row merchant="Whole Foods Market" meta="Jun 14 · Groceries" amount="−$42.18">
        <span slot="icon" dangerouslySetInnerHTML={{ __html: cartIcon }} />
      </ft-transaction-row>
    </div>
  ),
};

export const TransactionListStory: Story = {
  name: 'Transaction List',
  render: () => {
    const ref = useRef<FtTransactionList | null>(null);
    useEffect(() => {
      if (ref.current)
        ref.current.items = [
          {
            id: '1',
            merchant: 'Whole Foods Market',
            meta: 'Jun 14 · Groceries',
            amount: '−$42.18',
            icon: cartIcon,
          },
          {
            id: '2',
            merchant: 'Direct deposit — Payroll',
            meta: 'Jun 13 · Deposit',
            amount: '+$2,450.00',
            amountType: 'positive',
            icon: cashIcon,
          },
        ];
    }, []);
    return (
      <div style={{ width: 520 }}>
        <ft-transaction-list
          ref={ref as unknown as import('react').Ref<HTMLElement>}
          heading="Recent activity"
          subtitle="Last 30 days"
        >
          <ft-button slot="action" variant="ghost" label="View all" />
        </ft-transaction-list>
      </div>
    );
  },
};
