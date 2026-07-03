import { forwardRef, useState, type HTMLAttributes } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Calendar" (node 85:143). Month grid with a header (prev / month / next),
// weekday row and day cells. Selected day fills accent; today gets an accent outline; days outside the
// visible month read tertiary. Tokens only. Dates are ISO `YYYY-MM-DD` strings for a framework-neutral API.

export interface CalendarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Selected day, ISO `YYYY-MM-DD`. */
  value?: string;
  /** Visible month, ISO `YYYY-MM`. Defaults to the selected day's month or the current month. */
  month?: string;
  onChange?: (value: string) => void;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const iso = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

/** Build the visible month plus leading/trailing days to fill 6 weeks. */
function buildGrid(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  const cells: Array<{ key: string; day: number; inMonth: boolean }> = [];
  const prevDays = new Date(year, month, 0).getDate();
  for (let i = first - 1; i >= 0; i--)
    cells.push({ key: iso(year, month - 1, prevDays - i), day: prevDays - i, inMonth: false });
  const days = new Date(year, month + 1, 0).getDate();
  for (let d = 1; d <= days; d++) cells.push({ key: iso(year, month, d), day: d, inMonth: true });
  let next = 1;
  while (cells.length < 42)
    cells.push({ key: iso(year, month + 1, next), day: next++, inMonth: false });
  return cells;
}

const NavGlyph = ({ dir }: { dir: 'prev' | 'next' }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d={dir === 'prev' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(function Calendar(
  { value, month, onChange, className, ...rest },
  ref,
) {
  const seed = month ?? value ?? iso(new Date().getFullYear(), new Date().getMonth(), 1);
  const [y0, m0] = seed.split('-').map(Number) as [number, number];
  const [view, setView] = useState({ year: y0, month: (m0 ?? 1) - 1 });
  const today = iso(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
  const label = new Date(view.year, view.month, 1).toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  });
  const step = (delta: number) => {
    const d = new Date(view.year, view.month + delta, 1);
    setView({ year: d.getFullYear(), month: d.getMonth() });
  };
  const cells = buildGrid(view.year, view.month);

  return (
    <div
      ref={ref}
      className={cx(
        'inline-flex flex-col gap-2 rounded-md border border-line bg-surface-raised p-3 font-sans',
        className,
      )}
      {...rest}
    >
      <div className="flex items-center">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => step(-1)}
          className="flex shrink-0 rounded-sm p-1 text-fg-secondary outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-focus"
        >
          <NavGlyph dir="prev" />
        </button>
        <div aria-live="polite" className="flex-1 text-center text-body-large font-medium text-fg">
          {label}
        </div>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => step(1)}
          className="flex shrink-0 rounded-sm p-1 text-fg-secondary outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-focus"
        >
          <NavGlyph dir="next" />
        </button>
      </div>
      <div role="grid" aria-label={label} className="grid grid-cols-7 gap-0.5 text-center">
        <div role="row" className="contents">
          {WEEKDAYS.map((w, i) => (
            <span
              key={i}
              role="columnheader"
              className="py-1 text-[length:var(--ft-font-size-caption)] text-fg-tertiary"
            >
              {w}
            </span>
          ))}
        </div>
        {Array.from({ length: 6 }, (_, wk) => (
          <div key={wk} role="row" className="contents">
            {cells.slice(wk * 7, wk * 7 + 7).map((c) => {
              const selected = c.key === value;
              const isToday = c.key === today;
              return (
                <button
                  key={c.key}
                  type="button"
                  role="gridcell"
                  aria-selected={selected}
                  aria-current={isToday ? 'date' : undefined}
                  onClick={() => onChange?.(c.key)}
                  className={cx(
                    'mx-auto flex h-9 w-9 items-center justify-center rounded-full text-body-small outline-none focus-visible:ring-2 focus-visible:ring-focus',
                    selected
                      ? 'bg-accent text-fg-on-accent'
                      : cx(
                          c.inMonth ? 'text-fg' : 'text-fg-tertiary',
                          'hover:bg-accent-subtle',
                          isToday && 'ring-1 ring-inset ring-accent',
                        ),
                  )}
                >
                  {c.day}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
});
