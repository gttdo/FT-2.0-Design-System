import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React Footer and Figma component "Footer" (node 136:156). A raised footer with a brand
// slot + `tagline`, `columns` of links, a divider and a legal row (`legal` + a payments slot).
// Compiled shadow-DOM.

export interface FtFooterColumn {
  heading: string;
  links: Array<{ label: string; href?: string }>;
}

export class FtFooter extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    footer {
      display: flex;
      flex-direction: column;
      gap: var(--ft-space-6);
      padding: var(--ft-space-8) var(--ft-space-6) var(--ft-space-6);
      border-top: 1px solid var(--ft-border-default);
      background: var(--ft-bg-surface-raised);
    }
    .top {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ft-space-12, 48px);
    }
    .brandblock {
      display: flex;
      max-width: 28rem;
      flex-direction: column;
      gap: 14px;
    }
    .tagline {
      margin: 0;
      font-size: var(--ft-font-size-body-medium);
      color: var(--ft-text-secondary);
    }
    .cols {
      display: flex;
      flex: 1;
      flex-wrap: wrap;
      gap: var(--ft-space-8, 32px);
    }
    nav {
      display: flex;
      min-width: 140px;
      flex-direction: column;
      gap: var(--ft-space-3);
    }
    .heading {
      font-size: var(--ft-font-size-overline);
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--ft-text-tertiary);
    }
    a {
      border-radius: var(--ft-radius-sm);
      color: var(--ft-text-secondary);
      font-size: var(--ft-font-size-body-small);
      text-decoration: none;
      outline: 0;
    }
    a:hover {
      color: var(--ft-text-primary);
    }
    a:focus-visible {
      box-shadow: 0 0 0 2px var(--ft-focus-ring);
    }
    .divider {
      height: 1px;
      background: var(--ft-border-subtle);
    }
    .legal {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--ft-space-4);
    }
    .legal p {
      margin: 0;
      font-size: var(--ft-font-size-caption);
      color: var(--ft-text-tertiary);
    }
    .payments {
      display: flex;
      align-items: center;
      gap: var(--ft-space-3);
    }
  `;

  static override properties = {
    tagline: { type: String },
    legal: { type: String },
    columns: { attribute: false },
  };
  declare tagline?: string;
  declare legal?: string;
  declare columns: FtFooterColumn[];

  constructor() {
    super();
    this.columns = [];
  }

  override render() {
    return html`<footer>
      <div class="top">
        <div class="brandblock">
          <slot name="brand"></slot>
          ${this.tagline ? html`<p class="tagline">${this.tagline}</p>` : nothing}
        </div>
        <div class="cols">
          ${this.columns.map(
            (col) =>
              html`<nav aria-label=${col.heading}>
                <span class="heading">${col.heading}</span>
                ${col.links.map((link) => html`<a href=${link.href ?? '#'}>${link.label}</a>`)}
              </nav>`,
          )}
        </div>
      </div>
      <div class="divider"></div>
      <div class="legal">
        ${this.legal ? html`<p>${this.legal}</p>` : nothing}
        <span class="payments"><slot name="payments"></slot></span>
      </div>
    </footer>`;
  }
}

if (!customElements.get('ft-footer')) customElements.define('ft-footer', FtFooter);

declare global {
  interface HTMLElementTagNameMap {
    'ft-footer': FtFooter;
  }
}
