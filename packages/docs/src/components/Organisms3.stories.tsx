import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {
  SettingsList,
  SettingsListItem,
  KPIRow,
  ProductCard,
  ArticleCard,
  TabsPanel,
  Form,
  Switch,
  Select,
  TextField,
  Checkbox,
  Button,
} from '@ft/react';

const meta: Meta = {
  title: 'Organisms/Content & Forms/React',
  id: 'organisms-content-forms',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj;

export const SettingsListStory: Story = {
  name: 'Settings List',
  render: () => (
    <div style={{ width: 480 }}>
      <SettingsList>
        <SettingsListItem
          label="Face ID"
          description="Use Face ID to sign in"
          control={<Switch aria-label="Face ID" value />}
        />
        <SettingsListItem label="Push notifications" control={<Switch aria-label="Push" />} />
        <SettingsListItem label="Statements" href="#" />
        <SettingsListItem label="Language" value="English" href="#" />
      </SettingsList>
    </div>
  ),
};

export const KPIRowStory: Story = {
  name: 'KPI Row',
  render: () => (
    <div style={{ width: 1000, maxWidth: '100%' }}>
      <KPIRow
        items={[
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
        ]}
      />
    </div>
  ),
};

export const ProductCardStory: Story = {
  name: 'Product Card',
  render: () => (
    <div style={{ width: 340 }}>
      <ProductCard
        media={<div className="h-full w-full bg-accent-subtle" />}
        eyebrow="AUTO LOAN"
        title="Refinance and save"
        description="Move your loan to First Tech and lower your monthly payment."
        rate="5.49%"
        unit="APR*"
        action={<Button variant="secondary" label="Learn more" />}
      />
    </div>
  ),
};

export const ArticleCardStory: Story = {
  name: 'Article Card',
  render: () => (
    <div style={{ width: 340 }}>
      <ArticleCard
        media={<div className="h-full w-full bg-accent-subtle" />}
        meta="ARTICLE · 4 MIN READ"
        title="5 ways to build your emergency fund"
        excerpt="Small, automatic steps add up. Here’s how to start saving without feeling the pinch."
        href="#"
      />
    </div>
  ),
};

export const TabsPanelStory: Story = {
  name: 'Tabs Panel',
  render: () => {
    const [value, setValue] = useState('overview');
    const body: Record<string, string> = {
      overview: 'The active tab’s content renders here.',
      activity: 'Your recent activity would appear on this tab.',
      statements: 'Monthly statements would appear on this tab.',
    };
    return (
      <div style={{ width: 600 }}>
        <TabsPanel
          tabs={[
            { label: 'Overview', value: 'overview' },
            { label: 'Activity', value: 'activity' },
            { label: 'Statements', value: 'statements' },
          ]}
          value={value}
          onChange={setValue}
          aria-label="Account views"
        >
          <h3 className="text-heading-h4 font-heading-h4 text-fg">
            {value[0]!.toUpperCase() + value.slice(1)}
          </h3>
          <p className="text-body-medium text-fg-secondary">{body[value]}</p>
        </TabsPanel>
      </div>
    );
  },
};

export const FormStory: Story = {
  name: 'Form',
  render: () => (
    <div style={{ width: 460 }}>
      <Form
        title="Transfer money"
        description="Move money between your accounts."
        onSubmit={(e) => e.preventDefault()}
        footer={
          <>
            <Button variant="ghost" label="Cancel" />
            <Button type="submit" label="Review transfer" />
          </>
        }
      >
        <Select label="From" defaultValue="chk">
          <option value="chk">Everyday Checking</option>
          <option value="sav">High-Yield Savings</option>
        </Select>
        <TextField label="Amount" defaultValue="$250.00" />
        <Select label="To" defaultValue="sav">
          <option value="sav">High-Yield Savings</option>
          <option value="chk">Everyday Checking</option>
        </Select>
        <Checkbox label="Make this transfer recurring" />
      </Form>
    </div>
  ),
};
