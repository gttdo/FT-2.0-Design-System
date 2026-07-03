import { logos, type LogoName } from './data.js';

export interface RenderSvgOptions {
  /** Rendered height in px (or any CSS length). Width scales to preserve aspect ratio. Default 24. */
  size?: number | string;
  /**
   * Accessible label. When provided the SVG is exposed as an image with this label; when omitted the
   * SVG is decorative (aria-hidden) — pair it with visible text. Defaults to the mark's brand name.
   */
  title?: string;
  /** Set true to force a decorative icon even if a title exists. */
  decorative?: boolean;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/** Framework-agnostic SVG string for a brand mark. Usable in Lit, web components, or plain HTML. */
export function renderSvg(name: LogoName, opts: RenderSvgOptions = {}): string {
  const l = logos[name];
  const size = opts.size ?? 24;
  const label = opts.decorative ? undefined : (opts.title ?? l.title);
  const a11y = label
    ? `role="img" aria-label="${esc(label)}"`
    : 'aria-hidden="true" focusable="false"';
  const titleEl = label ? `<title>${esc(label)}</title>` : '';
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.width} ${l.height}" ` +
    `height="${size}" fill="currentColor" ${a11y}>${titleEl}<path d="${l.path}"/></svg>`
  );
}
