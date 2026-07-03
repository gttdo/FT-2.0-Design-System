import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Sidebar" (node 140:253). A raised vertical nav with a brand header and a
// list of icon + label items; the active item fills accent. Tokens only.

export interface SidebarItem {
  label: string;
  href?: string;
  active?: boolean;
  icon?: ReactNode;
}

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  brand?: ReactNode;
  items?: SidebarItem[];
  'aria-label'?: string;
}

export const Sidebar = forwardRef<HTMLElement, SidebarProps>(function Sidebar(
  { brand, items = [], className, 'aria-label': ariaLabel, ...rest },
  ref,
) {
  return (
    <nav
      ref={ref}
      aria-label={ariaLabel ?? 'Sidebar'}
      className={cx(
        'flex w-[248px] flex-col gap-2 border-r border-line bg-surface-raised px-4 py-5 font-sans',
        className,
      )}
      {...rest}
    >
      {brand != null ? (
        <div className="mb-3 flex items-center gap-2.5 px-2 pb-3">{brand}</div>
      ) : null}
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href ?? '#'}
          aria-current={item.active ? 'page' : undefined}
          className={cx(
            'flex items-center gap-3 rounded-md px-3 py-2 text-body-medium outline-none focus-visible:ring-2 focus-visible:ring-focus',
            item.active
              ? 'bg-accent text-fg-on-accent'
              : 'text-fg-secondary hover:bg-accent-subtle hover:text-fg',
          )}
        >
          {item.icon != null ? (
            <span className="flex shrink-0" aria-hidden="true">
              {item.icon}
            </span>
          ) : null}
          {item.label}
        </a>
      ))}
    </nav>
  );
});
