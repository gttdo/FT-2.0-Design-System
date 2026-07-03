import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Mobile Bottom Nav" (node 82:123). A row of icon+label items; the active
// item uses the accent color. Tokens only.

export interface MobileNavItem {
  label: string;
  value: string;
  icon: ReactNode;
}

export interface MobileBottomNavProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  items: MobileNavItem[];
  value?: string;
  onChange?: (value: string) => void;
  'aria-label'?: string;
}

export const MobileBottomNav = forwardRef<HTMLElement, MobileBottomNavProps>(
  function MobileBottomNav(
    { items, value, onChange, className, 'aria-label': ariaLabel, ...rest },
    ref,
  ) {
    return (
      <nav
        ref={ref}
        aria-label={ariaLabel ?? 'Primary'}
        className={cx('flex border-t border-line bg-surface-raised py-2 font-sans', className)}
        {...rest}
      >
        {items.map((item) => {
          const active = item.value === value;
          return (
            <button
              key={item.value}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => onChange?.(item.value)}
              className={cx(
                'flex flex-1 flex-col items-center gap-1 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus',
                active ? 'text-accent' : 'text-fg-secondary hover:text-fg',
              )}
            >
              <span aria-hidden="true">{item.icon}</span>
              <span className="text-[length:var(--ft-font-size-overline)] leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    );
  },
);
