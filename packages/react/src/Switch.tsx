import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Switch" (node 35:36). Props map 1:1 to the Figma property names.
// Control geometry (44x24 track, 18px thumb, 20px travel) is intrinsic and not on the spacing scale;
// colors/radius are tokens.

export type SwitchState = 'default' | 'disabled' | 'focus';

export interface SwitchProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'checked' | 'defaultChecked' | 'value'
> {
  /** Figma "Label". */
  label?: ReactNode;
  /** Figma "Value" (On = true). */
  value?: boolean;
  /** Figma "State". `disabled` also disables the input; `focus` forces the focus ring. */
  state?: SwitchState;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, value = false, state = 'default', disabled, id, className, ...rest },
  ref,
) {
  const reactId = useId();
  const inputId = id ?? reactId;
  const isDisabled = disabled || state === 'disabled';

  const track = cx(
    'relative inline-flex h-6 w-[44px] shrink-0 items-center rounded-full p-[3px] transition-colors',
    'peer-focus-visible:ring-2 peer-focus-visible:ring-focus peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-canvas',
    state === 'focus' && 'ring-2 ring-focus ring-offset-2 ring-offset-canvas',
    value
      ? isDisabled
        ? 'bg-line-strong'
        : 'bg-accent'
      : isDisabled
        ? 'bg-line-subtle'
        : 'bg-line-strong',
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
        type="checkbox"
        role="switch"
        checked={value}
        disabled={isDisabled}
        readOnly={rest.onChange ? undefined : true}
        className="peer sr-only"
        {...rest}
      />
      <span className={track} aria-hidden="true">
        <span
          className={cx(
            'block h-[18px] w-[18px] rounded-full bg-[var(--ft-neutral-0)] transition-transform',
            value ? 'translate-x-[20px]' : 'translate-x-0',
          )}
        />
      </span>
      {label != null ? (
        <span className={cx('text-body-small', isDisabled ? 'text-fg-tertiary' : 'text-fg')}>
          {label}
        </span>
      ) : null}
    </label>
  );
});
