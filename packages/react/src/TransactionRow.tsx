import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Transaction Row" (node 126:9). A leading icon badge, merchant + meta line
// and a trailing amount. Positive amounts use the success color. Tokens only.

export type TransactionAmount = 'default' | 'positive';

export interface TransactionRowProps extends HTMLAttributes<HTMLDivElement> {
  merchant: ReactNode;
  /** Secondary line, e.g. "Jun 14 · Groceries". */
  meta?: ReactNode;
  amount: ReactNode;
  amountType?: TransactionAmount;
  /** Icon shown in the leading badge. */
  icon?: ReactNode;
}

export const TransactionRow = forwardRef<HTMLDivElement, TransactionRowProps>(
  function TransactionRow(
    { merchant, meta, amount, amountType = 'default', icon, className, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cx('flex items-center gap-3 px-4 py-3 font-sans', className)}
        {...rest}
      >
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-accent"
          aria-hidden="true"
        >
          {icon}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate text-body-medium text-fg">{merchant}</span>
          {meta != null ? (
            <span className="truncate text-body-small text-fg-secondary">{meta}</span>
          ) : null}
        </div>
        <span
          className={cx(
            'shrink-0 text-body-medium tabular-nums',
            amountType === 'positive' ? 'text-success font-medium' : 'text-fg',
          )}
        >
          {amount}
        </span>
      </div>
    );
  },
);
