import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Tooltip" (node 69:44). A small labelled bubble shown above the trigger on
// hover/focus. Tokens only; CSS-driven visibility (no positioning library).

export interface TooltipProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'content'> {
  /** Tooltip text. */
  label: ReactNode;
  /** The element the tooltip describes. */
  children: ReactNode;
}

export const Tooltip = forwardRef<HTMLSpanElement, TooltipProps>(function Tooltip(
  { label, children, className, ...rest },
  ref,
) {
  const id = useId();
  return (
    <span ref={ref} className={cx('group relative inline-flex', className)} {...rest}>
      <span aria-describedby={id}>{children}</span>
      <span
        id={id}
        role="tooltip"
        className={cx(
          'pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-surface-raised px-3 py-2 text-caption text-fg opacity-0 shadow-2 transition-opacity',
          'group-hover:opacity-100 group-focus-within:opacity-100',
        )}
      >
        {label}
      </span>
    </span>
  );
});
