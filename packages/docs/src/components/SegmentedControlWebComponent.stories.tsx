import { useEffect, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import type { FtSegmentedControl, FtSegmentedControlOption } from '@ft/web-components';
import '@ft/web-components'; // registers <ft-segmented-control>

const OPTIONS: FtSegmentedControlOption[] = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
];

function WcSegmented({ value }: { value: string }) {
  const ref = useRef<FtSegmentedControl | null>(null);
  useEffect(() => {
    if (ref.current) ref.current.options = OPTIONS;
  }, []);
  return (
    <ft-segmented-control
      ref={ref as unknown as import('react').Ref<HTMLElement>}
      value={value}
      label="Range"
    />
  );
}

const meta: Meta = {
  title: 'Components/Segmented Control/Web Component',
  id: 'components-segmented-control-web-component',
  parameters: { a11y: { test: 'error' } },
};

export default meta;
type Story = StoryObj;

/** Identical API and look to the React Segmented Control (options via the `options` property). */
export const Playground: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <WcSegmented value="week" />
    </div>
  ),
};
