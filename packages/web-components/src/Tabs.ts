import { LitElement, html, css } from 'lit';

// Mirrors the React Tabs and Figma component "Tabs" (node 60:50). Tabs via the `tabs` property.

export interface FtTabItem {
  label: string;
  value: string;
  disabled?: boolean;
}

export class FtTabs extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .list {
      display: flex;
      border-bottom: 1px solid var(--ft-border-default);
    }
    button {
      margin-bottom: -1px;
      padding: var(--ft-space-3) var(--ft-space-4);
      border: 0;
      border-bottom: 2px solid transparent;
      background: transparent;
      color: var(--ft-text-secondary);
      font: inherit;
      font-size: var(--ft-font-size-body-medium);
      cursor: pointer;
      outline: 0;
      transition: color 120ms ease;
    }
    button:hover:not([aria-selected='true']):not(:disabled) {
      color: var(--ft-text-primary);
    }
    button[aria-selected='true'] {
      border-bottom-color: var(--ft-accent-default);
      color: var(--ft-text-primary);
    }
    button:disabled {
      cursor: not-allowed;
      color: var(--ft-text-tertiary);
    }
    button:focus-visible {
      box-shadow: inset 0 0 0 2px var(--ft-focus-ring);
    }
  `;

  static override properties = {
    tabs: { attribute: false },
    value: { type: String },
    label: { type: String },
  };
  declare tabs: FtTabItem[];
  declare value?: string;
  declare label?: string;

  constructor() {
    super();
    this.tabs = [];
  }

  private _select(value: string) {
    this.value = value;
    this.dispatchEvent(
      new CustomEvent('change', { detail: { value }, bubbles: true, composed: true }),
    );
  }

  override render() {
    return html`<div class="list" role="tablist" aria-label=${this.label ?? 'Tabs'}>
      ${this.tabs.map(
        (t) =>
          html`<button
            role="tab"
            aria-selected=${t.value === this.value ? 'true' : 'false'}
            ?disabled=${t.disabled ?? false}
            @click=${() => this._select(t.value)}
          >
            ${t.label}
          </button>`,
      )}
    </div>`;
  }
}

if (!customElements.get('ft-tabs')) customElements.define('ft-tabs', FtTabs);

declare global {
  interface HTMLElementTagNameMap {
    'ft-tabs': FtTabs;
  }
}
