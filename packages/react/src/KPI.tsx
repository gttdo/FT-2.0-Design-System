import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "KPI" (node 95:266). Label / value / delta card. Tokens only.
// (The Figma value uses 32px, which is off the type ramp; we use the nearest ramp token, heading-h2.)

export type KPIDelta = 'positive' | 'negative' | 'neutral';

export interface KPIProps extends HTMLAttributes<HTMLDivElement> {
  label?: ReactNode;
  value?: ReactNode;
  delta?: ReactNode;
  /** Tone for the delta text. */
  deltaType?: KPIDelta;
}

const deltaTone: Record<KPIDelta, string> = {
  positive: 'text-success',
  negative: 'text-error',
  neutral: 'text-fg-secondary',
};

export const KPI = forwardRef<HTMLDivElement, KPIProps>(function KPI(
  { label, value, delta, deltaType = 'positive', className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx(
        'flex flex-col gap-1 rounded-md border border-line bg-surface p-4 font-sans',
        className,
      )}
      {...rest}
    >
      {label != null ? <span className="text-label-small text-fg-secondary">{label}</span> : null}
      {value != null ? <span className="text-heading-h2 font-bold text-fg">{value}</span> : null}
      {delta != null ? (
        <span className={cx('text-body-small', deltaTone[deltaType])}>{delta}</span>
      ) : null}
    </div>
  );
});
