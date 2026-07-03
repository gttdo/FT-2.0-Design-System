import { useEffect, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import type { FtKPIRow, FtTabsPanel, FtSelect } from '@ft/web-components';
import '@ft/web-components';

const meta: Meta = {
  title: 'Organisms/Content & Forms/Web Component',
  id: 'organisms-content-forms-web-component',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj;

export const SettingsListStory: Story = {
  name: 'Settings List',
  render: () => (
    <div style={{ width: 480 }}>
      <ft-settings-list>
        <ft-settings-list-item heading="Face ID" description="Use Face ID to sign in">
          <ft-switch slot="control" aria-label="Face ID" value />
        </ft-settings-list-item>
        <ft-settings-list-item heading="Push notifications">
          <ft-switch slot="control" aria-label="Push" />
        </ft-settings-list-item>
        <ft-settings-list-item heading="Statements" href="#" />
        <ft-settings-list-item heading="Language" value="English" href="#" />
      </ft-settings-list>
    </div>
  ),
};

export const KPIRowStory: Story = {
  name: 'KPI Row',
  render: () => {
    const ref = useRef<FtKPIRow | null>(null);
    useEffect(() => {
      if (ref.current)
        ref.current.items = [
          {
            id: '1',
            label: 'Total balance',
            value: '$12,480.55',
            delta: '↑ 3.2% this month',
            deltaType: 'positive',
          },
          {
            id: '2',
            label: 'Spending',
            value: '$1,940.12',
            delta: '↓ 8% vs. last month',
            deltaType: 'positive',
          },
          {
            id: '3',
            label: 'Savings goal',
            value: '68% funded',
            delta: 'On track',
            deltaType: 'neutral',
          },
        ];
    }, []);
    return (
      <div style={{ width: 1000, maxWidth: '100%' }}>
        <ft-kpi-row ref={ref as unknown as import('react').Ref<HTMLElement>} />
      </div>
    );
  },
};

export const ProductCardStory: Story = {
  name: 'Product Card',
  render: () => (
    <div style={{ width: 340 }}>
      <ft-product-card
        eyebrow="AUTO LOAN"
        heading="Refinance and save"
        description="Move your loan to First Tech and lower your monthly payment."
        rate="5.49%"
        unit="APR*"
      >
        <div
          slot="media"
          style={{ width: '100%', height: 150, background: 'var(--ft-accent-subtle)' }}
        />
        <ft-button slot="action" variant="secondary" label="Learn more" />
      </ft-product-card>
    </div>
  ),
};

export const ArticleCardStory: Story = {
  name: 'Article Card',
  render: () => (
    <div style={{ width: 340 }}>
      <ft-article-card
        meta="ARTICLE · 4 MIN READ"
        heading="5 ways to build your emergency fund"
        excerpt="Small, automatic steps add up. Here’s how to start saving without feeling the pinch."
        href="#"
      >
        <div
          slot="media"
          style={{ width: '100%', height: 150, background: 'var(--ft-accent-subtle)' }}
        />
      </ft-article-card>
    </div>
  ),
};

export const TabsPanelStory: Story = {
  name: 'Tabs Panel',
  render: () => {
    const ref = useRef<FtTabsPanel | null>(null);
    useEffect(() => {
      if (ref.current)
        ref.current.tabs = [
          { label: 'Overview', value: 'overview' },
          { label: 'Activity', value: 'activity' },
          { label: 'Statements', value: 'statements' },
        ];
    }, []);
    return (
      <div style={{ width: 600 }}>
        <ft-tabs-panel
          ref={ref as unknown as import('react').Ref<HTMLElement>}
          value="overview"
          label="Account views"
        >
          <p style={{ margin: 0, color: 'var(--ft-text-secondary)' }}>
            The active tab’s content renders here.
          </p>
        </ft-tabs-panel>
      </div>
    );
  },
};

export const FormStory: Story = {
  name: 'Form',
  render: () => {
    const from = useRef<FtSelect | null>(null);
    const to = useRef<FtSelect | null>(null);
    useEffect(() => {
      if (from.current)
        from.current.options = [
          { label: 'Everyday Checking', value: 'chk' },
          { label: 'High-Yield Savings', value: 'sav' },
        ];
      if (to.current)
        to.current.options = [
          { label: 'High-Yield Savings', value: 'sav' },
          { label: 'Everyday Checking', value: 'chk' },
        ];
    }, []);
    return (
      <div style={{ width: 460 }}>
        <ft-form heading="Transfer money" description="Move money between your accounts.">
          <ft-select ref={from as unknown as import('react').Ref<HTMLElement>} label="From" />
          <ft-text-field label="Amount" value="$250.00" />
          <ft-select ref={to as unknown as import('react').Ref<HTMLElement>} label="To" />
          <ft-checkbox label="Make this transfer recurring" />
          <ft-button slot="actions" variant="ghost" label="Cancel" />
          <ft-button slot="actions" label="Review transfer" />
        </ft-form>
      </div>
    );
  },
};
