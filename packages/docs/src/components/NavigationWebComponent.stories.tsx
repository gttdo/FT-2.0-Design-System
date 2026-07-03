import { useEffect, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import type { FtBreadcrumbs } from '@ft/web-components';
import '@ft/web-components';

const meta: Meta = {
  title: 'Components/Navigation/Web Component',
  id: 'components-navigation-web-component',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj;

function WcBreadcrumbs() {
  const ref = useRef<FtBreadcrumbs | null>(null);
  useEffect(() => {
    if (ref.current)
      ref.current.items = [
        { label: 'Home', href: '#' },
        { label: 'Accounts', href: '#' },
        { label: 'Everyday Checking' },
      ];
  }, []);
  return <ft-breadcrumbs ref={ref as unknown as import('react').Ref<HTMLElement>} />;
}

export const BreadcrumbsStory: Story = { name: 'Breadcrumbs', render: () => <WcBreadcrumbs /> };
export const PaginationStory: Story = {
  name: 'Pagination',
  render: () => <ft-pagination page={3} count={12} />,
};
export const StepperStory: Story = {
  name: 'Stepper',
  render: () => <ft-stepper value={2} min={0} max={9} label="Quantity" />,
};
