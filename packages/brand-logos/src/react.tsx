import type { SVGProps } from 'react';
import { logos, type LogoName } from './data.js';

export interface BrandLogoProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  /** Which brand mark to render. */
  name: LogoName;
  /** Rendered height in px. Width scales to preserve aspect ratio. Default 24. */
  size?: number | string;
  /**
   * Accessible label. When provided, exposed as an image with this label; when omitted the mark is
   * decorative (aria-hidden) — pair with visible text. Defaults to the brand name.
   */
  title?: string;
  /** Force a decorative icon even when a title exists. */
  decorative?: boolean;
}

/** Generic brand mark. Colored via `currentColor`; sized by `size` (height). */
export function BrandLogo({ name, size = 24, title, decorative, ...rest }: BrandLogoProps) {
  const l = logos[name];
  const label = decorative ? undefined : (title ?? l.title);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${l.width} ${l.height}`}
      height={size}
      fill="currentColor"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable={label ? undefined : false}
      {...rest}
    >
      {label ? <title>{label}</title> : null}
      <path d={l.path} />
    </svg>
  );
}

type NamedProps = Omit<BrandLogoProps, 'name'>;
const make = (name: LogoName) => {
  const Component = (props: NamedProps) => <BrandLogo name={name} {...props} />;
  Component.displayName = `BrandLogo(${name})`;
  return Component;
};

// Named, tree-shakeable components.
export const Visa = make('visa');
export const Mastercard = make('mastercard');
export const Amex = make('amex');
export const Discover = make('discover');
export const ApplePay = make('apple-pay');
export const GooglePay = make('google-pay');
export const AppStore = make('app-store');
export const GooglePlay = make('google-play');
export const Venmo = make('venmo');

export { type LogoName } from './data.js';
