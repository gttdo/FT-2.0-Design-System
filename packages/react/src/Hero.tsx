import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Hero" (node 144:276). A rounded surface banner: an accent eyebrow, headline,
// subtext and actions on the left, with a media slot on the right. Tokens only.

export interface HeroProps extends HTMLAttributes<HTMLElement> {
  eyebrow?: ReactNode;
  headline: ReactNode;
  subtext?: ReactNode;
  /** Call-to-action buttons. */
  actions?: ReactNode;
  /** Media (image / illustration) shown alongside the copy. */
  media?: ReactNode;
}

export const Hero = forwardRef<HTMLElement, HeroProps>(function Hero(
  { eyebrow, headline, subtext, actions, media, className, ...rest },
  ref,
) {
  return (
    <section
      ref={ref}
      className={cx(
        'flex flex-col gap-12 rounded-xl border border-line bg-surface px-10 py-12 font-sans md:flex-row md:items-center',
        className,
      )}
      {...rest}
    >
      <div className="flex flex-1 flex-col gap-4">
        {eyebrow != null ? (
          <span className="text-[length:var(--ft-font-size-overline)] font-medium uppercase tracking-wide text-accent">
            {eyebrow}
          </span>
        ) : null}
        <h1 className="text-heading-h1 font-heading-h1 text-fg">{headline}</h1>
        {subtext != null ? <p className="text-body-large text-fg-secondary">{subtext}</p> : null}
        {actions != null ? <div className="mt-2 flex flex-wrap gap-3">{actions}</div> : null}
      </div>
      {media != null ? <div className="flex-1">{media}</div> : null}
    </section>
  );
});
