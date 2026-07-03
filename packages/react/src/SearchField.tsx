import { forwardRef, type InputHTMLAttributes } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Search Field" (node 56:67). A search input with a leading search icon and a
// trailing clear button. Tokens only.

export interface SearchFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'defaultValue'
> {
  value?: string;
  defaultValue?: string;
  /** Called when the clear button is pressed. */
  onClear?: () => void;
}

const SearchGlyph = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
    <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  {
    value,
    defaultValue,
    onClear,
    className,
    placeholder = 'Search',
    'aria-label': ariaLabel,
    ...rest
  },
  ref,
) {
  const showClear = onClear && (value ? value.length > 0 : false);
  return (
    <div
      className={cx(
        'flex items-center gap-2 rounded-md bg-surface p-3 font-sans shadow-[inset_0_0_0_1px_var(--ft-border-default)] focus-within:shadow-[inset_0_0_0_2px_var(--ft-accent-default)]',
        className,
      )}
    >
      <span className="flex shrink-0 text-fg-secondary" aria-hidden="true">
        <SearchGlyph />
      </span>
      <input
        ref={ref}
        type="search"
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-label={ariaLabel ?? 'Search'}
        className="min-w-0 flex-1 bg-transparent text-body-medium text-fg outline-none placeholder:text-fg-tertiary [&::-webkit-search-cancel-button]:hidden"
        {...rest}
      />
      {showClear ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={onClear}
          className="flex shrink-0 rounded-sm text-fg-secondary outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-focus"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="m6 6 12 12M18 6 6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      ) : null}
    </div>
  );
});
