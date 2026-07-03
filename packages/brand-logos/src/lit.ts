import { LitElement, html, svg, nothing } from 'lit';
import { logos, type LogoName } from './data.js';

/**
 * `<ft-brand-logo name="visa">` — framework-agnostic brand mark web component.
 * Colored via `currentColor` (set `color` on the host); sized via the `size` attribute (height).
 * Provide `label` for a meaningful image, or leave it off for a decorative mark.
 */
export class FtBrandLogo extends LitElement {
  static override properties = {
    name: { type: String },
    size: { type: Number },
    label: { type: String },
    decorative: { type: Boolean },
  };

  declare name: LogoName;
  declare size: number;
  declare label?: string;
  declare decorative: boolean;

  constructor() {
    super();
    this.name = 'visa';
    this.size = 24;
    this.decorative = false;
  }

  override render() {
    const l = logos[this.name];
    if (!l) return nothing;
    const label = this.decorative ? undefined : (this.label ?? l.title);
    return html`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 ${l.width} ${l.height}"
        height=${this.size}
        fill="currentColor"
        role=${label ? 'img' : nothing}
        aria-label=${label ?? nothing}
        aria-hidden=${label ? nothing : 'true'}
        focusable=${label ? nothing : 'false'}
      >
        ${label ? svg`<title>${label}</title>` : nothing}
        <path d=${l.path} />
      </svg>
    `;
  }
}

if (!customElements.get('ft-brand-logo')) {
  customElements.define('ft-brand-logo', FtBrandLogo);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-brand-logo': FtBrandLogo;
  }
}

export { type LogoName } from './data.js';
