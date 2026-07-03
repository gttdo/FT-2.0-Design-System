import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Checkbox" (node 28:32). Props map 1:1 to the Figma property names.

/** Figma "Selected": Unchecked (false) / Checked (true) / Indeterminate. */
export type CheckboxSelected = boolean | 'indeterminate';
export type CheckboxState = 'default' | 'disabled' | 'focus';

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'checked' | 'defaultChecked'
> {
  /** Figma "Label". */
  label?: ReactNode;
  /** Figma "Selected". */
  selected?: CheckboxSelected;
  /** Figma "State". `disabled` also disables the input; `focus` forces the focus ring. */
  state?: CheckboxState;
}

const CheckGlyph = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M20 6 9 17l-5-5"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DashGlyph = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 12h12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, selected = false, state = 'default', disabled, id, className, ...rest },
  ref,
) {
  const reactId = useId();
  const inputId = id ?? reactId;
  const inputRef = useRef<HTMLInputElement | null>(null);

  const isIndeterminate = selected === 'indeterminate';
  const isChecked = selected === true;
  const filled = isChecked || isIndeterminate;
  const isDisabled = disabled || state === 'disabled';

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = isIndeterminate;
  }, [isIndeterminate]);

  const box = cx(
    'grid h-[18px] w-[18px] shrink-0 place-items-center rounded-sm transition-colors',
    'peer-focus-visible:ring-2 peer-focus-visible:ring-focus peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-canvas',
    state === 'focus' && 'ring-2 ring-focus ring-offset-2 ring-offset-canvas',
    filled
      ? isDisabled
        ? 'bg-line-strong text-fg-on-accent'
        : 'bg-accent text-fg-on-accent'
      : isDisabled
        ? 'border-[1.5px] border-line-subtle'
        : 'border-[1.5px] border-line-strong',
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
        ref={(node) => {
          inputRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        id={inputId}
        type="checkbox"
        checked={isChecked}
        disabled={isDisabled}
        readOnly={rest.onChange ? undefined : true}
        aria-checked={isIndeterminate ? 'mixed' : isChecked}
        className="peer sr-only"
        {...rest}
      />
      <span className={box} aria-hidden="true">
        {isChecked ? <CheckGlyph /> : isIndeterminate ? <DashGlyph /> : null}
      </span>
      {label != null ? (
        <span className={cx('text-body-small', isDisabled ? 'text-fg-tertiary' : 'text-fg')}>
          {label}
        </span>
      ) : null}
    </label>
  );
});
