import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';
import { Tabs, type TabItem } from './Tabs.js';

// Mirrors Figma component "Tabs Panel" (node 152:347). A surface card with a Tabs strip, a divider and
// the active tab's content below. Tokens only.

export interface TabsPanelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  tabs: TabItem[];
  value?: string;
  onChange?: (value: string) => void;
  'aria-label'?: string;
  children?: ReactNode;
}

export const TabsPanel = forwardRef<HTMLDivElement, TabsPanelProps>(function TabsPanel(
  { tabs, value, onChange, 'aria-label': ariaLabel, className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx(
        'flex flex-col overflow-hidden rounded-lg border border-line bg-surface font-sans',
        className,
      )}
      {...rest}
    >
      <div className="border-b border-line px-4 pt-2">
        <Tabs tabs={tabs} value={value} onChange={onChange} aria-label={ariaLabel ?? 'Tabs'} />
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
});
