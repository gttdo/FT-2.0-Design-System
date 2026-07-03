import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Toast" (node 86:198). A raised pill with an icon, message and optional
// action. Tokens only.

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  message?: ReactNode;
  /** Leading icon. */
  icon?: ReactNode;
  /** Action label (e.g. "Undo"). */
  action?: string;
  onAction?: () => void;
}

export const Toast = forwardRef<HTMLDivElement, ToastProps>(function Toast(
  { message, icon, action, onAction, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      role="status"
      className={cx(
        'inline-flex items-center gap-3 rounded-md border border-line bg-surface-raised px-4 py-3 font-sans text-body-small text-fg shadow-2',
        className,
      )}
      {...rest}
    >
      {icon != null ? (
        <span className="flex shrink-0 text-fg-secondary" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{message}</span>
      {action ? (
        <button
          type="button"
          onClick={onAction}
          className="shrink-0 rounded-sm font-medium text-accent outline-none hover:text-accent-hover focus-visible:ring-2 focus-visible:ring-focus"
        >
          {action}
        </button>
      ) : null}
    </div>
  );
});
