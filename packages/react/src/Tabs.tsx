import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Tabs" (node 60:50). A tab strip; the active tab gets an accent underline.
// Tokens only.

export interface TabItem {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  tabs: TabItem[];
  value?: string;
  onChange?: (value: string) => void;
  'aria-label'?: string;
}

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { tabs, value, onChange, className, 'aria-label': ariaLabel, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      role="tablist"
      aria-label={ariaLabel}
      className={cx('flex border-b border-line font-sans', className)}
      {...rest}
    >
      {tabs.map((tab) => {
        const selected = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={selected}
            disabled={tab.disabled}
            onClick={() => onChange?.(tab.value)}
            className={cx(
              '-mb-px border-b-2 px-4 py-3 text-body-medium transition-colors outline-none',
              'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus',
              'disabled:cursor-not-allowed disabled:text-fg-tertiary',
              selected
                ? 'border-accent text-fg'
                : 'border-transparent text-fg-secondary hover:text-fg',
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
});
