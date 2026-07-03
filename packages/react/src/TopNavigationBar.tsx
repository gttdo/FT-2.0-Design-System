import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Top Navigation Bar" (node 129:56). A raised bar with a brand mark, primary
// nav links and a trailing actions area (search / icon button / avatar). Tokens only.

export interface NavLink {
  label: string;
  href?: string;
  active?: boolean;
}

export interface TopNavigationBarProps extends HTMLAttributes<HTMLElement> {
  /** Brand mark + wordmark, shown at the start. */
  brand?: ReactNode;
  links?: NavLink[];
  /** Trailing controls (search, icon buttons, avatar). */
  actions?: ReactNode;
  'aria-label'?: string;
}

export const TopNavigationBar = forwardRef<HTMLElement, TopNavigationBarProps>(
  function TopNavigationBar(
    { brand, links = [], actions, className, 'aria-label': ariaLabel, ...rest },
    ref,
  ) {
    return (
      <header
        ref={ref}
        className={cx(
          'flex items-center gap-6 border-b border-line bg-surface-raised px-6 py-3 font-sans',
          className,
        )}
        {...rest}
      >
        {brand != null ? <div className="flex shrink-0 items-center">{brand}</div> : null}
        {links.length ? (
          <nav aria-label={ariaLabel ?? 'Primary'} className="hidden items-center gap-6 md:flex">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href ?? '#'}
                aria-current={link.active ? 'page' : undefined}
                className={cx(
                  'rounded-sm text-body-medium outline-none focus-visible:ring-2 focus-visible:ring-focus',
                  link.active ? 'text-fg' : 'text-fg-secondary hover:text-fg',
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>
        ) : null}
        {actions != null ? (
          <div className="ml-auto flex shrink-0 items-center gap-3">{actions}</div>
        ) : null}
      </header>
    );
  },
);
