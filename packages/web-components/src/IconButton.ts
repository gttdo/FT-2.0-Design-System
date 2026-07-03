import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React IconButton and Figma component "Icon Button" (node 44:74). Icon-only sibling of
// the Button; same style tokens. Requires an accessible name via the `label` attribute (applied as
// aria-label on the button). The icon is provided in the default slot.

export type FtIconButtonVariant = 'primary' | 'secondary' | 'ghost';
export type FtIconButtonState = 'default' | 'disabled' | 'focus';

export class FtIconButton extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
    }
    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border: 0;
      border-radius: var(--ft-radius-md);
      cursor: pointer;
      outline: 0;
      transition:
        background-color 120ms ease,
        color 120ms ease,
        box-shadow 120ms ease,
        border-color 120ms ease;
    }
    button:disabled {
      cursor: not-allowed;
    }
    button:focus-visible,
    button[data-state='focus'] {
      box-shadow:
        0 0 0 2px var(--ft-bg-canvas),
        0 0 0 4px var(--ft-focus-ring);
    }
    /* Primary */
    :host([variant='primary']) button {
      background: var(--ft-accent-default);
      color: var(--ft-text-on-accent);
    }
    :host([variant='primary']) button:hover {
      background: var(--ft-accent-hover);
    }
    :host([variant='primary']) button:disabled {
      background: var(--ft-border-subtle);
      color: var(--ft-text-tertiary);
    }
    /* Secondary */
    :host([variant='secondary']) button {
      background: var(--ft-bg-surface);
      color: var(--ft-text-primary);
      border: 1px solid var(--ft-border-default);
    }
    :host([variant='secondary']) button:hover {
      background: var(--ft-bg-surface-raised);
    }
    :host([variant='secondary']) button:disabled {
      border-color: var(--ft-border-subtle);
      color: var(--ft-text-tertiary);
    }
    /* Ghost */
    :host([variant='ghost']) button {
      background: transparent;
      color: var(--ft-accent-default);
    }
    :host([variant='ghost']) button:hover {
      background: var(--ft-bg-surface);
    }
    :host([variant='ghost']) button:disabled {
      background: transparent;
      color: var(--ft-text-tertiary);
    }
    .icon {
      display: inline-flex;
    }
  `;

  static override properties = {
    variant: { type: String, reflect: true },
    state: { type: String, reflect: true },
    label: { type: String },
    disabled: { type: Boolean, reflect: true },
    type: { type: String },
  };

  declare variant: FtIconButtonVariant;
  declare state: FtIconButtonState;
  declare label?: string;
  declare disabled: boolean;
  declare type: 'button' | 'submit' | 'reset';

  constructor() {
    super();
    this.variant = 'primary';
    this.state = 'default';
    this.disabled = false;
    this.type = 'button';
  }

  override render() {
    const isDisabled = this.disabled || this.state === 'disabled';
    return html`
      <button
        part="button"
        type=${this.type}
        ?disabled=${isDisabled}
        aria-label=${this.label ?? nothing}
        data-state=${this.state === 'default' ? nothing : this.state}
      >
        <span class="icon" aria-hidden="true"><slot></slot></span>
      </button>
    `;
  }
}

if (!customElements.get('ft-icon-button')) {
  customElements.define('ft-icon-button', FtIconButton);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-icon-button': FtIconButton;
  }
}
