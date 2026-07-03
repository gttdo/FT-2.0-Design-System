import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Slider" (node 43:33). A native range input drives interaction/a11y; the
// track/fill/thumb below are token-styled visuals.

export type SliderState = 'default' | 'disabled';

export interface SliderProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'defaultValue'
> {
  /** Current value. */
  value?: number;
  min?: number;
  max?: number;
  step?: number;
  /** Figma "State". `disabled` also disables the input. */
  state?: SliderState;
}

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  { value = 0, min = 0, max = 100, step = 1, state = 'default', disabled, id, className, ...rest },
  ref,
) {
  const reactId = useId();
  const inputId = id ?? reactId;
  const isDisabled = disabled || state === 'disabled';
  const pct = max === min ? 0 : (clamp(value, min, max) - min) / (max - min);
  const pctStr = `${pct * 100}%`;

  return (
    <div className={cx('relative flex h-6 w-full items-center', className)}>
      <div
        className={cx(
          'h-1 w-full overflow-hidden rounded-full',
          isDisabled ? 'bg-line-subtle' : 'bg-line-strong',
        )}
      >
        <div
          className={cx('h-full rounded-full', isDisabled ? 'bg-line-strong' : 'bg-accent')}
          style={{ width: pctStr }}
        />
      </div>
      <input
        ref={ref}
        id={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={isDisabled}
        className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        {...rest}
      />
      <span
        aria-hidden="true"
        className={cx(
          'pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full',
          'peer-focus-visible:ring-2 peer-focus-visible:ring-focus peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-canvas',
          isDisabled ? 'bg-line-strong' : 'bg-accent',
        )}
        style={{ left: pctStr }}
      />
    </div>
  );
});
