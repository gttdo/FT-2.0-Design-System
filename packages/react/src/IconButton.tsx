import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Icon Button" (node 44:74). Icon-only sibling of Button; same style tokens.
// Figma "Style" → `variant` (React reserves the `style` DOM attribute). Requires an accessible name
// via `aria-label`.

export type IconButtonVariant = 'primary' | 'secondary' | 'ghost';
export type IconButtonState = 'default' | 'disabled' | 'focus';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma "Style". */
  variant?: IconButtonVariant;
  /** Figma "State". `disabled` also disables the button; `focus` forces the focus ring. */
  state?: IconButtonState;
  /** Figma "Icon". */
  icon: ReactNode;
  /** Accessible name — required for an icon-only control. */
  'aria-label': string;
}

const base = cx(
  'inline-flex h-[40px] w-[40px] items-center justify-center rounded-md transition-colors outline-none',
  'focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
  'data-[state=focus]:ring-2 data-[state=focus]:ring-focus data-[state=focus]:ring-offset-2 data-[state=focus]:ring-offset-canvas',
  'disabled:cursor-not-allowed',
);

const variants: Record<IconButtonVariant, string> = {
  primary:
    'bg-accent text-fg-on-accent hover:bg-accent-hover disabled:bg-line-subtle disabled:text-fg-tertiary',
  secondary:
    'border border-line bg-surface text-fg hover:bg-surface-raised disabled:border-line-subtle disabled:bg-surface disabled:text-fg-tertiary',
  ghost:
    'bg-transparent text-accent hover:bg-surface disabled:bg-transparent disabled:text-fg-tertiary',
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { variant = 'primary', state = 'default', icon, className, disabled, type = 'button', ...rest },
  ref,
) {
  const isDisabled = disabled || state === 'disabled';
  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      data-state={state === 'default' ? undefined : state}
      className={cx(base, variants[variant], className)}
      {...rest}
    >
      <span className="inline-flex" aria-hidden="true">
        {icon}
      </span>
    </button>
  );
});
