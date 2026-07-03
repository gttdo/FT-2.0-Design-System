import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Chip" (node 37:29). A toggle pill; exposes its selected state via
// aria-pressed. Props map 1:1 to the Figma property names.

export type ChipState = 'default' | 'disabled' | 'focus';

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** Figma "Label". Falls back to children. */
  label?: ReactNode;
  /** Figma "Selected". */
  selected?: boolean;
  /** Figma "State". `disabled` also disables the button; `focus` forces the focus ring. */
  state?: ChipState;
  /** Figma "Show Icon". */
  showIcon?: boolean;
  /** Figma "Icon" — a leading icon node (inherits the text color). */
  icon?: ReactNode;
}

const base = cx(
  'inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-3 py-2 font-sans text-body-small transition-colors outline-none',
  'focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
  'data-[state=focus]:ring-2 data-[state=focus]:ring-focus data-[state=focus]:ring-offset-2 data-[state=focus]:ring-offset-canvas',
  'disabled:cursor-not-allowed',
);

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  {
    label,
    selected = false,
    state = 'default',
    showIcon = false,
    icon,
    children,
    className,
    disabled,
    ...rest
  },
  ref,
) {
  const isDisabled = disabled || state === 'disabled';
  const tone = selected
    ? isDisabled
      ? 'border-line-subtle bg-accent-subtle text-fg-tertiary'
      : 'border-accent bg-accent-subtle text-accent'
    : isDisabled
      ? 'border-line-subtle text-fg-tertiary'
      : 'border-line text-fg';
  const content = label ?? children;

  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={selected}
      disabled={isDisabled}
      data-state={state === 'default' ? undefined : state}
      className={cx(base, tone, className)}
      {...rest}
    >
      {showIcon && icon ? (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {content}
    </button>
  );
});
