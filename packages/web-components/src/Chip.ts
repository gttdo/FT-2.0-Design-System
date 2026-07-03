import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React Chip and Figma component "Chip" (node 37:29). A toggle pill exposing selected via
// aria-pressed. Same prop set; compiled shadow-DOM CSS against --ft-* custom properties.

export type FtChipState = 'default' | 'disabled' | 'focus';

export class FtChip extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
    }
    button {
      display: inline-flex;
      align-items: center;
      gap: var(--ft-space-1);
      white-space: nowrap;
      padding: var(--ft-space-2) var(--ft-space-3);
      border-radius: var(--ft-radius-full);
      border: 1px solid var(--ft-border-default);
      background: transparent;
      color: var(--ft-text-primary);
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
      font-size: var(--ft-font-size-body-small);
      line-height: var(--ft-font-line-height-body-small);
      cursor: pointer;
      outline: 0;
      transition:
        background-color 120ms ease,
        color 120ms ease,
        border-color 120ms ease,
        box-shadow 120ms ease;
    }
    button:disabled {
      cursor: not-allowed;
      border-color: var(--ft-border-subtle);
      color: var(--ft-text-tertiary);
    }
    button:focus-visible,
    button[data-state='focus'] {
      box-shadow:
        0 0 0 2px var(--ft-bg-canvas),
        0 0 0 4px var(--ft-focus-ring);
    }
    :host([selected]) button {
      background: var(--ft-accent-subtle);
      border-color: var(--ft-accent-default);
      color: var(--ft-accent-default);
    }
    :host([selected]) button:disabled {
      border-color: var(--ft-border-subtle);
      color: var(--ft-text-tertiary);
    }
    .icon {
      display: inline-flex;
      flex-shrink: 0;
    }
  `;

  static override properties = {
    label: { type: String },
    selected: { type: Boolean, reflect: true },
    state: { type: String, reflect: true },
    showIcon: { type: Boolean, attribute: 'show-icon' },
    disabled: { type: Boolean, reflect: true },
  };

  declare label?: string;
  declare selected: boolean;
  declare state: FtChipState;
  declare showIcon: boolean;
  declare disabled: boolean;

  constructor() {
    super();
    this.selected = false;
    this.state = 'default';
    this.showIcon = false;
    this.disabled = false;
  }

  override render() {
    const isDisabled = this.disabled || this.state === 'disabled';
    return html`
      <button
        type="button"
        aria-pressed=${this.selected ? 'true' : 'false'}
        ?disabled=${isDisabled}
        data-state=${this.state === 'default' ? nothing : this.state}
      >
        ${
          this.showIcon
            ? html`<span class="icon" aria-hidden="true"><slot name="icon"></slot></span>`
            : nothing
        }
        <span class="label">${this.label ?? html`<slot></slot>`}</span>
      </button>
    `;
  }
}

if (!customElements.get('ft-chip')) {
  customElements.define('ft-chip', FtChip);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-chip': FtChip;
  }
}
