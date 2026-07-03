import type { Meta, StoryObj } from '@storybook/react';
import '@ft/web-components'; // registers group + atom elements

const meta: Meta = {
  title: 'Components/Groups/Web Component',
  id: 'components-groups-web-component',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj;

/** Identical API and look to the React groups (atoms are slotted). */
export const Groups: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--ft-space-10)' }}>
      <ft-checkbox-group label="Notifications">
        <ft-checkbox label="Email alerts" selected="checked" />
        <ft-checkbox label="SMS alerts" />
        <ft-checkbox label="Push alerts" selected="checked" />
      </ft-checkbox-group>

      <ft-radio-group label="Statement delivery">
        <ft-radio label="Paperless" selected />
        <ft-radio label="Mail" />
      </ft-radio-group>

      <ft-chip-group label="Filter by">
        <ft-chip label="All" selected />
        <ft-chip label="Checking" />
        <ft-chip label="Savings" />
        <ft-chip label="Credit" />
      </ft-chip-group>
    </div>
  ),
};
