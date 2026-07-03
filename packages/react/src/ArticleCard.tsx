import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Article Card" (node 151:375). A media banner over a body with an accent
// meta line, title, excerpt and a "Read more" link. The whole title links to `href`. Tokens only.

export interface ArticleCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  media?: ReactNode;
  /** Accent meta line, e.g. "ARTICLE · 4 MIN READ". */
  meta?: ReactNode;
  title: ReactNode;
  excerpt?: ReactNode;
  href?: string;
  linkLabel?: ReactNode;
}

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 12h14m-6-6 6 6-6 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ArticleCard = forwardRef<HTMLElement, ArticleCardProps>(function ArticleCard(
  { media, meta, title, excerpt, href = '#', linkLabel = 'Read more', className, ...rest },
  ref,
) {
  return (
    <article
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
        {meta != null ? (
          <span className="text-[length:var(--ft-font-size-overline)] font-medium uppercase tracking-wide text-accent">
            {meta}
          </span>
        ) : null}
        <h3 className="text-heading-h4 font-heading-h4 text-fg">
          <a
            href={href}
            className="rounded-sm outline-none hover:text-accent focus-visible:ring-2 focus-visible:ring-focus"
          >
            {title}
          </a>
        </h3>
        {excerpt != null ? <p className="text-body-medium text-fg-secondary">{excerpt}</p> : null}
        <a
          href={href}
          className="mt-1 inline-flex items-center gap-1.5 rounded-sm text-body-medium text-accent outline-none hover:gap-2.5 focus-visible:ring-2 focus-visible:ring-focus"
        >
          {linkLabel}
          <ArrowRight />
        </a>
      </div>
    </article>
  );
});
