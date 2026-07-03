import { forwardRef, useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Accordion" (node 86:156). A titled, collapsible panel. Tokens only.

export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onToggle'> {
  title?: ReactNode;
  /** Body content (falls back to children). */
  body?: ReactNode;
  children?: ReactNode;
  /** Controlled expanded state. */
  expanded?: boolean;
  /** Initial expanded state when uncontrolled. */
  defaultExpanded?: boolean;
  onToggle?: (expanded: boolean) => void;
}

export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(function Accordion(
  { title, body, children, expanded, defaultExpanded = false, onToggle, className, ...rest },
  ref,
) {
  const [internal, setInternal] = useState(defaultExpanded);
  const isOpen = expanded ?? internal;
  const headerId = useId();
  const panelId = `${headerId}-panel`;

  const toggle = () => {
    const next = !isOpen;
    if (expanded === undefined) setInternal(next);
    onToggle?.(next);
  };

  return (
    <div
      ref={ref}
      className={cx('rounded-md border border-line bg-surface font-sans', className)}
      {...rest}
    >
      <h3 className="m-0">
        <button
          type="button"
          id={headerId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={toggle}
          className="flex w-full items-center justify-between gap-2 p-4 text-left text-body-medium text-fg outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus"
        >
          {title}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={cx(
              'shrink-0 text-fg-secondary transition-transform',
              isOpen && 'rotate-180',
            )}
          >
            <path
              d="m6 9 6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </h3>
      {isOpen ? (
        <div
          id={panelId}
          role="region"
          aria-labelledby={headerId}
          className="px-4 pb-4 text-body-small text-fg-secondary"
        >
          {body ?? children}
        </div>
      ) : null}
    </div>
  );
});
