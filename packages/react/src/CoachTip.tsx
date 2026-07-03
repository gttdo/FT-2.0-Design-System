import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Coach Tip" (node 96:264). An accent-outlined callout card with a title,
// body and optional actions. Tokens only.

export interface CoachTipProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode;
  body?: ReactNode;
  children?: ReactNode;
}

export const CoachTip = forwardRef<HTMLDivElement, CoachTipProps>(function CoachTip(
  { title, body, children, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      role="note"
      className={cx(
        'flex max-w-[300px] flex-col gap-2 rounded-md border-2 border-accent bg-surface-raised p-4 font-sans shadow-2',
        className,
      )}
      {...rest}
    >
      {title != null ? <p className="text-body-small font-semibold text-fg">{title}</p> : null}
      {body != null ? <p className="text-caption text-fg-secondary">{body}</p> : null}
      {children != null ? <div className="mt-1 flex items-center gap-2">{children}</div> : null}
    </div>
  );
});
