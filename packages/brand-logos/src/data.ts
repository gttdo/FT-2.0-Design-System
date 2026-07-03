// Payment/brand marks. Path data is sourced from Font Awesome Brands (FA Free — icons CC BY 4.0).
// These marks are trademarks; before production, legal/brand may require each network's official
// asset. See docs/decisions.md. This is NOT a UI icon set — Lucide covers UI icons.
import {
  faCcVisa,
  faCcMastercard,
  faCcAmex,
  faCcDiscover,
  faApplePay,
  faGooglePay,
  faAppStore,
  faGooglePlay,
} from '@fortawesome/free-brands-svg-icons';
import type { IconDefinition } from '@fortawesome/free-brands-svg-icons';

export interface BrandLogoData {
  /** Human-readable name, used as the default accessible label. */
  title: string;
  /** viewBox width from the source glyph. */
  width: number;
  /** viewBox height from the source glyph. */
  height: number;
  /** SVG path `d` data. */
  path: string;
}

const toData = (def: IconDefinition, title: string): BrandLogoData => {
  const [width, height, , , path] = def.icon;
  return { title, width, height, path: Array.isArray(path) ? path.join(' ') : path };
};

// Venmo is NOT in Font Awesome Free (Pro-only). This is an interim placeholder "V" glyph so the
// public API is complete. FLAG: replace with Venmo's official brand asset before production
// (see docs/decisions.md).
const VENMO_PLACEHOLDER: BrandLogoData = {
  title: 'Venmo',
  width: 24,
  height: 24,
  path: 'M2 4h5l3.2 11.2L13.6 4h5l-7 16h-5z',
};

export const logos = {
  visa: toData(faCcVisa, 'Visa'),
  mastercard: toData(faCcMastercard, 'Mastercard'),
  amex: toData(faCcAmex, 'American Express'),
  discover: toData(faCcDiscover, 'Discover'),
  'apple-pay': toData(faApplePay, 'Apple Pay'),
  'google-pay': toData(faGooglePay, 'Google Pay'),
  'app-store': toData(faAppStore, 'App Store'),
  'google-play': toData(faGooglePlay, 'Google Play'),
  venmo: VENMO_PLACEHOLDER,
} satisfies Record<string, BrandLogoData>;

export type LogoName = keyof typeof logos;

export const LOGO_NAMES = Object.keys(logos) as LogoName[];
