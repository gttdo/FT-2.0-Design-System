import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Pagination" (node 66:89). Prev/next controls with numbered pages; the
// current page gets an accent pill. Tokens only.

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Current page (1-based). */
  page: number;
  /** Total number of pages. */
  count: number;
  /** Called with the requested page. */
  onChange?: (page: number) => void;
}

/** Build a compact page list: 1 … p-1 p p+1 … count. */
function pageList(page: number, count: number): (number | 'ellipsis')[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const out: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(count - 1, page + 1);
  if (start > 2) out.push('ellipsis');
  for (let i = start; i <= end; i++) out.push(i);
  if (end < count - 1) out.push('ellipsis');
  out.push(count);
  return out;
}

const cell =
  'inline-flex h-8 min-w-8 items-center justify-center rounded-md px-1 text-body-small transition-colors outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:cursor-not-allowed disabled:text-fg-tertiary';

const Chevron = ({ dir }: { dir: 'left' | 'right' }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d={dir === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Pagination = forwardRef<HTMLElement, PaginationProps>(function Pagination(
  { page, count, onChange, className, ...rest },
  ref,
) {
  return (
    <nav ref={ref} aria-label="Pagination" className={cx('font-sans', className)} {...rest}>
      <ul className="flex items-center gap-1">
        <li>
          <button
            type="button"
            aria-label="Previous page"
            disabled={page <= 1}
            onClick={() => onChange?.(page - 1)}
            className={cx(cell, 'text-fg-secondary hover:bg-surface')}
          >
            <Chevron dir="left" />
          </button>
        </li>
        {pageList(page, count).map((p, i) =>
          p === 'ellipsis' ? (
            <li key={`e${i}`} aria-hidden="true" className="px-1 text-fg-tertiary">
              …
            </li>
          ) : (
            <li key={p}>
              <button
                type="button"
                aria-label={`Page ${p}`}
                aria-current={p === page ? 'page' : undefined}
                onClick={() => onChange?.(p)}
                className={cx(
                  cell,
                  p === page ? 'bg-accent text-fg-on-accent' : 'text-fg-secondary hover:bg-surface',
                )}
              >
                {p}
              </button>
            </li>
          ),
        )}
        <li>
          <button
            type="button"
            aria-label="Next page"
            disabled={page >= count}
            onClick={() => onChange?.(page + 1)}
            className={cx(cell, 'text-fg-secondary hover:bg-surface')}
          >
            <Chevron dir="right" />
          </button>
        </li>
      </ul>
    </nav>
  );
});
