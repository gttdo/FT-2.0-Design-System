import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Notification Banner" (node 62:59). A status/*-subtle box with a colored
// status icon and message. Color is paired with an icon + text, never used alone.

export type NotificationBannerType = 'info' | 'success' | 'warning' | 'error';

export interface NotificationBannerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'role'> {
  /** Figma "Type". */
  type?: NotificationBannerType;
  /** Figma "Message". Falls back to children. */
  message?: ReactNode;
  /** Override the default status icon. */
  icon?: ReactNode;
}

const config: Record<
  NotificationBannerType,
  { bg: string; fg: string; role: 'status' | 'alert'; path: ReactNode }
> = {
  info: {
    bg: 'bg-info-subtle',
    fg: 'text-info',
    role: 'status',
    path: (
      <path
        d="M12 8h.01M11 12h1v4h1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  success: {
    bg: 'bg-success-subtle',
    fg: 'text-success',
    role: 'status',
    path: (
      <path
        d="m8 12 3 3 5-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  warning: {
    bg: 'bg-warning-subtle',
    fg: 'text-warning',
    role: 'alert',
    path: (
      <path
        d="M12 9v4m0 3h.01"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  error: {
    bg: 'bg-error-subtle',
    fg: 'text-error',
    role: 'alert',
    path: (
      <path
        d="m9 9 6 6m0-6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
};

export const NotificationBanner = forwardRef<HTMLDivElement, NotificationBannerProps>(
  function NotificationBanner({ type = 'info', message, icon, children, className, ...rest }, ref) {
    const c = config[type];
    return (
      <div
        ref={ref}
        role={c.role}
        className={cx(
          'flex items-start gap-2 rounded-md p-3 font-sans text-body-small text-fg',
          c.bg,
          className,
        )}
        {...rest}
      >
        <span className={cx('mt-px flex shrink-0', c.fg)} aria-hidden="true">
          {icon ?? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
              {c.path}
            </svg>
          )}
        </span>
        <span>{message ?? children}</span>
      </div>
    );
  },
);
