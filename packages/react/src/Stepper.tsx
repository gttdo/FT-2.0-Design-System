import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Stepper" (node 95:258). Decrement / value / increment. Tokens only.

export interface StepperProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  /** Accessible name for the control. */
  'aria-label'?: string;
}

const btn =
  'flex h-10 w-10 shrink-0 items-center justify-center text-fg text-heading-h4 leading-none transition-colors outline-none hover:bg-surface-raised focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus disabled:cursor-not-allowed disabled:text-fg-tertiary';

export const Stepper = forwardRef<HTMLDivElement, StepperProps>(function Stepper(
  {
    value,
    min = 0,
    max = Infinity,
    step = 1,
    onChange,
    className,
    'aria-label': ariaLabel,
    ...rest
  },
  ref,
) {
  const clamp = (n: number) => Math.max(min, Math.min(max, n));
  return (
    <div
      ref={ref}
      role="group"
      aria-label={ariaLabel}
      className={cx(
        'inline-flex items-center overflow-hidden rounded-md border border-line bg-surface font-sans',
        className,
      )}
      {...rest}
    >
      <button
        type="button"
        aria-label="Decrease"
        disabled={value <= min}
        onClick={() => onChange?.(clamp(value - step))}
        className={btn}
      >
        &minus;
      </button>
      <span
        aria-live="polite"
        className="flex h-10 min-w-[56px] items-center justify-center text-body-medium text-fg"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase"
        disabled={value >= max}
        onClick={() => onChange?.(clamp(value + step))}
        className={btn}
      >
        +
      </button>
    </div>
  );
});
