import { forwardRef, useId, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from './cx.js';
import { Calendar } from './Calendar.js';

// Mirrors Figma component "Date Picker" (node 73:95). A labelled field with a trailing calendar icon
// that toggles a Calendar popover. States Default / Filled / Disabled. Tokens only. Value is ISO
// `YYYY-MM-DD` for a framework-neutral API.

export interface DatePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  label?: string;
  /** Selected day, ISO `YYYY-MM-DD`. */
  value?: string;
  helper?: string;
  disabled?: boolean;
  placeholder?: string;
  onChange?: (value: string) => void;
}

const CalendarGlyph = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
    <path d="M3 9h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const format = (isoDate: string) => {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const DatePicker = forwardRef<HTMLDivElement, DatePickerProps>(function DatePicker(
  {
    label,
    value,
    helper,
    disabled = false,
    placeholder = 'MM / DD / YYYY',
    onChange,
    className,
    ...rest
  },
  ref,
) {
  const [open, setOpen] = useState(false);
  const labelId = useId();
  const helperId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={ref} className={cx('flex flex-col gap-2 font-sans', className)} {...rest}>
      {label ? (
        <span
          id={labelId}
          className={cx('text-body-small', disabled ? 'text-fg-tertiary' : 'text-fg-secondary')}
        >
          {label}
        </span>
      ) : null}
      <div ref={rootRef} className="relative">
        <button
          type="button"
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-labelledby={label ? labelId : undefined}
          aria-describedby={helper ? helperId : undefined}
          onClick={() => setOpen((o) => !o)}
          onBlur={(e) => {
            if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
          }}
          className={cx(
            'flex w-full items-center gap-2 rounded-md bg-surface p-3 text-left text-body-medium outline-none',
            disabled
              ? 'cursor-not-allowed text-fg-tertiary shadow-[inset_0_0_0_1px_var(--ft-border-subtle)]'
              : 'text-fg shadow-[inset_0_0_0_1px_var(--ft-border-default)] focus-visible:shadow-[inset_0_0_0_2px_var(--ft-accent-default)]',
          )}
        >
          <span className={cx('flex-1', !value && 'text-fg-tertiary')}>
            {value ? format(value) : placeholder}
          </span>
          <span className="flex shrink-0 text-fg-secondary" aria-hidden="true">
            <CalendarGlyph />
          </span>
        </button>
        {open && !disabled ? (
          <div className="absolute left-0 top-full z-40 mt-2">
            <Calendar
              value={value}
              onChange={(v) => {
                onChange?.(v);
                setOpen(false);
              }}
            />
          </div>
        ) : null}
      </div>
      {helper ? (
        <span id={helperId} className="text-body-small text-fg-tertiary">
          {helper}
        </span>
      ) : null}
    </div>
  );
});
