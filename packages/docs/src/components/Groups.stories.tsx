import type { Meta, StoryObj } from '@storybook/react';
import { CheckboxGroup, RadioGroup, ChipGroup, Checkbox, Radio, Chip } from '@ft/react';

const meta: Meta = {
  title: 'Components/Groups/React',
  id: 'components-groups',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj;

/** Checkbox, Radio, and Chip groups — labelled compositions of the selection atoms. */
export const Groups: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--ft-space-10)' }}>
      <CheckboxGroup label="Notifications">
        <Checkbox label="Email alerts" selected onChange={() => {}} />
        <Checkbox label="SMS alerts" onChange={() => {}} />
        <Checkbox label="Push alerts" selected onChange={() => {}} />
      </CheckboxGroup>

      <RadioGroup label="Statement delivery">
        <Radio name="delivery" label="Paperless" selected onChange={() => {}} />
        <Radio name="delivery" label="Mail" onChange={() => {}} />
      </RadioGroup>

      <ChipGroup label="Filter by">
        <Chip label="All" selected />
        <Chip label="Checking" />
        <Chip label="Savings" />
        <Chip label="Credit" />
      </ChipGroup>
    </div>
  ),
};
