import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React Button and Figma component "Button" (node 22:59) with an identical public API.
// Styling is compiled per-component CSS against the --ft-* custom properties, which pierce the shadow
// DOM — so this looks pixel-identical to the React implementation and re-themes with [data-theme].

export type FtButtonSize = 'medium' | 'small';
export type FtButtonVariant = 'primary' | 'secondary' | 'ghost';
export type FtButtonState = 'default' | 'hover' | 'disabled' | 'focus';

export class FtButton extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
    }
    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--ft-space-2);
      padding: var(--ft-space-3) var(--ft-space-5);
      border: 0;
      border-radius: var(--ft-radius-md);
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
      font-size: var(--ft-font-size-label-large);
      line-height: var(--ft-font-line-height-label-large);
      font-weight: var(--ft-font-weight-label-large);
      letter-spacing: var(--ft-font-letter-spacing-label-large);
      white-space: nowrap;
      user-select: none;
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
    /* Focus ring: 2px ring + ~2px offset, per --ft-focus-ring. */
    button:focus-visible,
    button[data-state='focus'] {
      box-shadow:
        0 0 0 2px var(--ft-bg-canvas),
        0 0 0 4px var(--ft-focus-ring);
    }

    /* Size */
    :host([size='small']) button {
      padding: var(--ft-space-2) var(--ft-space-4);
    }

    /* Primary */
    :host([variant='primary']) button {
      background: var(--ft-accent-default);
      color: var(--ft-text-on-accent);
    }
    :host([variant='primary']) button:hover,
    :host([variant='primary']) button[data-state='hover'] {
      background: var(--ft-accent-hover);
    }
    :host([variant='primary']) button:disabled,
    :host([variant='primary']) button[data-state='disabled'] {
      background: var(--ft-border-subtle);
      color: var(--ft-text-tertiary);
    }

    /* Secondary */
    :host([variant='secondary']) button {
      background: var(--ft-bg-surface);
      color: var(--ft-text-primary);
      border: 1px solid var(--ft-border-default);
    }
    :host([variant='secondary']) button:hover,
    :host([variant='secondary']) button[data-state='hover'] {
      background: var(--ft-bg-surface-raised);
    }
    :host([variant='secondary']) button:disabled,
    :host([variant='secondary']) button[data-state='disabled'] {
      border-color: var(--ft-border-subtle);
      color: var(--ft-text-tertiary);
    }

    /* Ghost */
    :host([variant='ghost']) button {
      background: transparent;
      color: var(--ft-accent-default);
    }
    :host([variant='ghost']) button:hover,
    :host([variant='ghost']) button[data-state='hover'] {
      background: var(--ft-bg-surface);
    }
    :host([variant='ghost']) button:disabled,
    :host([variant='ghost']) button[data-state='disabled'] {
      background: transparent;
      color: var(--ft-text-tertiary);
    }

    .icon {
      display: inline-flex;
      flex-shrink: 0;
    }
  `;

  static override properties = {
    size: { type: String, reflect: true },
    variant: { type: String, reflect: true },
    state: { type: String, reflect: true },
    label: { type: String },
    showIcon: { type: Boolean, attribute: 'show-icon' },
    disabled: { type: Boolean, reflect: true },
    type: { type: String },
  };

  declare size: FtButtonSize;
  declare variant: FtButtonVariant;
  declare state: FtButtonState;
  declare label?: string;
  declare showIcon: boolean;
  declare disabled: boolean;
  declare type: 'button' | 'submit' | 'reset';

  constructor() {
    super();
    this.size = 'medium';
    this.variant = 'primary';
    this.state = 'default';
    this.showIcon = false;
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

if (!customElements.get('ft-button')) {
  customElements.define('ft-button', FtButton);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-button': FtButton;
  }
}
