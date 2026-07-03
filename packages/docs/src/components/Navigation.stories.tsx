import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumbs, Pagination, Stepper } from '@ft/react';

const meta: Meta = {
  title: 'Components/Navigation/React',
  id: 'components-navigation',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj;

export const BreadcrumbsStory: Story = {
  name: 'Breadcrumbs',
  render: () => (
    <Breadcrumbs
      items={[
        { label: 'Home', href: '#' },
        { label: 'Accounts', href: '#' },
        { label: 'Everyday Checking' },
      ]}
    />
  ),
};

export const PaginationStory: Story = {
  name: 'Pagination',
  render: () => {
    const [page, setPage] = useState(3);
    return <Pagination page={page} count={12} onChange={setPage} />;
  },
};

export const StepperStory: Story = {
  name: 'Stepper',
  render: () => {
    const [value, setValue] = useState(2);
    return <Stepper value={value} min={0} max={9} onChange={setValue} aria-label="Quantity" />;
  },
};
