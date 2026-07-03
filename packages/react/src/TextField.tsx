import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Text Field" (node 30:39). Props map 1:1 to the Figma property names.

export type TextFieldState = 'default' | 'focus' | 'filled' | 'error' | 'success' | 'disabled';

export interface TextFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'value' | 'defaultValue'
> {
  /** Figma "Label". */
  label?: string;
  /** Figma "Value" (controlled). */
  value?: string;
  defaultValue?: string;
  /** Figma "Helper". */
  helper?: string;
  /** Figma "Show Leading Icon". */
  showLeadingIcon?: boolean;
  /** Figma "Leading Icon". */
  leadingIcon?: ReactNode;
  /** Figma "Show Helper". */
  showHelper?: boolean;
  /** Figma "Required". */
  required?: boolean;
  /**
   * Figma "State". `error`/`success`/`disabled` are meaningful validation/availability states; `focus`
   * and `filled` also occur naturally (setting them just forces the visual, e.g. for stories).
   */
  state?: TextFieldState;
}

// The visual states that actually change the border/helper (Default and Filled are identical there;
// value text color is handled natively via ::placeholder).
type VisualState = 'default' | 'focus' | 'error' | 'success' | 'disabled';

const ring: Record<VisualState, string> = {
  default: 'shadow-[inset_0_0_0_1px_var(--ft-border-default)]',
  focus: 'shadow-[inset_0_0_0_2px_var(--ft-accent-default)]',
  error: 'shadow-[inset_0_0_0_1.5px_var(--ft-status-error)]',
  success: 'shadow-[inset_0_0_0_1.5px_var(--ft-status-success)]',
  disabled: 'shadow-[inset_0_0_0_1px_var(--ft-border-subtle)]',
};

const helperTone: Record<VisualState, string> = {
  default: 'text-fg-tertiary',
  focus: 'text-fg-secondary',
  error: 'text-error',
  success: 'text-success',
  disabled: 'text-fg-tertiary',
};

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  {
    label,
    value,
    defaultValue,
    helper,
    showLeadingIcon = false,
    leadingIcon,
    showHelper = true,
    required = false,
    state = 'default',
    disabled,
    id,
    className,
    onFocus,
    onBlur,
    ...rest
  },
  ref,
) {
  const reactId = useId();
  const inputId = id ?? reactId;
  const helperId = `${inputId}-helper`;
  const [focused, setFocused] = useState(false);

  const isDisabled = disabled || state === 'disabled';
  const isError = state === 'error';
  const vs: VisualState = isDisabled
    ? 'disabled'
    : isError
      ? 'error'
      : state === 'success'
        ? 'success'
        : focused || state === 'focus'
          ? 'focus'
          : 'default';

  const describedBy = showHelper && helper ? helperId : undefined;

  return (
    <div className={cx('flex flex-col gap-2 font-sans', className)}>
      {label ? (
        <div className="flex items-center gap-1">
          <label htmlFor={inputId} className="text-label-small text-fg-secondary">
            {label}
          </label>
          {required ? (
            <span className="text-label-small text-error" aria-hidden="true">
              *
            </span>
          ) : null}
        </div>
      ) : null}

      <div className={cx('flex items-center gap-2 rounded-md bg-surface p-3', ring[vs])}>
        {showLeadingIcon && leadingIcon ? (
          <span className="flex shrink-0 text-fg-secondary" aria-hidden="true">
            {leadingIcon}
          </span>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          value={value}
          defaultValue={defaultValue}
          disabled={isDisabled}
          required={required}
          aria-required={required || undefined}
          aria-invalid={isError || undefined}
          aria-describedby={describedBy}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          className="min-w-0 flex-1 bg-transparent text-body-medium text-fg outline-none placeholder:text-fg-tertiary disabled:cursor-not-allowed disabled:text-fg-tertiary"
          {...rest}
        />
      </div>

      {showHelper && helper ? (
        <span id={helperId} className={cx('text-label-small', helperTone[vs])}>
          {helper}
        </span>
      ) : null}
    </div>
  );
});
