import { LitElement, html, css } from 'lit';

// Mirrors the React SegmentedControl and Figma component "Segmented Control" (node 85:241). A
// single-select button group; the active segment gets an accent pill. Options via the `options`
// property. Compiled shadow-DOM CSS against --ft-*.

export interface FtSegmentedControlOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export class FtSegmentedControl extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
    }
    .group {
      display: inline-flex;
      align-items: center;
      gap: var(--ft-space-1);
      padding: var(--ft-space-1);
      border-radius: var(--ft-radius-md);
      background: var(--ft-bg-surface);
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    button {
      flex: 1;
      white-space: nowrap;
      padding: var(--ft-space-2) var(--ft-space-3);
      border: 0;
      border-radius: var(--ft-radius-sm);
      background: transparent;
      color: var(--ft-text-secondary);
      font: inherit;
      font-size: var(--ft-font-size-body-small);
      cursor: pointer;
      outline: 0;
      transition:
        background-color 120ms ease,
        color 120ms ease,
        box-shadow 120ms ease;
    }
    button:hover:not([aria-pressed='true']):not(:disabled) {
      color: var(--ft-text-primary);
    }
    button[aria-pressed='true'] {
      background: var(--ft-accent-default);
      color: var(--ft-text-on-accent);
    }
    button:disabled {
      cursor: not-allowed;
      color: var(--ft-text-tertiary);
    }
    button:focus-visible {
      box-shadow:
        0 0 0 2px var(--ft-bg-surface),
        0 0 0 4px var(--ft-focus-ring);
    }
  `;

  static override properties = {
    options: { attribute: false },
    value: { type: String },
    label: { type: String },
  };

  declare options: FtSegmentedControlOption[];
  declare value?: string;
  declare label?: string;

  constructor() {
    super();
    this.options = [];
  }

  private _select(value: string) {
    this.value = value;
    this.dispatchEvent(
      new CustomEvent('change', { detail: { value }, bubbles: true, composed: true }),
    );
  }

  override render() {
    return html`
      <div class="group" role="group" aria-label=${this.label ?? 'Segmented control'}>
        ${this.options.map(
          (o) =>
            html`<button
              type="button"
              ?disabled=${o.disabled ?? false}
              aria-pressed=${o.value === this.value ? 'true' : 'false'}
              @click=${() => this._select(o.value)}
            >
              ${o.label}
            </button>`,
        )}
      </div>
    `;
  }
}

if (!customElements.get('ft-segmented-control')) {
  customElements.define('ft-segmented-control', FtSegmentedControl);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-segmented-control': FtSegmentedControl;
  }
}
