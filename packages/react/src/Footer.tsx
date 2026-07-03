import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Footer" (node 136:156). A raised footer with a brand block + tagline, link
// columns, a divider and a legal row with optional payment marks. Tokens only.

export interface FooterColumn {
  heading: string;
  links: Array<{ label: string; href?: string }>;
}

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  brand?: ReactNode;
  tagline?: ReactNode;
  columns?: FooterColumn[];
  legal?: ReactNode;
  /** Trailing marks in the legal row, e.g. payment logos. */
  payments?: ReactNode;
}

export const Footer = forwardRef<HTMLElement, FooterProps>(function Footer(
  { brand, tagline, columns = [], legal, payments, className, ...rest },
  ref,
) {
  return (
    <footer
      ref={ref}
      className={cx(
        'flex flex-col gap-6 border-t border-line bg-surface-raised px-6 pb-6 pt-8 font-sans',
        className,
      )}
      {...rest}
    >
      <div className="flex flex-col gap-12 md:flex-row">
        <div className="flex max-w-md flex-col gap-3.5">
          {brand != null ? <div className="flex items-center">{brand}</div> : null}
          {tagline != null ? <p className="text-body-medium text-fg-secondary">{tagline}</p> : null}
        </div>
        <div className="grid flex-1 grid-cols-2 gap-8 md:grid-cols-4">
          {columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading} className="flex flex-col gap-3">
              <span className="text-[length:var(--ft-font-size-overline)] uppercase tracking-wide text-fg-tertiary">
                {col.heading}
              </span>
              {col.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href ?? '#'}
                  className="rounded-sm text-body-small text-fg-secondary outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-focus"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          ))}
        </div>
      </div>
      <div className="h-px bg-line-subtle" />
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {legal != null ? (
          <p className="text-[length:var(--ft-font-size-caption)] text-fg-tertiary">{legal}</p>
        ) : null}
        {payments != null ? <div className="flex items-center gap-3">{payments}</div> : null}
      </div>
    </footer>
  );
});
