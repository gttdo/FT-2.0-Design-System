import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Button" (node 22:59). Props map 1:1 to the Figma variant/property names,
// except Figma "Style" → `variant` (React reserves the `style` DOM attribute).

export type ButtonSize = 'medium' | 'small';
export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonState = 'default' | 'hover' | 'disabled' | 'focus';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma "Size". */
  size?: ButtonSize;
  /** Figma "Style". Renamed from `style` to avoid the DOM inline-style collision. */
  variant?: ButtonVariant;
  /**
   * Figma "State". Hover/focus/disabled also happen naturally on interaction; setting this FORCES the
   * visual (useful for stories and controlled display). `disabled` also disables the button.
   */
  state?: ButtonState;
  /** Figma "Label". Falls back to `children`. */
  label?: ReactNode;
  /** Figma "Show Icon". */
  showIcon?: boolean;
  /** Figma "Icon" — a leading icon node (e.g. a Lucide icon). */
  icon?: ReactNode;
}

// Token-only Tailwind utilities (every color/space/radius/type resolves to a --ft-* variable).
const base = cx(
  'inline-flex items-center justify-center whitespace-nowrap select-none rounded-md font-sans text-label-large transition-colors outline-none',
  'focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
  'data-[state=focus]:ring-2 data-[state=focus]:ring-focus data-[state=focus]:ring-offset-2 data-[state=focus]:ring-offset-canvas',
  'disabled:cursor-not-allowed',
);

const sizes: Record<ButtonSize, string> = {
  medium: 'px-5 py-3 gap-2',
  small: 'px-4 py-2 gap-2',
};

const variants: Record<ButtonVariant, string> = {
  primary: cx(
    'bg-accent text-fg-on-accent',
    'hover:bg-accent-hover data-[state=hover]:bg-accent-hover',
    'disabled:bg-line-subtle disabled:text-fg-tertiary',
    'data-[state=disabled]:bg-line-subtle data-[state=disabled]:text-fg-tertiary',
  ),
  secondary: cx(
    'border border-line bg-surface text-fg',
    'hover:bg-surface-raised data-[state=hover]:bg-surface-raised',
    'disabled:border-line-subtle disabled:bg-surface disabled:text-fg-tertiary',
    'data-[state=disabled]:border-line-subtle data-[state=disabled]:text-fg-tertiary',
  ),
  ghost: cx(
    'bg-transparent text-accent',
    'hover:bg-surface data-[state=hover]:bg-surface',
    'disabled:bg-transparent disabled:text-fg-tertiary',
    'data-[state=disabled]:text-fg-tertiary',
  ),
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    size = 'medium',
    variant = 'primary',
    state = 'default',
    label,
    showIcon = false,
    icon,
    children,
    className,
    disabled,
    type = 'button',
    ...rest
  },
  ref,
) {
  const isDisabled = disabled || state === 'disabled';
  const content = label ?? children;
  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      data-state={state === 'default' ? undefined : state}
      className={cx(base, sizes[size], variants[variant], className)}
      {...rest}
    >
      {showIcon && icon ? (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {content != null ? <span>{content}</span> : null}
    </button>
  );
});
