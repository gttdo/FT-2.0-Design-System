import { forwardRef, Fragment, type HTMLAttributes } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Breadcrumbs" (node 66:42). Crumbs separated by "/"; the last is the current
// page. Tokens only.

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  items: BreadcrumbItem[];
}

export const Breadcrumbs = forwardRef<HTMLElement, BreadcrumbsProps>(function Breadcrumbs(
  { items, className, ...rest },
  ref,
) {
  return (
    <nav ref={ref} aria-label="Breadcrumb" className={cx('font-sans', className)} {...rest}>
      <ol className="flex items-center gap-2 text-body-small">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <Fragment key={i}>
              <li>
                {isLast || !item.href ? (
                  <span
                    className={isLast ? 'text-fg' : 'text-fg-secondary'}
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {item.label}
                  </span>
                ) : (
                  <a href={item.href} className="text-fg-secondary transition-colors hover:text-fg">
                    {item.label}
                  </a>
                )}
              </li>
              {isLast ? null : (
                <li aria-hidden="true" className="text-fg-tertiary">
                  /
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
});
