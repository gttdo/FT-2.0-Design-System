import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Status Dot" (node 47:84). A colored dot paired with a text label — color
// is never the sole indicator.

export type StatusDotType = 'neutral' | 'success' | 'error' | 'warning' | 'info';

export interface StatusDotProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Figma "Type". */
  type?: StatusDotType;
  /** Text label describing the status. */
  label?: ReactNode;
}

const dotTone: Record<StatusDotType, string> = {
  neutral: 'bg-fg-tertiary',
  success: 'bg-success',
  error: 'bg-error',
  warning: 'bg-warning',
  info: 'bg-info',
};

export const StatusDot = forwardRef<HTMLSpanElement, StatusDotProps>(function StatusDot(
  { type = 'neutral', label, className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx('inline-flex items-center gap-2 font-sans text-body-small text-fg', className)}
      {...rest}
    >
      <span className={cx('h-2 w-2 shrink-0 rounded-full', dotTone[type])} aria-hidden="true" />
      {label}
    </span>
  );
});
