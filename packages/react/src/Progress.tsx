import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Progress Indicator" (node 46:31). Adds a `value` (0–100) code prop the
// static Figma component implies. Exposes role="progressbar" with aria-valuenow/min/max.

export type ProgressType = 'linear' | 'circular';

export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'role'> {
  /** Figma "Type". */
  type?: ProgressType;
  /** Completion, 0–100. */
  value?: number;
  /** Accessible name describing what is loading. */
  'aria-label'?: string;
}

const clamp = (n: number) => Math.max(0, Math.min(100, n));

// Circular geometry.
const SIZE = 48;
const STROKE = 5;
const R = (SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(function Progress(
  { type = 'linear', value = 0, className, ...rest },
  ref,
) {
  const pct = clamp(value);
  const aria = {
    role: 'progressbar' as const,
    'aria-valuenow': Math.round(pct),
    'aria-valuemin': 0,
    'aria-valuemax': 100,
  };

  if (type === 'circular') {
    return (
      <div ref={ref} className={cx('inline-flex', className)} {...aria} {...rest}>
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            fill="none"
            stroke="var(--ft-border-strong)"
            strokeWidth={STROKE}
          />
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            fill="none"
            stroke="var(--ft-accent-default)"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - pct / 100)}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
            style={{ transition: 'stroke-dashoffset 200ms ease' }}
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={cx('h-2 w-full overflow-hidden rounded-full bg-line-strong', className)}
      {...aria}
      {...rest}
    >
      <div
        className="h-full rounded-full bg-accent"
        style={{ width: `${pct}%`, transition: 'width 200ms ease' }}
      />
    </div>
  );
});
