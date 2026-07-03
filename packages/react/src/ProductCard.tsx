import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Product Card" (node 151:362). A media banner over a body with an accent
// eyebrow, title, description, an optional rate + unit and a trailing action. Tokens only.

export interface ProductCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Media (image / illustration) shown on top. */
  media?: ReactNode;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  rate?: ReactNode;
  /** Small unit beside the rate, e.g. "APR*". */
  unit?: ReactNode;
  action?: ReactNode;
}

export const ProductCard = forwardRef<HTMLDivElement, ProductCardProps>(function ProductCard(
  { media, eyebrow, title, description, rate, unit, action, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx(
        'flex flex-col overflow-hidden rounded-lg border border-line bg-surface font-sans',
        className,
      )}
      {...rest}
    >
      {media != null ? (
        <div className="h-[150px] w-full overflow-hidden bg-accent-subtle">{media}</div>
      ) : null}
      <div className="flex flex-col gap-2 p-4">
        {eyebrow != null ? (
          <span className="text-[length:var(--ft-font-size-overline)] font-medium uppercase tracking-wide text-accent">
            {eyebrow}
          </span>
        ) : null}
        <h3 className="text-heading-h4 font-heading-h4 text-fg">{title}</h3>
        {description != null ? (
          <p className="text-body-medium text-fg-secondary">{description}</p>
        ) : null}
        {rate != null ? (
          <div className="flex items-baseline gap-1.5 pt-1">
            <span className="text-heading-h4 font-heading-h4 text-fg">{rate}</span>
            {unit != null ? (
              <span className="text-body-small text-fg-secondary">{unit}</span>
            ) : null}
          </div>
        ) : null}
        {action != null ? <div className="pt-2">{action}</div> : null}
      </div>
    </div>
  );
});
