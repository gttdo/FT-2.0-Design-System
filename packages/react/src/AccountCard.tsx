import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Account Card" (node 125:22). A surface card summarising one account: a
// meta/eyebrow line, account name, an optional brand mark, the available balance and trailing actions.
// Tokens only.

export interface AccountCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Eyebrow line, e.g. "CHECKING · ••1234". */
  meta?: ReactNode;
  name: ReactNode;
  balanceLabel?: ReactNode;
  balance: ReactNode;
  /** Brand mark shown top-right, e.g. a card network logo. */
  brand?: ReactNode;
  /** Action buttons, rendered in a row below the balance. */
  actions?: ReactNode;
}

export const AccountCard = forwardRef<HTMLDivElement, AccountCardProps>(function AccountCard(
  { meta, name, balanceLabel = 'Available balance', balance, brand, actions, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx(
        'flex flex-col gap-4 rounded-lg border border-line bg-surface p-5 font-sans',
        className,
      )}
      {...rest}
    >
      <div className="flex items-start gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          {meta != null ? (
            <span className="text-[length:var(--ft-font-size-overline)] uppercase tracking-wide text-fg-secondary">
              {meta}
            </span>
          ) : null}
          <span className="truncate text-body-large font-medium text-fg">{name}</span>
        </div>
        {brand != null ? <span className="shrink-0">{brand}</span> : null}
      </div>
      <div className="flex flex-col gap-0.5">
        {balanceLabel != null ? (
          <span className="text-body-small text-fg-secondary">{balanceLabel}</span>
        ) : null}
        <span className="text-heading-h2 font-heading-h2 text-fg">{balance}</span>
      </div>
      {actions != null ? <div className="flex gap-2">{actions}</div> : null}
    </div>
  );
});
