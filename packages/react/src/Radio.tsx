import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Radio" (node 33:30). Props map 1:1 to the Figma property names.

export type RadioState = 'default' | 'disabled' | 'focus';

export interface RadioProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'checked' | 'defaultChecked'
> {
  /** Figma "Label". */
  label?: ReactNode;
  /** Figma "Selected". */
  selected?: boolean;
  /** Figma "State". `disabled` also disables the input; `focus` forces the focus ring. */
  state?: RadioState;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, selected = false, state = 'default', disabled, id, className, ...rest },
  ref,
) {
  const reactId = useId();
  const inputId = id ?? reactId;
  const isDisabled = disabled || state === 'disabled';

  const ring = cx(
    'grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border-[1.5px] transition-colors',
    'peer-focus-visible:ring-2 peer-focus-visible:ring-focus peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-canvas',
    state === 'focus' && 'ring-2 ring-focus ring-offset-2 ring-offset-canvas',
    selected
      ? isDisabled
        ? 'border-line-strong'
        : 'border-accent'
      : isDisabled
        ? 'border-line-subtle'
        : 'border-line-strong',
  );

  return (
    <label
      htmlFor={inputId}
      className={cx(
        'inline-flex items-center gap-2 font-sans',
        isDisabled ? 'cursor-not-allowed' : 'cursor-pointer',
        className,
      )}
    >
      <input
        ref={ref}
        id={inputId}
        type="radio"
        checked={selected}
        disabled={isDisabled}
        readOnly={rest.onChange ? undefined : true}
        className="peer sr-only"
        {...rest}
      />
      <span className={ring} aria-hidden="true">
        {selected ? (
          <span
            className={cx('h-2 w-2 rounded-full', isDisabled ? 'bg-fg-tertiary' : 'bg-accent')}
          />
        ) : null}
      </span>
      {label != null ? (
        <span className={cx('text-body-small', isDisabled ? 'text-fg-tertiary' : 'text-fg')}>
          {label}
        </span>
      ) : null}
    </label>
  );
});
