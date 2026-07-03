import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { KPI, EmptyState, Tooltip, Tabs, Accordion, SearchField, Button } from '@ft/react';
import { Inbox } from 'lucide-react';

const meta: Meta = {
  title: 'Components/Data & Disclosure/React',
  id: 'components-data-disclosure',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj;

export const KPIs: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--ft-space-5)' }}>
      <KPI
        label="Total balance"
        value="$12,480.55"
        delta="↑ 3.2% this month"
        deltaType="positive"
      />
      <KPI label="Spending" value="$2,140.10" delta="↓ 1.1% this month" deltaType="negative" />
    </div>
  ),
};

export const EmptyStateStory: Story = {
  name: 'Empty State',
  render: () => (
    <div style={{ width: 360 }}>
      <EmptyState
        icon={<Inbox size={28} />}
        title="No transactions yet"
        message="When you make transactions they will appear here."
        action={<Button label="Add money" />}
      />
    </div>
  ),
};

export const TooltipStory: Story = {
  name: 'Tooltip',
  render: () => (
    <div style={{ padding: 'var(--ft-space-10)' }}>
      <Tooltip label="Annual percentage yield">
        <Button variant="secondary" label="APY" />
      </Tooltip>
    </div>
  ),
};

export const TabsStory: Story = {
  name: 'Tabs',
  render: () => {
    const [val, setVal] = useState('overview');
    return (
      <Tabs
        aria-label="Account views"
        value={val}
        onChange={setVal}
        tabs={[
          { label: 'Overview', value: 'overview' },
          { label: 'Activity', value: 'activity' },
          { label: 'Statements', value: 'statements' },
        ]}
      />
    );
  },
};

export const AccordionStory: Story = {
  name: 'Accordion',
  render: () => (
    <div style={{ width: 440, display: 'flex', flexDirection: 'column', gap: 'var(--ft-space-3)' }}>
      <Accordion
        title="How do I transfer money?"
        body="Go to Move Money, choose an account, and confirm."
        defaultExpanded
      />
      <Accordion title="What are the fees?" body="There are no fees for internal transfers." />
    </div>
  ),
};

export const SearchFieldStory: Story = {
  name: 'Search Field',
  render: () => {
    const [q, setQ] = useState('Everyday');
    return (
      <div style={{ width: 320 }}>
        <SearchField
          value={q}
          onChange={(e) => setQ(e.currentTarget.value)}
          onClear={() => setQ('')}
          aria-label="Search transactions"
        />
      </div>
    );
  },
};
