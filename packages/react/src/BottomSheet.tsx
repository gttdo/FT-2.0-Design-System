import { forwardRef, useEffect, useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Bottom Sheet" (node 80:122). A dialog anchored to the bottom edge over a
// scrim, with a grabber, title + close, body and an actions footer. Closes on Escape / scrim / close.
// Tokens only.

export interface BottomSheetProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  open: boolean;
  onClose?: () => void;
  title?: ReactNode;
  /** Actions region, rendered stacked below the body. */
  footer?: ReactNode;
}

export const BottomSheet = forwardRef<HTMLDivElement, BottomSheetProps>(function BottomSheet(
  { open, onClose, title, footer, children, className, ...rest },
  ref,
) {
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/50" aria-hidden="true" onClick={onClose} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        className={cx(
          'relative flex w-full max-w-[440px] flex-col gap-4 rounded-t-lg border border-line bg-surface-raised px-5 pb-5 pt-3 font-sans shadow-3',
          className,
        )}
        {...rest}
      >
        <div className="mx-auto h-1 w-9 rounded-full bg-line-strong" aria-hidden="true" />
        <div className="flex items-start justify-between gap-2">
          {title != null ? (
            <h2 id={titleId} className="text-heading-h4 font-heading-h4 text-fg">
              {title}
            </h2>
          ) : (
            <span />
          )}
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="-m-1 shrink-0 rounded-sm p-1 text-fg-secondary outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-focus"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        <div className="text-body-medium text-fg-secondary">{children}</div>
        {footer != null ? <div className="flex flex-col gap-2">{footer}</div> : null}
      </div>
    </div>
  );
});
