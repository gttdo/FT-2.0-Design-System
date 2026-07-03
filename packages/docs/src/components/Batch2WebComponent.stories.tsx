import { useEffect, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import type { FtTabs } from '@ft/web-components';
import '@ft/web-components';

const meta: Meta = {
  title: 'Components/Data & Disclosure/Web Component',
  id: 'components-data-disclosure-web-component',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj;

export const KPIs: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--ft-space-5)' }}>
      <ft-kpi label="Total balance" value="$12,480.55" delta="↑ 3.2% this month" />
      <ft-kpi label="Spending" value="$2,140.10" delta="↓ 1.1% this month" delta-type="negative" />
    </div>
  ),
};

export const TabsStory: Story = {
  name: 'Tabs',
  render: () => {
    const ref = useRef<FtTabs | null>(null);
    useEffect(() => {
      if (ref.current)
        ref.current.tabs = [
          { label: 'Overview', value: 'overview' },
          { label: 'Activity', value: 'activity' },
          { label: 'Statements', value: 'statements' },
        ];
    }, []);
    return (
      <ft-tabs
        ref={ref as unknown as import('react').Ref<HTMLElement>}
        value="overview"
        label="Account views"
      />
    );
  },
};

export const AccordionStory: Story = {
  name: 'Accordion',
  render: () => (
    <div style={{ width: 440, display: 'flex', flexDirection: 'column', gap: 'var(--ft-space-3)' }}>
      <ft-accordion
        heading="How do I transfer money?"
        body="Go to Move Money, choose an account, and confirm."
        expanded
      />
      <ft-accordion heading="What are the fees?" body="There are no fees for internal transfers." />
    </div>
  ),
};

export const SearchFieldStory: Story = {
  name: 'Search Field',
  render: () => (
    <div style={{ width: 320 }}>
      <ft-search-field value="Everyday" label="Search transactions" />
    </div>
  ),
};
