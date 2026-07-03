// Figma Code Connect for Settings List (146:262), KPI Row (150:335), Product Card (151:362),
// Article Card (151:375), Tabs Panel (152:347), Form (153:382).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { SettingsList, SettingsListItem } from './SettingsList.js';
import { KPIRow } from './KPIRow.js';
import { ProductCard } from './ProductCard.js';
import { ArticleCard } from './ArticleCard.js';
import { TabsPanel } from './TabsPanel.js';
import { Form } from './Form.js';
import { Switch } from './Switch.js';
import { Select } from './Select.js';
import { TextField } from './TextField.js';
import { Checkbox } from './Checkbox.js';
import { Button } from './Button.js';

const BASE = 'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System';

figma.connect(SettingsList, `${BASE}?node-id=146-262`, {
  example: () => (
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
  ),
});

figma.connect(KPIRow, `${BASE}?node-id=150-335`, {
  example: () => (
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
  ),
});

figma.connect(ProductCard, `${BASE}?node-id=151-362`, {
  example: () => (
    <ProductCard
      eyebrow="AUTO LOAN"
      title="Refinance and save"
      description="Move your loan to First Tech and lower your monthly payment."
      rate="5.49%"
      unit="APR*"
      action={<Button variant="secondary" label="Learn more" />}
    />
  ),
});

figma.connect(ArticleCard, `${BASE}?node-id=151-375`, {
  example: () => (
    <ArticleCard
      meta="ARTICLE · 4 MIN READ"
      title="5 ways to build your emergency fund"
      excerpt="Small, automatic steps add up. Here’s how to start saving without feeling the pinch."
      href="#"
    />
  ),
});

figma.connect(TabsPanel, `${BASE}?node-id=152-347`, {
  example: () => (
    <TabsPanel
      tabs={[
        { label: 'Overview', value: 'overview' },
        { label: 'Activity', value: 'activity' },
        { label: 'Statements', value: 'statements' },
      ]}
      value="overview"
    >
      The active tab’s content renders here.
    </TabsPanel>
  ),
});

figma.connect(Form, `${BASE}?node-id=153-382`, {
  example: () => (
    <Form
      title="Transfer money"
      description="Move money between your accounts."
      footer={
        <>
          <Button variant="ghost" label="Cancel" />
          <Button label="Review transfer" />
        </>
      }
    >
      <Select label="From">
        <option value="chk">Everyday Checking</option>
      </Select>
      <TextField label="Amount" value="$250.00" />
      <Select label="To">
        <option value="sav">High-Yield Savings</option>
      </Select>
      <Checkbox label="Make this transfer recurring" />
    </Form>
  ),
});
