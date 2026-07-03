import { LitElement, html, css } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';

// Mirrors the React MobileBottomNav and Figma component "Mobile Bottom Nav" (node 82:123). Items via
// the `items` property; each item's `icon` is an SVG markup string. Shadow-DOM CSS.

export interface FtMobileNavItem {
  label: string;
  value: string;
  icon?: string;
}

export class FtMobileBottomNav extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    nav {
      display: flex;
      padding: var(--ft-space-2) 0;
      border-top: 1px solid var(--ft-border-default);
      background: var(--ft-bg-surface-raised);
    }
    button {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--ft-space-1);
      border: 0;
      background: transparent;
      color: var(--ft-text-secondary);
      cursor: pointer;
      outline: 0;
      transition: color 120ms ease;
    }
    button[aria-current='page'] {
      color: var(--ft-accent-default);
    }
    button:hover:not([aria-current='page']) {
      color: var(--ft-text-primary);
    }
    button:focus-visible {
      box-shadow: inset 0 0 0 2px var(--ft-focus-ring);
    }
    .label {
      font-size: var(--ft-font-size-overline);
      line-height: 1;
    }
  `;

  static override properties = {
    items: { attribute: false },
    value: { type: String },
    label: { type: String },
  };
  declare items: FtMobileNavItem[];
  declare value?: string;
  declare label?: string;

  constructor() {
    super();
    this.items = [];
  }

  private _select(value: string) {
    this.dispatchEvent(
      new CustomEvent('change', { detail: { value }, bubbles: true, composed: true }),
    );
  }

  override render() {
    return html`<nav aria-label=${this.label ?? 'Primary'}>
      ${this.items.map(
        (item) =>
          html`<button
            aria-current=${item.value === this.value ? 'page' : 'false'}
            @click=${() => this._select(item.value)}
          >
            <span aria-hidden="true">${item.icon ? unsafeHTML(item.icon) : ''}</span>
            <span class="label">${item.label}</span>
          </button>`,
      )}
    </nav>`;
  }
}

if (!customElements.get('ft-mobile-bottom-nav'))
  customElements.define('ft-mobile-bottom-nav', FtMobileBottomNav);

declare global {
  interface HTMLElementTagNameMap {
    'ft-mobile-bottom-nav': FtMobileBottomNav;
  }
}
