import { LitElement, html, css, svg, nothing } from 'lit';

// Mirrors the React SearchField and Figma component "Search Field" (node 56:67). Compiled shadow-DOM.

export class FtSearchField extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .field {
      display: flex;
      align-items: center;
      gap: var(--ft-space-2);
      padding: var(--ft-space-3);
      border-radius: var(--ft-radius-md);
      background: var(--ft-bg-surface);
      box-shadow: inset 0 0 0 1px var(--ft-border-default);
      transition: box-shadow 120ms ease;
    }
    .field:focus-within {
      box-shadow: inset 0 0 0 2px var(--ft-accent-default);
    }
    .search {
      flex-shrink: 0;
      color: var(--ft-text-secondary);
    }
    input {
      min-width: 0;
      flex: 1;
      border: 0;
      outline: 0;
      background: transparent;
      font-family: inherit;
      font-size: var(--ft-font-size-body-medium);
      color: var(--ft-text-primary);
    }
    input::placeholder {
      color: var(--ft-text-tertiary);
    }
    input::-webkit-search-cancel-button {
      display: none;
    }
    .clear {
      display: flex;
      flex-shrink: 0;
      border: 0;
      padding: 0;
      background: transparent;
      color: var(--ft-text-secondary);
      cursor: pointer;
      outline: 0;
    }
    .clear:hover {
      color: var(--ft-text-primary);
    }
  `;

  static override properties = {
    value: { type: String },
    placeholder: { type: String },
    label: { type: String },
  };
  declare value: string;
  declare placeholder: string;
  declare label?: string;

  constructor() {
    super();
    this.value = '';
    this.placeholder = 'Search';
  }

  private _onInput(e: Event) {
    this.value = (e.target as HTMLInputElement).value;
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  }

  private _clear() {
    this.value = '';
    this.dispatchEvent(new Event('clear', { bubbles: true, composed: true }));
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  }

  override render() {
    return html`<div class="field">
      <span class="search" aria-hidden="true">
        ${svg`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"></circle><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>`}
      </span>
      <input
        type="search"
        .value=${this.value}
        placeholder=${this.placeholder}
        aria-label=${this.label ?? 'Search'}
        @input=${this._onInput}
      />
      ${
        this.value
          ? html`<button
              class="clear"
              type="button"
              aria-label="Clear search"
              @click=${this._clear}
            >
              ${svg`<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>`}
            </button>`
          : nothing
      }
    </div>`;
  }
}

if (!customElements.get('ft-search-field')) customElements.define('ft-search-field', FtSearchField);

declare global {
  interface HTMLElementTagNameMap {
    'ft-search-field': FtSearchField;
  }
}
