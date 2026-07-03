import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Segmented Control" (node 85:241). A single-select button group; the active
// segment gets an accent pill. Tokens only.

export interface SegmentedControlOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SegmentedControlProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** The segments. */
  options: SegmentedControlOption[];
  /** Selected value. */
  value?: string;
  /** Called with the newly selected value. */
  onChange?: (value: string) => void;
  /** Accessible name for the group. */
  'aria-label'?: string;
}

export const SegmentedControl = forwardRef<HTMLDivElement, SegmentedControlProps>(
  function SegmentedControl({ options, value, onChange, className, ...rest }, ref) {
    return (
      <div
        ref={ref}
        role="group"
        className={cx(
          'inline-flex items-center gap-1 rounded-md bg-surface p-1 font-sans',
          className,
        )}
        {...rest}
      >
        {options.map((opt) => {
          const selected = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              disabled={opt.disabled}
              aria-pressed={selected}
              onClick={() => onChange?.(opt.value)}
              className={cx(
                'flex-1 whitespace-nowrap rounded-sm px-3 py-2 text-body-small transition-colors outline-none',
                'focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
                'disabled:cursor-not-allowed disabled:text-fg-tertiary',
                selected ? 'bg-accent text-fg-on-accent' : 'text-fg-secondary hover:text-fg',
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    );
  },
);
