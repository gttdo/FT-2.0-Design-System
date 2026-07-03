import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Section Header" (node 123:20). A title (+ optional subtitle) on the left and
// an optional trailing action (link/button) on the right. Tokens only.

export interface SectionHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Trailing action, e.g. a "View all" link or button. */
  action?: ReactNode;
}

export const SectionHeader = forwardRef<HTMLDivElement, SectionHeaderProps>(function SectionHeader(
  { title, subtitle, action, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx('flex items-center gap-4 font-sans', className)} {...rest}>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <h2 className="text-heading-h4 font-heading-h4 text-fg">{title}</h2>
        {subtitle != null ? <p className="text-body-medium text-fg-secondary">{subtitle}</p> : null}
      </div>
      {action != null ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
});
