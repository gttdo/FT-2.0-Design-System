import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Avatar" (node 39:37). Props map 1:1 to the Figma property names.

export type AvatarType = 'initials' | 'icon';
export type AvatarSize = 'small' | 'medium' | 'large';

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Figma "Type". */
  type?: AvatarType;
  /** Figma "Size". */
  size?: AvatarSize;
  /** Figma "Initials" (used when type = "initials"). */
  initials?: string;
  /** Icon node for type = "icon". Defaults to a person glyph. */
  icon?: ReactNode;
  /** Accessible name (e.g. the person's full name). Falls back to the initials. */
  label?: string;
}

const sizes: Record<AvatarSize, string> = {
  small: 'h-[32px] w-[32px] text-label-small',
  medium: 'h-[40px] w-[40px] text-label-large',
  large: 'h-[48px] w-[48px] text-body-medium',
};

const PersonGlyph = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-3/5 w-3/5">
    <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 1.75c-3.9 0-7.25 1.95-7.25 4.6V20h14.5v-1.65c0-2.65-3.35-4.6-7.25-4.6Z" />
  </svg>
);

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { type = 'initials', size = 'medium', initials, icon, label, className, ...rest },
  ref,
) {
  const name = label ?? (type === 'initials' ? initials : undefined) ?? 'Avatar';
  return (
    <span
      ref={ref}
      role="img"
      aria-label={name}
      className={cx(
        'inline-flex select-none items-center justify-center overflow-hidden rounded-full font-sans',
        type === 'initials' ? 'bg-accent text-fg-on-accent' : 'bg-surface-raised text-fg-secondary',
        sizes[size],
        className,
      )}
      {...rest}
    >
      <span aria-hidden="true" className="inline-flex h-full w-full items-center justify-center">
        {type === 'initials' ? initials : (icon ?? <PersonGlyph />)}
      </span>
    </span>
  );
});
