import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';
import { SectionHeader } from './SectionHeader.js';
import { TransactionRow, type TransactionAmount } from './TransactionRow.js';

// Mirrors Figma component "Transaction List" (node 127:10). A surface card with a Section Header and a
// divided list of Transaction Rows. Tokens only.

export interface TransactionListItem {
  id: string;
  merchant: ReactNode;
  meta?: ReactNode;
  amount: ReactNode;
  amountType?: TransactionAmount;
  icon?: ReactNode;
}

export interface TransactionListProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  items: TransactionListItem[];
}

export const TransactionList = forwardRef<HTMLDivElement, TransactionListProps>(
  function TransactionList({ title, subtitle, action, items, className, ...rest }, ref) {
    return (
      <div
        ref={ref}
        className={cx(
          'flex flex-col rounded-lg border border-line bg-surface font-sans',
          className,
        )}
        {...rest}
      >
        <div className="px-4 pt-4">
          <SectionHeader title={title} subtitle={subtitle} action={action} />
        </div>
        <ul className="mt-2 flex flex-col">
          {items.map((item, i) => (
            <li key={item.id} className={cx(i > 0 && 'border-t border-line-subtle')}>
              <TransactionRow
                merchant={item.merchant}
                meta={item.meta}
                amount={item.amount}
                amountType={item.amountType}
                icon={item.icon}
              />
            </li>
          ))}
        </ul>
      </div>
    );
  },
);
