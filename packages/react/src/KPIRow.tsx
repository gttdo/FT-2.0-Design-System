import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from './cx.js';
import { KPI, type KPIDelta } from './KPI.js';

// Mirrors Figma component "KPI Row" (node 150:335). A responsive row of KPI cards. Tokens only.

export interface KPIRowItem {
  id: string;
  label: string;
  value: string;
  delta?: string;
  deltaType?: KPIDelta;
}

export interface KPIRowProps extends HTMLAttributes<HTMLDivElement> {
  items: KPIRowItem[];
}

export const KPIRow = forwardRef<HTMLDivElement, KPIRowProps>(function KPIRow(
  { items, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx('grid gap-4 font-sans sm:grid-cols-2 lg:grid-cols-3', className)}
      {...rest}
    >
      {items.map((item) => (
        <KPI
          key={item.id}
          label={item.label}
          value={item.value}
          delta={item.delta}
          deltaType={item.deltaType}
        />
      ))}
    </div>
  );
});
