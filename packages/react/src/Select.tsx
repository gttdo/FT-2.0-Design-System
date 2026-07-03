import { forwardRef, useId, useState, type ReactNode, type SelectHTMLAttributes } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Select" (node 58:39). Shares the Text Field's field visuals plus a chevron.

export type SelectState = 'default' | 'focus' | 'filled' | 'error' | 'success' | 'disabled';

export interface SelectProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'size' | 'value' | 'defaultValue'
> {
  /** Figma "Label". */
  label?: string;
  /** Figma "Value" (controlled). */
  value?: string;
  defaultValue?: string;
  /** Figma "Helper". */
  helper?: string;
  /** Figma "Show Helper". */
  showHelper?: boolean;
  /** Figma "Required". */
  required?: boolean;
  /** Figma "State". `error`/`success`/`disabled` are meaningful; `focus`/`filled` also occur naturally. */
  state?: SelectState;
  /** Figma "Chevron" — trailing icon. Defaults to a chevron-down glyph. */
  chevron?: ReactNode;
  /** `<option>` elements. */
  children?: ReactNode;
}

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

const ChevronGlyph = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="m6 9 6 6 6-6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    label,
    value,
    defaultValue,
    helper,
    showHelper = true,
    required = false,
    state = 'default',
    chevron,
    disabled,
    id,
    className,
    children,
    onFocus,
    onBlur,
    ...rest
  },
  ref,
) {
  const reactId = useId();
  const selectId = id ?? reactId;
  const helperId = `${selectId}-helper`;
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

  return (
    <div className={cx('flex flex-col gap-2 font-sans', className)}>
      {label ? (
        <div className="flex items-center gap-1">
          <label htmlFor={selectId} className="text-label-small text-fg-secondary">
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
        <select
          ref={ref}
          id={selectId}
          value={value}
          defaultValue={defaultValue}
          disabled={isDisabled}
          required={required}
          aria-invalid={isError || undefined}
          aria-describedby={showHelper && helper ? helperId : undefined}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          className="min-w-0 flex-1 cursor-pointer appearance-none bg-transparent text-body-medium text-fg outline-none disabled:cursor-not-allowed disabled:text-fg-tertiary"
          {...rest}
        >
          {children}
        </select>
        <span className="pointer-events-none flex shrink-0 text-fg-secondary" aria-hidden="true">
          {chevron ?? <ChevronGlyph />}
        </span>
      </div>

      {showHelper && helper ? (
        <span id={helperId} className={cx('text-label-small', helperTone[vs])}>
          {helper}
        </span>
      ) : null}
    </div>
  );
});
