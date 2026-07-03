import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Menu" (node 75:76). A raised list of items; the selected item is checked.
// Tokens only.

export interface MenuItem {
  label: string;
  value: string;
  selected?: boolean;
  disabled?: boolean;
}

export interface MenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  items: MenuItem[];
  onSelect?: (value: string) => void;
  'aria-label'?: string;
}

const CheckGlyph = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="m20 6-11 11-5-5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Menu = forwardRef<HTMLDivElement, MenuProps>(function Menu(
  { items, onSelect, className, 'aria-label': ariaLabel, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      role="menu"
      aria-label={ariaLabel}
      className={cx(
        'min-w-[200px] rounded-md border border-line bg-surface-raised p-1 font-sans shadow-2',
        className,
      )}
      {...rest}
    >
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          role="menuitemradio"
          aria-checked={item.selected ?? false}
          disabled={item.disabled}
          onClick={() => onSelect?.(item.value)}
          className={cx(
            'flex w-full items-center justify-between gap-2 rounded-sm px-3 py-2 text-left text-body-small transition-colors outline-none',
            'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus disabled:cursor-not-allowed',
            item.disabled
              ? 'text-fg-tertiary'
              : item.selected
                ? 'bg-accent-subtle text-accent'
                : 'text-fg hover:bg-surface',
          )}
        >
          <span>{item.label}</span>
          {item.selected ? <CheckGlyph /> : null}
        </button>
      ))}
    </div>
  );
});
