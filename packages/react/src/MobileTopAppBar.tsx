import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Mobile Top App Bar" (node 89:151). Back control, title, and an optional
// trailing action. Tokens only.

export interface MobileTopAppBarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode;
  onBack?: () => void;
  /** Trailing action (e.g. an icon button). */
  action?: ReactNode;
}

export const MobileTopAppBar = forwardRef<HTMLElement, MobileTopAppBarProps>(
  function MobileTopAppBar({ title, onBack, action, className, ...rest }, ref) {
    return (
      <header
        ref={ref}
        className={cx(
          'flex items-center gap-3 border-b border-line bg-surface-raised px-4 py-3 font-sans',
          className,
        )}
        {...rest}
      >
        {onBack ? (
          <button
            type="button"
            aria-label="Back"
            onClick={onBack}
            className="-m-1 shrink-0 rounded-sm p-1 text-fg-secondary outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-focus"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="m15 18-6-6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ) : null}
        <h1 className="flex-1 truncate text-body-large font-medium text-fg">{title}</h1>
        {action != null ? <span className="shrink-0">{action}</span> : null}
      </header>
    );
  },
);
