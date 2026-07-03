import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Empty State" (node 87:166). Centered medallion + title + message + optional
// action. Tokens only.

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode;
  message?: ReactNode;
  /** Icon shown in the accent medallion. */
  icon?: ReactNode;
  /** Optional action (e.g. a Button). */
  action?: ReactNode;
}

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  { title, message, icon, action, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx('flex flex-col items-center gap-3 px-5 py-8 text-center font-sans', className)}
      {...rest}
    >
      {icon != null ? (
        <span
          className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-subtle text-accent"
          aria-hidden="true"
        >
          {icon}
        </span>
      ) : null}
      {title != null ? <h3 className="text-heading-h4 text-fg">{title}</h3> : null}
      {message != null ? (
        <p className="max-w-prose text-body-small text-fg-secondary">{message}</p>
      ) : null}
      {action != null ? <div className="mt-1">{action}</div> : null}
    </div>
  );
});
