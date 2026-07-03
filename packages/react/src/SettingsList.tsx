import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Settings List" (node 146:262). A surface card of divided rows; each row has
// a label (+ optional description) and a trailing control — a switch, a value + chevron, or a chevron
// for navigation. Rows are composed as `SettingsListItem` children. Tokens only.

export type SettingsListProps = HTMLAttributes<HTMLDivElement>;

export const SettingsList = forwardRef<HTMLDivElement, SettingsListProps>(function SettingsList(
  { className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx(
        'flex flex-col overflow-hidden rounded-lg border border-line bg-surface font-sans [&>*+*]:border-t [&>*+*]:border-line-subtle',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
});

const ChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="m9 18 6-6-6-6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export interface SettingsListItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  label: ReactNode;
  description?: ReactNode;
  /** Trailing value text (shown before a chevron for navigation rows). */
  value?: ReactNode;
  /** When set, the row is a navigational link and shows a chevron. */
  href?: string;
  /** Trailing control (e.g. a Switch). Overrides value/chevron. */
  control?: ReactNode;
}

export const SettingsListItem = forwardRef<HTMLDivElement, SettingsListItemProps>(
  function SettingsListItem({ label, description, value, href, control, className, ...rest }, ref) {
    const body = (
      <>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-body-medium text-fg">{label}</span>
          {description != null ? (
            <span className="text-body-small text-fg-secondary">{description}</span>
          ) : null}
        </div>
        {control != null ? (
          <div className="shrink-0">{control}</div>
        ) : (
          <div className="flex shrink-0 items-center gap-2 text-fg-secondary">
            {value != null ? <span className="text-body-medium">{value}</span> : null}
            {href != null || value != null ? <ChevronRight /> : null}
          </div>
        )}
      </>
    );

    if (href != null) {
      return (
        <a
          href={href}
          className={cx(
            'flex items-center gap-3 px-4 py-3 outline-none hover:bg-accent-subtle focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus',
            className,
          )}
        >
          {body}
        </a>
      );
    }
    return (
      <div ref={ref} className={cx('flex items-center gap-3 px-4 py-3', className)} {...rest}>
        {body}
      </div>
    );
  },
);
