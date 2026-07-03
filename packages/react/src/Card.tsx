import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Card" (node 149:341, variant "Style"). A surface container that wraps
// arbitrary content. Elevated adds a shadow over a subtle border; Outlined uses a default border only.
// Tokens only. NOTE: the Figma variant is named "Style"; the prop is `variant` to avoid clashing with
// React's reserved `style` attribute.

export type CardVariant = 'elevated' | 'outlined';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant = 'elevated', className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx(
        'flex flex-col gap-4 rounded-lg bg-surface p-5 font-sans',
        variant === 'elevated' ? 'border border-line-subtle shadow-2' : 'border border-line',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
});
