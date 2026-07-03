import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Rate Card" (node 135:172). A surface card promoting a rate: an accent
// eyebrow, a large rate with a unit, supporting detail and a primary action. Tokens only.

export interface RateCardProps extends HTMLAttributes<HTMLDivElement> {
  eyebrow?: ReactNode;
  rate: ReactNode;
  /** Small unit beside the rate, e.g. "APR*". */
  unit?: ReactNode;
  detail?: ReactNode;
  /** Primary action (button). */
  action?: ReactNode;
}

export const RateCard = forwardRef<HTMLDivElement, RateCardProps>(function RateCard(
  { eyebrow, rate, unit, detail, action, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx(
        'flex flex-col gap-3 rounded-lg border border-line bg-surface p-5 font-sans',
        className,
      )}
      {...rest}
    >
      {eyebrow != null ? (
        <span className="text-[length:var(--ft-font-size-overline)] font-medium uppercase tracking-wide text-accent">
          {eyebrow}
        </span>
      ) : null}
      <div className="flex items-baseline gap-1.5">
        <span className="text-heading-h1 font-heading-h1 text-fg">{rate}</span>
        {unit != null ? <span className="text-body-medium text-fg-secondary">{unit}</span> : null}
      </div>
      {detail != null ? <p className="text-body-medium text-fg-secondary">{detail}</p> : null}
      {action != null ? <div className="mt-1">{action}</div> : null}
    </div>
  );
});
