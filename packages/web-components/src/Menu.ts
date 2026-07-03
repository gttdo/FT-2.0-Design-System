import { LitElement, html, css, svg, nothing } from 'lit';

// Mirrors the React Menu and Figma component "Menu" (node 75:76). Items via the `items` property.

export interface FtMenuItem {
  label: string;
  value: string;
  selected?: boolean;
  disabled?: boolean;
}

export class FtMenu extends LitElement {
  static override styles = css`
    :host {
      display: inline-block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .menu {
      min-width: 200px;
      padding: var(--ft-space-1);
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-md);
      background: var(--ft-bg-surface-raised);
      box-shadow: var(--ft-elevation-2);
    }
    button {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--ft-space-2);
      width: 100%;
      padding: var(--ft-space-2) var(--ft-space-3);
      border: 0;
      border-radius: var(--ft-radius-sm);
      background: transparent;
      color: var(--ft-text-primary);
      font: inherit;
      font-size: var(--ft-font-size-body-small);
      text-align: left;
      cursor: pointer;
      outline: 0;
      transition: background-color 120ms ease;
    }
    button:hover:not(:disabled):not([aria-checked='true']) {
      background: var(--ft-bg-surface);
    }
    button[aria-checked='true'] {
      background: var(--ft-accent-subtle);
      color: var(--ft-accent-default);
    }
    button:disabled {
      cursor: not-allowed;
      color: var(--ft-text-tertiary);
    }
    button:focus-visible {
      box-shadow: inset 0 0 0 2px var(--ft-focus-ring);
    }
  `;

  static override properties = { items: { attribute: false }, label: { type: String } };
  declare items: FtMenuItem[];
  declare label?: string;

  constructor() {
    super();
    this.items = [];
  }

  private _select(value: string) {
    this.dispatchEvent(
      new CustomEvent('select', { detail: { value }, bubbles: true, composed: true }),
    );
  }

  override render() {
    return html`<div class="menu" role="menu" aria-label=${this.label ?? 'Menu'}>
      ${this.items.map(
        (item) =>
          html`<button
            role="menuitemradio"
            aria-checked=${item.selected ? 'true' : 'false'}
            ?disabled=${item.disabled ?? false}
            @click=${() => this._select(item.value)}
          >
            <span>${item.label}</span>
            ${
              item.selected
                ? svg`<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="m20 6-11 11-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`
                : nothing
            }
          </button>`,
      )}
    </div>`;
  }
}

if (!customElements.get('ft-menu')) customElements.define('ft-menu', FtMenu);

declare global {
  interface HTMLElementTagNameMap {
    'ft-menu': FtMenu;
  }
}
