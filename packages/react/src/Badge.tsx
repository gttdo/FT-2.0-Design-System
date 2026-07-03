import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Badge" (node 24:24). Props map 1:1 to the Figma property names.

export type BadgeType = 'neutral' | 'success' | 'error' | 'warning' | 'info';
export type BadgeEmphasis = 'subtle' | 'solid';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma "Label". Falls back to children. */
  label?: ReactNode;
  /** Figma "Type". */
  type?: BadgeType;
  /** Figma "Emphasis". */
  emphasis?: BadgeEmphasis;
  /** Figma "Show Icon". */
  showIcon?: boolean;
  /** Figma "Icon" — a leading icon node (inherits the text color). */
  icon?: ReactNode;
}

const tone: Record<BadgeType, Record<BadgeEmphasis, string>> = {
  neutral: { subtle: 'bg-line-subtle text-fg-secondary', solid: 'bg-line-strong text-fg' },
  success: { subtle: 'bg-success-subtle text-success', solid: 'bg-success text-fg-on-accent' },
  error: { subtle: 'bg-error-subtle text-error', solid: 'bg-error text-fg-on-accent' },
  warning: { subtle: 'bg-warning-subtle text-warning', solid: 'bg-warning text-fg-on-accent' },
  info: { subtle: 'bg-info-subtle text-info', solid: 'bg-info text-fg-on-accent' },
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  {
    label,
    type = 'neutral',
    emphasis = 'subtle',
    showIcon = false,
    icon,
    children,
    className,
    ...rest
  },
  ref,
) {
  const content = label ?? children;
  return (
    <span
      ref={ref}
      className={cx(
        'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 align-middle font-sans text-label-small',
        tone[type][emphasis],
        className,
      )}
      {...rest}
    >
      {showIcon && icon ? (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {content}
    </span>
  );
});
